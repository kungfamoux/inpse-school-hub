import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, X, Send, Bot, User, Phone, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { SCHOOL, formatList } from "@/data/schoolInfo";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface Suggestion {
  label: string;
  value?: string;          // text sent when clicked (defaults to label)
  action?: "callback";     // special action instead of sending text
}

interface Intent {
  id: string;
  keywords: string[];
  response: string;        // supports [label](/path) links and \n line breaks
  suggestions?: Suggestion[];
}

// ---------------------------------------------------------------------------
// Knowledge base — every answer is built from SCHOOL so it stays accurate
// ---------------------------------------------------------------------------

const contactLine = `You can reach us at:\n📞 ${SCHOOL.phones.join(" or ")}\n✉️ ${SCHOOL.emails[0]}\n📍 ${SCHOOL.address}\n\nVisit our [Contact Us](/contact) page to send us a message or see the map.`;

const intents: Intent[] = [
  {
    id: "greeting",
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "greetings"],
    response:
      `Hello! Welcome to ${SCHOOL.shortName}. I'm the school assistant — I can help with admissions, fees, school hours, academics, activities, events, and contact details.\n\nWhat would you like to know?`,
    suggestions: [
      { label: "Admissions help", value: "What are the admission requirements?" },
      { label: "Fees & payment", value: "What are the school fees?" },
      { label: "School hours", value: "What are your opening hours?" },
    ],
  },
  {
    id: "thanks",
    keywords: ["thank", "thanks", "thank you", "appreciate", "goodbye", "bye", "see you"],
    response:
      "You're welcome! If you have any more questions about admissions, fees, academics, or anything else at INPSE, just ask. We're always happy to help.",
    suggestions: [
      { label: "Ask something else", value: "What can you help me with?" },
    ],
  },
  {
    id: "help",
    keywords: ["help", "assist", "support", "what can you do", "what do you do", "options", "menu", "features"],
    response:
      "I can help you with:\n\n• Admissions — requirements, process, ages, how to apply\n• Fees — payment methods, installments, sibling discounts\n• Contact — phone, email, address, opening hours\n• Academics — subjects, curriculum, assessments\n• Activities & facilities — sports, clubs, STEM lab, library\n• Calendar — term dates, PTA meetings, exams, events\n\nJust type your question, or tap one of the suggestions below.",
  },
  {
    id: "callback",
    keywords: [
      "callback", "call back", "call me", "phone me", "speak to someone", "talk to someone",
      "human", "agent", "staff member", "real person", "complaint", "urgent", "emergency",
    ],
    response:
      "Of course — I can arrange for a member of staff to call you back. Just tap the button below and leave your name, phone number, and preferred time.",
    suggestions: [{ label: "Request a callback", action: "callback" }],
  },
  {
    id: "admission",
    keywords: [
      "admission", "admissions", "admit", "enroll", "enrol", "register", "registration",
      "apply", "application", "join the school", "school visit", "visit the school",
      "requirement", "requirements", "need to bring", "documents", "document",
      "how to apply", "eligibility", "what age", "which class", "age requirement",
      "age group", "nursery or primary",
    ],
    response:
      `Here's how admissions work at ${SCHOOL.shortName}:\n\n**Ages**\n${SCHOOL.admissions.ages}\n\n**Requirements**\n${formatList(SCHOOL.admissions.requirements)}\n\n**Process**\n${formatList(SCHOOL.admissions.process)}\n\n⏱️ ${SCHOOL.admissions.timeline}\n\n${SCHOOL.admissions.howToApply}`,
    suggestions: [
      { label: "What are the fees?", value: "What are the school fees?" },
      { label: "School hours", value: "What are your opening hours?" },
      { label: "Request a callback", action: "callback" },
    ],
  },
  {
    id: "fees",
    keywords: [
      "fee", "fees", "payment", "pay", "cost", "price", "tuition", "charge", "charges",
      "installment", "installments", "discount", "sibling", "afford", "expensive",
      "cheap", "how much", "school fees", "acceptance fee",
    ],
    response:
      `Here's what I can tell you about fees at ${SCHOOL.shortName}:\n\n💳 **Payment methods**\n${formatList(SCHOOL.fees.paymentMethods)}\n\n📅 **Installments**\n${SCHOOL.fees.installments}\n\n👨‍👩‍👧 **Sibling discounts**\n${SCHOOL.fees.siblingDiscounts}\n\nℹ️ ${SCHOOL.fees.overview}\n\n${SCHOOL.fees.financeContact}`,
    suggestions: [
      { label: "Admission requirements", value: "What are the admission requirements?" },
      { label: "Contact the office", value: "How do I contact the school?" },
    ],
  },
  {
    id: "contact",
    keywords: [
      "contact", "call", "phone", "email", "reach", "speak", "talk", "phone number",
      "location", "where", "address", "place", "find", "map", "direction", "directions",
      "located", "staff", "principal", "office",
    ],
    response: contactLine,
    suggestions: [
      { label: "Opening hours", value: "What are your opening hours?" },
      { label: "Request a callback", action: "callback" },
    ],
  },
  {
    id: "hours",
    keywords: [
      "hour", "hours", "time", "open", "close", "opening", "closing", "when",
      "schedule", "working hours", "school hours", "what time", "office hours",
      "resumption", "resumes",
    ],
    response:
      `Our hours at ${SCHOOL.shortName}:\n\n🕗 ${SCHOOL.hours.weekday}\n🕘 ${SCHOOL.hours.saturday}\n🔒 ${SCHOOL.hours.sunday}\n\nℹ️ ${SCHOOL.hours.note}\n\nFor term dates and events, check our [Newsletter](/news) page.`,
    suggestions: [
      { label: "Upcoming events", value: "What events are coming up?" },
      { label: "Contact the office", value: "How do I contact the school?" },
    ],
  },
  {
    id: "curriculum",
    keywords: [
      "curriculum", "subject", "subjects", "learn", "learning", "teaching", "teach",
      "study", "studies", "lesson", "lessons", "academic", "academics", "course",
      "courses", "syllabus", "class work", "homework",
    ],
    response:
      `Our academic programme at ${SCHOOL.shortName} covers:\n\n${formatList(SCHOOL.academics.curriculum)}\n\n**Our approach**\n${SCHOOL.academics.approach}\n\n**Assessments**\n${SCHOOL.academics.assessments}\n\n**Teachers**\n${SCHOOL.academics.teachers}\n\nSee our [About Us](/about) page for more.`,
    suggestions: [
      { label: "School activities", value: "What activities do students do?" },
      { label: "School calendar", value: "What events are coming up?" },
    ],
  },
  {
    id: "activities",
    keywords: [
      "activity", "activities", "sport", "sports", "club", "clubs", "extra",
      "co-curricular", "extracurricular", "play", "game", "games", "music",
      "dance", "swim", "swimming", "cultural",
    ],
    response:
      `Students at ${SCHOOL.shortName} enjoy a wide range of co-curricular activities:\n\n${formatList(SCHOOL.activities)}\n\nThese help develop well-rounded pupils — academically, socially, and creatively.`,
    suggestions: [
      { label: "View the gallery", value: "Show me photos of the school" },
      { label: "Academics", value: "What subjects do you teach?" },
    ],
  },
  {
    id: "calendar",
    keywords: [
      "calendar", "event", "events", "term", "terms", "holiday", "holidays",
      "break", "pta", "meeting", "meetings", "open day", "exam", "exams",
      "examination", "examinations", "result", "results", "report card",
      "report", "news", "newsletter", "announcement", "announcements",
      "schedule of events", "coming up",
    ],
    response:
      `Here's our current calendar — **${SCHOOL.calendar.term}**:\n\n${formatList(SCHOOL.calendar.events)}\n\n${SCHOOL.calendar.note}\n\nFull details are on our [Newsletter](/news) page.`,
    suggestions: [
      { label: "School hours", value: "What are your opening hours?" },
      { label: "Contact the office", value: "How do I contact the school?" },
    ],
  },
  {
    id: "facilities",
    keywords: [
      "facility", "facilities", "building", "buildings", "classroom", "classrooms",
      "library", "playground", "compound", "environment", "campus", "lab", "labs",
      "stem", "robotics", "science lab", "computer lab", "security", "safe",
      "safety", "guard", "cctv",
    ],
    response:
      `Our facilities at ${SCHOOL.shortName} include:\n\n${formatList(SCHOOL.facilities)}\n\nSee photos of our campus, classrooms, library, and STEM lab on our [Gallery](/gallery) page.`,
    suggestions: [
      { label: "View the gallery", value: "Show me photos of the school" },
      { label: "School activities", value: "What activities do students do?" },
    ],
  },
  {
    id: "about",
    keywords: [
      "about", "who", "what is inpse", "inpse", "history", "story", "mission",
      "vision", "founded", "established", "since", "school", "principals",
    ],
    response:
      `${SCHOOL.name} (${SCHOOL.shortName}) has been providing quality education since ${SCHOOL.established} — over 40 years. Located at ${SCHOOL.address}, we focus on academic excellence, moral values, and holistic child development.\n\nOur mission is to nurture confident, well-rounded students prepared for future success.\n\nLearn more on our [About Us](/about) page.`,
    suggestions: [
      { label: "Academic achievements", value: "What are your achievements?" },
      { label: "School activities", value: "What activities do students do?" },
    ],
  },
  {
    id: "achievements",
    keywords: [
      "achievement", "achievements", "award", "awards", "win", "wins", "won",
      "success", "performance", "olympiad", "man olympiad", "competition",
      "competitions", "proud", "accomplishment",
    ],
    response:
      `Our students consistently excel:\n\n${formatList(SCHOOL.achievements)}\n\nRecent highlights include top positions in the MAN Olympiad Quiz 2024 and the National Rotary Club Competition 2024. See our [Newsletter](/news) page for the latest updates.`,
    suggestions: [
      { label: "Academic programme", value: "What subjects do you teach?" },
      { label: "School calendar", value: "What events are coming up?" },
    ],
  },
  {
    id: "gallery",
    keywords: ["photo", "photos", "picture", "pictures", "gallery", "image", "images", "show me", "see the school"],
    response:
      `Here's a glimpse of life at ${SCHOOL.shortName} — our classrooms, library, STEM lab, campus, and school events.\n\nBrowse all photos on our [Gallery](/gallery) page.`,
    suggestions: [
      { label: "School facilities", value: "What facilities do you have?" },
      { label: "School activities", value: "What activities do students do?" },
    ],
  },
  {
    id: "pta",
    keywords: ["pta", "parent teacher", "parent-teacher", "parents meeting", "parents association"],
    response:
      `PTA (Parent-Teacher Association) keeps parents informed and involved. ${SCHOOL.pta}\n\nDetails are shared in our [Newsletter](/news) and at PTA meetings.`,
    suggestions: [
      { label: "Upcoming events", value: "What events are coming up?" },
      { label: "Contact the office", value: "How do I contact the school?" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Matching engine
// ---------------------------------------------------------------------------

const normalize = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

function scoreIntent(intent: Intent, query: string): number {
  let score = 0;
  for (const raw of intent.keywords) {
    const kw = normalize(raw);
    if (!kw) continue;
    if (query === kw) score += 3;
    else if (query.startsWith(kw)) score += 2;
    else if (query.includes(kw)) score += kw.includes(" ") ? 2 : 1;
  }
  return score;
}

function matchIntent(text: string): Intent | null {
  const query = normalize(text);
  if (!query) return null;
  const wordCount = query.split(" ").length;

  const scored = intents
    .map((intent) => ({ intent, score: scoreIntent(intent, query) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) return null;
  const best = scored[0];
  const second = scored[1]?.score ?? 0;

  // Require either a solid multi-keyword match, or a single-keyword match on
  // a short query (e.g. "fees?", "location"). Ties go to the higher scorer;
  // if two intents tie exactly we still take the first (priority = array order).
  const confident = best.score >= 2 || (best.score >= 1 && wordCount <= 6);
  if (!confident) return null;
  if (best.score === second && best.score < 3) return null; // ambiguous
  return best.intent;
}

// Vague follow-ups ("tell me more", "and the fees?") reuse the last topic.
const FOLLOW_UP_RE =
  /^(more|tell me more|and|what about (that|it|this)|why|how|details?|go on|continue|elaborate|okay|ok|sure|please|yes|no)\b.*$/;

// ---------------------------------------------------------------------------
// Optional LLM fallback (Gemini) — only runs when VITE_GEMINI_API_KEY is set
// ---------------------------------------------------------------------------

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
const GEMINI_MODEL =
  (import.meta.env.VITE_GEMINI_MODEL as string | undefined) || "gemini-2.5-flash";

const LLM_SYSTEM_PROMPT = `You are the friendly website assistant for ${SCHOOL.name} (${SCHOOL.shortName}), a nursery and primary school in Enugu, Nigeria, established in ${SCHOOL.established}.

Answer questions ONLY using the school information provided below. If the answer is not in the data, say you're not sure and suggest contacting the school office at ${SCHOOL.phones[0]} or ${SCHOOL.phones[1]}, or visiting the Contact page.

Rules:
- Keep answers short (under 120 words), warm, and conversational.
- Use simple language and short paragraphs or bullet points.
- Never invent fees, dates, phone numbers, or policies.
- You may mention these pages: /about, /news, /gallery, /contact.

SCHOOL INFORMATION:
${JSON.stringify(SCHOOL, null, 2)}`;

async function askGemini(
  history: { role: "user" | "model"; text: string }[],
  query: string
): Promise<string | null> {
  if (!GEMINI_API_KEY) return null;
  try {
    const contents = [
      ...history.slice(-10).map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      })),
      { role: "user", parts: [{ text: query }] },
    ];
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: LLM_SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.4, maxOutputTokens: 400 },
        }),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p.text ?? "")
      .join("")
      .trim();
    return text || null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const CHAT_STORAGE_KEY = "inpse_chat_messages_v1";

