const CATEGORY_SKILLS = {
  "Core CS": ["DSA", "OOP", "DBMS", "OS", "Networks"],
  Languages: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "C#", "Go"],
  Web: ["React", "Next.js", "Node.js", "Express", "REST", "GraphQL"],
  Data: ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis"],
  "Cloud/DevOps": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux"],
  Testing: ["Selenium", "Cypress", "Playwright", "JUnit", "PyTest"]
};

const SKILL_PATTERNS = {
  DSA: /\b(dsa|data\s*structures?\s*(and|&)?\s*algorithms?)\b/i,
  OOP: /\b(oop|object[-\s]?oriented)\b/i,
  DBMS: /\bdbms\b/i,
  OS: /\b(os|operating\s*systems?)\b/i,
  Networks: /\b(networks?|computer\s*networks?)\b/i,
  Java: /\bjava\b/i,
  Python: /\bpython\b/i,
  JavaScript: /\b(javascript|js)\b/i,
  TypeScript: /\btypescript\b/i,
  C: /(?:^|[\s,;()])c(?:[\s,;()\/]|$)/i,
  "C++": /\bc\+\+\b/i,
  "C#": /\bc#\b/i,
  Go: /\b(golang|go)\b/i,
  React: /\breact(?:\.js)?\b/i,
  "Next.js": /\bnext(?:\.js)?\b/i,
  "Node.js": /\bnode(?:\.js)?\b/i,
  Express: /\bexpress(?:\.js)?\b/i,
  REST: /\brest(?:ful)?\b/i,
  GraphQL: /\bgraphql\b/i,
  SQL: /\bsql\b/i,
  MongoDB: /\bmongodb\b/i,
  PostgreSQL: /\bpostgresql\b/i,
  MySQL: /\bmysql\b/i,
  Redis: /\bredis\b/i,
  AWS: /\baws\b/i,
  Azure: /\bazure\b/i,
  GCP: /\bgcp\b|\bgoogle\s*cloud\b/i,
  Docker: /\bdocker\b/i,
  Kubernetes: /\bkubernetes\b|\bk8s\b/i,
  "CI/CD": /\bci\/cd\b|\bcontinuous\s*integration\b|\bcontinuous\s*delivery\b/i,
  Linux: /\blinux\b/i,
  Selenium: /\bselenium\b/i,
  Cypress: /\bcypress\b/i,
  Playwright: /\bplaywright\b/i,
  JUnit: /\bjunit\b/i,
  PyTest: /\bpytest\b/i
};

const QUESTION_MAP = {
  SQL: "Explain indexing and when it helps.",
  React: "Explain state management options in React and when to choose each.",
  DSA: "How would you optimize search in sorted data?",
  "Node.js": "How does Node.js handle concurrency without spawning threads per request?",
  "System Design": "How would you design a URL shortener for high traffic?",
  Java: "What is the difference between abstract classes and interfaces in Java?",
  Python: "When would you use generators in Python and why?",
  GraphQL: "How do you prevent over-fetching and under-fetching with GraphQL?",
  Docker: "What is the difference between Docker image layers and containers?",
  Kubernetes: "How do Deployments and Services work together in Kubernetes?",
  "CI/CD": "What checks should run before merging into main in a CI/CD pipeline?",
  OOP: "How does polymorphism improve maintainability in large codebases?",
  DBMS: "How do normalization and denormalization trade off in real systems?",
  OS: "What is context switching and why can excessive switching hurt performance?",
  Networks: "What is the TCP three-way handshake and when does it matter in debugging?",
  Selenium: "When would you choose Selenium over unit-level tests?",
  Cypress: "How would you reduce flaky end-to-end tests in Cypress?",
  Playwright: "How do Playwright fixtures improve test reliability?",
  "Next.js": "What are the tradeoffs between SSR, SSG, and CSR in Next.js?"
};

function unique(arr) {
  return [...new Set(arr)];
}

export function extractSkills(jdText) {
  const grouped = {};
  const detected = [];
  const text = jdText || "";

  Object.entries(CATEGORY_SKILLS).forEach(([category, skills]) => {
    const found = skills.filter((skill) => SKILL_PATTERNS[skill]?.test(text));
    if (found.length > 0) {
      grouped[category] = unique(found);
      detected.push(...found);
    }
  });

  if (Object.keys(grouped).length === 0) {
    grouped["General fresher stack"] = ["General fresher stack"];
  }

  return { grouped, detected: unique(detected) };
}

function pickDetected(detected, fallback) {
  return detected.length > 0 ? detected.join(", ") : fallback;
}

