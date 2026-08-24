// Conference presentations extracted from Oleksandr_Sverdlov_Publications-2.pdf (last updated by Alex: Aug 26, 2026)
// mode: onsite | online
// type: presentation | panel
const CONFERENCES = [
  {
    year: 2026,
    event: "JSM 2026",
    dates: "August 1–06, 2026",
    location: "Boston, MA",
    url: "https://ww2.amstat.org/meetings/jsm/2026/onlineprogram/session.cfm?id=5338",
    mode: "onsite",
    type: "presentation",
    label: "Invited Session Presentation",
    title: "From Data Scarcity to Data-Driven Hope: Systematizing Drug Repurposing for Rare Diseases with Large Language Models",
    session: "Advancing Clinical Research with Large Language Models: Unveiling EHR Insights and Efficiency",
    slides: "assets/conferences/2026-jsm-drug-repurposing-llm.pptx",
    slidesLabel: "Download slides (PPTX)"
  },
  {
    year: 2026,
    event: "ISoP Webinar",
    dates: "July 9, 2026",
    location: "Online",
    url: "https://www.isop.org/home",
    mode: "online",
    type: "presentation",
    label: "Online Presentation",
    title: "Pharmacometrics Meets Statistics: Building Bridges for Modern Drug Development",
    slides: "assets/conferences/2026-isop-webinar-pmx-statistics.pdf",
    slidesLabel: "Download slides (PDF)"
  },
  {
    year: 2026,
    event: "mODa 14",
    dates: "June 14–19, 2026",
    location: "Drongen Abbey, Belgium",
    url: "https://martinavandebroek.github.io/mODa14/",
    mode: "onsite",
    type: "presentation",
    label: "Invited Session Presentation",
    title: "Optimal Experimental Designs for Wiener Process Models in Clinical Research Studies",
    session: "Model based design of experiments with applications to Pharmaceutical Industry",
    slides: "assets/conferences/2026-moda14-wiener-process-designs.pdf",
    slidesLabel: "Download slides (PDF)"
  },
  {
    year: 2026,
    event: "ADMTP Workshop",
    dates: "June 1–3, 2026",
    location: "Newcastle University",
    url: "https://admtp.github.io/ADMTP2026/index.html",
    mode: "onsite",
    type: "presentation",
    label: "Contributed Session Presentation",
    title: "Estimands for Randomized Discontinuation Designs: A Viewpoint on Causal Questions and Two-Stage Data Integration",
    session: "Session 1 — Platform Trials & Operational/Regulatory Adaptations",
    slides: "assets/conferences/2026-admtp-estimands-rdd.pdf",
    slidesLabel: "Download slides (PDF)"
  },
  {
    year: 2026,
    event: "NESS 2026",
    dates: "May 28–29, 2026",
    location: "University of Connecticut, Storrs, CT",
    url: "https://symposium.nestat.org/images/ness_book_may_27.pdf",
    mode: "onsite",
    type: "presentation",
    label: "Contributed Session Presentation",
    title: "Bayesian adaptive randomization: Methodology and recent applications in clinical trials",
    session: "Use of Bayesian Statistics in Clinical Development (IS-30)",
    slides: "assets/conferences/2026-ness-bayesian-rar.pdf",
    slidesLabel: "Download slides (PDF)"
  },
  {
    year: 2026,
    event: "ASGCT 2026 Annual Meeting",
    dates: "May 11–15, 2026",
    location: "Boston, MA",
    url: "",
    mode: "onsite",
    type: "presentation",
    label: "Invited Session Presentation",
    title: "Planning for Success of Gene Therapy Development: From Single Patients to Regulatory Science: A Statistician’s Perspective",
    slides: "assets/conferences/2026-asgct-gene-therapy-planning.pdf",
    slidesLabel: "Download slides (PDF)"
  },
  {
    year: 2026,
    event: "COG New England 2026 Meeting",
    dates: "April 28–29, 2026",
    location: "Boston Marriott Burlington, MA",
    url: "https://www.thepbcgroup.com/cog-new-england",
    mode: "onsite",
    type: "panel",
    label: "Interactive Panel",
    title: "Right Place, Right AI: Choose Your AI Services Correctly"
  },
  {
    year: 2025,
    event: "DahShu Data Science Symposium",
    dates: "October 16–18, 2025",
    location: "University of Connecticut, Storrs, CT",
    url: "https://dahshu.wildapricot.org/events",
    mode: "onsite",
    type: "presentation",
    label: "Contributed Session Presentation",
    title: "An LLM-Powered Framework for Drug Repurposing in Rare Diseases",
    slides: "assets/conferences/2025-dahshu-llm-drug-repurposing.pdf",
    slidesLabel: "Download slides (PDF)"
  },
  {
    year: 2025,
    event: "NERDS",
    dates: "October 9–10, 2025",
    location: "Hyatt Regency Boston/Cambridge",
    url: "https://archive.nestat.org/raredisease2025/html/",
    mode: "onsite",
    type: "presentation",
    label: "Contributed Session Presentation",
    title: "Integrating natural history insights into clinical development planning for gene therapy in a rare neurodegenerative disorder",
    slides: "assets/conferences/2025-nerds-natural-history-gene-therapy.pdf",
    slidesLabel: "Download slides (PDF)"
  },
  {
    year: 2025,
    event: "ICSA Midwest Chapter & NIC-ASA Joint Fall Meeting",
    dates: "October 2–3, 2025",
    location: "Sponsored by AbbVie and Astellas Pharma",
    url: "https://community.amstat.org/northeasternillinoischapter/home",
    mode: "online",
    type: "presentation",
    label: "Online Presentation",
    title: "Optimizing gene therapy trial design in a rare neuropathy: A case study using a pharmacometrics-informed simulation framework",
    slides: "assets/conferences/2025-icsa-midwest-gene-therapy-pmx.pdf",
    slidesLabel: "Download slides (PDF)"
  },
  {
    year: 2025,
    event: "Disruptive Technology for Clinical Trials Summit",
    dates: "October 7, 2025",
    location: "Boston, MA",
    url: "https://www.amg-world.co.uk/disruptive-technology-clinical-trials/",
    mode: "onsite",
    type: "presentation",
    label: "Invited Presentation",
    title: "The role of technology in advancing sustainable practices in clinical research",
    slides: "assets/conferences/2025-disruptive-technology-sustainability.pdf",
    slidesLabel: "Download slides (PDF)"
  },
  {
    year: 2025,
    event: "Penn State Seminar",
    dates: "September 10, 2025",
    location: "Online",
    url: "",
    mode: "online",
    type: "presentation",
    label: "Invited Online Presentation",
    title: "Investigating the utility of locally optimal restricted designs for phase I/II dose optimization clinical trials"
  },
  {
    year: 2025,
    event: "JSM 2025",
    dates: "August 4–7, 2025",
    location: "Nashville, TN",
    url: "https://ww2.amstat.org/meetings/jsm/2025/onlineprogram/abstract.cfm?sid=2294&tid=2749",
    mode: "onsite",
    type: "presentation",
    label: "Contributed Session Presentation",
    title: "Optimizing phase 1/2 clinical trial designs using metaheuristics",
    session: "Metaheuristic Algorithms for Finding Optimal Experimental Designs For Biomedical and Related Studies"
  },
  {
    year: 2025,
    event: "ICSA 2025",
    dates: "June 15–18, 2025",
    location: "University of Connecticut, Storrs, CT",
    url: "https://symposium2025.icsa.org/program-agenda/",
    mode: "onsite",
    type: "presentation",
    label: "Contributed Session Presentation",
    title: "Designing and Optimizing a Gene Therapy Clinical Development Program for a Rare Neurodegenerative Indication",
    session: "Recent Developments and Insights in Gene Therapy Research: Empowering Drug Development through Statistical Science"
  },
  {
    year: 2025,
    event: "COG New England 2025 Meeting",
    dates: "April 29–30, 2025",
    location: "Boston, MA",
    url: "https://www.thepbcgroup.com/post/cog-new-england-2025-meeting-review",
    mode: "onsite",
    type: "panel",
    label: "Interactive Panel",
    title: "Opportunities and Obstacles with AI in Clinical Trials"
  },
];

