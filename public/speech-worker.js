// Persistent worker: serialize inference, retain the model, and cache recent audio.
let synthesizer, currentModel, pending;
let running = false, latestId = 0;
const cache = new Map();
const models = { en: 'eng', fr: 'fra', es: 'spa', de: 'deu', pt: 'por' };
async function drain() {
  if (running) return;
  running = true;
  while (pending) {
    const { id, language, text } = pending;
    pending = null;
    const send = (data, transfer = []) => {
      if (id === latestId) self.postMessage({ id, ...data }, transfer);
    };
    try {
      if (!models[language]) throw new Error('Unsupported language');
      const { pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js');
      env.allowLocalModels = false;
      env.useBrowserCache = true;
      env.backends.onnx.wasm.numThreads = 1;
      if (currentModel !== language) {
        send({ status: 'loading' });
        if (synthesizer) await synthesizer.dispose();
        synthesizer = null;
        currentModel = null;
        synthesizer = await pipeline('text-to-speech', `Xenova/mms-tts-${models[language]}`, {
          device: 'wasm', dtype: 'q8',
          progress_callback: p => { if (p.status === 'progress') send({ status: 'loading', progress: Math.round(p.progress) }); },
        });
        currentModel = language;
      }
      if (id !== latestId) continue;
      if (!text) { send({ status: 'ready' }); continue; }
      const chunks = text.match(/.{1,220}(?:\s|$)|\S{1,220}/gu) || [text];
      for (const chunk of chunks) {
        if (id !== latestId) break;
        const key = `${language}:${chunk}`;
        let result = cache.get(key);
        if (!result) {
          send({ status: 'generating' });
          result = await synthesizer(chunk);
          cache.set(key, result);
          if (cache.size > 12) cache.delete(cache.keys().next().value);
        }
        const audio = result.audio.slice();
        send({ status: 'audio', audio, sampleRate: result.sampling_rate }, [audio.buffer]);
      }
      send({ status: 'done' });
    } catch (error) {
      send({ status: 'error', message: error instanceof Error ? error.message : String(error) });
    }
  }
  running = false;
}
self.onmessage = ({ data }) => {
  latestId = data.id;
  pending = data.type === 'cancel' ? null : data;
  void drain();
};
