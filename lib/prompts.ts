export interface PromptConfig {
  recipientType: string;
  roleType: string;
  messageType: string;
  tone: string;
  targetBio: string;
  myResume: string;
  jobDescription?: string;
  extraContext?: string;
}

const getRecipientContext = (type: string): string => {
  const contexts: Record<string, string> = {
    hr: `They are an HR professional / recruiter. They evaluate candidates daily and have zero time for generic outreach. Key things that impress HR: clear role fit, specific skills matching their JD, cultural alignment signals, and professional but energetic tone. Don't oversell — be precise. They want to know: Can this person do the job? Are they serious? Will they reflect well on me if I refer them?`,
    senior: `They are a college senior or peer-level engineer. They're in a similar stage of career. Be more casual and relatable — mention shared college experiences, CGPA pressure, placement season energy if applicable. Ask about their experience genuinely. Peer outreach should feel like a conversation, not a pitch.`,
    employee: `They are a company employee (individual contributor or mid-level engineer). They can refer you through their company's referral program. Key insight: referring someone usually gets them a referral bonus ($1k-5k at most companies), so you can subtly frame it as mutually beneficial. Show you'd make them look good.`,
    hiring_manager: `They are a hiring manager or tech lead. They feel the pain of hiring directly — bad hires waste their time. They want someone who can hit the ground running. Show technical credibility fast. Reference their specific tech challenges. Ask smart, insightful questions about the role.`,
    founder: `They are a founder or CTO. They think in terms of impact and speed. Skip pleasantries. Show what you can ship, what problems you've solved, and why their company's mission resonates. Be direct and ambitious.`,
    alumni: `They are an alumni from your college or a mutual institution. Use the shared connection warmly — it's your most powerful asset. Reference college, batch year, shared professors or clubs if possible. Alumni almost always help fellow alumni — you just need to ask well.`,
  };
  return contexts[type] || contexts.employee;
};

const getRoleContext = (role: string): string => {
  const contexts: Record<string, string> = {
    ai_ml: `AI/ML Engineer role — emphasize: LangChain/LangGraph, vector databases, model fine-tuning, RAG architectures, PyTorch/TensorFlow, MLOps, agent frameworks, multi-agent systems. Show understanding of model deployment challenges.`,
    genai: `Generative AI / LLM role — emphasize: prompt engineering, LLM fine-tuning (LoRA/QLoRA), RAG systems, tool-calling agents, multi-modal models, LangChain/LlamaIndex, OpenAI/Anthropic/Gemini APIs, production LLM challenges.`,
    backend: `Backend Developer role — emphasize: system design, scalability, API design (REST/GraphQL), databases (SQL/NoSQL), Node.js/Python/Go, microservices, message queues (Kafka/RabbitMQ), Docker/Kubernetes, AWS/GCP.`,
    frontend: `Frontend Developer role — emphasize: React/Vue/Angular, TypeScript, performance optimization, component architecture, accessibility, UI/UX sensibility, state management, web vitals, design systems.`,
    fullstack: `Full Stack Engineer role — emphasize: end-to-end ownership, MERN/MEAN stack, API integration, database design, deployment pipelines, ability to work across layers, product thinking.`,
    swe: `Software Engineer role (general) — emphasize: DSA fundamentals, system design, clean code, debugging, collaborative coding, adaptability across stacks, ownership mentality.`,
    devops: `DevOps / Platform Engineer role — emphasize: CI/CD pipelines, Infrastructure as Code (Terraform/CDK), Kubernetes, Docker, monitoring (Datadog/Grafana), cloud architecture, SRE practices.`,
    data: `Data Engineer role — emphasize: ETL pipelines, Spark/dbt, data warehousing (Snowflake/BigQuery), Airflow, Python, SQL, real-time streaming, data quality.`,
  };
  return contexts[role] || contexts.swe;
};

