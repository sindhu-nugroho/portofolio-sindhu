import { imgSrc } from "../lib/assets";
// Replace these sample values with your own details. Keep both translations in sync.
export const profile = { name: "Sindhu Wijaya Mulyo Nugroho", chineseName: "辛远川", email: "xin-yc26@mails.tsinghua.edu.cn", portrait: imgSrc("/IMG_2535-backlight-retouched.png"), };
export type Localized = { en: string; zh: string };
export const education = [
 { logo: "/usm.svg", date: "2017 — 2022", title: {en:"Universitas Semarang",zh:"三宝垄大学"}, place:{en:"Undergraduate · Informatics Engineering",zh:"本科 · 信息工程学"}, description:{en:"Focus on programming langguage, tech stack frameworks and system development",zh:"侧重编程语言、技术栈框架与系统开发"}},
 { logo: "/tsinghua.svg", date: "2026 — Present", title:{en:"Tsinghua University",zh:"清华大学"},place:{en:"Master · Artificial Intelligence",zh:"硕士 · 人工智能"},description:{en:"Foundations in algorithms, machine learning, accuracy, Multimodal, AI, and LLM.",zh:"具备算法、机器学习、精度优化、多模态、人工智能及大语言模型基础"}}
];
export const experience = [
 {date:"2022 — 2022",title:{en:"IT Infrastructure",zh:"基础架构工程师"},place:{en:"Jatis Mobile · Intern (4 Months)",zh:"Jatis Mobile · 实习（4个月）"},description:{en:"Configured and managed server environments, storage allocation, and core infrastructure remotely through secure VPN access.",zh:"通过安全 VPN 远程配置并管理服务器环境、存储分配及核心基础设施。"}},
 {date:"2022 — 2022",title:{en:"Event Organizer",zh:"活动策划与执行"},place:{en:"Dejavato Foundation · Volunteer（1 Month）",zh:"Dejavato Foundation · 志愿者（1个月）"},description:{en:"Managed end-to-end event execution, speaker coordination, and participant engagement to foster a collaborative learning environment.",zh:"统筹活动全流程执行、讲者协调与现场互动，打造高效协作的学习环境。"}},
 {date:"2022 — 2023",title:{en:"Computer Science Teacher",zh:"计算机教师"},place:{en:"Puhua School · Work (9 Months)",zh:"普华学校 · 工作（9个月）"},description:{en:"Taught computing to primary students using the UK Pearson Edexcel curriculum, coached a primary coding club in computational thinking, and mentored upper secondary robotics teams in hardware assembly and software programming for competitions.",zh:"基于英国 Pearson Edexcel 课程教授小学计算机基础，指导小学编程社团计算思维训练，并带队高中机器人竞赛完成硬件搭建与软件编程。"}},
 {date:"2023 — 2026",title:{en:"STEM Instructor & Product Development",zh:"STEM 讲师与产品开发"},place:{en:"Educourse.id · Work (3 Years 1 Month)",zh:"普华学校 · 工作（3年1个月）"},description:{en:"Designed industry-aligned programming curricula, delivered web development and robotics automation training to clients, contributed to system development implementation, and served as a field supervisor for university interns under the Ministry of Education's program.",zh:"研发贴合产业需求的编程课程，开展 Web 开发与机器人自动化客户培训，参与系统落地实施，并指导教育部实习项目高校学生。"}}
];
export const workProjects = [
  {
    id: "work-project-01",
    title: { en: "Lab Assistant", zh: "实验室助理" },
    place: { en: "Universitas Semarang · Mobile Programming Instructor", zh: "三宝垄大学 · 移动开发讲师" },
    description: {
      en: "Conducted hands on computing and programming laboratory sessions for undergraduate students, assisting with code debugging and practical assignments.",
      zh: "主讲本科生计算与编程上机实验课，协助学生进行代码调试及实操任务辅导。",
    },
  },
  {
    id: "work-project-02",
    title: { en: "Study Independent", zh: "独立学习" },
    place: { en: "MSIB x Halofina · Dedicated Mentor", zh: "MSIB x Halofina · 专职导师" },
    description: {
      en: "Mentored university students in web development, guiding learners aiming to master industry tech stacks or transition careers into tech.",
      zh: "指导高校学生开展 Web 开发学习，助力学员掌握行业主流技术栈并实现向科技行业的职业转型。",
    },
  },
  {
    id: "work-project-03",
    title: { en: "Facilitator", zh: "引导师" },
    place: { en: "Ministry of Primary and Secondary Education · Koding KA", zh: "印度尼西亚基础和中等教育部 · 编程与人工智能" },
    description: {
      en: "Facilitated national level coding workshops and AI literacy initiatives organized by the Ministry of Education to upskill teachers across Indonesia.",
      zh: "主持教育部主办的国家级编程工作坊与人工智能（AI）素养推广项目，赋能全印尼中小学教师专业技能提升。",
    },
  },
  {
    id: "work-project-04",
    title: { en: "Huawei AI Course", zh: "华为人工智能课程" },
    place: { en: "Huawei CANN AI Course", zh: "华为 CANN 人工智能课程" },
    description: {
      en: "Completed specialized training in industrial AI architecture, focusing on heterogeneous computing, inference optimization, and scalable deployment pipelines for real-world AI applications.",
      zh: "完成工业级人工智能架构专项培训，重点掌握异构计算、推理优化及面向实际 AI 应用的可扩展部署流水线。",
    },
  },
];

