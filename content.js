// Edit this file to update the site. Keep the quotes and commas.
const GH = "https://github.com/ethanharveyuq";
const SECTIONS = [
{ title: "About",
  text: "Fourth-year BE(Hons)/ME software engineering student and Vice-Chancellor’s Scholar at UQ, focused on low-level systems, high-performance computing, AI and mathematics." },

{ title: "Currently working on", items: [
  { name: "C++ multiplayer game engine",
    text: "A from-scratch client/server engine targeting 100 concurrent clients, with a focus on latency and throughput.",
    skills: "C++, networking, concurrency, profiling" }]},

{ title: "Projects", items: [
  { name: "Molecular dynamics parallelisation",
    text: "Lennard-Jones simulator written from scratch, made 27x faster than the scalar baseline on an HPC cluster.",
    skills: "C++, AVX2, OpenMP, SLURM, perf",
    links: [["Code", GH + "/lennard-jones-molecular-dynamics"]] },
  { name: "Lightning strike localisation",
    text: "Estimates strike position and time from GPS-timestamped arrivals across a community network of about 49 detectors.",
    skills: "Python, SciPy, PostgreSQL, TDOA, nonlinear least squares" },
  { name: "Graduation video clipper",
    text: "Cuts hour-long ceremony recordings into per-graduate clips using speech recognition and person tracking.",
    skills: "WhisperX, fuzzy matching, computer vision" },
  { name: "Accreditation helper",
    text: "Team-built, startup-style tool that helps universities organise and automate accreditation cycles." }]},

{ title: "Experience", items: [
  { name: "Research Assistant, UQ", date: "June – July 2026",
    text: "Built a PyTorch pipeline that identifies which of 49 power-grid sensors produced a signal, with over 60% accuracy.",
    skills: "Python, PyTorch, transformers, time series",
    links: [["Code", GH + "/power-anomaly-detection"]] },
  { name: "Intern, Edexia AI", date: "September 2025 – January 2026",
    text: "Evaluated internal LLM tools against structured test sets to find edge cases and inconsistencies.",
    skills: "LLM evaluation, prompt design" },
  { name: "UQ–Nantong Study Tour, China", date: "November – December 2026",
    text: "Four-week program building a team startup project." },
  { name: "Private tutor and assistant swimming coach",
    text: "Explaining and giving feedback clearly." }]},

{ title: "Education", items: [
  { name: "University of Queensland", date: "February 2024 – December 2028",
    text: "Bachelor of Engineering (Honours) / Master of Engineering, Software. GPA 6.26/7." }]},

{ title: "Awards", items: [
  { name: "1st, UQCS Citadel Cybersecurity Challenge" },
  { name: "Dean’s Commendation for Academic Excellence", date: "2026" },
  { name: "UQ Vice-Chancellor’s Scholarship", date: "2024 – present" },
  { name: "ATAR 99.95", date: "2023" }]},

{ title: "Extracurricular/Hobbies", items: [
  { name: "Competitive swimming",
  text: "National-level competitive swimmer with top 20 national rankings and state medals; competed at the 2026 Commonwealth Games Trials while studying full-time." } ] },

{ title: "Contact", items: [
  { name: "Brisbane, Australia",
    links: [["Email", "mailto:ethanjharvey06@gmail.com"],
            ["LinkedIn", "https://www.linkedin.com/in/ethanharvey-9b308827a/"],
            ["GitHub", GH]] }]}
];