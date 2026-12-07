import { resumeData as defaultData } from '../data/resumeData';

/**
 * Generates a concise system prompt from live portfolio data for optional Gemini API calls.
 */
export function buildResumeSystemPrompt(data = defaultData) {
  const awardsText = (data.awardsList || []).map((a) => `- ${a.year}: ${a.title} (${a.org})`).join('\n');
  return `You are "Sharvesh AI", the interactive portfolio assistant for ${data.profile.name}.
Answer concisely, warmly, and strictly using the factual resume data below. Do not invent facts outside this profile.

Profile:
- Name: ${data.profile.name}
- Subtitle: ${data.profile.subtitle}
- Tagline: ${data.profile.tagline}
- Location: ${data.profile.location}
- Email: ${data.profile.email}
- Phone: ${data.profile.phone}
- GitHub: ${data.profile.github}
- LinkedIn: ${data.profile.linkedin}
- Blog: ${data.profile.blog}
- Summary: ${data.profile.summary}

Education:
${(data.education || [])
  .map((e) => `- ${e.degree} at ${e.institution} (${e.period}) | ${e.metric}`)
  .join('\n')}

Internships:
${(data.internships || [])
  .map((i) => `- ${i.role} at ${i.company}, ${i.location} (${i.period}): ${(i.bullets || []).join(' ')}`)
  .join('\n')}

Projects:
${(data.projects || [])
  .map(
    (p) =>
      `- ${p.title} (${p.period}) | Role: ${p.role} | Objective: ${p.objective} | Description: ${p.description} | Outcome: ${p.outcome}`
  )
  .join('\n')}

Skills:
${(data.skillCategories || [])
  .map((c) => `- ${c.title}: ${(c.skills || []).map((s) => s.name).join(', ')}`)
  .join('\n')}

Awards:
${awardsText}`;
}

/**
 * Local deterministic resume-aware response engine powered by live portfolio data.
 */