export const publications = [
 {id:"01",year:"2026",title:{en:"A Stacking Ensemble Learning Framework for Network Intrusion Detection Using XGBoost, LightGBM, CatBoost, and AdaBoost with Random Forest Meta Model",zh:"融合 XGBoost、LightGBM、CatBoost 与 AdaBoost 及随机森林元模型的网络入侵检测堆叠集成框架"},category:{en:"CNML",zh:"CNML2026"},description:{en:"The rise of technology has brought a significant impacts including in cyberthreat. To address these issues, this paper purposes a stacking ensemble framework that combines XGBoost, Catboost, LightGBM, and Adaboost as base model to train data independently in purpose to capture different data pattern and characteristics, a Random Forest meta model is used to enhance detection accuracy and final output. By leveraging the strengths of each individual model and characteristics. The stacking ensemble produces more stable and accurate predictions than any single method. This paper demonstrates the potential of stacking ensemble learning as a robust approach for the needs of future generations.",zh:"随着技术的快速发展，网络安全威胁也带来了日益显著的影响。为应对这些问题，本文提出了一种堆叠集成学习框架，将 XGBoost、CatBoost、LightGBM 和 AdaBoost 作为基模型进行独立训练，以捕捉不同的数据模式与特征，并采用随机森林（Random Forest）作为元模型以提升检测准确率并生成最终输出。通过充分发挥各单一模型的优势与特性，该堆叠集成方法能够产生比任何单一算法更稳定、更精准的预测结果。本研究展示了堆叠集成学习作为一种鲁棒方法在满足未来网络安全需求方面的巨大潜力。"}},
//  {id:"02",year:"2025",title:{en:"Language as an interface: beyond the prompt",zh:"语言即界面：提示词之外"},category:{en:"Natural language processing",zh:"自然语言处理"},description:{en:"A placeholder for a second research contribution. Add your authors, venue, publication date, and a link to the real paper when available.",zh:"这里是第二项研究成果的占位内容。请填写作者、发表刊物、日期，并在有真实论文时添加链接。"}}
];
export const projects = [
 {id:"01",name:"Kopassus GIS",type:"GIS",image:"/projects/Screenshot 2026-11-28 112007.png",title:{en:"A quieter way to think with AI.",zh:"与 AI 一起，静心思考。"},category:{en:"GIS",zh:"AI 研究助手"},description:{en:"Developed a Web-based Geographic Information System (Web GIS) to map hazard-prone areas and categorize risk levels through interactive spatial visualization.",zh:"研发 Web 端地理信息系统（Web GIS），利用交互式空间可视化实现灾害易发区测绘与风险等级划分。"},tags:["Next.js","TypeScript","GIS"]},
 {id:"02",name:"Bulanbahasa AI",type:"LLM",image:"/projects/Screenshot 2026-11-29 013225.png",title:{en:"Making the invisible, visible.",zh:"让不可见，成为可见。"},category:{en:"LLM",zh:"大语言模型"},description:{en:"Developed an AI-powered foreign language learning web application integrating Large Language Models (LLMs) to deliver interactive pronunciation coaching, real-time feedback, and adaptive conversational practice.",zh:"研发 AI 驱动的外语学习 Web 应用，接入大语言模型（LLM），实现交互式发音纠音、实时反馈与自适应口语陪练。"},tags:["Django","Python","LLM"]}
];
export const works = [
 {id:"01",title:{en:"Between ink & pixels",zh:"水墨与像素之间"},type:{en:"Visual study",zh:"视觉研究"},style:"ink",description:{en:"A study in negative space, inspired by the restraint of ink painting. Sample creative work for your collection.",zh:"受水墨画留白启发的视觉练习。这是一项可替换的示例创作。"}},
 {id:"02",title:{en:"A field of possibilities",zh:"可能性的场域"},type:{en:"Generative experiment",zh:"生成艺术实验"},style:"field",description:{en:"An exploration of repetition, rhythm, and emergent patterns. Sample creative work for your collection.",zh:"关于重复、节奏与涌现图案的探索。这是一项可替换的示例创作。"}},
 {id:"03",title:{en:"Less, but intentional",zh:"少，却用心"},type:{en:"Typography study",zh:"字体设计研究"},style:"type",description:{en:"A bilingual typographic composition exploring the relationship between form and meaning. Sample creative work for your collection.",zh:"通过中英文字体编排，探索形式与意义之间的关系。这是一项可替换的示例创作。"}}
];

