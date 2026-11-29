import { useEffect, useRef, useState } from 'react';
import { Check, Square } from 'lucide-react';
import { useRouter } from 'next/router';


const languages = [
  { code: 'en', name: 'English' }, { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' }, { code: 'de', name: 'Deutsch' },
  { code: 'pt', name: 'Português' },
];

export function SpeechReader() {
  const [enabled, setEnabled] = useState(false);
  const [language, setLanguage] = useState('en');
  const [status, setStatus] = useState('Click or select text to listen.');
  const worker = useRef<Worker | null>(null);
  const context = useRef<AudioContext | null>(null);
  const sources = useRef(new Set<AudioBufferSourceNode>());
  const request = useRef(0);
  const nextTime = useRef(0);
  const done = useRef(false);
  const lastRead = useRef('');
  const dedupeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { basePath } = useRouter();

  function stop() {
    request.current++;
    worker.current?.postMessage({ type: 'cancel', id: request.current });
    for (const source of sources.current) { source.onended = null; source.stop(); }
    sources.current.clear();
    nextTime.current = 0;
    done.current = false;
  }

  function getWorker() {
    if (worker.current) return worker.current;
    const instance = new Worker(`${basePath}/speech-worker.js`, { type: 'module' });
    instance.onerror = () => {
      setStatus('Voice could not load. Toggle off and on to retry.');
      instance.terminate();
      if (worker.current === instance) worker.current = null;
    };
    instance.onmessage = ({ data }) => {
      if (data.id !== request.current) return;
      if (data.status === 'loading') setStatus(`Downloading voice${data.progress === undefined ? '…' : ` · ${data.progress}%`}`);
      if (data.status === 'ready') setStatus('Ready · Click or select text.');
      if (data.status === 'generating' && sources.current.size === 0) setStatus('Preparing speech…');
      if (data.status === 'error') setStatus('Unable to generate speech. Check your connection and try again.');
      if (data.status === 'done') {
        done.current = true;
        if (!sources.current.size) setStatus('Ready · Click or select text.');
      }
      if (data.status !== 'audio' || !context.current) return;
      const audio = context.current.createBuffer(1, data.audio.length, data.sampleRate);
      audio.copyToChannel(new Float32Array(data.audio), 0);
      const player = context.current.createBufferSource();
      player.buffer = audio;
      player.connect(context.current.destination);
      sources.current.add(player);
      player.onended = () => {
        sources.current.delete(player);
        if (data.id === request.current && done.current && !sources.current.size) setStatus('Ready · Click or select text.');
      };
      const start = Math.max(context.current.currentTime, nextTime.current);
      player.start(start);
      nextTime.current = start + audio.duration;
      setStatus('Reading…');
    };
    worker.current = instance;
    return instance;
  }

  async function read(raw: string) {
    const text = raw.replace(/\s+/g, ' ').trim();
    if (!text || text === lastRead.current) return;
    lastRead.current = text;
    if (dedupeTimer.current) clearTimeout(dedupeTimer.current);
    dedupeTimer.current = setTimeout(() => { lastRead.current = ''; }, 800);
    stop();
    if (text.length > 4000) { setStatus('Select a shorter passage (up to 4,000 characters).'); return; }
    if (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(text)) {
      setStatus('These voices do not support Chinese, Japanese or Korean yet.');
      return;
    }
    const id = request.current;
    try {
      context.current ??= new AudioContext();
      await context.current.resume();
      if (id !== request.current) return;
      setStatus('Preparing speech…');
      getWorker().postMessage({ id, language, text });
    } catch { setStatus('Audio unavailable. Try another browser or enable audio playback.'); }
  }

  function chooseLanguage(code: string) {
    stop();
    setLanguage(code);
    lastRead.current = '';
    setStatus('Preparing voice…');
    getWorker().postMessage({ id: request.current, language: code });
  }

  function toggle() {
    stop();
    setEnabled(!enabled);
    if (!enabled) {
      lastRead.current = '';
      try {
        context.current ??= new AudioContext();
        void context.current.resume().catch(() => setStatus('Audio playback blocked. Click text to retry.'));
        setStatus('Preparing voice…');
        getWorker().postMessage({ id: request.current, language });
      } catch { setStatus('This browser cannot start the reader.'); }
    }
  }

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add('speech-reading-active');
    const excluded = '[data-speech-reader], input, textarea, select, [contenteditable], [aria-hidden="true"]';
    let selectionTimer: ReturnType<typeof setTimeout>;
    let pointerDown = false;
    const selectionText = () => {
      const selection = window.getSelection();
      const node = selection?.anchorNode;
      const element = node instanceof Element ? node : node?.parentElement;
      return element && !element.closest(excluded) ? selection?.toString().trim() : '';
    };
    const selected = () => { const text = selectionText(); if (text) void read(text); };
    const down = () => { pointerDown = true; };
    const up = () => { pointerDown = false; selected(); };
    const changed = () => {
      clearTimeout(selectionTimer);
      selectionTimer = setTimeout(() => { if (!pointerDown) selected(); }, 450);
    };
    const click = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || target.closest(excluded)) return;
      const text = selectionText() || target.closest('p,h1,h2,h3,h4,li,span,strong,em,a')?.textContent?.trim();
      if (!text) return;
      event.preventDefault();
      event.stopPropagation();
      void read(text);
    };
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') { stop(); setEnabled(false); } };
    document.addEventListener('pointerdown', down);
    document.addEventListener('pointerup', up);
    document.addEventListener('selectionchange', changed);
    document.addEventListener('click', click, true);
    document.addEventListener('keydown', key);
    return () => {
      clearTimeout(selectionTimer);
      document.body.classList.remove('speech-reading-active');
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('selectionchange', changed);
      document.removeEventListener('click', click, true);
      document.removeEventListener('keydown', key);
    };
  });

  useEffect(() => {
    const players = sources.current;
    return () => {
      if (dedupeTimer.current) clearTimeout(dedupeTimer.current);
      worker.current?.terminate();
      for (const player of players) player.stop();
      void context.current?.close();
      document.body.classList.remove('speech-reading-active');
    };
  }, []);

  return <aside data-speech-reader className="tts-reader">
    <style jsx global>{`
.tts-reader{position:fixed;left:max(20px,env(safe-area-inset-left));bottom:max(20px,env(safe-area-inset-bottom));z-index:60;font-family:Arial,sans-serif}
.tts-toggle{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#fff;color:#660874;border:1px solid #ded4e1;box-shadow:0 5px 22px #38214018;transition:background .2s,color .2s;cursor:pointer}
.tts-toggle span{font-family:"Songti SC","SimSun",serif;font-size:27px;line-height:1}
.tts-toggle[aria-pressed=true]{background:#660874;color:#fff;border-color:#660874}
.tts-panel{width:min(260px,calc(100vw - 40px));max-height:calc(100dvh - 110px);overflow:auto;margin-bottom:12px;padding:15px;border:1px solid #e8e1e9;border-radius:16px;background:#fffffff5;color:#332b37;box-shadow:0 12px 40px #29113318;backdrop-filter:blur(12px)}
.tts-heading{display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid #eee8ef;font-size:17px}
.tts-heading small{margin-left:7px;font-size:11px;color:#8b7d90}
.tts-heading button{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#f3eef5;color:#660874}
.tts-languages{max-height:176px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#c9b9cf transparent;padding:7px 0}
.tts-languages button{display:flex;align-items:center;justify-content:space-between;width:100%;padding:11px 9px;border-radius:7px;font-size:12px;text-align:left;background:transparent;color:#55485b}
.tts-languages button>span{display:flex;align-items:center;gap:12px}
.tts-languages small{font-size:9px;color:#9c8aa5;width:19px}
.tts-languages button[aria-pressed=true],.tts-languages button:hover{background:#f4edf7;color:#660874}
.tts-status{margin:10px 0 0;font-size:11px;line-height:1.6;color:#660874}
.tts-hint{margin:8px 0 0;font-size:10px;line-height:1.65;color:#8b7d90}
    `}</style>
    {enabled && <section className="tts-panel" id="speech-panel" aria-label="Text to speech">
      <div className="tts-heading"><span>朗读 <small>Read aloud</small></span><button aria-label="Stop speech" title="Stop speech" onClick={() => { stop(); setStatus('Stopped · Click another passage.'); }}><Square size={13}/></button></div>
      <div className="tts-languages" role="group" aria-label="Voice language">
        {languages.map(item => <button key={item.code} aria-pressed={language === item.code} onClick={() => chooseLanguage(item.code)}><span><small>{item.code.toUpperCase()}</small>{item.name}</span>{language === item.code && <Check size={14}/>}</button>)}
      </div>
      <p className="tts-status" role="status">{status}</p>
      <p className="tts-hint">Click or select text · Click 音 again to turn off.<br/>Voice language only, not translation.</p>
    </section>}
    <button className="tts-toggle" aria-label={enabled ? 'Disable text reader' : 'Enable text reader and choose language'} aria-pressed={enabled} aria-expanded={enabled} aria-controls="speech-panel" onClick={toggle}><span aria-hidden="true">音</span></button>
  </aside>;
}