const INITIAL_SUGGESTIONS: Suggestion[] = [
  { label: "Admissions help", value: "What are the admission requirements?" },
  { label: "Fees & payment", value: "What are the school fees?" },
  { label: "School hours", value: "What are your opening hours?" },
  { label: "Request a callback", action: "callback" },
];

const FALLBACK_SUGGESTIONS: Suggestion[] = [
  { label: "Admissions help", value: "What are the admission requirements?" },
  { label: "Fees & payment", value: "What are the school fees?" },
  { label: "School hours", value: "What are your opening hours?" },
  { label: "Request a callback", action: "callback" },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [suggestions, setSuggestions] = useState<Suggestion[]>(INITIAL_SUGGESTIONS);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showCallback, setShowCallback] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastIntentRef = useRef<string | null>(null);
  const idCounter = useRef(0);

  const nextId = () => `${Date.now()}-${++idCounter.current}`;

  // Load persisted chat
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { type: "user" | "bot"; content: string; timestamp: string }[];
        if (parsed.length) {
          setMessages(
            parsed.map((m) => ({ ...m, id: nextId(), timestamp: new Date(m.timestamp) }))
          );
          return;
        }
      }
    } catch {
      /* ignore corrupt storage */
    }
    setMessages([
      {
        id: nextId(),
        type: 'bot',
        content: `Hello! Welcome to ${SCHOOL.shortName}. I'm the school assistant — I can help with admissions, fees, school hours, academics, activities, events, and contact details.\n\nWhat would you like to know?`,
        timestamp: new Date(),
      },
    ]);
  }, []);

  // Persist chat (keep last 50 messages)
  useEffect(() => {
    if (!messages.length) return;
    try {
      localStorage.setItem(
        CHAT_STORAGE_KEY,
        JSON.stringify(
          messages.slice(-50).map((m) => ({
            type: m.type,
            content: m.content,
            timestamp: m.timestamp.toISOString(),
          }))
        )
      );
    } catch {
      /* storage full — ignore */
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const pushBotMessage = (content: string, nextSuggestions?: Suggestion[]) => {
    setMessages((prev) => [
      ...prev,
      { id: nextId(), type: 'bot', content, timestamp: new Date() },
    ]);
    setSuggestions(nextSuggestions ?? []);
  };

  const pushUserMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: nextId(), type: 'user', content: text, timestamp: new Date() },
    ]);
  };

  const getBotReply = async (text: string): Promise<{ content: string; suggestions: Suggestion[] }> => {
    const intent = matchIntent(text);

    if (intent) {
      lastIntentRef.current = intent.id;
      await sleep(500 + Math.random() * 400);
      return { content: intent.response, suggestions: intent.suggestions ?? [] };
    }

    // Vague follow-up → reuse the last matched topic
    const q = normalize(text);
    const wordCount = q.split(" ").length;
    const last = lastIntentRef.current
      ? intents.find((i) => i.id === lastIntentRef.current)
      : null;
    if (last && wordCount <= 6 && FOLLOW_UP_RE.test(q)) {
      await sleep(400);
      return {
        content: `Sure — here's more on that:\n\n${last.response}`,
        suggestions: last.suggestions ?? [],
      };
    }

    // LLM fallback (only if API key configured)
    if (GEMINI_API_KEY) {
      const history = messages.map((m) => ({
        role: (m.type === 'user' ? 'user' : 'model') as 'user' | 'model',
        text: m.content,
      }));
      const reply = await askGemini(history, text);
      if (reply) {
        return {
          content: reply,
          suggestions: [
            { label: "Admissions help", value: "What are the admission requirements?" },
            { label: "Fees & payment", value: "What are the school fees?" },
            { label: "Request a callback", action: "callback" },
          ],
        };
      }
    }

    // Honest fallback
    return {
      content:
        "I'm not fully sure about that one. I can help with admissions, fees, school hours, academics, activities, facilities, events, and contact details.\n\nOr I can connect you with our staff — just tap \"Request a callback\" below.",
      suggestions: FALLBACK_SUGGESTIONS,
    };
  };

  const sendUserMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    pushUserMessage(trimmed);
    setInputValue('');
    setSuggestions([]);
    setIsTyping(true);

    try {
      const reply = await getBotReply(trimmed);
      pushBotMessage(reply.content, reply.suggestions);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = () => sendUserMessage(inputValue);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  const handleSuggestion = (s: Suggestion) => {
    if (s.action === "callback") {
      setShowCallback(true);
      return;
    }
    sendUserMessage(s.value ?? s.label);
  };

  const clearChat = () => {
    setMessages([
      {
        id: nextId(),
        type: 'bot',
        content: `Hello again! How can I help you today?`,
        timestamp: new Date(),
      },
    ]);
    setSuggestions(INITIAL_SUGGESTIONS);
    lastIntentRef.current = null;
  };

  const scheduleCallback = () => setShowCallback(true);

  // Linkify [label](/path) inside a plain text segment
  const linkify = (text: string, keyPrefix: string): React.ReactNode[] => {
    const linkRe = /\[([^\]]+)\]\(([^)\s]+)\)/g;
    const nodes: React.ReactNode[] = [];
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = linkRe.exec(text)) !== null) {
      if (m.index > last) nodes.push(text.slice(last, m.index));
      nodes.push(
        <Link
          key={`${keyPrefix}-${m.index}`}
          to={m[2]}
          className="text-blue-600 underline font-medium hover:text-blue-800"
        >
          {m[1]}
        </Link>
      );
      last = m.index + m[0].length;
    }
    if (last < text.length) nodes.push(text.slice(last));
    return nodes;
  };

  // Inline renderer: **bold** and [links](/path)
  const renderInline = (text: string, keyPrefix: string): React.ReactNode[] => {
    const boldRe = /\*\*([^*]+)\*\*/g;
    const nodes: React.ReactNode[] = [];
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = boldRe.exec(text)) !== null) {
      if (m.index > last) nodes.push(...linkify(text.slice(last, m.index), `${keyPrefix}-t${last}`));
      nodes.push(
        <strong key={`${keyPrefix}-b${m.index}`} className="font-semibold">
          {m[1]}
        </strong>
      );
      last = m.index + m[0].length;
    }
    if (last < text.length) nodes.push(...linkify(text.slice(last), `${keyPrefix}-end`));
    return nodes;
  };

  // Render bot answers: blank line = paragraph break, single \n = line break
  const renderContent = (text: string) => {
    return text.split("\n").map((line, i) => {
      if (!line.trim()) return <div key={i} className="h-2" />;
      return <p key={i}>{renderInline(line, `l${i}`)}</p>;
    });
  };

  if (showCallback) {
    return (
      <Card className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-96 max-h-[500px] shadow-2xl z-50">
        <CardHeader className="bg-blue-600 text-white">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Schedule Callback</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setShowCallback(false)} className="text-white hover:bg-blue-700">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <p className="text-sm text-gray-600">Leave your details and we'll call you back within 24 hours.</p>
          <Input placeholder="Your Name" className="mb-2" />
          <Input placeholder="Phone Number" type="tel" className="mb-2" />
          <Input placeholder="Best time to call" className="mb-4" />
          <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => {
            pushBotMessage("Thanks! I've passed your details to our office team — they'll call you back within 24 hours.");
            setShowCallback(false);
          }}>
            <Phone className="h-4 w-4 mr-2" />
            Request Callback
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75"></div>
            <div className="absolute inset-0 bg-blue-400 rounded-full animate-pulse opacity-50"></div>

            <Button
              onClick={() => setIsOpen(true)}
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-2xl border-4 border-white transform hover:scale-110 transition-all duration-300"
              size="icon"
            >
              <MessageSquare className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              <span className="absolute top-0 right-0 w-3 h-3 sm:w-4 sm:h-4 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
            </Button>
          </div>

          <div className="hidden sm:block absolute -left-48 top-1/2 -translate-y-1/2 bg-white px-4 py-2 rounded-lg shadow-lg border border-blue-200 animate-fade-in">
            <p className="text-sm font-medium text-gray-800">Chat with us!</p>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-l-8 border-l-white transform translate-x-1"></div>
          </div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-0 right-0 left-0 sm:left-auto sm:bottom-6 sm:right-6 sm:w-[420px] sm:max-h-[650px] h-[85vh] sm:h-auto shadow-2xl z-50 flex flex-col border-2 border-blue-200 overflow-hidden rounded-t-2xl sm:rounded-2xl">
          {/* Header */}
          <CardHeader className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white p-4 sm:p-5 border-b border-blue-400 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-20 h-20 bg-white rounded-full -translate-x-10 -translate-y-10"></div>
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-white rounded-full translate-x-8 translate-y-8"></div>
            </div>

            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/30">
                    <Bot className="h-5 w-5 sm:h-7 sm:w-7" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div>
                  <CardTitle className="text-base sm:text-lg font-bold">INPSE Assistant</CardTitle>
                  <p className="text-xs text-blue-100 flex items-center gap-1 mt-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    Online • Here to help
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={clearChat}
                  className="text-white hover:bg-white/20 transition-all"
                  aria-label="Clear chat"
                  title="Clear chat"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20 transition-all hover:rotate-90 duration-300"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 sm:space-y-5 min-h-[300px] sm:min-h-[380px] max-h-[calc(85vh-200px)] sm:max-h-[420px] bg-gradient-to-b from-blue-50/50 via-white to-indigo-50/30">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div className={`flex items-end gap-2 sm:gap-3 max-w-[90%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg ${
                    message.type === 'user'
                      ? 'bg-gradient-to-br from-blue-600 to-blue-800 text-white ring-2 ring-blue-300'
                      : 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white ring-2 ring-indigo-300'
                  }`}>
                    {message.type === 'bot' ? <Bot className="h-4 w-4 sm:h-5 sm:w-5" /> : <User className="h-4 w-4 sm:h-5 sm:w-5" />}
                  </div>

                  <div
                    className={`rounded-2xl p-3 sm:p-4 shadow-lg ${
                      message.type === 'user'
                        ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-md shadow-blue-200'
                        : 'bg-white text-gray-900 border-2 border-gray-100 rounded-bl-md shadow-gray-200'
                    }`}
                  >
                    {message.type === 'bot' ? (
                      <div className="text-xs sm:text-sm leading-relaxed font-medium">
                        {renderContent(message.content)}
                      </div>
                    ) : (
                      <p className="text-xs sm:text-sm leading-relaxed font-medium whitespace-pre-wrap">{message.content}</p>
                    )}
                    <div className={`flex items-center gap-2 mt-2 sm:mt-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <p className={`text-[10px] sm:text-xs ${message.type === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                      {message.type === 'user' && (
                        <span className="text-[10px] sm:text-xs text-blue-100">✓</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="flex items-end gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-lg ring-2 ring-indigo-300">
                    <Bot className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="bg-white border-2 border-gray-100 rounded-2xl rounded-bl-md p-3 sm:p-4 shadow-lg shadow-gray-200">
                    <div className="flex gap-2">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-bounce"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </CardContent>

          {/* Input area */}
          <div className="p-4 sm:p-5 bg-gradient-to-b from-white to-gray-50 border-t-2 border-gray-100 space-y-3 sm:space-y-4">
            {suggestions.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => handleSuggestion(s)}
                    className="px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-full border-2 border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 hover:border-blue-300 transition-all"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            <div className="flex gap-2 sm:gap-3">
              <div className="relative flex-1">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about admissions, fees, hours..."
                  className="w-full pr-4 border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl bg-white shadow-sm transition-all text-sm"
                />
              </div>
              <Button
                onClick={handleSend}
                size="icon"
                disabled={!inputValue.trim() || isTyping}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-200 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:transform-none"
              >
                <Send className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default Chatbot;
