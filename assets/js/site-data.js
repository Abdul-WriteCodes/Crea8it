/*
  Crea8it — shared content data
  ------------------------------
  Add a program, resource, or testimonial ONCE here and it will show up
  everywhere it's supposed to: the homepage teaser sections AND the
  dedicated full pages (programs.html / resources.html / impact.html).

  Nothing here needs a build step — it's plain JS read directly by
  assets/js/render.js in each page.
*/

// ctaLink opens register.html (form). whatsappLink is shown AFTER someone registers.
const PROGRAMS = [
    {
        id: "career-acceleration",
        for: ["learners"],
        title: "Break into Tech",
        icon: "icon-mic",
        tag: "Active",
        tagClass: "open",
        img: "assets/Brk2tech.jpeg",
        rot: "rot--1",
        description: "A career launch program for ambitious tech career aspirants ready to break into tech, learn valuable AI-era skills and access real opportunities.",
        audience: "Three(3) Modules, 9 Live Sessions, and 3 Task Assessments.", // DRAFT: edit to match the real program
        covers: ["Tech Ecosystem Breakdown", "Tech Career Direction & Specialisation Discovery", "Digital, AI & Professional Skills Development", "Personalised Tech Entry Roadmap & Positioning Strategy"],
        priceLabel: "Free",
        ctaText: "Register →",
        ctaLink: "register.html?program=career-acceleration",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27m%20interested%20in%20the%20AI%20Career%20Acceleration%20program%20-%20saw%20it%20on%20Crea8it.%20Can%20you%20tell%20me%20more%3F"
    },
        {
        id: "data-analysis",
        for: ["learners"],
        title: "Quant + Qual Analysis",
        icon: "icon-toolbox",
        tag: "Active",
        tagClass: "open",
        img: "assets/Q&Q.jpeg",
        rot: "rot--4",
        description: "A hands-on program for turning raw, messy data into insights that actually inform decisions — cleaning, running the right statistical tests, and presenting findings that hold up.",
        audience: "Six(6) Modules, 18 Live Sessions, 6 Tasks Assessments + 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["Quantitative Data Analysis Mastery", "Qualitative Data Analysis Mastery", "Research Data Management", "Skill Monetisation & Distribution"],
        priceLabel: "--", // TODO: add price
        ctaText: "Register →",
        ctaLink: "register.html?program=data-analysis",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27m%20interested%20in%20the%20Data%20Analysis%20program%20-%20saw%20it%20on%20Crea8it.%20Can%20you%20tell%20me%20more%3F"
    },
    {
        id: "research-data-analysis",
        for: ["learners"],
        title: "Research and Data Analysis",
        icon: "icon-flask",
        tag: "Active",
        tagClass: "open",
        img: "assets/R&D.jpeg",
        rot: "rot--5",
        description: "A hands-on program covering the full research pipeline — from framing the right question and designing the study, to collecting, cleaning, and analyzing the data that answers it.",
        audience: "Six(6) Modules, 18 Live Sessions, 6 Tasks Assessmemts and 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["Level 7 Writing Skill for Research & Custom Essay", "Advanced Data Analysis with Statistical Software", "End-to-End Research Methodology", "Research Skill Monetisation & Distribution"],
        priceLabel: "--", // TODO: add price
        ctaText: "Register →",
        ctaLink: "register.html?program=research-data-analysis",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27m%20interested%20in%20the%20Research%20and%20Data%20Analysis%20program%20-%20saw%20it%20on%20Crea8it.%20Can%20you%20tell%20me%20more%3F"
    },
    {
        id: "research-technical-writing",
        for: ["learners"],
        title: "Technical Writing",
        icon: "icon-book",
        tag: "Active",
        tagClass: "open",
        img: "assets/Techwrite.jpeg",
        rot: "rot--6",
        description: "A hands-on program for developing and monetizing Technical and business writing skills.",
        audience: "Four(4) Modules, 12 Live Sessions, 4 Tasks & 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["Technical & Business Writing Foundations", "Information Architecture & Documentation", "Information Mapping & Source Evaluation", "Technical Writing Portfolio Development & Monetization"],
        priceLabel: "--", // TODO: add price
        ctaText: "Register →",
        ctaLink: "register.html?program=research-technical-writing",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27m%20interested%20in%20the%20Research%20and%20Technical%20Writing%20program%20-%20saw%20it%20on%20Crea8it.%20Can%20you%20tell%20me%20more%3F"
    },
     {
        id: "natural-language-processing",
        for: ["learners"],
        title: "Natural Language Processing",
        icon: "icon-adapt",
        tag: "Active",
        tagClass: "open",
        img: "assets/prog-nlp.jpeg",
        rot: "rot--1",
        description: "A hands-on program for teaching machines to understand human language — from text preprocessing and classical techniques to transformers and building real LLM-powered applications.",
        audience: "Eight(8) Modules, 24 Live Sessions, 8 Tasks & 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["Text & Language Fundamentals", "Classical NLP Techniques & Pipelines", "Transformers & LLM-Powered Applications", "NLP Portfolio Project & Skill Monetisation"],
        priceLabel: "--", // TODO: add price
        ctaText: "Register →",
        ctaLink: "register.html?program=natural-language-processing",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27m%20interested%20in%20the%20Natural%20Language%20Processing%20program%20-%20saw%20it%20on%20Crea8it.%20Can%20you%20tell%20me%20more%3F"
    },
    {
        id: "applied-machine-learning",
        for: ["learners"],
        title: "Applied Machine Learning",
        icon: "icon-gear",
        tag: "Active",
        tagClass: "open",
        img: "assets/prog-aml.jpg",
        rot: "rot--4",
        description: "A practical program for building machine learning models that solve real problems — preparing data, training and evaluating models, and deploying them so they actually get used.",
        audience: "Eight(8) Modules, 24 Live Sessions, 8 Tasks & 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["Core Machine Learning Algorithms", "Feature Engineering & Data Preparation", "Model Evaluation, Tuning & Interpretation", "Model Deployment & Skill Monetisation"],
        priceLabel: "--", // TODO: add price
        ctaText: "Register →",
        ctaLink: "register.html?program=applied-machine-learning",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27m%20interested%20in%20the%20Applied%20Machine%20Learning%20program%20-%20saw%20it%20on%20Crea8it.%20Can%20you%20tell%20me%20more%3F"
    },
    {
        id: "data-science",
        for: ["learners"],
        title: "Data Science",
        icon: "icon-toolbox",
        tag: "Active",
        tagClass: "open",
        img: "assets/prog-ds.jpeg",
        rot: "rot--2",
        description: "An end-to-end data science program — from wrangling and exploring data to statistical modelling, visualisation and communicating insights that drive decisions.",
        audience: "Eight(8) Modules, 24 Live Sessions, 8 Tasks & 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["Python & SQL for Data Work", "Statistics, Modelling & Prediction", "Data Visualisation & Storytelling", "Data Science Portfolio & Skill Monetisation"],
        priceLabel: "--", // TODO: add price
        ctaText: "Register →",
        ctaLink: "register.html?program=data-science",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27m%20interested%20in%20the%20Data%20Science%20program%20-%20saw%20it%20on%20Crea8it.%20Can%20you%20tell%20me%20more%3F"
    },
    {
        id: "business-intelligence",
        for: ["learners"],
        title: "Business Intelligence",
        icon: "icon-toolbox",
        tag: "Active",
        tagClass: "open",
        img: "assets/prog-bi.jpeg",
        rot: "rot--3",
        description: "A hands-on program for turning business data into dashboards, KPIs and reports that leaders actually use — from defining the right metrics to building decision-ready BI solutions.",
        audience: "Six(6) Modules, 18 Live Sessions, 6 Tasks & 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["Business Data Foundations & KPI Design", "Data Modelling, SQL & Spreadsheet Analytics", "Dashboard Design & Data Visualisation", "BI Portfolio & Skill Monetisation"],
        priceLabel: "--", // TODO: add price
        ctaText: "Register →",
        ctaLink: "register.html?program=business-intelligence",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27m%20interested%20in%20the%20Business%20Intelligence%20program%20-%20saw%20it%20on%20Crea8it.%20Can%20you%20tell%20me%20more%3F"
    },
    {
        id: "software-design-development",
        for: ["learners"],
        title: "Software Design and Development",
        icon: "icon-terminal",
        tag: "Active",
        tagClass: "open",
        img: "assets/prog-sdd.jpg",
        rot: "rot--5",
        description: "A full program for learning how to design, build and ship real software — from programming foundations and architecture to full-stack development, deployment and maintenance.",
        audience: "Twelve(12) Modules, 36 Live Sessions, 12 Tasks & 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["Programming Foundations & Problem Solving", "Software Architecture & System Design", "Full-Stack Application Development", "Deployment, Testing & Software Career Launch"],
        priceLabel: "--", // TODO: add price
        ctaText: "Register →",
        ctaLink: "register.html?program=software-design-development",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27m%20interested%20in%20the%20Software%20Design%20and%20Development%20program%20-%20saw%20it%20on%20Crea8it.%20Can%20you%20tell%20me%20more%3F"
    },
    {
        id: "applied-ai-productivity",
        aliases: ["build-in-public"],
        for: ["builders", "organisations"],
        title: "Applied AI and Productivity",
        icon: null,
        tag: "Active",
        tagClass: "open",
        img: "assets/AppliedAI.jpeg",
        rot: "rot--2",
        description: "A hands-on program for learning how to use AI tools, build AI-powered workflows, automate tasks and apply AI to real-world professional and business problems..",
        audience: "Four(4) Modules, 12 Live Sessions, 4 Tasks and 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["AI Foundation & Prompt Mastery", "AI Tools Mastery & Application", "AI Workflow & Integration", "AI Skills Monetisation & Distribution"],
        priceLabel: "--",
        ctaText: "Register →",
        ctaLink: "register.html?program=applied-ai-productivity",
        proposalLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27d%20like%20a%20proposal%20to%20run%20the%20Applied%20AI%20and%20Productivity%20program%20for%20my%20team%20-%20saw%20it%20on%20Crea8it.",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27d%20like%20to%20join%20the%20Applied%20AI%20and%20Productivity%20program%20-%20saw%20it%20on%20Crea8it."
    },
    {
        id: "zero-to-one",
        for: ["builders"],
        title: "Zero to 1",
        icon: "icon-flask",
        tag: "Active",
        tagClass: "open",
        img: "assets/zerops.jpeg",
        rot: "rot--3",
        description: "An idea validation and startup launch program for founders and indie hackers building real businesses from scratch. You don't just learn here — you EXECUTE.",
        audience: "8 Modules, 16 Live Sessions, 4 Tasks & 1 Product.", // DRAFT: edit to match the real program
        covers: ["Idea Validation", "Business Model Development & Market Discovery", "MVP Design & Building", "Launch, Distribution & Monetization"],
        priceLabel: "--",
        ctaText: "Register →",
        ctaLink: "register.html?program=zero-to-one",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27d%20like%20to%20join%20the%20Zero%20to%201%20lab%20program-%20saw%20it%20on%20Crea8it."
    },
    {
        id: "business-market-development",
        for: ["builders", "organisations"],
        title: "Business and Market Development",
        icon: "icon-toolbox",
        tag: "Active",
        tagClass: "open",
        img: "assets/prog-market.svg", // DRAFT placeholder poster - replace with your own
        rot: "rot--1",
        description: "A practical program for finding, reaching and winning customers — from market research and positioning to sales, partnerships and a growth plan you can act on.",
        audience: "Six(6) Modules, 18 Live Sessions, 6 Tasks & 1 Capstone Project.", // DRAFT: edit to match the real program
        covers: ["Market Research & Customer Discovery", "Positioning, Pricing & Value Proposition", "Sales, Partnerships & Distribution", "Growth Strategy & Business Development Plan"],
        priceLabel: "--",
        ctaText: "Register →",
        ctaLink: "register.html?program=business-market-development",
        proposalLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27d%20like%20a%20proposal%20to%20run%20the%20Business%20and%20Market%20Development%20program%20for%20my%20team%20-%20saw%20it%20on%20Crea8it.",
        whatsappLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27d%20like%20to%20join%20the%20Business%20and%20Market%20Development%20program%20-%20saw%20it%20on%20Crea8it."
    },
    {
        id: "corporate-culture-development",
        for: ["organisations"],
        enrol: "proposal", // organisations request a proposal instead of using the individual register form
        title: "Corporate Culture Development",
        icon: "icon-gear",
        tag: "For Teams",
        tagClass: "open",
        img: "assets/prog-culture.svg", // DRAFT placeholder poster - replace with your own
        rot: "rot--2",
        description: "A facilitated program that helps organisations define, build and sustain a healthy, high-performing culture — from shared values and ways of working to feedback habits that stick.",
        audience: "Tailored to your team — typically 4 modules of facilitated sessions.", // DRAFT: edit to match the real program
        covers: ["Culture Assessment & Diagnosis", "Values, Behaviours & Ways of Working", "Feedback, Communication & Collaboration", "Culture Rollout & Sustainability Plan"],
        priceLabel: "Custom",
        ctaText: "Request a Proposal →",
        ctaLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27d%20like%20a%20proposal%20for%20the%20Corporate%20Culture%20Development%20program%20for%20my%20organisation%20-%20saw%20it%20on%20Crea8it."
    },
    {
        id: "strategic-leadership",
        for: ["organisations"],
        enrol: "proposal",
        title: "Strategic Leadership",
        icon: "icon-trophy",
        tag: "For Teams",
        tagClass: "open",
        img: "assets/prog-leadership.svg", // DRAFT placeholder poster - replace with your own
        rot: "rot--3",
        description: "A leadership program for managers and executives on setting direction, making sound decisions, aligning teams and leading change through to results.",
        audience: "Tailored to your team — typically 6 modules of facilitated sessions.", // DRAFT: edit to match the real program
        covers: ["Strategic Thinking & Decision-Making", "Leading Teams & Managing Performance", "Change Leadership & Stakeholder Alignment", "Execution, Accountability & Measuring Results"],
        priceLabel: "Custom",
        ctaText: "Request a Proposal →",
        ctaLink: "https://wa.me/2348096506034?text=Hi%20Abdul%2C%20I%27d%20like%20a%20proposal%20for%20the%20Strategic%20Leadership%20program%20for%20my%20organisation%20-%20saw%20it%20on%20Crea8it."
    }
];

