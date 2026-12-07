import { resumeData } from '../data/resumeData';

/**
 * Generates a concise system prompt from resumeData for optional live Gemini API calls.
 */
export function buildResumeSystemPrompt() {
  return `You are "Sharvesh AI", the interactive portfolio assistant for K Sharvesh.
Answer concisely, warmly, and strictly using the factual resume data below. Do not invent facts outside this profile.

Profile:
- Name: ${resumeData.profile.name}
- Tagline: ${resumeData.profile.tagline}
- Location: ${resumeData.profile.location}
- Email: ${resumeData.profile.email}
- Phone: ${resumeData.profile.phone}
- GitHub: ${resumeData.profile.githubLabel}
- LinkedIn: ${resumeData.profile.linkedinLabel}
- Blog: ${resumeData.profile.blogLabel}
- Summary: ${resumeData.profile.summary}

Education:
${resumeData.education
  .map(
    (e) =>
      `- ${e.degree} at ${e.institution} (${e.period}) | ${e.metric} | Highlights: ${e.highlights.join('; ')}`
  )
  .join('\n')}

Internships:
${resumeData.internships
  .map(
    (i) =>
      `- ${i.role} at ${i.company}, ${i.location} (${i.period}): ${i.bullets.join(' ')}`
  )
  .join('\n')}

Projects:
${resumeData.projects
  .map(
    (p) =>
      `- ${p.title} (${p.period}) | Role: ${p.role} | Objective: ${p.objective} | Description: ${p.description} | Outcome: ${p.outcome}`
  )
  .join('\n')}

Skills:
${resumeData.skillCategories
  .map((c) => `- ${c.title}: ${c.skills.map((s) => s.name).join(', ')}`)
  .join('\n')}

Awards:
${resumeData.awards.map((a) => `- ${a}`).join('\n')}`;
}

