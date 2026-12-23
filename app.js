
"use strict";

const Lingora = {
  version: "1.0.0",
  name: "LINGORA Royal Edition",

  levels: {
    A1: "Beginner",
    A2: "Elementary",
    B1: "Intermediate",
    B2: "Upper Intermediate",
    C1: "Advanced",
    C2: "Proficiency"
  },

  lessons: [
    {
      level: "A1",
      title: "Verb To Be",
      explanation: "نستخدم am وis وare للتعبير عن الحالة أو الهوية.",
      examples: ["I am a student.", "She is happy.", "They are friends."]
    },
    {
      level: "A1",
      title: "Present Simple",
      explanation: "نستخدم المضارع البسيط للعادات والحقائق.",
      examples: ["I study English.", "He works every day."]
    },
    {
      level: "A2",
      title: "Past Simple",
      explanation: "نستخدم الماضي البسيط للأحداث التي انتهت.",
      examples: ["I visited my friend.", "She went home."]
    },
    {
      level: "B1",
      title: "Present Perfect",
      explanation: "نستخدم have أو has مع التصريف الثالث.",
      examples: ["I have finished.", "She has traveled."]
    },
    {
      level: "B2",
      title: "Conditionals",
      explanation: "الجمل الشرطية تربط الشرط بالنتيجة.",
      examples: ["If it rains, I will stay home."]
    },
    {
      level: "C1",
      title: "Passive Voice",
      explanation: "نستخدم المبني للمجهول للتركيز على الحدث.",
      examples: ["The book was written in 2020."]
    }
  ],

  vocabulary: [
    ["Achieve", "يحقق"],
    ["Improve", "يطور"],
    ["Knowledge", "معرفة"],
    ["Opportunity", "فرصة"],
    ["Confident", "واثق"],
    ["Challenge", "تحدي"],
    ["Develop", "يطور"],
    ["Successful", "ناجح"],
    ["Environment", "بيئة"],
    ["Experience", "خبرة"]
  ],

  verbs: [
    ["be", "was/were", "been", "يكون"],
    ["begin", "began", "begun", "يبدأ"],
    ["break", "broke", "broken", "يكسر"],
    ["bring", "brought", "brought", "يحضر"],
    ["buy", "bought", "bought", "يشتري"],
    ["come", "came", "come", "يأتي"],
    ["do", "did", "done", "يفعل"],
    ["drink", "drank", "drunk", "يشرب"],
    ["drive", "drove", "driven", "يقود"],
    ["eat", "ate", "eaten", "يأكل"],
    ["find", "found", "found", "يجد"],
    ["get", "got", "got/gotten", "يحصل على"],
    ["give", "gave", "given", "يعطي"],
    ["go", "went", "gone", "يذهب"],
    ["know", "knew", "known", "يعرف"],
    ["make", "made", "made", "يصنع"],
    ["read", "read", "read", "يقرأ"],
    ["see", "saw", "seen", "يرى"],
    ["speak", "spoke", "spoken", "يتحدث"],
    ["take", "took", "taken", "يأخذ"],
    ["write", "wrote", "written", "يكتب"]
  ],

  quizzes: [
    {
      question: "Choose the correct answer: She ___ a teacher.",
      options: ["am", "is", "are"],
      answer: "is"
    },
    {
      question: "What is the past of GO?",
      options: ["Goed", "Went", "Gone"],
      answer: "Went"
    },
    {
      question: "I have ___ my homework.",
      options: ["finish", "finished", "finishing"],
      answer: "finished"
    },
    {
      question: "What is the opposite of Difficult?",
      options: ["Easy", "Hard", "Late"],
      answer: "Easy"
    },
    {
      question: "They ___ playing football.",
      options: ["is", "am", "are"],
      answer: "are"
    }
  ]
};

window.LINGORA_DATA = Lingora;