const RESOURCES = [
    {
        id: "enter-ai",
        title: "Enter AI",
        icon: "icon-book",
        tag: "Playbook",
        tagClass: "open",
        img: "assets/EntAI.jpg",
        rot: "rot--4",
        priceLabel: "₦5,000",
        priceSticker: "₦5,000",
        stickerStyle: "",
        description: "A comprehensive guide for AI career launch. Over 10 downloads 📥 and counting · 20% of active readers 🧑‍🏫 have successfully broken into AI 🚀 · No CS degree is not a barrier · real steps and tested strategies 🧩.",
        ctaText: "Buy Book →",
        ctaLink: "https://flutterwave.com/pay/uuzhcwanejde?dl=1"
    },
    {
        id: "talk-to-the-machine",
        title: "Talk to the Machine",
        icon: "icon-book",
        tag: "Playbook",
        tagClass: "soon",
        img: "assets/T2M.jpeg",
        rot: "rot--5",
        priceLabel: "Free",
        priceSticker: "Free",
        stickerStyle: "background:var(--accent3);color:#0c1a15;",
        description: "A practical field guide to working with AI tools day-to-day — prompts, workflows, and mental models for getting real output instead of generic answers.",
        ctaText: "Read Book →",
        ctaLink: "https://app.box.com/s/qluhjskz4smsz0158nij9qmz4a28al6d"
    },

   {
        id: "continous-improvement",
        title: "Continous Improvement",
        icon: "icon-book",
        tag: "Playbook",
        tagClass: "soon",
        img: "assets/SWOT.jpg",
        rot: "rot--5",
        priceLabel: "Free",
        priceSticker: "Free",
        stickerStyle: "background:var(--accent3);color:#0c1a15;",
        description: "A discourse guide on using SWOT framework for continous improvement.",
        ctaText: "Read Guide →",
        ctaLink: "https://app.box.com/s/lz0ucj2iqqshbu8gg10p8g9n8qubzjzv"
    },
    
    {
        id: "saas-pricing",
        title: "SaaS Product Pricing",
        icon: "icon-book",
        tag: "Playbook",
        tagClass: "soon",
        img: "assets/sas.jpg",
        rot: "rot--5",
        priceLabel: "Free",
        priceSticker: "Free",
        stickerStyle: "background:var(--accent3);color:#0c1a15;",
        description: "A discourse guide for pricing SaaS products.",
        ctaText: "Read Guide →",
        ctaLink: "https://app.box.com/s/b3v067isoufuur2p70onu51gjxkar0pk"
      }
];

