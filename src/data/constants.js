export const TOPICS = [
  "Why should students learn coding?",
  "Is AI replacing jobs?",
  "Importance of communication skills",
  "Social media: boon or bane?",
  "Leadership skills in the 21st century",
  "Why React is the future of frontend?",
  "The role of women in tech",
  "Climate change and technology",
  "Should college be free?",
  "Remote work: pros and cons",
  "The power of consistency",
  "How to build a personal brand online",
  "Is social media making us less social?",
  "The importance of mental health awareness",
  "Why reading books still matters",
  "Failure is the best teacher",
  "The future of electric vehicles",
  "Should AI be regulated?",
  "Importance of financial literacy for students",
  "How to stay motivated while learning new skills",
]

export const INTERVIEW_QUESTIONS = {
  hr: [
    "Tell me about yourself.",
    "What are your greatest strengths?",
    "Where do you see yourself in 5 years?",
    "Why do you want to work here?",
    "What is your biggest weakness?",
    "Why should we hire you?",
    "How do you handle stress and pressure?",
    "What motivates you at work?",
  ],
  tech: [
    "Explain the difference between SQL and NoSQL.",
    "What is the event loop in JavaScript?",
    "How does React's virtual DOM work?",
    "Explain REST vs GraphQL.",
    "What is Big O notation?",
    "What is the difference between == and === in JavaScript?",
    "Explain closures in JavaScript.",
    "What are React hooks and why were they introduced?",
  ],
  intro: [
    "Give a 1-minute self introduction.",
    "Walk me through your resume.",
    "How would your friends describe you?",
    "What makes you unique as a candidate?",
    "Describe your journey so far.",
    "What is your proudest achievement?",
    "Tell us about a project you built from scratch.",
  ],
  behav: [
    "Tell me about a time you handled conflict.",
    "Describe a challenge you overcame.",
    "Give an example of working in a team.",
    "Tell me about a time you failed and what you learned.",
    "How do you handle tight deadlines?",
    "Describe a situation where you showed leadership.",
    "Tell me about a time you went above and beyond.",
  ],
}

export const CAT_LABELS = {
  hr: "HR Questions",
  tech: "Technical",
  intro: "Self Introduction",
  behav: "Behavioral",
}

export const BADGES = [
  { id: "first_speech",    icon: "🎙️", label: "First Speech",      check: (h) => h.length >= 1 },
  { id: "streak_3",        icon: "🔥", label: "3-Day Streak",      check: (h, s) => s >= 3 },
  { id: "streak_7",        icon: "🏆", label: "7-Day Streak",      check: (h, s) => s >= 7 },
  { id: "five_star",       icon: "⭐", label: "5-Star Session",    check: (h) => h.some((i) => i.conf === 5) },
  { id: "ten_speeches",    icon: "📢", label: "10 Speeches",       check: (h) => h.length >= 10 },
  { id: "interviewer",     icon: "💼", label: "Interviewer Ready", check: (h) => h.some((i) => i.type === "interview") },
]
