/* Master resume. Every fact the tailor can use lives here. Edit this file to update the resume;
   the tailor only reorders, selects and (with an AI key) rewords these facts. */
window.RESUME = {
  name: "Visist Tallam",
  headline: "AI & Data Engineer",
  contact: {
    email: "visist.tallam@gmail.com",
    linkedin: "linkedin.com/in/visist-tallam",
    github: "github.com/21f2001553",
    portfolio: "21f2001553.github.io/portfolio",
    location: "Hyderabad, India"
  },
  summary: "AI and Data Engineer who turns messy PDFs, websites and business documents into clean, validated data with Python pipelines, NLP/NER models, OCR and LayoutLM document intelligence and LLM automation. Full-time team lead training 17+ interns. IIT Madras BS in Data Science, 2 IEEE publications, Google ML Bootcamp India alumnus, 7 AI and cloud certifications.",
  skills: [
    { group: "Languages & Data", items: ["Python", "SQL", "PostgreSQL", "JavaScript", "Pandas", "NumPy"] },
    { group: "Data Engineering", items: ["Data Pipelines", "ETL", "Data Collection", "Data Transformation", "Data Integration", "Information Extraction", "Web and PDF Extraction"] },
    { group: "Data Quality", items: ["Data Cleaning", "Data Validation", "Data Quality Checks", "Data Processing", "Monitoring"] },
    { group: "Machine Learning & NLP", items: ["Machine Learning", "NLP", "Named Entity Recognition", "Classification", "OCR", "LayoutLM", "Hugging Face Transformers", "spaCy", "scikit-learn", "TensorFlow", "Pose Estimation"] },
    { group: "GenAI & LLMs", items: ["LLM Applications", "Generative AI", "Prompt Engineering", "Claude", "LLM-based Extraction"] },
    { group: "Backend & Web", items: ["FastAPI", "Flask", "REST APIs", "Next.js", "React", "React Native (Expo)", "HTML", "CSS", "Cloudflare Workers", "Authentication & RBAC"] },
    { group: "Cloud & DevOps", items: ["Azure", "Docker", "Git", "GitHub", "Vercel", "Grafana"] },
    { group: "Leadership & Delivery", items: ["Team Leadership", "Mentoring", "Stakeholder Communication", "Requirement Discovery", "Onboarding & Training"] }
  ],
  experience: [
    {
      role: "AI Data Engineer & Team Lead", org: "Geodisha.AI", location: "Hyderabad", dates: "Jan 2026 – Present", tags: ["data", "ai", "lead"],
      bullets: [
        "Build and maintain scalable Python pipelines extracting structured data from educational PDFs, websites and government sources.",
        "Fine-tuned spaCy and scikit-learn classification and NER models to automate extraction and categorization.",
        "Designed validation and quality checks that improved accuracy and consistency across large-scale datasets.",
        "Grew from intern to full-time team lead: train 17+ interns and coordinate 20+ interns and validation associates.",
        "Own the workflow end to end, from source discovery and extraction to QA sign-off."
      ]
    },
    {
      role: "AI Engineer | Full-Stack Developer Intern", org: "Ominaya Technologies", location: "Mysore", dates: "Apr 2025 – Jul 2025", tags: ["ai", "web"],
      bullets: [
        "Built TradeFlow AI: LayoutLM, Hugging Face, OCR and NLP document intelligence for Bills of Entry, invoices and trade documents.",
        "Built pipelines that turn documents into validated, structured JSON for customs and logistics workflows.",
        "Designed and integrated REST APIs with FastAPI and a Next.js front end for the document automation platform."
      ]
    },
    {
      role: "AI Data Engineer Intern", org: "MindGraph Technology", location: "Hyderabad", dates: "Oct 2024 – Mar 2025", tags: ["data", "ai"],
      bullets: [
        "Built pipelines to classify and extract data from semi-structured business documents using parsing, NLP, regex and NER.",
        "Improved data-mapping accuracy and labeling quality across large document datasets used by downstream ML systems."
      ]
    },
    {
      role: "Regional Coordinator, Andhra Pradesh & Telangana", org: "IIT Madras BS Program (Kanha House)", location: "Hybrid", dates: "Oct 2024 – Jul 2025", tags: ["lead"],
      bullets: [
        "Led learner onboarding, engagement and mentorship events across two states with student leadership teams.",
        "Worked with stakeholders on communication, outreach and academic support for learners."
      ]
    },
    {
      role: "Core Team Member, Strategy & Operations", org: "Pragyashal", location: "Remote", dates: "Sep 2024 – Dec 2025", tags: ["lead"],
      bullets: [
        "Supported organizational planning and operations and worked with leadership on program execution and community initiatives."
      ]
    }
  ],
  projects: [
    {
      name: "TradeFlow AI – Automated Bill of Entry Processing", tech: "OCR, LayoutLM, NLP, FastAPI, Next.js", tags: ["ai", "data"],
      bullets: [
        "Document intelligence system using OCR, LayoutLM and NLP to classify and extract data from Bills of Entry, invoices and trade documents.",
        "Automated the conversion of unstructured customs documents into validated, structured JSON."
      ]
    },
    {
      name: "Yaad Karo – Household Reminder App (live, open source)", tech: "Expo, React Native, Cloudflare Workers, AES-256-GCM", tags: ["web"],
      bullets: [
        "Designed, built and launched a free reminder app for Indian households from one codebase for Android, iOS and the web.",
        "Email and calendar alerts, an end-to-end encrypted family list, light and dark mode and 11 languages."
      ]
    },
    {
      name: "AlignIQ – Posture Screening & Physio Care (in development)", tech: "Pose Estimation, LLM intake, Next.js, Vercel", tags: ["ai", "web"],
      bullets: [
        "Healthcare platform with phone-based pose analysis, at-home tests, an AI intake conversation, doctor review and video consults."
      ]
    },
    {
      name: "TechGro-Mart – Grocery Management Platform", tech: "Role-based access control", tags: ["web"],
      bullets: [
        "Multi-role grocery platform covering inventory, orders and admin workflows, with real-time stock tracking."
      ]
    }
  ],
  publications: [
    { title: "Stock Market Trend Prediction using Sentiment Analysis", venue: "IEEE ICDSAAI", text: "Combined sentiment analysis with market indicators to predict stock trends." },
    { title: "ML-Driven Stop-Loss Optimization for NSE", venue: "IEEE ICMSCI", text: "Regression and classification strategies to optimize stop-loss decisions in NSE markets." }
  ],
  education: [
    { degree: "BS in Data Science and Applications", school: "Indian Institute of Technology, Madras", dates: "2026" },
    { degree: "B.Sc. Computer Science", school: "Yogi Vemana University", dates: "2023" }
  ],
  certifications: [
    "Anthropic Claude Certified Architect – Foundations (CCAF)",
    "Microsoft Azure AI Engineer Associate (AI-102)",
    "Microsoft Azure Data Scientist Associate (DP-100)",
    "Azure AI Fundamentals (AI-900)",
    "Azure Fundamentals (AZ-900)",
    "TensorFlow Developer Certificate",
    "Deep Learning Specialization (Coursera)"
  ],
  achievements: [
    "Selected for Google ML Bootcamp India (2022)",
    "Microsoft Fabric Hackathon 2026: Special Mention, top 30 of 300+ teams",
    "WISER Amaravati Quantum Valley: 1 of 3,000 selected for Phase 2",
    "AWS Machine Learning Scholar",
    "JEE Main: 96+ percentile; JEE Advanced: rank ~3,000",
    "State-level fencing bronze medalist"
  ],
  languages: "English (Professional), Hindi (Professional), Telugu (Native)"
};
