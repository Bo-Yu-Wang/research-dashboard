// Edit this file on GitHub, then Commit changes. Dates: YYYY-MM-DD.
// This site is PUBLIC on ordinary GitHub Pages. Keep confidential data out.
const dashboard = {
  title: "Boyu’s Research Dashboard",
  subtitle: "Personal academic research planning",
  interests: ["Structural reliability analysis", "Imprecise probability", "Time-dependent reliability"],
  timeline: { end: "2027-05" },
  // New tasks automatically use the next color in ganttPalette (light) and ganttPaletteDark (dark); explicit colors may override them.
  ganttPalette: ["#2768e8", "#079e86", "#77a521", "#ed6842", "#7560d4", "#0598c8", "#d0900d", "#159c56", "#d44d80", "#3956bb"],
  ganttPaletteDark: ["#5593ff", "#28d2b4", "#a5d94c", "#ff9266", "#aa93ff", "#42c9ff", "#ffc34b", "#50d988", "#ff85b3", "#8096ff"],
  tasks: [
    { name: "Journal paper: TIRA-CL", periods: [["2026-08-01", "2026-10-31"], ["2026-11-21", "2026-12-10"]] },
    { name: "Journal paper: TIPP-C", periods: [["2026-08-01", "2026-08-20"], ["2026-10-21", "2026-11-30"]] },
    { name: "Journal paper: IS for dynamic reliability analysis", periods: [["2026-09-01", "2026-09-30"], ["2026-12-01", "2027-01-31"]] },
    { name: "Journal paper: Overview of epistemic uncertainty in TRA", periods: [["2027-01-01", "2027-03-30"]] },
    { name: "Idea: Reweighting", periods: [["2026-12-01", "2027-01-31"]] },
    { name: "Journal paper: SAMoM", periods: [["2026-12-01", "2027-03-31"]] }
  ],
  conferences: [
    { year: "2027", name: "15th International Conference on Applications of Statistics and Probability in Civil Engineering (ICASP15)", link: "https://www.icasp15.com/", location: "Melbourne, Victoria, Australia", dates: "Dec. 13-16", title: "To be determined", status: "Planned" },
    { year: "2026", name: "11th International Workshop on Reliable Engineering Computing (REC2026)", link: "https://rec2026.web.tu-dortmund.de/", location: "Dortmund, Germany", dates: "Sep. 2-6", title: "Hybrid Reliability Analysis with Uncertainty in Correlation Coefficients and First Two Statistical Moments", titleLink: "https://doi.org/10.17877/tudobooks-11.161", status: "Oral" },
    { year: "2024", name: "9th International Symposium on Reliability Engineering and Risk Management (ISRERM2024)", location: "Hefei, China", dates: "Oct.", title: "Reliability Analysis Considering Uncertain Correlation Coefficients as Interval Variables", status: "Oral" },
    { year: "2023", name: "14th International Conference on Applications of Statistics and Probability in Civil Engineering (ICASP14)", location: "Dublin, Ireland", dates: "Jul.", title: "The Method for Structural Reliability Analysis Considering the First Three Moments as Interval Variables", titleLink: "https://www.researchgate.net/publication/385504113_The_method_for_structural_reliability_analysis_considering_the_first_three_moments_as_interval_variables", status: "Oral" },
    { year: "2023", name: "第十二届全国结构设计基础与可靠性学术会议", location: "Xi‘an, China", dates: "Apr. 4-7", title: "前三阶矩为区间变量条件下的结构可靠度分析方法", status: "Oral" },
    { year: "2023", name: "International Forum on Reliability Engineering and Risk Management (IFRERM2023)", location: "Yokohama, Japan", dates: "Feb.", title: "Reliability Analysis Considering Uncertain Moments as Interval Variables", status: "Online Oral" }
  ],
  // Paper titles use Title Case; keep articles, conjunctions and prepositions lowercase.
  // Conference papers use abbreviation (plus year if omitted) with "City, Country" on a new line (omit state/province for AU/US/CA).
  papers: [
    { type: "Journal", title: "Third Moment Method for Reliability Analysis with Uncertain Moments Characterized as Interval Variables", link: "https://doi.org/10.1016/j.strusafe.2024.102499", authors: ["Bo-Yu Wang", "Xuan-Yi Zhang*", "Yan-Gang Zhao"], journal: "Structural Safety 111, 102499 (2024)", status: "Published", comment: "", history: [
      { date: "2023-02-03", journal: "RESS", event: "Submitted" },
      { date: "2023-12-15", journal: "RESS", event: "Rejected" },
      { date: "2023-12-27", journal: "SS", event: "Submitted" },
      { date: "2024-03-26", journal: "SS", event: "Revision 1 submitted" },
      { date: "2024-05-28", journal: "SS", event: "Revision 2 submitted" },
      { date: "2024-06-21", journal: "SS", event: "Revision 3 submitted" },
      { date: "2024-06-26", journal: "SS", event: "Accepted" }
    ] },
    { type: "Journal", title: "Third Moment Method for Reliability Analysis Involving Independent Parametric Probability-Boxes", link: "https://doi.org/10.1016/j.apm.2025.116488", authors: ["Bo-Yu Wang", "Xuan-Yi Zhang*", "Yan-Gang Zhao", "Marcos A. Valdebenito", "Matthias G.R. Faes"], journal: "Applied Mathematical Modelling 151, 116488 (2025)", status: "Published", comment: "", history: [
      { date: "2024-10-04", journal: "JEM", event: "Submitted" },
      { date: "2024-12-06", journal: "JEM", event: "Rejected" },
      { date: "2024-12-09", journal: "AMM", event: "Submitted" },
      { date: "2025-03-04", journal: "AMM", event: "Rejected" },
      { date: "2025-05-30", journal: "AMM", event: "Resubmitted" },
      { date: "2025-08-30", journal: "AMM", event: "Revision 1 submitted" },
      { date: "2025-09-29", journal: "AMM", event: "Revision 2 submitted" },
      { date: "2025-10-03", journal: "AMM", event: "Accepted" }
    ] },
    { type: "Journal", title: "Reliability Analysis with Uncertain Correlation Coefficients Modeled as Interval Variables", authors: ["Boyu Wang", "Xuan-Yi Zhang*", "Marcos", "Yan-Gang Zhao", "Matthias"], journal: "Structural Safety", status: "Rejected", comment: "", history: [
      { date: "2026-08-19", journal: "SS", event: "Submitted" },
      { date: "2026-10-25", journal: "SS", event: "Rejected" }
    ] },
    { type: "Journal", title: "TIRA-CL: Time-Dependent Imprecise Reliability Analysis with Interval-Valued Correlation Lengths", authors: ["Boyu Wang", "Xuan-Yi Zhang*", "Marcos", "Yan-Gang Zhao", "Matthias"], journal: "Aiming for RESS", status: "Writing the first draft", comment: "Submission date: -" },
    { type: "Journal", title: "IS for Dynamic Reliability of Linear Structures under Non-Gaussian Non-White Noise Excitation", authors: ["Xuan-Yi Zhang", "Fanglu Lian", "Boyu Wang*", "Yan-Gang Zhao", "Others to be added"], journal: "-", status: "Writing the first draft", comment: "Submission date: -" },
    { type: "Journal", title: "Time-Dependent Reliability Analysis of Engineering Structures under Epistemic Uncertainty: An Overview of Models and Methods", authors: ["To be discussed"], journal: "Aiming for Journal of Engineering Risk (JER)", status: "Planned", comment: "Submission date: -" },
    { type: "Journal", title: "SAMoM Considering the Parametric P-Box Random Variables", authors: ["Xuan-Yi Zhang", "Jiakun Liu", "Boyu Wang*", "Yan-Gang Zhao", "Others to be added"], journal: "-", status: "Planned", comment: "Submission date: -" },
    { type: "Conference", title: "Hybrid Reliability Analysis with Uncertainty in Correlation Coefficients and First Two Statistical Moments", link: "https://doi.org/10.17877/tudobooks-11.161", authors: ["Bo-Yu Wang", "Xuan-Yi Zhang", "Yan-Gang Zhao"], journal: "REC2026\nDortmund, Germany", status: "Published", comment: "" },
    { type: "Conference", title: "Reliability Analysis Considering Uncertain Correlation Coefficients as Interval Variables", authors: ["Bo-Yu Wang", "Xuan-Yi Zhang*", "Yan-Gang Zhao"], journal: "ISRERM2024\nHefei, China", status: "Published", comment: "" },
    { type: "Conference", title: "The Method for Structural Reliability Analysis Considering the First Three Moments as Interval Variables", link: "https://www.researchgate.net/publication/385504113_The_method_for_structural_reliability_analysis_considering_the_first_three_moments_as_interval_variables", authors: ["Boyu Wang", "Xuan-Yi Zhang", "Yan-Gang Zhao", "Zhao-Hui Lu"], journal: "ICASP14 (2023)\nDublin, Ireland", status: "Published", comment: "" },
    { type: "Conference", title: "Reliability Analysis Considering Uncertain Moments as Interval Variables", authors: ["Bo-Yu Wang", "Xuan-Yi Zhang*", "Yan-Gang Zhao"], journal: "IFRERM2023\nYokohama, Japan", status: "Published", comment: "Best Paper Award" }
  ]
};
