"use client";

import { useEffect, useState } from "react";

export default function CollegePlanningPage() {
 const [completed, setCompleted] = useState<string[]>([]);
const [loaded, setLoaded] = useState(false);

useEffect(() => {
  const saved = localStorage.getItem("college-planning-completed");

  if (saved) {
    setCompleted(JSON.parse(saved));
  }

  setLoaded(true);
}, []);

useEffect(() => {
  if (loaded) {
    localStorage.setItem(
      "college-planning-completed",
      JSON.stringify(completed)
    );
  }
}, [completed, loaded]);


return (
    <main className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-4xl">

        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
          Connect 101 Education Consulting, LLC
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          College Planning Checklist
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
          A practical guide to help students and families organize the major
steps involved in planning for college, applying, and preparing to enroll.
        </p>
<div className="mt-10 mb-8 rounded-2xl border border-gray-200 bg-gray-50 p-6">
  <div className="flex items-center justify-between mb-3">
    <h2 className="text-lg font-bold text-gray-900">
      Your Progress
    </h2>

    <span className="text-sm font-semibold text-gray-600">
      {completed.length} of 15 completed
    </span>
  </div>

  <div className="h-3 w-full rounded-full bg-gray-200 overflow-hidden">
    <div
      className="h-full rounded-full bg-[#f5c400] transition-all duration-300"
      style={{
        width: `${(completed.length / 15) * 100}%`,
      }}
    />
  </div>

  <p className="mt-3 text-sm text-gray-600">
    Keep going. Each completed step helps you stay organized and prepared for what's next.
  </p>
</div>
        <div className="mt-10">

          <section className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
  <h2 className="text-2xl font-bold text-gray-900">
    Before the College Search
  </h2>

  <ul className="mt-6 space-y-4 text-gray-700">
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("academic-interests")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("academic-interests")
            ? current.filter((item) => item !== "academic-interests")
            : [...current, "academic-interests"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
  className={`transition-all ${
    completed.includes("academic-interests")
      ? "text-gray-400 line-through"
      : "text-gray-700"
  }`}
>
  Identify academic interests and career goals
</span>
  </label>
</li>
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("college-list")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("college-list")
            ? current.filter((item) => item !== "college-list")
            : [...current, "college-list"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
  className={`transition-all ${
    completed.includes("college-list")
      ? "text-gray-400 line-through"
      : "text-gray-700"
  }`}
>
  Build a preliminary college list
</span>
  </label>
</li>

<li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("admission-requirements")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("admission-requirements")
            ? current.filter((item) => item !== "admission-requirements")
            : [...current, "admission-requirements"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
  className={`transition-all ${
    completed.includes("admission-requirements")
      ? "text-gray-400 line-through"
      : "text-gray-700"
  }`}
>
  Compare admission requirements
</span>
  </label>
</li>

<li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("college-costs")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("college-costs")
            ? current.filter((item) => item !== "college-costs")
            : [...current, "college-costs"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
  className={`transition-all ${
    completed.includes("college-costs")
      ? "text-gray-400 line-through"
      : "text-gray-700"
  }`}
>
  Review estimated college costs
</span>
  </label>
</li>

<li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("scholarships-financial-aid")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("scholarships-financial-aid")
            ? current.filter((item) => item !== "scholarships-financial-aid")
            : [...current, "scholarships-financial-aid"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
  className={`transition-all ${
    completed.includes("scholarships-financial-aid")
      ? "text-gray-400 line-through"
      : "text-gray-700"
  }`}
>
  Explore scholarships and financial aid
</span>
  </label>
</li>
  </ul>
</section>

          <section className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
  <h2 className="text-2xl font-bold text-gray-900">
    During the Application Process
  </h2>

  <ul className="mt-6 space-y-4 text-gray-700">
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("college-applications")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("college-applications")
            ? current.filter((item) => item !== "college-applications")
            : [...current, "college-applications"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("college-applications")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Complete college applications
    </span>
  </label>
</li>
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("required-transcripts")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("required-transcripts")
            ? current.filter((item) => item !== "required-transcripts")
            : [...current, "required-transcripts"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("required-transcripts")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Submit required transcripts
    </span>
  </label>
</li>
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("required-essays")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("required-essays")
            ? current.filter((item) => item !== "required-essays")
            : [...current, "required-essays"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("required-essays")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Complete required essays
    </span>
  </label>
</li>
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("recommendation-letters")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("recommendation-letters")
            ? current.filter((item) => item !== "recommendation-letters")
            : [...current, "recommendation-letters"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("recommendation-letters")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Request recommendation letters
    </span>
  </label>
</li>
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("application-deadlines")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("application-deadlines")
            ? current.filter((item) => item !== "application-deadlines")
            : [...current, "application-deadlines"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("application-deadlines")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Monitor application deadlines
    </span>
  </label>
</li>
  </ul>
</section>

          <section className="rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
  <h2 className="text-2xl font-bold text-gray-900">
    Financial Aid & Enrollment
  </h2>

  <ul className="mt-6 space-y-4 text-gray-700">
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("complete-fafsa")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("complete-fafsa")
            ? current.filter((item) => item !== "complete-fafsa")
            : [...current, "complete-fafsa"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("complete-fafsa")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Complete the FAFSA
    </span>
  </label>
</li>
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("review-financial-aid")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("review-financial-aid")
            ? current.filter((item) => item !== "review-financial-aid")
            : [...current, "review-financial-aid"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("review-financial-aid")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Review financial aid offers
    </span>
  </label>
</li>
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("compare-college-costs")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("compare-college-costs")
            ? current.filter((item) => item !== "compare-college-costs")
            : [...current, "compare-college-costs"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("compare-college-costs")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Compare total college costs
    </span>
  </label>
</li>
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("scholarship-requirements")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("scholarship-requirements")
            ? current.filter((item) => item !== "scholarship-requirements")
            : [...current, "scholarship-requirements"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("scholarship-requirements")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Review scholarship requirements
    </span>
  </label>
</li>
    <li>
  <label className="flex cursor-pointer items-center gap-3">
    <input
      type="checkbox"
      checked={completed.includes("enrollment-requirements")}
      onChange={() => {
        setCompleted((current) =>
          current.includes("enrollment-requirements")
            ? current.filter((item) => item !== "enrollment-requirements")
            : [...current, "enrollment-requirements"]
        );
      }}
      className="h-5 w-5 accent-[#f5c400]"
    />
    <span
      className={`transition-all ${
        completed.includes("enrollment-requirements")
          ? "text-gray-400 line-through"
          : "text-gray-700"
      }`}
    >
      Complete enrollment requirements
    </span>
  </label>
</li>
  </ul>
</section>

        </div>

        <div className="mt-14 rounded-2xl border border-gray-200 bg-gray-50 p-8">
  <h2 className="text-2xl font-bold text-gray-900">
    Need help building your college plan?
  </h2>

  <p className="mt-3 max-w-2xl text-gray-600 leading-7">
    Every student's path is different. Connect 101 can provide personalized
    guidance to help you identify the right colleges, compare your options,
    and move forward with confidence.
  </p>

  <a
   href="/services/college-planning"
    className="mt-6 inline-block rounded-lg bg-[#f5c400] px-6 py-3 font-semibold text-gray-900 transition hover:bg-gray-900 hover:text-white"
  >
    Explore College Planning Services
  </a>
</div><div className="mt-14 border-t border-gray-200 pt-8">
          <a
            href="/resources"
            className="font-semibold text-[#f5c400] transition hover:text-gray-900"
          >
            ← Back to Resources
          </a>
        </div>

      </div>
    </main>
  );
}