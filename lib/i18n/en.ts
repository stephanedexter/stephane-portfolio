import type { Dictionary } from "./types";

export const en: Dictionary = {
  locale: "en",
  metaTitle: "Dexter Stephane METSANOU TSAFACK | Operations Research & Data Science",
  metaDescription:
    "Research engineer, PhD student in Operations Research and Data Science specializing in healthcare digital twins, patient pathway modeling, optimization, simulation, and process mining.",

  nav: {
    home: "Home",
    about: "About",
    research: "Research",
    projects: "Projects",
    publications: "Publications",
    certifications: "Certifications",
    demos: "Demos",
    blog: "Blog",
    contact: "Contact",
  },

  footer: {
    bio: "Research engineer, PhD student in Operations Research & Data Science specializing in healthcare digital twins, simulation, optimization and process mining.",
    navigationTitle: "Navigation",
    connectTitle: "Connect",
    location: "Tours, France",
    rights: "All rights reserved.",
    builtWith: "Built with Next.js, TailwindCSS & Framer Motion.",
  },

  common: {
    readArticle: "Read Article",
    openDemo: "Open Demo",
    details: "Details",
    viewPdf: "Request PDF",
    bibtex: "Copy BibTeX",
    citation: "Copy Citation",
    verifyCredential: "Program Details",
    certificate: "View Details",
    certificatePdf: "View PDF",
    downloadCv: "Download CV",
    viewProjects: "View Projects",
    explore: "Explore",
    backToBlog: "Back to Blog",
    backToDemos: "Back to Demos",
    copyLink: "Copy Link",
    copied: "Copied!",
    close: "Close",
  },

  home: {
    tagline: "Operations Research • Data Science • Healthcare Systems",
    namePrefix: "Dexter Stephane",
    nameSuffix: "METSANOU TSAFACK",
    intro:
      "Research engineer, PhD student in Operations Research and Data Science working on healthcare digital twins, patient pathway modeling, discrete-event simulation, optimization and process mining for decision support in healthcare systems.",
    stats: [
      { value: "Research engineer", label: "PhD Student" },
      { value: "OR", label: "Optimization" },
      { value: "AI", label: "Data Science" },
      { value: "DT", label: "Digital Twin" },
    ],
    highlights: [
      {
        title: "Research",
        description:
          "Healthcare digital twins, patient pathway modeling, simulation, optimization and process mining.",
        href: "/research",
      },
      {
        title: "Projects",
        description:
          "Optimization, data science, healthcare analytics, clustering and simulation projects.",
        href: "/projects",
      },
      {
        title: "Demos",
        description:
          "Interactive dashboards and visual analytics for healthcare systems and patient flows.",
        href: "/demos",
      },
    ],
  },

  about: {
    eyebrow: "ABOUT ME",
    titlePrefix: "Researcher in",
    titleHighlight: "Operations Research",
    titleSuffix: "& Data Science",
    intro:
      "Research engineer, PhD student specializing in healthcare digital twins, patient pathway modeling, process mining, simulation and optimization for healthcare systems.",
    chips: ["Digital Twins", "Optimization", "Simulation", "Process Mining"],
    infoCard: {
      field: "PhD Field",
      institution: "Institution",
      area: "Research Area",
      languages: "Languages",
    },
    infoCardValues: {
      field: "Operations Research",
      institution: "University of Tours",
      area: "Healthcare Systems",
      languages: "FR / EN",
    },
    experienceEyebrow: "EXPERIENCE",
    experienceTitle: "Professional Journey",
    experience: [
      {
        title: "PhD Researcher",
        org: "University of Tours — LIFAT / ROOT",
        description:
          "Research on healthcare digital twins, process mining, patient pathway analysis, simulation and optimization under uncertainty.",
      },
      {
        title: "Renault Group",
        org: "Optimization R&D Engineer",
        description:
          "Development of optimization approaches for 2D bin packing and logistics loading problems.",
      },
      {
        title: "SOBEBRA",
        org: "Optimization Engineer",
        description:
          "Resource planning optimization, operational analysis and performance evaluation.",
      },
      {
        title: "Data Science & AI",
        org: "Research & Projects",
        description:
          "Machine learning, clustering, predictive analytics, deep learning and healthcare data analysis.",
      },
    ],
  },

  research: {
    eyebrow: "Research",
    titlePrefix: "Digital Twins for",
    titleHighlight: "Healthcare Pathway Planning",
    intro:
      "My PhD research focuses on modeling and planning patient care pathways by integrating uncertainty, dynamic system evolution, process mining, discrete-event simulation and optimization.",
    chips: [
      "Healthcare Systems",
      "Patient Pathways",
      "Process Mining",
      "DES Simulation",
      "Optimization",
    ],
    axes: [
      {
        title: "Healthcare Digital Twin",
        tag: "Digital Twin",
        color: "text-[var(--hue-violet)]",
        border: "hover:border-[var(--hue-violet)]",
        description:
          "Design of a digital twin architecture for hospital systems, connecting real patient pathways, resources, event logs, simulation models and optimization modules.",
      },
      {
        title: "Patient Pathway Modeling",
        tag: "Care Pathways",
        color: "text-[var(--hue-sky)]",
        border: "hover:border-[var(--hue-sky)]",
        description:
          "Modeling theoretical and observed patient pathways by integrating activities, temporal constraints, resources, deviations and clinical trajectory evolution.",
      },
      {
        title: "Process Mining",
        tag: "Event Logs",
        color: "text-[var(--hue-emerald)]",
        border: "hover:border-[var(--hue-emerald)]",
        description:
          "Discovery and conformance analysis of patient pathways from event logs to detect deviations, recurrent variants and organizational patterns.",
      },
      {
        title: "Discrete-Event Simulation",
        tag: "Simulation",
        color: "text-[var(--hue-rose)]",
        border: "hover:border-[var(--hue-rose)]",
        description:
          "Simulation of patient flows and hospital resource utilization to evaluate scenarios, waiting times, occupancy rates and organizational strategies.",
      },
      {
        title: "Optimization under Uncertainty",
        tag: "Optimization",
        color: "text-[var(--hue-amber)]",
        border: "hover:border-[var(--hue-amber)]",
        description:
          "Development of optimization models for resource allocation, planning and decision support while considering uncertainty and dynamic system evolution.",
      },
      {
        title: "Decision Support Systems",
        tag: "Planning",
        color: "text-[var(--hue-cyan)]",
        border: "hover:border-[var(--hue-cyan)]",
        description:
          "Integration of data, simulation and optimization outputs into operational recommendations for healthcare managers and decision-makers.",
      },
    ],
    visionEyebrow: "Research Vision",
    visionTitle: "From hospital data to decision support",
    visionText:
      "The objective is to build a decision-support framework where real hospital data continuously informs virtual models. These models are used to analyze pathway deviations, simulate possible future states, evaluate planning scenarios and support resource allocation decisions.",
    steps: [
      { number: "01", label: "Collect event logs" },
      { number: "02", label: "Analyze patient pathways" },
      { number: "03", label: "Simulate care systems" },
      { number: "04", label: "Optimize decisions" },
    ],
  },

  projects: {
    eyebrow: "Projects",
    titlePrefix: "Research,",
    titleHighlight: "Optimization",
    titleSuffix: "& AI Projects",
    intro:
      "A selection of research, optimization, simulation, machine learning and healthcare analytics projects developed during academic and industrial experiences.",
    items: [
      {
        title: "Healthcare Digital Twin",
        description:
          "Digital twin architecture for healthcare systems integrating patient pathways, process mining, simulation and optimization.",
        technologies: ["Python", "Simulation", "Optimization", "Process Mining"],
        gradient: "from-violet-400 to-sky-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "Patient Pathway Clustering",
        description:
          "Clustering patient trajectories using temporal, resource and activity-based similarity measures for healthcare analytics.",
        technologies: ["Machine Learning", "Clustering", "Healthcare Analytics", "Python"],
        gradient: "from-emerald-400 to-teal-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "2D Bin Packing Optimization",
        description:
          "Optimization model and algorithms for truck and container loading developed during my Renault Group internship.",
        technologies: ["Operations Research", "Optimization", "Gurobi", "CPLEX"],
        gradient: "from-orange-400 to-rose-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "Process Mining for Healthcare",
        description:
          "Conformance checking and patient pathway discovery from healthcare event logs using process mining techniques.",
        technologies: ["PM4Py", "Event Logs", "Conformance", "Python"],
        gradient: "from-cyan-400 to-sky-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "Airport Optimization Projects",
        description:
          "Aircraft landing scheduling and airport counter allocation under uncertainty and operational constraints.",
        technologies: ["Stochastic Optimization", "Scheduling", "Simulation", "Operations Research"],
        gradient: "from-pink-400 to-fuchsia-400",
        github: "https://github.com/stephanedexter",
      },
      {
        title: "Deep Learning Projects",
        description:
          "Image segmentation, anomaly detection and machine learning projects using TensorFlow and PyTorch.",
        technologies: ["TensorFlow", "PyTorch", "Deep Learning", "Computer Vision"],
        gradient: "from-amber-300 to-orange-400",
        github: "https://github.com/stephanedexter",
      },
    ],
  },

  publications: {
    eyebrow: "Publications",
    titlePrefix: "Research Outputs",
    titleHighlight: "& Scientific Work",
    intro:
      "Research publications, conference work, optimization projects and scientific contributions related to healthcare systems, operations research and data science.",
    items: [
      {
        title: "Healthcare Digital Twin for Patient Pathway Planning",
        authors: "Dexter Stephane METSANOU TSAFACK",
        venue: "PhD Research — Work in Progress",
        year: "2026",
        type: "Work in Progress",
        abstract:
          "Ongoing PhD research on digital twins for healthcare systems, combining process mining, discrete-event simulation and optimization for patient pathway planning.",
        tags: ["PhD Research", "Digital Twin", "Healthcare", "Optimization"],
        bibtex:
          "@unpublished{metsanou2026digitaltwin,\n  author = {Metsanou Tsafack, Dexter Stephane},\n  title = {Healthcare Digital Twin for Patient Pathway Planning},\n  note = {PhD Research, Work in Progress},\n  institution = {University of Tours},\n  year = {2026}\n}",
      },
      {
        title: "Optimization of 2D Bin Packing for Trucks and Containers",
        authors: "Dexter Stephane METSANOU TSAFACK",
        venue: "Master's Thesis — University of Toulouse III / ENAC",
        year: "2024",
        type: "Master's Thesis",
        abstract:
          "Master's thesis focused on the optimization of 2D bin packing problems for logistics loading applications.",
        tags: ["Master Thesis", "Bin Packing", "Optimization", "Logistics"],
        bibtex:
          "@mastersthesis{metsanou2024binpacking,\n  author = {Metsanou Tsafack, Dexter Stephane},\n  title = {Optimization of 2D Bin Packing for Trucks and Containers},\n  school = {University of Toulouse III / ENAC},\n  year = {2024}\n}",
      },
      {
        title: "Cost Optimization in Supply Chain",
        authors: "Dexter Stephane METSANOU TSAFACK",
        venue: "Master's Thesis — IMSP",
        year: "2023",
        type: "Master's Thesis",
        abstract:
          "Research work on cost optimization in supply chain systems using operations research methods.",
        tags: ["Supply Chain", "Optimization", "Operations Research"],
        bibtex:
          "@mastersthesis{metsanou2023supplychain,\n  author = {Metsanou Tsafack, Dexter Stephane},\n  title = {Cost Optimization in Supply Chain},\n  school = {IMSP},\n  year = {2023}\n}",
      },
      {
        title: "ROADEF 2024 & PGMO 2024",
        authors: "Participant",
        venue: "Scientific Conferences",
        year: "2024",
        type: "Conference Participation",
        abstract:
          "Participation in scientific events related to operations research, optimization and decision support.",
        tags: ["Conference", "ROADEF", "PGMO", "Optimization"],
        bibtex:
          "@misc{metsanou2024roadefpgmo,\n  author = {Metsanou Tsafack, Dexter Stephane},\n  title = {ROADEF 2024 \\& PGMO 2024},\n  howpublished = {Conference Participation},\n  year = {2024}\n}",
      },
    ],
  },

  certifications: {
    eyebrow: "Certifications",
    titlePrefix: "Professional",
    titleHighlight: "Certifications",
    titleSuffix: "& Training",
    intro:
      "Certifications and professional learning experiences in data science, artificial intelligence, optimization and analytics.",
    items: [
      {
        title: "Google Data Analytics Professional Certificate",
        organization: "Google",
        description:
          "8-course professional program covering the full data analytics workflow: asking the right questions, cleaning and processing data, analysis, and communicating insights through visualization — using spreadsheets, SQL, R and Tableau.",
        gradient: "from-sky-400 to-cyan-300",
        verify: "https://coursera.org/verify/professional-cert/WLOQM2N8MQ4S",
        pdf: "/certificates/google-data-analytics.pdf",
        issued: "Sep 2024",
        skills: ["SQL", "R", "Tableau", "Spreadsheets", "Data Cleaning"],
      },
      {
        title: "PwC Data Analysis & Presentation Skills",
        organization: "PwC",
        description:
          "5-course specialization on data-driven decision making: solving business problems with Excel, advanced data visualization, and building presentations that turn analysis into a clear, persuasive narrative.",
        gradient: "from-amber-300 to-orange-400",
        verify: "https://coursera.org/verify/specialization/HW9MCLZWLTVX",
        pdf: "/certificates/pwc-data-analysis.pdf",
        issued: "Jan 2023",
        skills: ["Excel", "Business Analytics", "Data Visualization", "Data Storytelling"],
      },
      {
        title: "Learn to Program: The Fundamentals",
        organization: "University of Toronto",
        description:
          "Introductory course on programming fundamentals in Python — functions, loops, recursion and problem decomposition — taught by the Department of Computer Science.",
        gradient: "from-emerald-400 to-teal-400",
        verify: "https://coursera.org/verify/PCWAGFBVSC7R",
        pdf: "/certificates/learn-to-program-fundamentals.pdf",
        issued: "Feb 2023",
        skills: ["Python", "Programming Fundamentals", "Problem Solving"],
      },
      {
        title: "Deep Learning with PyTorch: Image Segmentation",
        organization: "Coursera Project Network",
        description:
          "Guided project building and training a deep learning model for image segmentation using the PyTorch framework.",
        gradient: "from-orange-400 to-rose-400",
        verify: "https://coursera.org/verify/2LF0YM0HCNSO",
        pdf: "/certificates/deep-learning-pytorch-image-segmentation.pdf",
        issued: "Oct 2024",
        skills: ["PyTorch", "CNNs", "Image Segmentation"],
      },
    ],
  },

  demos: {
    eyebrow: "Interactive Demos",
    titlePrefix: "Visualizations",
    titleHighlight: "& Research Demos",
    intro:
      "Interactive demonstrations and visual analytics related to healthcare systems, simulation, clustering and optimization.",
    dashboard1Title: "Patient Flow Dashboard",
    dashboard1Desc: "Weekly patient volume across the simulated healthcare system.",
    dashboard2Title: "Waiting Time Evolution",
    dashboard2Desc: "Average waiting time evolution in the simulated pathway.",
    chartDayLabel: "Day",
    chartPatientsLabel: "Patients",
    chartWaitingLabel: "Avg. waiting time (h)",
    items: [
      {
        slug: "patient-pathway-clustering",
        title: "Patient Pathway Clustering",
        description:
          "Interactive visualization of patient clustering based on activities, resources and temporal trajectories.",
        longDescription:
          "This demo groups simulated patient trajectories into clusters using temporal, resource and activity-based similarity measures. Each cluster represents a distinct care pattern — for example, patients with short, low-resource stays versus patients following longer, multi-department pathways. Exploring the clusters helps identify atypical trajectories that may indicate bottlenecks or care coordination issues.",
        gradient: "from-violet-400 to-sky-400",
        tags: ["Clustering", "Healthcare", "Machine Learning"],
        metrics: [
          { label: "Trajectories analyzed", value: "1,240" },
          { label: "Clusters identified", value: "5" },
          { label: "Avg. silhouette score", value: "0.61" },
        ],
      },
      {
        slug: "healthcare-digital-twin",
        title: "Healthcare Digital Twin",
        description:
          "Simulation-oriented representation of healthcare systems integrating patient flows and resources.",
        longDescription:
          "A simplified digital twin representation of a hospital unit, combining a discrete-event simulation of patient flows with live-style resource occupancy metrics. The model reacts to changes in patient arrival rates and resource availability, offering a sandbox to test 'what-if' scenarios such as adding beds or shifting staff allocation before applying changes in the real system.",
        gradient: "from-emerald-400 to-teal-400",
        tags: ["Digital Twin", "Simulation", "Optimization"],
        metrics: [
          { label: "Simulated beds", value: "48" },
          { label: "Avg. occupancy rate", value: "78%" },
          { label: "Scenarios evaluated", value: "12" },
        ],
      },
      {
        slug: "process-mining-explorer",
        title: "Process Mining Explorer",
        description: "Exploration of patient event logs and conformance checking visualizations.",
        longDescription:
          "This explorer discovers the actual patient pathway model directly from event logs, then checks how well individual patient traces conform to the expected clinical pathway. Deviations are highlighted so that recurring exceptions — skipped steps, unexpected reorderings, extended waits — become visible and actionable for process improvement.",
        gradient: "from-orange-400 to-rose-400",
        tags: ["Process Mining", "Event Logs", "Conformance"],
        metrics: [
          { label: "Events processed", value: "18,500" },
          { label: "Process variants", value: "34" },
          { label: "Conformance rate", value: "82%" },
        ],
      },
      {
        slug: "hospital-resource-dashboard",
        title: "Hospital Resource Dashboard",
        description: "Interactive dashboards for occupancy, waiting times and resource utilization analysis.",
        longDescription:
          "An operational dashboard summarizing occupancy, waiting times and staff/resource utilization across a simulated week. It is designed as a decision-support tool for healthcare managers, surfacing the periods and resources under the most pressure so that planning decisions can be prioritized accordingly.",
        gradient: "from-cyan-400 to-sky-400",
        tags: ["Dashboard", "Analytics", "Healthcare"],
        metrics: [
          { label: "Resources tracked", value: "9" },
          { label: "Peak day", value: "Friday" },
          { label: "Avg. wait time", value: "4.2h" },
        ],
      },
    ],
  },

  blog: {
    eyebrow: "Blog",
    titlePrefix: "Scientific",
    titleHighlight: "Articles",
    titleSuffix: "& Insights",
    intro:
      "Thoughts, research insights and technical articles about optimization, healthcare systems, simulation, process mining and data science.",
    articles: [
      {
        slug: "digital-twins-healthcare-systems",
        title: "Digital Twins for Healthcare Systems",
        category: "Healthcare",
        readTime: "8 min read",
        description:
          "How digital twins can support patient pathway planning, healthcare simulation and operational decision-making.",
        gradient: "from-violet-400 to-sky-400",
        content: [
          "A digital twin is a virtual representation of a real system that is continuously informed by data from its physical counterpart. In healthcare, this idea takes on a particular significance: rather than modeling a single machine or process, a healthcare digital twin needs to represent patients, staff, beds, equipment and the constantly evolving pathways that connect them.",
          "The value of such a twin comes from closing the loop between observation and decision. Event logs extracted from hospital information systems describe what actually happened to patients — which department they visited, how long they waited, which resources were used. A digital twin uses this data to keep a simulation model of the system up to date, so that the virtual system behaves like a faithful mirror of the real one.",
          "Once that mirror exists, it becomes possible to ask 'what if' questions safely: what happens to waiting times if we add two beds to the emergency department? What is the impact of reallocating a nurse from one ward to another during a specific shift? Because these questions are answered in simulation first, hospital managers can evaluate the consequences of a decision before committing real resources.",
          "Building a credible healthcare digital twin requires bringing together several disciplines: process mining to discover the real pathways from data, discrete-event simulation to reproduce system dynamics, and optimization to search for the best configuration of resources given operational constraints. My PhD research focuses specifically on this integration, with an emphasis on handling the uncertainty that is inherent to patient flows.",
          "The long-term goal is a decision-support framework where hospital managers can continuously monitor deviations between the planned and observed pathways, simulate the effect of corrective actions, and receive optimization-based recommendations — turning raw event data into concrete, actionable insight.",
        ],
      },
      {
        slug: "patient-pathway-clustering-process-mining",
        title: "Patient Pathway Clustering using Process Mining",
        category: "Process Mining",
        readTime: "10 min read",
        description:
          "Combining event logs, temporal information and resource utilization for patient trajectory clustering.",
        gradient: "from-emerald-400 to-teal-400",
        content: [
          "Not all patients follow the same journey through a healthcare system, even when they are treated for related conditions. Clustering patient trajectories is a way to bring structure to this diversity, grouping patients whose pathways share similar characteristics so that each group can be analyzed, monitored and planned for more effectively.",
          "The starting point is the event log: a chronological record of the activities each patient went through, typically extracted from a hospital information system. From this log, we can derive several families of features — which activities occurred and in what order, how long each step lasted, and which resources (beds, staff, equipment) were mobilized along the way.",
          "Combining temporal, activity-based and resource-based similarity measures produces a more complete picture of a pathway than any single dimension alone. Two patients might visit the same sequence of departments, yet one experiences long waits while the other moves through quickly — a difference that only becomes visible once temporal information is included in the comparison.",
          "Once trajectories are clustered, each group can be interpreted in clinical and operational terms: a cluster of short, low-resource pathways typically corresponds to routine cases, while a cluster of long, multi-department pathways often points to complex or complicated cases that deserve closer monitoring. Outlier trajectories that do not fit well into any cluster are frequently the most interesting from a quality-of-care perspective, since they can reveal coordination issues or unusual complications.",
          "This clustering approach feeds directly into the broader digital twin framework: by continuously updating clusters as new event data arrives, it becomes possible to detect shifts in the population of patients being treated, and to adapt resource planning accordingly.",
        ],
      },
      {
        slug: "optimization-under-uncertainty-healthcare",
        title: "Optimization under Uncertainty in Healthcare",
        category: "Optimization",
        readTime: "7 min read",
        description:
          "Using stochastic optimization and simulation for healthcare resource allocation and planning.",
        gradient: "from-orange-400 to-rose-400",
        content: [
          "Healthcare resource allocation is rarely a deterministic problem. Patient arrivals fluctuate, the length and severity of a stay is uncertain in advance, and staff availability changes from one shift to the next. Optimization models that ignore this uncertainty tend to produce plans that look efficient on paper but perform poorly once reality departs from the average case they were built around.",
          "Stochastic optimization addresses this by explicitly incorporating uncertainty into the decision-making process, rather than optimizing against a single 'expected' scenario. Instead of asking 'what is the best static bed allocation', the question becomes 'what allocation performs well across the range of plausible demand scenarios we might actually observe'.",
          "One practical way to explore this range is to combine optimization with discrete-event simulation. Simulation generates many plausible futures based on historical variability in arrivals, treatment durations and resource usage; optimization then searches for decisions — staffing levels, bed allocation, scheduling rules — that perform robustly across that whole set of futures, rather than being finely tuned to a single average trajectory.",
          "This combined simulation-optimization approach is particularly relevant for problems such as operating room scheduling, nurse rostering and emergency department capacity planning, where the cost of being wrong (patient waiting, staff burnout, cancelled procedures) is high and the underlying uncertainty cannot realistically be removed.",
          "In my research on healthcare digital twins, optimization under uncertainty is the component that turns a descriptive simulation model into a genuinely prescriptive decision-support tool — one that does not just show what might happen, but recommends what to do about it.",
        ],
      },
      {
        slug: "discrete-event-simulation-patient-flows",
        title: "Discrete-Event Simulation for Patient Flows",
        category: "Simulation",
        readTime: "6 min read",
        description:
          "Simulation-based evaluation of healthcare systems and patient flow management strategies.",
        gradient: "from-pink-400 to-fuchsia-400",
        content: [
          "Discrete-event simulation (DES) models a system as a sequence of events occurring at specific points in time — a patient arriving, a bed becoming free, a procedure ending — rather than as a continuous process. This makes it particularly well suited to healthcare systems, where patient flows are naturally structured around such discrete transitions between activities and resources.",
          "A DES model of a hospital unit typically represents patients as entities moving through a network of activities (triage, consultation, diagnostic tests, treatment, discharge), competing for shared resources (beds, staff, equipment) along the way. Randomness is introduced through probability distributions calibrated on historical data: inter-arrival times, service durations, and the likelihood of following one care path versus another.",
          "Once calibrated and validated against real observed data, such a model becomes a laboratory for testing operational changes without disrupting the real system. Questions like 'how would waiting times change if triage were staffed differently during peak hours' or 'what is the effect of a new fast-track pathway for minor cases' can be answered by running the simulation under the modified configuration and comparing key performance indicators.",
          "The strength of DES lies in its ability to capture the interactions and queuing effects that are difficult to anticipate through intuition alone — a small change in one part of the system can have non-obvious ripple effects elsewhere, and simulation makes these effects visible before they are experienced by real patients and staff.",
          "In the context of healthcare digital twins, DES provides the dynamic core of the model: the mechanism through which historical patterns discovered by process mining are turned into a living representation that can be stressed-tested and optimized.",
        ],
      },
      {
        slug: "machine-learning-healthcare-analytics",
        title: "Machine Learning for Healthcare Analytics",
        category: "Machine Learning",
        readTime: "9 min read",
        description: "Applications of machine learning and predictive analytics for healthcare operations.",
        gradient: "from-cyan-400 to-sky-400",
        content: [
          "Beyond simulation and optimization, machine learning contributes a complementary set of tools to healthcare analytics: models that learn patterns directly from historical data to support prediction, classification and anomaly detection tasks that would be difficult to specify through explicit rules.",
          "Predictive models are commonly used to anticipate patient flow — for example, forecasting the number of admissions in the coming hours or days so that staffing and bed allocation can be adjusted proactively rather than reactively. Similar techniques can estimate the expected length of stay for a newly admitted patient, which feeds directly into capacity planning.",
          "Classification models play a role in triage support and risk stratification, helping to flag patients whose profile suggests a higher risk of complications or extended stays, so that clinical attention and resources can be prioritized accordingly. Clustering techniques, discussed in more detail in a companion article on patient pathway clustering, provide an unsupervised complement — grouping patients or trajectories without requiring pre-defined labels.",
          "Anomaly detection is particularly useful for operational monitoring: identifying unusual patterns in resource usage, unexpected surges in specific activities, or deviations from typical care pathways that may warrant investigation. Because healthcare systems generate data continuously, these models can be integrated into monitoring dashboards for near real-time alerts.",
          "In an integrated healthcare digital twin, machine learning models act as an additional information layer that complements process mining and simulation — supplying forecasts and risk indicators that feed into optimization models when deciding how to allocate scarce resources.",
        ],
      },
      {
        slug: "conformance-checking-patient-pathways",
        title: "Conformance Checking in Patient Pathways",
        category: "Process Mining",
        readTime: "11 min read",
        description:
          "Analyzing deviations between theoretical and observed patient pathways using process mining techniques.",
        gradient: "from-amber-300 to-orange-400",
        content: [
          "Clinical pathways are usually designed with a theoretical, idealized sequence of steps in mind — a care protocol describing what should happen to a patient with a given condition. In practice, real patient journeys rarely follow this idealized sequence exactly: steps are skipped, reordered, repeated, or extended because of resource constraints, clinical judgment, or unforeseen complications.",
          "Conformance checking is the family of process mining techniques dedicated to measuring and explaining the gap between a theoretical process model and the traces actually observed in event logs. Rather than assuming the model is correct and the data is noise, conformance checking treats deviations as a signal worth investigating in their own right.",
          "Common conformance checking techniques align each observed trace against the reference model to identify exactly where and how it deviates — an extra activity was performed, an expected activity was skipped, or the order of two activities was swapped. Aggregating these alignments across many patients reveals recurring deviation patterns rather than isolated anomalies.",
          "These recurring patterns are often highly informative from an organizational perspective. A specific step that is systematically skipped for a subset of patients may point to a resource bottleneck, an ambiguity in the protocol, or a legitimate clinical adaptation that should be formally incorporated into an updated version of the pathway.",
          "In the context of healthcare digital twins, conformance checking closes an important feedback loop: it continuously compares the twin's reference model to what is actually happening in the physical system, surfacing the moments when the model itself needs to be revisited and updated to remain a faithful representation of care delivery.",
        ],
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    titlePrefix: "Let's",
    titleHighlight: "Connect",
    intro:
      "Open to research collaborations, academic opportunities, optimization projects and healthcare analytics discussions.",
    infoTitle: "Contact Information",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    linkedinValue: "View Profile",
    githubLabel: "GitHub",
    locationLabel: "Location",
    locationValue: "Tours, France",
    formTitle: "Send a Message",
    namePlaceholder: "Your Name",
    emailPlaceholder: "Your Email",
    messagePlaceholder: "Your Message",
    sendMessage: "Send Message",
    successMessage: "Message sent successfully ✅",
    errorMessage: "Something went wrong. Please try again.",
  },
};

export default en;