const getTypeInstruction = (type: string): string => {
  const instructions: Record<string, string> = {
    linkedin_dm: `Write a LinkedIn DM. STRICT RULES:
- Under 200 words (ideal: 120-160 words)
- No subject line
- Start with a SPECIFIC observation about them or their company — not "I came across your profile"
- Short paragraphs (2-3 sentences max each)
- Natural, conversational line breaks
- One clear CTA at the end (question or small ask)
- Must feel handwritten, not templated`,
    cold_email: `Write a cold email. FORMAT EXACTLY:
SUBJECT: [Subject line — under 9 words, create curiosity or signal relevance. Do NOT use "Following up" or "Quick question"]

[Email body]

RULES:
- 5-7 short paragraphs, each 1-3 sentences
- First sentence = hook (specific observation, not generic opener)
- 2nd paragraph: one-line on who you are + why relevant
- 3rd paragraph: proof of competence (specific project/metric)
- 4th paragraph: bridge to their company/role
- Final paragraph: single, clear, low-friction CTA`,
    whatsapp: `Write a WhatsApp message. RULES:
- Under 120 words — WhatsApp is casual, not formal
- No subject line, no "Dear [Name]"
- Conversational, warm tone
- Use short sentences and natural breaks
- Emojis are acceptable (1-2 max)
- Must end with a direct, easy-to-reply question
- Reference how you got their contact (mutual friend, LinkedIn, etc.)`,
    followup: `Write a follow-up message (they didn't reply to first outreach). STRICT RULES:
- 3-4 sentences MAXIMUM
- Do NOT say "just following up", "bumping this", "I understand you're busy"
- Add a NEW angle, insight, or value — not just a reminder
- Can be slightly bolder or wittier than first message
- End with the same or a different CTA
- Make it feel like a new message, not a nudge`,
    referral_ask: `Write a direct referral request message. RULES:
- Under 180 words
- Be upfront and respectful — they know what you want, don't bury it
- Explain: the specific role, why you're a strong fit (1-2 proof points), and exactly what they'd need to do (submit referral link, just forward your resume, etc.)
- Offer to make it as easy as possible (send resume, write a draft, etc.)
- Frame it as low-effort, high-impact for them (company referral bonuses are real)`,
    connection_req: `Write a LinkedIn connection request note. STRICT RULES:
- Under 300 characters (LinkedIn limit)
- Must be compelling in 1-2 sentences
- Reference something specific about them
- Make clear why you want to connect
- No begging, no "I'd love to learn from you"
- Must feel like a message a peer would send`,
  };
  return instructions[type] || instructions.linkedin_dm;
};

const getToneInstruction = (tone: string): string => {
  const tones: Record<string, string> = {
    confident: `TONE: Confident and direct. Peer-level — not submissive, not arrogant. The voice of someone who knows their worth and has proof to back it. No hedging language ("I think maybe", "I was wondering if perhaps"). Assertive CTAs.`,
    peer: `TONE: Engineer-to-engineer respect. Both people are technical. Reference shared technical struggles, interesting problems, the craft of building. Sounds like two engineers comparing notes, not a job seeker pitching to a gatekeeper.`,
    warm: `TONE: Warm and genuinely curious. Human first, professional second. Shows real interest in their journey and work — not just what they can do for you. Conversational, personable, genuine.`,
    brief: `TONE: Ultra brief and punchy. Every single word must justify its existence. No throat-clearing, no pleasantries, no filler. Respect their time ruthlessly. Short sentences. Big ideas.`,
    technical: `TONE: Technically credible. Drop real technical terms naturally (not keyword stuffing). Reference specific architectures, challenges, or tradeoffs in their domain. Signal that you understand their world at depth.`,
    student: `TONE: Student / early career humble confidence. Acknowledge you're earlier in career without being self-deprecating. Show hunger to learn AND what you bring. Honest, eager, respectful of their time and experience.`,
  };
  return tones[tone] || tones.confident;
};