/*
  Two testimonial shapes are supported:
  - type "photo"  → a screenshot / shout-out image, shown in the polaroid carousel
  - type "quote"  → a written testimonial, shown as a quote card on impact.html
  Mix and match freely — add as many of either as you like.
*/
const TESTIMONIALS = [
    {
        id: "testx1",
        type: "photo",
        img: "assets/Testx1.png",
        alt: "Reader testimonial 1",
        caption: "reader love 💚"
    }
];

/*
  BUILDERS powers the Wall of Impact on impact.html.
  Add one block per builder after each cohort. Nothing shows unless optIn is true,
  so a person is only ever listed with their consent.

  tier (optional; defaults to "build" if there is a project, else "completed"):
    "spotlight" → large card with photo, project, summary, optional quote
    "build"     → smaller card with project and summary
    "completed" → name only, in the "Also completed" strip

  Fields (only name and optIn are required):
    name, program, cohort, project, summary, link (https://…),
    certId (links to verify.html?id=…), photo (image path), quote, optIn (true)

  Example:
  {
      id: "b001",
      name: "Full Name",
      program: "Break into Tech",
      cohort: "Cohort 1",
      tier: "spotlight",
      project: "What they built",
      summary: "One line on what they shipped or achieved.",
      link: "https://example.com",
      certId: "C8L-2026-XXXXXXXX",
      photo: "assets/builders/full-name.jpg",
      quote: "Optional one-liner in their own words.",
      optIn: true
  }
*/
const BUILDERS = [
  /*
    {
      id: "b001",
      name: "Amara Waller",
      program: "Break into Tech",
      cohort: "Cohort 1",
      tier: "spotlight",
      project: "What they built",
      summary: "One line on what they shipped or achieved.",
      link: "https://example.com",
      certId: "C8L-2026-XXXXXXXX",
      photo: "assets/builders/281.png",
      quote: "Optional one-liner in their own words.",
      optIn: true
   }
   
*/



  
];