// Short courses taught
const SHORT_COURSES = [
  {
    venue: "Uppsala University",
    dates: "",
    format: "Face-to-face and remote",
    title: "Short course on adaptive/randomized clinical trial design",
    description: "A short course covering the design and analysis of adaptive and randomized clinical trials, delivered both face-to-face and remotely.",
    url: "",
    slides: []
  },
  {
    venue: "ADMTP Workshop, Newcastle University",
    dates: "June 1–3, 2026",
    format: "In-person, 3.5-hour course",
    title: "Designing better trials: Advanced randomization methods for modern clinical research",
    description: "A 3.5-hour course co-taught with Johannes Krisam, Yevgen Ryeznik, and Diane Uschner for the Randomization Working Group, covering the foundations of restricted randomization for multi-arm and platform trials through to response-adaptive randomization.",
    url: "https://admtp.github.io/ADMTP2026/course.html",
    slides: [
      {file: "assets/conferences/admtp-short-course-lecture1-overview.pdf", label: "Lecture 1 — Overview (PDF)"},
      {file: "assets/conferences/admtp-short-course-lecture2-restricted-randomization.pdf", label: "Lecture 2 — Advanced Restricted Randomization for Multi-Arm and Platform Trials (PDF)"},
      {file: "assets/conferences/admtp-short-course-lecture3-response-adaptive-randomization.pdf", label: "Lecture 3 — Response-Adaptive Randomization (PDF)"}
    ]
  }
];