// WhatsApp: international digits only, e.g. country code + number (no + or spaces).
export const contact = {
  email: profile.email,
  whatsapp: "",
  wechat: "",
  whatsappQr: "/whatsapp-qr-cropped.jpg",
  wechatQr: "/wechat-qr-cropped.jpg",
  linkedin: "https://www.linkedin.com/in/sindhu-nugroho-s-kom-725755100",
  scopus: "https://www.scopus.com/authid/detail.uri?authorId=60201912600",
  orcid: "https://orcid.org/0009-0002-1558-4574",
};
export const certificates = [
 { id:"cnml-oral-presentation", image:"/certificate/Screenshot 2026-11-29 at 22.02.32.png", title:{en:"CNML 2026 Oral Presentation",zh:"CNML 2026 口头报告"}, description:{en:"Certificate of Oral Presentation for first author at the 4th International Conference on Communication Networks and Machine Learning (CNML 2026), awarded for presenting research on a stacking ensemble learning framework for network intrusion detection.",zh:"荣获第四届通信网络与机器学习国际学术会议（CNML 2026）第一作者口头报告证书，表彰其在网络入侵检测领域关于堆叠集成学习框架的研究成果展示。"}},
 { id:"coding-ai-instructor", image:"/certificate/Screenshot 2026-11-29 at 22.03.07.png", title:{en:"Coding and Artificial Intelligence Instructor by Ministry or Primary and Secondary Education",zh:"印度尼西亚基础与中等教育部认证编程与人工智能讲师"}, description:{en:"Educourse.id certificate recognizing service as an instructor by ministry of primary and secondary education for the 180 hour blended Coding and Artificial Intelligence training program held from June to November 2025.",zh:"Educourse.id 颁发的教学服务证书，表彰其受印度尼西亚基础与中等教育部委任，担任2025年6月至11月举办的180学时混合式“编程与人工智能（AI）”培训项目讲师。"}},
 { id:"stem-certified-instructor", image:"/certificate/Screenshot 2026-11-29 at 22.03.43.png", title:{en:"STEM.org Certified Educational Instructor",zh:"STEM.org 认证教育讲师"}, description:{en:"STEM.org Certified Educational Instructor credential, completed on May 3, 2025, recognizing professional capability in STEM education.",zh:"STEM.org 认证教育讲师资质，于 2025 年 5 月 3 日完成，认可其在 STEM 教育方面的专业能力。"}}
];
export const gallery = [
 {id:"01",image:"/gallery/c2a2dffa-670f-4412-8178-329dc57a8265.JPG",title:{en:"Speaker AI Training for Educators",zh:"主讲嘉宾：面向教育工作者的人工智能培训"},description:{en:"Guided educators in designing AI-assisted lesson plans, interactive learning materials, and classroom assessments to improve teaching efficiency.",zh:"指导教育工作者设计人工智能辅助教案、交互式学习材料及课堂评估方案，以提升教学效率。"}},
 {id:"02",image:"/gallery/WhatsApp Image 2025-10-29 at 16.19.10 (2).jpeg",title:{en:"Curriculum Alignment",zh:"课程体系衔接"},description:{en:"Led curriculum synchronization initiatives to align academic learning modules with industry standards, emerging technologies, and institutional competency frameworks.",zh:"牵头推进课程同步衔接，将学术教学模块与行业标准、前沿技术及机构能力框架深度对接。"}},
 {id:"03",image:"/gallery/WhatsApp Image 2025-10-29 at 16.44.58 (1).jpeg",title:{en:"Facilitator AI Training for Educators by Ministry of Primary and Secondary Education",zh:"印度尼西亚基础和中等教育部“教师人工智能培训”引导师"},description:{en:"Facilitated national-level Coding and Artificial Intelligence (Koding KA) workshops organized by the Ministry of Primary and Secondary Education (Kemendikdasmen) to upskill teachers across Indonesia.",zh:"主讲由印度尼西亚基础和中等教育部（Kemendikdasmen）组织的国家级“编程与人工智能（Koding KA）”工作坊，赋能全印尼教师提升专业教学技能。"}},
 {id:"04",image:"/gallery/036baa18-fe1b-4cd8-8196-2ddad14269b0.JPG",title:{en:"Facilitator AI Training for Educators by Ministry of Primary and Secondary Education",zh:"印度尼西亚基础和中等教育部“教师人工智能培训”引导师"},description:{en:"Facilitated national-level Coding and Artificial Intelligence (Koding KA) workshops organized by the Ministry of Primary and Secondary Education (Kemendikdasmen) to upskill teachers across Indonesia.",zh:"主讲由印度尼西亚基础和中等教育部（Kemendikdasmen）组织的国家级“编程与人工智能（Koding KA）”工作坊，赋能全印尼教师提升专业教学技能。"}},
 {id:"05",image:"/gallery/WhatsApp Image 2025-10-29 at 16.49.19.jpeg",title:{en:"Speaker AI Training for Educators",zh:"主讲嘉宾：面向教育工作者的人工智能培训"},description:{en:"Guided educators in designing AI-assisted lesson plans, interactive learning materials, and classroom assessments to improve teaching efficiency.",zh:"指导教育工作者设计人工智能辅助教案、交互式学习材料及课堂评估方案，以提升教学效率。"}},
//  {id:"06",image:"/gallery/882e690e-2f8c-4f2c-a06d-5573beb8ecbd.JPG",title:{en:"Collected moment 06",zh:"收藏瞬间 06"},description:{en:"A moment from the gallery collection.",zh:"相册收藏中的一个瞬间。"}},
 {id:"07",image:"/gallery/WhatsApp Image 2025-10-29 at 16.19.10 (1).jpeg",title:{en:"Curriculum Alignment",zh:"课程体系衔接"},description:{en:"Led curriculum synchronization initiatives to align academic learning modules with industry standards, emerging technologies, and institutional competency frameworks.",zh:"牵头推进课程同步衔接，将学术教学模块与行业标准、前沿技术及机构能力框架深度对接。"}},
 {id:"08",image:"/gallery/DSC04720.JPG",title:{en:"Product Specialist & Presenter Industry Learning Technology",zh:"产品专员兼宣讲师 — 行业学习技术"},description:{en:"Presented industry-aligned educational technology (EdTech) products and learning solutions to schools, educators, and institutional stakeholders, demonstrating practical workflows for digital skill adoption.",zh:"向学校、教育工作者及机构利益相关方展示与行业接轨的教育科技（EdTech）产品与学习解决方案，并演示数字化技能落地的实操工作流程。"}},
 {id:"09",image:"/gallery/DSC04898.JPG",title:{en:"Product Specialist & Presenter Industry Learning Technology",zh:"产品专员兼宣讲师 — 行业学习技术"},description:{en:"Presented industry-aligned educational technology (EdTech) products and learning solutions to schools, educators, and institutional stakeholders, demonstrating practical workflows for digital skill adoption.",zh:"向学校、教育工作者及机构利益相关方展示与行业接轨的教育科技（EdTech）产品与学习解决方案，并演示数字化技能落地的实操工作流程。"}},
//  {id:"10",image:"/gallery/WhatsApp Image 2026-06-22 at 2.52.00 PM (8).jpeg",title:{en:"Collected moment 10",zh:"收藏瞬间 10"},description:{en:"A moment from the gallery collection.",zh:"相册收藏中的一个瞬间。"}},
 {id:"11",image:"/gallery/92429803-ff16-4f4b-9740-808e9a5d96bc.JPG",title:{en:"Programming Teacher Upskilling in Industry",zh:"编程师资行业技能进阶"},description:{en:"Trained and upskilled programming teachers on industry-standard software development practices, modern tech stacks, and applied coding workflows to bridge classroom instruction with real-world industry demands.",zh:"围绕行业标准软件开发实践、现代技术栈及应用型编程工作流，对编程教师开展系统培训与技能提升，推动课堂教学与企业实际需求有效接轨。"}},
 {id:"12",image:"/gallery/DSC04893.JPG",title:{en:"Product Specialist & Presenter Industry Learning Technology",zh:"产品专员兼宣讲师 — 行业学习技术"},description:{en:"Presented industry-aligned educational technology (EdTech) products and learning solutions to schools, educators, and institutional stakeholders, demonstrating practical workflows for digital skill adoption.",zh:"向学校、教育工作者及机构利益相关方展示与行业接轨的教育科技（EdTech）产品与学习解决方案，并演示数字化技能落地的实操工作流程。"}},
 {id:"13",image:"/gallery/WhatsApp Image 2026-06-17 at 10.03.43 PM.jpeg",title:{en:"Facilitator AI Training for Educators by Ministry of Primary and Secondary Education",zh:"印度尼西亚基础和中等教育部“教师人工智能培训”引导师"},description:{en:"Facilitated national-level Coding and Artificial Intelligence (Koding KA) workshops organized by the Ministry of Primary and Secondary Education (Kemendikdasmen) to upskill teachers across Indonesia.",zh:"主讲由印度尼西亚基础和中等教育部（Kemendikdasmen）组织的国家级“编程与人工智能（Koding KA）”工作坊，赋能全印尼教师提升专业教学技能。"}},
 {id:"14",image:"/gallery/DSC05164 (1).JPG",title:{en:"Dedicated Mentor Industry Internship Program",zh:"企业实习项目专职导师"},description:{en:"Served as a dedicated mentor for guiding technical onboarding, project execution, and professional skill development to ensure successful industry deliverable completion.",zh:"担任带教导师，统筹负责实习生的技术入职引导、实战项目推进及职业素养培养，保障行业级项目顺利交付。"}},
 {id:"15",image:"/gallery/Screenshot 2024-09-20 130330.png",title:{en:"Dedicated Mentor National Independent Study Program (MSIB)",zh:"专属导师 — 印度尼西亚国家级“独立学习项目”（MSIB）"},description:{en:"Mentored university cohorts under Kemendikbud’s national Studi Independen (MSIB) program, providing technical coaching, code reviews, and capstone project guidance to prepare learners for tech industry roles.",zh:"带领国家级“独立学习项目”（MSIB）高校学员批次，开展技术专项辅导、代码评审（Code Review）与综合实战项目指导，培养学员具备科技企业岗位胜任力。"}}
];

