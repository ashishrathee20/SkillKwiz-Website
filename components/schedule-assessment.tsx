"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Info } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

const COMPANIES = [
  { id: "microsoft", name: "Microsoft", skills: "C#, SQL Server, Web2.0, and React" },
  { id: "google", name: "Google", skills: "Python, Go, and Kubernetes" },
  { id: "amazon", name: "Amazon", skills: "Java, AWS, and System Design" },
  { id: "facebook1", name: "Facebook", skills: "React, GraphQL, and JavaScript" },
  { id: "facebook2", name: "Facebook", skills: "PHP, MySQL, and Data Structures" },
];

const CENTRES = ["SkillKwiz Centre – Jayanagar, Bangalore", "SkillKwiz Centre – Whitefield, Bangalore"];

function SelectField({ id, label, children, ...rest }: { id: string; label: string; children: ReactNode; required?: boolean; defaultValue?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block">
        {label}
      </label>
      <div className="relative">
        <select id={id} className="field-dark appearance-none pr-10" {...rest}>
          {children}
        </select>
        <svg className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [showThankYou, setShowThankYou] = useState(false);
  const [booking, setBooking] = useState({ date: "", time: "" });
  const company = COMPANIES.find((c) => c.id === selectedCompany) ?? COMPANIES[0];
  const today = new Date().toISOString().split("T")[0];

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBooking({ date: String(data.get("date") ?? ""), time: String(data.get("time") ?? "") });
    setShowThankYou(true);
  };

  const formattedDate = booking.date
    ? new Date(`${booking.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : "";

  return (
    <div className="text-white">
      <h1 className="mb-2 text-center text-3xl font-semibold">Schedule Assessment</h1>
      <p className="mb-6 text-center text-gray-200">Register for your preferred skill assessment slot</p>

      <form className="space-y-8" onSubmit={onSubmit}>
        <p className="text-center text-lg">
          Great!! Multiple employers have authorised you to take a skill assessment with SkillKwiz. Choose one. You can
          revisit this page to schedule for others.
        </p>

        <fieldset>
          <legend className="sr-only">Employer</legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {COMPANIES.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={selectedCompany === c.id}
                className={`flex items-center justify-center gap-2 rounded border-2 bg-[#333333] px-4 py-3 text-white hover:bg-[#444444] ${
                  selectedCompany === c.id ? "border-green-500" : "border-transparent"
                }`}
                onClick={() => setSelectedCompany(c.id)}
              >
                <span className={`h-4 w-4 rounded-full ${selectedCompany === c.id ? "bg-green-500" : "bg-gray-500"}`} />
                {c.name}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex items-start gap-3 rounded-lg bg-[#2d5184]/80 p-4">
          <Info className="mt-0.5 h-6 w-6 shrink-0 text-white" aria-hidden="true" />
          <p>
            {company.name} has authorized you to take an assessment for {company.skills}.
          </p>
        </div>

        <div className="space-y-4">
          <SelectField id="sa-country" label="Select Country" defaultValue="India">
            <option>India</option>
            <option>United States</option>
            <option>United Kingdom</option>
          </SelectField>

          <div>
            <label htmlFor="sa-zip" className="mb-2 block">
              Zip Code
            </label>
            <input
              id="sa-zip"
              name="zip"
              inputMode="numeric"
              pattern="[0-9]{5,6}"
              title="Enter a 5 or 6 digit zip code"
              placeholder="Enter your area's Zip code"
              className="field-dark"
              required
            />
          </div>

          <SelectField id="sa-centre" label="Select Testing Centre" required defaultValue="">
            <option value="" disabled>
              Choose your centre
            </option>
            {CENTRES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </SelectField>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="sa-date" className="mb-2 block">
                Select a Date
              </label>
              <input id="sa-date" name="date" type="date" min={today} className="field-dark [color-scheme:dark]" required />
            </div>
            <div>
              <label htmlFor="sa-time" className="mb-2 block">
                Select Time
              </label>
              <input id="sa-time" name="time" type="time" min="09:00" max="18:00" className="field-dark [color-scheme:dark]" required />
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="submit"
            className="rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] px-20 py-2 text-white hover:opacity-90"
          >
            Submit
          </button>
        </div>
      </form>

      <ThankYouModal
        open={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Thank you! Your assessment is booked"
        message={`Your ${company.name} skill assessment is scheduled for ${formattedDate} at ${booking.time}. A confirmation email with your testing centre details is on its way.`}
        buttonText="Done"
      />
    </div>
  );
}
