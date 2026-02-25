const ENTERPRISE_COMPANIES = [
  "amazon",
  "infosys",
  "tcs",
  "wipro",
  "accenture",
  "microsoft",
  "google",
  "meta",
  "ibm",
  "oracle",
  "cognizant",
  "capgemini"
];

const MID_SIZE_COMPANIES = ["zoho", "atlassian", "shopify", "razorpay", "freshworks"];

function getCompanySizeCategory(companyName = "") {
  const normalized = companyName.trim().toLowerCase();
  if (!normalized) return "Startup";
  if (ENTERPRISE_COMPANIES.some((name) => normalized.includes(name))) return "Enterprise";
  if (MID_SIZE_COMPANIES.some((name) => normalized.includes(name))) return "Mid-size";
  return "Startup";
}

function inferIndustry(companyName = "", jdText = "") {
  const source = `${companyName} ${jdText}`.toLowerCase();
  if (/\b(bank|fintech|payments|insurance)\b/.test(source)) return "Financial Services";
  if (/\b(health|pharma|medical|hospital)\b/.test(source)) return "Healthcare";
  if (/\b(retail|ecommerce|commerce|marketplace)\b/.test(source)) return "E-commerce";
  if (/\b(saas|software|cloud|platform|it services)\b/.test(source)) return "Technology Services";
  return "Technology Services";
}

function buildHiringFocus(sizeCategory) {
  if (sizeCategory === "Enterprise") {
    return "Structured DSA evaluation, core CS fundamentals, and consistency across multiple rounds.";
  }
  if (sizeCategory === "Mid-size") {
    return "Balanced focus on coding fundamentals, practical engineering judgment, and ownership potential.";
  }
  return "Practical problem solving, stack depth, and ability to ship features with ownership.";
}

export function generateRoundMapping({ sizeCategory, detectedSkills }) {
  const skills = new Set(detectedSkills || []);
  const hasDSA = skills.has("DSA");
  const hasWeb = ["React", "Next.js", "Node.js", "Express"].some((skill) => skills.has(skill));

  if (sizeCategory === "Enterprise") {
    return [
      {
        round: "Round 1: Online Test (DSA + Aptitude)",
        why: hasDSA
          ? "Screens problem-solving speed and accuracy on structured coding tasks."
          : "Establishes baseline aptitude and coding fundamentals at scale."
      },
      {
        round: `Round 2: Technical (${hasDSA ? "DSA + Core CS" : "Core CS + Fundamentals"})`,
        why: "Validates depth in algorithms, systems understanding, and communication under pressure."
      },
      {
        round: "Round 3: Tech + Projects",
        why: "Checks how your project decisions translate into production-ready engineering judgment."
      },
      {
        round: "Round 4: HR",
        why: "Confirms role alignment, motivation, and long-term team fit."
      }
    ];
  }

  if (sizeCategory === "Startup") {
    return [
      {
        round: `Round 1: ${hasWeb ? "Practical Coding" : "Problem Solving Coding"}`,
        why: "Measures execution ability on realistic feature or debugging scenarios."
      },
      {
        round: `Round 2: ${hasWeb ? "System Discussion" : "Technical Deep Dive"}`,
        why: "Evaluates architecture choices, tradeoffs, and ownership in ambiguous situations."
      },
      {
        round: "Round 3: Culture Fit",
        why: "Assesses collaboration style, initiative, and adaptability in fast-moving teams."
      }
    ];
  }

  return [
    {
      round: "Round 1: Online Assessment",
      why: "Establishes consistent baseline across aptitude and coding fundamentals."
    },
    {
      round: "Round 2: Technical Interview",
      why: "Validates technical depth and practical implementation thinking."
    },
    {
      round: "Round 3: Project and Behavioral",
      why: "Evaluates ownership, communication, and role readiness."
    }
  ];
}

export function buildCompanyIntel({ company, jdText, detectedSkills }) {
  const companyName = (company || "").trim();
  const sizeCategory = getCompanySizeCategory(companyName);
  const industry = inferIndustry(companyName, jdText);
  const hiringFocus = buildHiringFocus(sizeCategory);
  const roundMapping = generateRoundMapping({ sizeCategory, detectedSkills });

  return {
    companyName,
    industry,
    sizeCategory,
    hiringFocus,
    roundMapping,
    note: "Demo Mode: Company intel generated heuristically."
  };
}