// Add your own recommendations and destinations here; empty URLs are shown as placeholders.
export const watchLinks = [
 {title:{en:"Puhua High School’s ‘Sea Side Co’ Beach-Cleaning Robot Wins 2nd Place and Favorite Award in National Business Competition",zh:"普华高中“Sea Side Co”海滩清洁机器人项目荣获全国商业竞赛亚军及最受欢迎奖"},description:{en:"Mr Sindhu mentored upper secondary student teams at Puhua School in developing the 'Sea Side Co' beach-cleaning robot prototype, leading them to win 2nd Place and Favorite Winner at a national-level business competition.",zh:"Sindhu 老师指导普华学校高中学生团队研发“Sea Side Co”海滩清洁机器人原型，带领团队在全国商业竞赛中斩获亚军及最受欢迎奖。"},url:"https://serayunews.com/robot-pembersih-pantai-sea-side-co-sma-puhua-raih-juara-ii-dan-favorit-lomba-bisnis-tingkat-nasional",type:{en:"Competition coach",zh:"竞赛教练"}},
 {title:{en:"A Stacking Ensemble Learning Framework for Network Intrusion Detection Using XGBoost, LightGBM, CatBoost, and AdaBoost with Random Forest Meta Model",zh:"融合 XGBoost、LightGBM、CatBoost 与 AdaBoost 及随机森林元模型的网络入侵检测堆叠集成框架"},description:{en:"2026 International Conference on Communication Networks and Machine Learning (CNML)",zh:"2026年通信网络与机器学习国际会议（CNML 2026）"},url:"https://doi.org/10.1109/CNML68938.2026.11452388",type:{en:"Research Conference",zh:"学术会议"}},
//  {title:{en:"A neural network playground",zh:"神经网络实验场"},description:{en:"Experiment with a neural network in your browser and see how its behavior changes.",zh:"直接在浏览器中实验，观察神经网络行为的变化。"},url:"https://playground.tensorflow.org/",type:{en:"Explore · TensorFlow",zh:"探索 · TensorFlow"}}
];