const TOPIC_HANDLERS = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'hola', 'namaste', 'good morning', 'good evening', 'who are you'],
    weight: 1,
    reply: () =>
      `Hey there! I'm **Sharvesh AI**, K Sharvesh's portfolio assistant. Ask me about his **projects** (like *Sattam AI* or the *Autonomous Delivery Robot*), **95.2% IT Diploma & awards**, **React JS & Embedded C internships**, or **how to get in touch**!`,
  },
  {
    id: 'awards',
    keywords: ['award', 'achievement', 'honor', 'best outgoing', 'best project', 'iip', 'book', 'published', 'distinction'],
    weight: 3,
    reply: () =>
      `K Sharvesh has earned standout recognition during his academic journey:\n• **Best Outgoing Student of Department** — PSG Polytechnic College\n• **Best Final Year Project of Department** — *Autonomous Delivery Robot (Little Indian The Last Mile)*\n• **Published in IIP Book Series** — for the Autonomous Delivery Robot project\n• **First Class with Distinction (95.2%)** — Diploma in Information Technology`,
  },
  {
    id: 'sattam',
    keywords: ['sattam', 'legal', 'android', 'login'],
    weight: 4,
    reply: () =>
      `**Sattam AI - Android Application** (01/2026 – 04/2026)\n• **Objective:** Create an AI-based legal assistance application.\n• **Sharvesh's Role:** Login Page & Documentation — designed the login interface and contributed to technical documentation.\n• **Outcome:** Strengthened Android UI design and documentation skills.`,
  },
  {
    id: 'robot',
    keywords: ['robot', 'autonomous', 'delivery', 'little indian', 'last mile', 'hardware'],
    weight: 4,
    reply: () =>
      `**Autonomous Delivery Robot — Little Indian The Last Mile** (07/2023 – 04/2024)\n• **Objective:** Develop an autonomous robot for efficient last-mile delivery.\n• **Role:** Hardware Integration & Documentation — integrated hardware components for autonomous navigation and documented the workflow.\n• **Outcome:** Won **Best Project of the Department** and was **published in the IIP Book Series**!`,
  },
  {
    id: 'portal',
    keywords: ['portal', 'internship portal', 'internship website'],
    weight: 4,
    reply: () =>
      `**Internship Portal Website** (07/2025 – 11/2025)\n• **Objective:** Simplify internship application and management processes.\n• **Role:** Web Design & Documentation — developed frontend pages and maintained project documentation.\n• **Outcome:** Deepened responsive web development expertise.`,
  },
  {
    id: 'projects',
    keywords: ['project', 'projects', 'build', 'built', 'portfolio', 'work'],
    weight: 2,
    reply: () =>
      `Sharvesh has built 3 key projects spanning AI, web, and robotics:\n1. **Sattam AI - Android Application** (01/2026 – 04/2026) — AI legal assistance app (Login UI & Documentation).\n2. **Internship Portal Website** (07/2025 – 11/2025) — Streamlined internship applications (Web Design & Documentation).\n3. **Autonomous Delivery Robot — Little Indian The Last Mile** (07/2023 – 04/2024) — Award-winning robot published in the **IIP Book Series**.`,
  },
  {
    id: 'internships',
    keywords: ['internship', 'internships', 'experience', 'embuzz', 'bluekode', 'leadpro', 'company', 'work experience'],
    weight: 3,
    reply: () =>
      `Sharvesh has completed **3 internships** in Coimbatore:\n• **React JS Developer @ Bluekode Academy** (06/2024 – 08/2024): Built React JS frontend UI components and improved responsive design.\n• **Web Developer @ LeadPro Info Tech** (06/2024 – 08/2024): Built webpages using HTML, CSS, and JavaScript and honed debugging.\n• **Embedded Engineer @ Embuzz Technologies Pvt. Ltd.** (05/2023 – 06/2023): Embedded C for GPIO interfacing, ATmega16 fundamentals, and hardware testing.`,
  },
  {
    id: 'embedded',
    keywords: ['embedded', 'atmega', 'atmega16', 'microcontroller', 'gpio', 'avr', 'iot', 'c programming'],
    weight: 3,
    reply: () =>
      `In **Embedded Systems**, Sharvesh specializes in **Embedded C** and **ATmega16 Microcontroller Interfacing** (including GPIO interfacing and hardware testing from his internship at Embuzz Technologies), which also powered his award-winning Autonomous Delivery Robot.`,
  },
  {
    id: 'skills',
    keywords: ['skill', 'skills', 'tech', 'stack', 'react', 'javascript', 'python', 'java', 'html', 'css', 'git'],
    weight: 2,
    reply: () =>
      `Here is Sharvesh's technical & soft skill stack:\n• **Web Development:** React JS, JavaScript, HTML, CSS, Git & GitHub\n• **Programming:** Python, C, Java\n• **Embedded Systems:** Embedded C, Microcontroller Interfacing (ATmega16)\n• **Soft Skills:** Problem Solving, Documentation, Team Collaboration, Communication, Time Management`,
  },
  {
    id: 'education',
    keywords: ['education', 'college', 'degree', 'psg', 'diploma', 'cgpa', 'school', 'erode', '12th', 'b.e', 'be', 'cse'],
    weight: 3,
    reply: () =>
      `Sharvesh's educational background:\n• **B.E. in CSE** — PSG College of Technology, Coimbatore (06/2024 – Present) | **CGPA: 6.31**\n• **Diploma in Information Technology** — PSG Polytechnic College, Coimbatore (06/2022 – 04/2024) | **95.2% (First Class with Distinction)**\n• **12th (Computer Science)** — Bharathi Vidya Bhavan Higher Secondary School, Erode (05/2021 – 04/2022) | **69%**`,
  },
  {
    id: 'clubs',
    keywords: ['club', 'clubs', 'volunteer', 'secretary', 'tamil mandram', 'association', 'extracurricular', 'leadership'],
    weight: 3,
    reply: () =>
      `Sharvesh is actively involved in student leadership & clubs:\n• **PSG College of Technology:** Volunteer at **Tamil Mandram Club** & **CSE Association**.\n• **PSG Polytechnic College:** **Secretary** of **Tamil Mandram Club** and **Program Executive** of the **IT Association**.`,
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'phone', 'call', 'reach', 'hire', 'github', 'linkedin', 'blog', 'blogspot', 'location', 'coimbatore'],
    weight: 3,
    reply: () =>
      `You can reach **K Sharvesh** directly:\n• **Email:** ${resumeData.profile.email}\n• **Phone:** ${resumeData.profile.phone}\n• **Location:** Coimbatore, India\n• **GitHub:** ${resumeData.profile.githubLabel}\n• **LinkedIn:** ${resumeData.profile.linkedinLabel}\n• **Blog:** ${resumeData.profile.blogLabel}`,
  },
  {
    id: 'summary',
    keywords: ['about', 'summary', 'who is', 'tell me about', 'sharvesh', 'profile', 'content creator'],
    weight: 1,
    reply: () =>
      `**K Sharvesh** is a **Passionate Problem Solver & Content Creator** based in Coimbatore. He is an **IT Diploma graduate (95.2%)** and **Best Outgoing Student Award** recipient, currently pursuing his **B.E. in CSE at PSG College of Technology**. He bridges **React JS web development** with **Embedded Systems (C, ATmega16)**.`,
  },
];

/**
 * Local deterministic resume-aware response engine.
 */
export function getLocalAssistantReply(userInput) {
  const normalized = userInput.toLowerCase().trim();
  if (!normalized) {
    return 'Please type a question about K Sharvesh’s skills, projects, internships, or education!';
  }

  let bestHandler = null;
  let bestScore = 0;

  for (const handler of TOPIC_HANDLERS) {
    let score = 0;
    for (const kw of handler.keywords) {
      if (normalized.includes(kw)) {
        score += handler.weight + (kw.includes(' ') ? 1.5 : 0);
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestHandler = handler;
    }
  }

  if (bestHandler && bestScore > 0) {
    return bestHandler.reply();
  }

  return `I'm trained on K Sharvesh's resume! Try asking about:\n• **"What awards has Sharvesh won?"**\n• **"Tell me about Sattam AI or the Delivery Robot"**\n• **"What internships did he complete?"**\n• **"What are his React & Embedded skills?"**\n• **"How can I contact Sharvesh?"**`;
}

/**
 * Optional live Gemini API call if user supplies their own API key in chat settings.
 */
export async function getGeminiAssistantReply(userInput, history, apiKey) {
  const systemPrompt = buildResumeSystemPrompt();
  const contents = [
    ...history.slice(-6).map((msg) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    })),
    { role: 'user', parts: [{ text: userInput }] },
  ];

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 350 },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`API returned ${response.status}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Empty response from Gemini API');
  }
  return text;
}
