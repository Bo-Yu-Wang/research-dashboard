// Edit this file on GitHub, then Commit changes. Dates: YYYY-MM-DD.
// This site is PUBLIC on ordinary GitHub Pages. Keep confidential data out.
const dashboard = {
  title: "Research Dashboard",
  subtitle: "Personal academic research planning",
  supervisors: ["Direct supervisor: Dr. Example", "Chief supervisor: Prof. Example"],
  interests: ["Structural reliability analysis", "Imprecise probability", "Time-dependent reliability"],
  timeline: { start: "2026-11-01", months: 4 },
  tasks: [
    { name: "Journal paper A", color: "rose", periods: [["2026-11-01", "2027-01-10"]] },
    { name: "Journal paper B", color: "yellow", periods: [["2026-11-01", "2026-11-20"], ["2027-01-21", "2027-02-10"]] },
    { name: "Numerical examples", color: "green", periods: [["2026-12-01", "2027-02-20"]] },
    { name: "Conference slides", color: "purple", periods: [["2027-02-11", "2027-02-28"]] }
  ],
  conferences: [
    { year: "2027", name: "ICASP15", link: "https://www.icasp15.com/", location: "Melbourne, Australia", dates: "13–16/12/2027" }
  ],
  papers: [
    { type: "Journal", title: "Example manuscript A", authors: ["Author A", "Author B"], journal: "Target journal", status: "Writing the first draft", project: "–", comment: "Submission date: TBD" },
    { type: "Journal", title: "Example manuscript B", authors: ["Author A"], journal: "Target journal", status: "Planned", project: "–", comment: "Submission date: TBD" }
  ]
};