export function getLocalAssistantReply(userInput, data = defaultData) {
  const normalized = userInput.toLowerCase().trim();
  if (!normalized) {
    return `Please type a question about ${data.profile.name}'s skills, projects, internships, or education!`;
  }

  const handlers = [
    {
      keywords: ['hi', 'hello', 'hey', 'hola', 'namaste', 'good morning', 'good evening', 'who are you'],
      weight: 1,
      reply: () =>
        `Hey there! I'm **Sharvesh AI**, ${data.profile.name}'s portfolio assistant. Ask me about his **projects**, **awards**, **internships**, **skills**, or **how to get in touch**!`,
    },
    {
      keywords: ['award', 'achievement', 'honor', 'best outgoing', 'best project', 'iip', 'book', 'published', 'distinction'],
      weight: 3,
      reply: () =>
        `Key awards and recognition:\n${(data.awardsList || [])
          .map((a) => `• **${a.title}** (${a.year}) — ${a.org}`)
          .join('\n')}`,
    },
    {
      keywords: ['sattam', 'legal', 'android', 'login'],
      weight: 4,
      reply: () => {
        const p = (data.projects || []).find((item) => item.id === 'sattam-ai') || data.projects?.[0];
        if (!p) return 'Project details are available in the Projects section.';
        return `**${p.title}** (${p.period})\n• **Objective:** ${p.objective}\n• **Role:** ${p.role}\n• **Description:** ${p.description}\n• **Outcome:** ${p.outcome}`;
      },
    },
    {
      keywords: ['robot', 'autonomous', 'delivery', 'little indian', 'last mile', 'hardware'],
      weight: 4,
      reply: () => {
        const p = (data.projects || []).find((item) => item.id === 'delivery-robot');
        if (!p) return 'Robotics project details are listed under Projects.';
        return `**${p.title}** (${p.period})\n• **Objective:** ${p.objective}\n• **Role:** ${p.role}\n• **Outcome:** ${p.outcome}`;
      },
    },
    {
      keywords: ['portal', 'internship portal', 'internship website'],
      weight: 4,
      reply: () => {
        const p = (data.projects || []).find((item) => item.id === 'internship-portal');
        if (!p) return 'Portal project details are listed under Projects.';
        return `**${p.title}** (${p.period})\n• **Objective:** ${p.objective}\n• **Role:** ${p.role}\n• **Outcome:** ${p.outcome}`;
      },
    },
    {
      keywords: ['project', 'projects', 'build', 'built', 'portfolio', 'work'],
      weight: 2,
      reply: () =>
        `${data.profile.name} has built ${(data.projects || []).length} featured projects:\n${(data.projects || [])
          .map((p, idx) => `${idx + 1}. **${p.title}** (${p.period}) — ${p.outcome}`)
          .join('\n')}`,
    },
    {
      keywords: ['internship', 'internships', 'experience', 'embuzz', 'bluekode', 'leadpro', 'company'],
      weight: 3,
      reply: () =>
        `Completed **${(data.internships || []).length} internships**:\n${(data.internships || [])
          .map((i) => `• **${i.role} @ ${i.company}** (${i.period}): ${(i.bullets || [])[0] || ''}`)
          .join('\n')}`,
    },
    {
      keywords: ['embedded', 'atmega', 'atmega16', 'microcontroller', 'gpio', 'avr', 'c programming'],
      weight: 3,
      reply: () =>
        `In **Embedded Systems**, ${data.profile.name} works with **Embedded C** and **ATmega16 Microcontroller Interfacing** (GPIO interfacing, hardware testing, and autonomous robot integration).`,
    },
    {
      keywords: ['skill', 'skills', 'tech', 'stack', 'react', 'javascript', 'python', 'java', 'html', 'css', 'git'],
      weight: 2,
      reply: () =>
        `Technical & soft skill stack:\n${(data.skillCategories || [])
          .map((c) => `• **${c.title}:** ${(c.skills || []).map((s) => s.name).join(', ')}`)
          .join('\n')}`,
    },
    {
      keywords: ['education', 'college', 'degree', 'psg', 'diploma', 'cgpa', 'school', 'erode', '12th', 'cse'],
      weight: 3,
      reply: () =>
        `Educational background:\n${(data.education || [])
          .map((e) => `• **${e.degree}** — ${e.institution} (${e.period}) | **${e.metric}**`)
          .join('\n')}`,
    },
    {
      keywords: ['club', 'clubs', 'volunteer', 'secretary', 'tamil mandram', 'association', 'leadership'],
      weight: 3,
      reply: () =>
        `Leadership & club involvement:\n${(data.leadershipRoles || [])
          .map((r) => `• **${r.role}** — ${r.org} (${r.institution}, ${r.period})`)
          .join('\n')}`,
    },
    {
      keywords: ['contact', 'email', 'phone', 'call', 'reach', 'hire', 'github', 'linkedin', 'blog', 'location'],
      weight: 3,
      reply: () =>
        `Contact **${data.profile.name}**:\n• **Email:** ${data.profile.email}\n• **Phone:** ${data.profile.phone}\n• **Location:** ${data.profile.location}\n• **GitHub:** ${data.profile.github}\n• **LinkedIn:** ${data.profile.linkedin}\n• **Blog:** ${data.profile.blog}`,
    },
    {
      keywords: ['about', 'summary', 'who is', 'tell me about', 'sharvesh', 'profile'],
      weight: 1,
      reply: () =>
        `**${data.profile.name}** — ${data.profile.subtitle}.\n${data.profile.summary}`,
    },
  ];

  let bestHandler = null;
  let bestScore = 0;

  for (const handler of handlers) {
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

  return `I'm trained on ${data.profile.name}'s portfolio! Try asking about:\n• **"What awards has Sharvesh won?"**\n• **"Tell me about Sattam AI or the Delivery Robot"**\n• **"What internships did he complete?"**\n• **"What are his React & Embedded skills?"**\n• **"How can I contact Sharvesh?"**`;
}

/**
 * Optional live Gemini API call using live portfolio data.
 */
export async function getGeminiAssistantReply(userInput, history, apiKey, data = defaultData) {
  const systemPrompt = buildResumeSystemPrompt(data);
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

  const json = await response.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Empty response from Gemini API');
  }
  return text;
}
