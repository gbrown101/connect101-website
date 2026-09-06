"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";

const questions = [
  "How would you describe the leader you are today? What are you learning about yourself as a leader?",
  "How do the people around you experience your leadership? What might they need more or less of from you?",
  "What gives your leadership meaning? How does your work connect to a purpose that matters to you?",
  "What kind of environment are you helping create for the people and community around you?",
  "Where might you be creating barriers for yourself or others?",
  "Who are you intentionally developing through your leadership?",
  "What is one leadership behavior you will practice differently this week?",
];

export default function LeadershipReflection() {
  const [responses, setResponses] = useState<string[]>(
    Array(questions.length).fill("")
  );

  const updateResponse = (index: number, value: string) => {
    const updated = [...responses];
    updated[index] = value;
    setResponses(updated);
  };

  const clearResponses = () => {
    setResponses(Array(questions.length).fill(""));
  };

const downloadPDF = async () => {
  const doc = new jsPDF();

const margin = 20;
const pageWidth = doc.internal.pageSize.getWidth();
const pageHeight = doc.internal.pageSize.getHeight();
const contentWidth = pageWidth - margin * 2;

let y = 20;

// Connect 101 branded header
doc.setFont("helvetica", "bold");
doc.setFontSize(20);
doc.setTextColor(245, 196, 0);
doc.text("CONNECT 101", margin, 25);

doc.setFont("helvetica", "normal");
doc.setFontSize(9);
doc.setTextColor(90, 90, 90);
doc.text("EDUCATION CONSULTING, LLC", margin, 33);

y = 45;

doc.setDrawColor(220, 220, 220);
doc.line(margin, y, pageWidth - margin, y);

y += 14;


    const addPageIfNeeded = (heightNeeded: number) => {
      if (y + heightNeeded > pageHeight - 20) {
        doc.addPage();
        y = 20;
      }
    };

 


    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text("The 101 Leadership Framework™", margin, y);

    y += 14;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Leadership Reflection", margin, y);

doc.setFont("helvetica", "italic");
doc.setFontSize(11);
doc.setTextColor(100, 100, 100);
doc.text("A guided reflection for intentional leadership", margin, y + 9);
    y += 24;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);

    const intro =
  "Use this reflection to examine how you lead, how others experience your leadership, what gives your leadership meaning, and where you can grow.";

    const introLines = doc.splitTextToSize(intro, contentWidth);
    doc.text(introLines, margin, y);

    y += introLines.length * 5 + 10;

    questions.forEach((question, index) => {
      const response = responses[index] || "No response provided.";

      addPageIfNeeded(35);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);

      const questionText = `${index + 1}. ${question}`;
      const questionLines = doc.splitTextToSize(
        questionText,
        contentWidth
      );

      doc.text(questionLines, margin, y);

      y += questionLines.length * 5 + 5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);

      const responseLines = doc.splitTextToSize(
        response,
        contentWidth
      );

      responseLines.forEach((line: string) => {
        addPageIfNeeded(6);
        doc.text(line, margin, y);
        y += 5;
      });

      y += 9;
    });

    addPageIfNeeded(20);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    const closingText =
  "Leadership is not something you simply understand. It is something you practice.";

const closingLines = doc.splitTextToSize(
  closingText,
  contentWidth
);

addPageIfNeeded(closingLines.length * 5 + 5);

doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.text(closingLines, margin, y);

y += closingLines.length * 5;

    doc.save("Connect-101-Leadership-Reflection.pdf");
  };

  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white">

      {/* Hero */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-5xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#f5c400]">
            Leadership Reflection
          </p>

          <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Leadership starts with understanding how you lead.
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-300">
            Take a few minutes to reflect on how you connect to yourself, others, purpose, community, and leadership.
          </p>

        </div>
      </section>


      {/* Reflection Tool */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-5xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#f5c400]">
            Your Reflection
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Take a moment to think about your leadership.
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-300">
            There are no right or wrong answers. Be honest with yourself.
            Your responses are not submitted to Connect 101.
          </p>


          <div className="mt-12 space-y-8">

            {questions.map((question, index) => (
              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-[#151515] p-7 sm:p-8"
              >

                <p className="text-lg font-semibold leading-8 text-white">
                  {index + 1}. {question}
                </p>

                <textarea
                  value={responses[index]}
                  onChange={(event) =>
                    updateResponse(index, event.target.value)
                  }
                  placeholder="Write your reflection here..."
                  rows={6}
                  className="mt-6 w-full resize-y rounded-2xl border border-white/10 bg-[#0d0d0d] px-5 py-4 text-base leading-7 text-white outline-none transition placeholder:text-gray-600 focus:border-[#f5c400]/60 focus:ring-1 focus:ring-[#f5c400]/40"
                />

              </div>
            ))}

          </div>


          {/* Actions */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">

            <button
              onClick={downloadPDF}
              className="inline-flex items-center justify-center rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
            >
              Download My Reflection
            </button>

            <button
              onClick={clearResponses}
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition hover:border-[#f5c400] hover:text-[#f5c400]"
            >
              Clear Responses
            </button>

          </div>

          <p className="mt-5 text-sm leading-6 text-gray-500">
            Your responses remain on this page and are not submitted to
            Connect 101. Download your reflection if you would like to keep a
            copy.
          </p>

        </div>
      </section>


      {/* Closing */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">

          <p className="text-3xl font-bold leading-tight sm:text-4xl">
            Leadership is not something you simply understand.
          </p>

          <p className="mt-5 text-3xl font-bold leading-tight text-[#f5c400] sm:text-4xl">
            It is something you practice.
          </p>

          <a
            href="/leadership-framework"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
          >
            Explore The 101 Leadership Framework →
          </a>

        </div>
      </section>

    </main>
  );
}