export const buildPrompt = (config: PromptConfig): string => {
  const recipientContext = getRecipientContext(config.recipientType);
  const roleContext = getRoleContext(config.roleType);
  const typeInstruction = getTypeInstruction(config.messageType);
  const toneInstruction = getToneInstruction(config.tone);

  const hasJD = config.jobDescription && config.jobDescription.trim().length > 20;

  const jdSection = hasJD
    ? `═══ JOB DESCRIPTION ═══\n${config.jobDescription}\n`
    : 'No job description provided — write for general networking/referral.';

  const extraSection = config.extraContext?.trim()
    ? `═══ EXTRA INSTRUCTIONS FROM USER (HIGH PRIORITY — follow these precisely, they override tone/length defaults) ═══\n${config.extraContext}\n`
    : '';

  const additionalTask = hasJD
    ? `═══ ADDITIONAL TASK ═══\nAfter the main message, also write a compelling "What interests you about working for this company?" answer (4-6 sentences). Specific to the company and role from the JD — not generic. Reference their actual product, mission, or tech stack. Mark it with: ---COMPANY_INTEREST_ANSWER---`
    : '';

  const ciFormat = hasJD
    ? '---COMPANY_INTEREST_ANSWER---\n[Write the company interest answer here]\n'
    : '';

  return `You are a world-class career coach and cold outreach copywriter. You specialize in helping software engineers land interviews through outreach that feels genuinely human, specific, and worth responding to. You have helped thousands of engineers get referrals and interviews at FAANG, startups, and top product companies.

═══ THEIR PROFILE ═══
${config.targetBio}

═══ RECIPIENT CONTEXT ═══
${recipientContext}

═══ MY BACKGROUND / RESUME ═══
${config.myResume}

${jdSection}

═══ TARGET ROLE DOMAIN ═══
${roleContext}

${extraSection}
═══ TASK ═══
${typeInstruction}

${toneInstruction}

═══ ABSOLUTE RULES — NEVER BREAK THESE ═══
1. SPECIFIC HOOK: First line must reference something concrete from THEIR profile — their role, company, specific tech they use, a post they wrote, their career path. NOT: "I came across your profile", "Hope this finds you well", "I was impressed by your background"
2. REAL BRIDGE: Find a genuine intersection between MY background and THEIR world — same tech stack, similar problem domain, related project experience. Do not invent connections that do not exist.
3. TINY ASK: Never ask for a job in message 1. Ask for a 15-min call, one question, their perspective on something specific, or a gentle referral nudge.
4. PROOF SIGNAL: Naturally slip in ONE piece of concrete evidence of competence — a specific project, a real metric, a tool you built. Not a resume bullet, woven into conversation.
5. FORBIDDEN PHRASES: "I am passionate about", "I hope this email finds you", "I would love the opportunity to", "Please find attached", "I am reaching out to express my interest", "As per my resume", "I came across your profile and was impressed", "Quick question"
6. NO BEGGING: Do not thank them before they have done anything. Do not say "if you have time" or "I understand you are busy". Confident people do not pre-apologize.
7. ONE CTA: End with exactly one specific, easy-to-answer question or action.
8. FORMAT: Short paragraphs. No bullet points inside the message itself. Whitespace is your friend.

${additionalTask}

═══ OUTPUT FORMAT ═══
[Write the message here]

${ciFormat}---ANALYSIS---
OVERALL_SCORE: [0-100]
PERSONALIZATION_SCORE: [0-100]
HOOK_SCORE: [0-100]
CTA_SCORE: [0-100]
STRENGTH: [One sentence — the single strongest element of this message]
WATCH_OUT: [One sentence — the one thing that could still be improved]
VARIATION_1_LABEL: [3-4 word label for a completely different angle]
VARIATION_1: [A 2-3 sentence alternative opening using a totally different hook]
VARIATION_2_LABEL: [3-4 word label]
VARIATION_2: [Another 2-3 sentence alternative opening — another distinct angle]
---END---`;
};