export function generateChecklist(grouped) {
  const core = grouped["Core CS"] || [];
  const langs = grouped.Languages || [];
  const web = grouped.Web || [];
  const data = grouped.Data || [];
  const cloud = grouped["Cloud/DevOps"] || [];
  const testing = grouped.Testing || [];

  return [
    {
      round: "Round 1: Aptitude / Basics",
      items: [
        "Practice quantitative aptitude (percentages, ratios, speed-distance).",
        "Solve 2 verbal reasoning sets and review weak areas.",
        `Revise ${pickDetected(langs, "one primary language")} syntax and core constructs.`,
        "Practice 20 MCQs on coding output and debugging basics.",
        "Prepare a concise self-introduction (60–90 seconds)."
      ]
    },
    {
      round: "Round 2: DSA + Core CS",
      items: [
        `Practice medium DSA problems on ${core.includes("DSA") ? "arrays, strings, and trees" : "foundational patterns"}.`,
        `Revise core CS topics: ${pickDetected(core.filter((x) => x !== "DSA"), "DBMS, OS, and Networks basics")}.`,
        "Write time and space complexity for every solved problem.",
        `Rehearse DB query and schema questions around ${pickDetected(data, "SQL fundamentals")}.`,
        "Solve 1 timed coding test (60 minutes) and analyze mistakes.",
        "Prepare one optimization explanation for a brute-force solution."
      ]
    },
    {
      round: "Round 3: Tech interview (projects + stack)",
      items: [
        `Prepare architecture walkthrough for projects using ${pickDetected(web, "your primary stack")}.`,
        `List production tradeoffs involving ${pickDetected(cloud, "deployment, scaling, and observability")}.`,
        `Practice debugging scenario questions on ${pickDetected(data.concat(testing), "API and test reliability")}.`,
        "Prepare STAR examples for major technical decisions.",
        "Align resume bullets with measurable outcomes and tools used.",
        "Practice explaining one failure and how you fixed it."
      ]
    },
    {
      round: "Round 4: Managerial / HR",
      items: [
        "Prepare motivation answer: why this role and company.",
        "Draft examples for conflict resolution and ownership.",
        "Prepare expectation and relocation flexibility response.",
        "Practice behavioral questions on teamwork and deadlines.",
        "Write 3 thoughtful questions to ask the interviewer."
      ]
    }
  ];
}

export function generatePlan(grouped) {
  const hasReact = (grouped.Web || []).includes("React");
  const hasData = (grouped.Data || []).length > 0;
  const hasCloud = (grouped["Cloud/DevOps"] || []).length > 0;

  return [
    {
      day: "Day 1-2",
      focus: "Basics + core CS",
      tasks: [
        "Revise OOP, OS, DBMS, and Networks essentials.",
        hasData ? "Review SQL joins, indexing, and query optimization." : "Practice database design basics.",
        "Attempt aptitude warmups and short MCQ quizzes."
      ]
    },
    {
      day: "Day 3-4",
      focus: "DSA + coding practice",
      tasks: [
        "Solve 12-15 DSA problems with pattern grouping.",
        "Practice one timed coding round each day.",
        "Document complexity and edge-case handling."
      ]
    },
    {
      day: "Day 5",
      focus: "Project + resume alignment",
      tasks: [
        hasReact ? "Revise React component patterns and state management choices." : "Revise your primary project framework decisions.",
        hasCloud ? "Review deployment architecture and CI/CD flow." : "Prepare project architecture and scaling discussion.",
        "Align resume bullets with project impact and metrics."
      ]
    },
    {
      day: "Day 6",
      focus: "Mock interview questions",
      tasks: [
        "Run one technical mock interview (45-60 minutes).",
        "Run one behavioral mock interview and refine answers.",
        "Capture repeated mistakes and create correction notes."
      ]
    },
    {
      day: "Day 7",
      focus: "Revision + weak areas",
      tasks: [
        "Revisit weakest 3 topics from the week.",
        "Solve a final mixed assessment set.",
        "Prepare concise revision notes for interview day."
      ]
    }
  ];
}

export function generateQuestions(grouped) {
  const detected = Object.values(grouped).flat();
  const skillBased = detected
    .map((skill) => QUESTION_MAP[skill])
    .filter(Boolean);

  const base = [
    "Walk me through a project where you improved performance measurably.",
    "How do you debug an issue that you cannot reproduce locally?",
    "What tradeoffs did you make between speed of delivery and code quality?",
    "How do you prioritize tasks when multiple deadlines conflict?",
    "How would you explain your toughest technical concept to a non-technical stakeholder?"
  ];

  return unique([...skillBased, ...base]).slice(0, 10);
}

export function computeReadinessScore({ company, role, jdText, grouped }) {
  let score = 35;
  const categoriesPresent = Math.min(
    6,
    ["Core CS", "Languages", "Web", "Data", "Cloud/DevOps", "Testing"].filter(
      (category) => (grouped[category] || []).length > 0
    ).length
  );

  score += categoriesPresent * 5;
  if ((company || "").trim()) score += 10;
  if ((role || "").trim()) score += 10;
  if ((jdText || "").length > 800) score += 10;

  return Math.min(100, score);
}

export function runAnalysis({ company, role, jdText }) {
  const { grouped, detected } = extractSkills(jdText);
  const checklist = generateChecklist(grouped);
  const plan = generatePlan(grouped);
  const questions = generateQuestions(grouped);
  const readinessScore = computeReadinessScore({ company, role, jdText, grouped });
  const companyIntel = buildCompanyIntel({ company, jdText, detectedSkills: detected });

  return {
    extractedSkills: grouped,
    checklist,
    plan,
    questions,
    readinessScore,
    detectedSkills: detected,
    companyIntel,
    roundMapping: companyIntel.roundMapping
  };
}
import { buildCompanyIntel } from "./companyIntel";
