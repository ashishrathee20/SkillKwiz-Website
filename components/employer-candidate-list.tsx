"use client";

import { useMemo, useState } from "react";
import { Search, MapPin, Download } from "lucide-react";

type Candidate = {
  id: number;
  name: string;
  initial: string;
  company: string;
  skills: string[];
  percentile: number;
  location: string;
  color: string;
  report: string;
};

const CANDIDATES: Candidate[] = [
  { id: 1, name: "K. Pradeep Kishor", initial: "P", company: "SkillKwiz", skills: ["C#", "Java", "SQL"], percentile: 85, location: "Bangalore", color: "bg-green-600", report: "skillkwiz-report-k-pradeep-kishor.pdf" },
  { id: 2, name: "Manoj", initial: "M", company: "SkillKwiz", skills: ["C#", "Java", "SQL"], percentile: 85, location: "Bangalore", color: "bg-yellow-600", report: "skillkwiz-report-manoj.pdf" },
  { id: 3, name: "Kasiro", initial: "K", company: "SkillKwiz", skills: ["C#", "Java", "SQL"], percentile: 85, location: "Bangalore", color: "bg-teal-600", report: "skillkwiz-report-kasiro.pdf" },
  { id: 4, name: "Ravi", initial: "R", company: "SkillKwiz", skills: ["C#", "Java", "SQL"], percentile: 85, location: "Bangalore", color: "bg-blue-800", report: "skillkwiz-report-ravi.pdf" },
];

const SKILLS = ["C#", "Java", "SQL", "Python"];

export default function EmployerCandidateList() {
  const [gender, setGender] = useState({ male: true, female: false });
  const [selectedSkills, setSelectedSkills] = useState<string[]>(["C#"]);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [applied, setApplied] = useState({ query: "", location: "" });

  const toggleSkill = (skill: string) =>
    setSelectedSkills((s) => (s.includes(skill) ? s.filter((x) => x !== skill) : [...s, skill]));

  const results = useMemo(() => {
    const q = applied.query.trim().toLowerCase();
    const loc = applied.location.trim().toLowerCase();
    return CANDIDATES.filter(
      (c) =>
        (!q || c.name.toLowerCase().includes(q) || c.skills.some((s) => s.toLowerCase().includes(q))) &&
        (!loc || c.location.toLowerCase().includes(loc)) &&
        (selectedSkills.length === 0 || selectedSkills.some((s) => c.skills.includes(s)))
    );
  }, [applied, selectedSkills]);

  return (
    <div className="text-white">
      {/* Search bar */}
      <form
        className="mb-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-gray-600 md:grid-cols-[1.4fr_1fr_auto] md:rounded-full"
        onSubmit={(e) => {
          e.preventDefault();
          setApplied({ query, location });
        }}
      >
        <label className="flex items-center bg-[#1a2b4a] px-4 py-3">
          <Search className="mr-2 h-5 w-5 shrink-0 text-gray-400" aria-hidden="true" />
          <span className="sr-only">Candidate name or skill</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Candidate name / skill"
            className="w-full bg-transparent text-white focus:outline-none"
          />
        </label>
        <label className="flex items-center bg-[#1a2b4a] px-4 py-3">
          <MapPin className="mr-2 h-5 w-5 shrink-0 text-gray-400" aria-hidden="true" />
          <span className="sr-only">Location</span>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="w-full bg-transparent text-white focus:outline-none"
          />
        </label>
        <div className="flex items-center justify-end gap-3 bg-[#1a2b4a] px-4 py-3">
          <button
            type="button"
            className="text-white hover:text-gray-300"
            onClick={() => {
              setQuery("");
              setLocation("");
              setApplied({ query: "", location: "" });
            }}
          >
            Clear
          </button>
          <button type="submit" className="rounded-full bg-[#00bcd4] px-6 py-1 text-white hover:bg-[#00a5bb]">
            Search
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {/* Filters */}
        <aside className="overflow-hidden rounded-lg bg-[#4a63b3] md:col-span-1">
          <h2 className="p-4 text-xl font-medium">Filter</h2>
          <fieldset className="border-t border-blue-400 p-4">
            <legend className="sr-only">Gender</legend>
            <h3 className="mb-3 text-lg">Gender</h3>
            {(["male", "female"] as const).map((g) => (
              <label key={g} className="mb-2 flex items-center capitalize">
                <input
                  type="checkbox"
                  checked={gender[g]}
                  onChange={() => setGender((s) => ({ ...s, [g]: !s[g] }))}
                  className="mr-2 h-4 w-4"
                />
                {g}
              </label>
            ))}
          </fieldset>
          <fieldset className="border-t border-blue-400 p-4">
            <legend className="sr-only">Skills</legend>
            <h3 className="mb-3 text-lg">Skills</h3>
            {SKILLS.map((skill) => (
              <label key={skill} className="mb-2 flex items-center">
                <input
                  type="checkbox"
                  checked={selectedSkills.includes(skill)}
                  onChange={() => toggleSkill(skill)}
                  className="mr-2 h-4 w-4"
                />
                {skill}
              </label>
            ))}
          </fieldset>
        </aside>

        {/* Candidates */}
        <div className="space-y-4 md:col-span-3">
          {results.length === 0 && (
            <p className="rounded-lg bg-[#4a63b3]/80 p-6 text-center">No candidates match your filters.</p>
          )}
          {results.map((c) => (
            <article key={c.id} className="rounded-lg bg-[#4a63b3]/80 p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center">
                  <div
                    className={`mr-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl font-bold text-white ${c.color}`}
                    aria-hidden="true"
                  >
                    {c.initial}
                  </div>
                  <div>
                    <h3 className="text-xl font-medium">{c.name}</h3>
                    <p className="text-gray-300">{c.company}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <span>Skills: {c.skills.join(", ")}</span>
                      <span className="hidden h-4 border-l border-gray-400 sm:block" aria-hidden="true" />
                      <span>Percentile Score: {c.percentile}</span>
                      <span className="hidden h-4 border-l border-gray-400 sm:block" aria-hidden="true" />
                      <span className="flex items-center">
                        <MapPin className="mr-1 h-4 w-4" aria-hidden="true" />
                        {c.location}
                      </span>
                    </div>
                  </div>
                </div>
                <a
                  href={`/downloads/reports/${c.report}`}
                  download
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#00bcd4] px-4 py-2 text-white hover:bg-[#00a5bb]"
                  aria-label={`View report for ${c.name} (downloads a PDF)`}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  View Report
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
