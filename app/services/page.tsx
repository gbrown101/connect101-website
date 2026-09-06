export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white">

      {/* Hero */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-6xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#f5c400]">
            Connect 101 Services
          </p>

          <h1 className="max-w-5xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Personalized guidance for the decisions that matter.
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-300">
  Whether you are planning for college, navigating the application process,
  developing your leadership, or strengthening your organization, Connect 101
  provides practical guidance designed around your goals.
</p>

        </div>
      </section>


      {/* College Services */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Students & Families
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Navigate the college journey with confidence.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            College decisions can involve thousands of dollars, competing
            priorities, and a lot of uncertainty. Connect 101 helps students
            and families make informed decisions and move forward with a
            practical plan.
          </p>


          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {/* College Planning & Advising */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/40">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                College Planning
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                College Planning & Advising
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Personalized guidance to help students identify their options,
                build a realistic college plan, and stay on track throughout
                the process.
              </p>

              <ul className="mt-6 space-y-3 text-gray-300">
                <li>• Personalized college list</li>
                <li>• College comparison</li>
                <li>• Major and career pathway advising</li>
                <li>• Academic planning</li>
                <li>• Four-year timeline development</li>
                <li>• Deadline and milestone management</li>
              </ul>
<a
  href="/services/college-planning"
  className="mt-6 inline-block font-semibold text-white transition hover:text-[#f5c400]"
>
  Explore College Planning →
</a>
            </div>
{/* College Comparison */}
<div className="rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/40">

  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
    College Search
  </p>

  <h3 className="mt-4 text-2xl font-bold">
    College Comparison
  </h3>

  <p className="mt-5 leading-8 text-gray-300">
    Personalized support to help students and families compare colleges
    based on academics, programs, cost, location, fit, and the factors
    that matter most to the student.
  </p>



<p className="mt-6 text-2xl font-bold text-white">
  $150 per comparison
</p>

<a
  href="/services/college-comparison"
  className="mt-5 inline-block font-semibold text-white transition hover:text-[#f5c400]"
>
  Explore College Comparison →
</a>

</div>

            {/* Application & Essay Support */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/40">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                College Applications
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                College Application Support
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Practical support throughout the application process, helping
                students communicate their experiences, strengths, goals, and
                story with clarity.
              </p>

              <ul className="mt-6 space-y-3 text-gray-300">
                <li>• Personal statement guidance</li>
                <li>• Supplemental essay guidance</li>
                <li>• Editing for clarity, impact, and voice</li>
                <li>• Application review and preparation</li>
                <li>• Activity list development</li>
                <li>• Application work sessions</li>
              </ul>
<a
  href="/services/college-applications"
  className="mt-6 inline-block font-semibold text-white transition hover:text-[#f5c400]"
>
  Explore Application Support →
</a>
            </div>
{/* Student Success */}
<div className="rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/40">

  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
    Student Success
  </p>

  <h3 className="mt-4 text-2xl font-bold">
    Student Success Support
  </h3>

  <p className="mt-5 leading-8 text-gray-300">
    Practical support to help students navigate college, build effective
    strategies, and stay focused on their academic and personal goals.
  </p>

  <ul className="mt-6 space-y-3 text-gray-300">
    <li>• Academic planning</li>
    <li>• Time management strategies</li>
    <li>• Goal setting</li>
    <li>• Campus resource navigation</li>
    <li>• Student self-advocacy</li>
  </ul>

  <a
    href="/services/student-success"
    className="mt-6 inline-block font-semibold text-white transition hover:text-[#f5c400]"
  >
    Explore Student Success →
  </a>

</div>

            {/* Financial Aid & FAFSA Support */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/40 md:col-span-2">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Financial Aid Support
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Financial Aid Coaching
              </h3>

              <p className="mt-5 max-w-3xl leading-8 text-gray-300">
                Financial aid can be one of the most confusing parts of the
                college decision. Connect 101 helps students and families
                understand their options and evaluate the financial side of
                their college decision.
              </p>

              <ul className="mt-6 grid gap-3 text-gray-300 sm:grid-cols-2">
                <li>• FAFSA support</li>
                <li>• Award letter review</li>
                <li>• College cost comparisons</li>
                <li>• Scholarship search strategy</li>
                <li>• Financial aid questions and next-step guidance</li>
              </ul>
<a
  href="/services/financial-aid"
  className="mt-6 inline-block font-semibold text-white transition hover:text-[#f5c400]"
>
  Explore Financial Aid Support →
</a>
            </div>

          </div>

        </div>
      </section>

      {/* Packages */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            College Support Packages
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Choose the level of support that fits your needs.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Some students need a clear starting point. Others want ongoing
            support throughout the college process. Choose the level of
            guidance that fits your goals.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* Essential */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Essential
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Essential Package
              </h3>

              <p className="mt-3 text-3xl font-bold">
                $200
              </p>

              <p className="mt-5 leading-7 text-gray-300">
                Get your plan. A focused starting point for students who need
                direction, organization, and a clear path forward.
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-6 text-gray-300">
                <li>• 60-minute intake consultation</li>
                <li>• Personalized college list</li>
                <li>• Application timeline & planning guide</li>
                <li>• 1 essay review</li>
                <li>• 1 financial aid overview session</li>
              </ul>

              <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-6 text-gray-400">
                <span className="font-semibold text-white">Best for:</span>{" "}
                Students who need help getting organized and moving forward.
              </p>

            </div>


            {/* Pathway */}
            <div className="rounded-3xl border border-[#f5c400]/50 bg-[#151515] p-8">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Most Popular
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Pathway Package
              </h3>

              <p className="mt-3 text-3xl font-bold">
                $500
              </p>

              <p className="mt-5 leading-7 text-gray-300">
                Get support along the way. More comprehensive guidance for
                students who want continued assistance through key stages of
                the application process.
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-6 text-gray-300">
                <li>• Everything in the Essential Package</li>
                <li>• 3 essay sessions</li>
                <li>• 2 application work sessions</li>
                <li>• Scholarship strategy session</li>
                <li>• Parent check-in meetings</li>
              </ul>

              <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-6 text-gray-400">
                <span className="font-semibold text-white">Best for:</span>{" "}
                Students who want continued support rather than a single
                planning session.
              </p>

            </div>


            {/* Comprehensive Senior */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Full Support
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Comprehensive Senior Package
              </h3>

              <p className="mt-3 text-3xl font-bold">
                $1,000
              </p>

              <p className="mt-5 leading-7 text-gray-300">
                Get full support. Comprehensive guidance for seniors and
                families who want support throughout the college process.
              </p>

              <ul className="mt-6 space-y-3 text-sm leading-6 text-gray-300">
                <li>• Essays</li>
                <li>• Applications</li>
                <li>• FAFSA</li>
                <li>• Scholarships</li>
                <li>• Coaching</li>
                <li>• Award reviews</li>
                <li>• College decisions</li>
                <li>• College transition</li>
              </ul>

              <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-6 text-gray-400">
                <span className="font-semibold text-white">Best for:</span>{" "}
                Seniors and families who want comprehensive support from
                planning through the final college decision.
              </p>

            </div>

          </div>

        </div>
      </section>



      {/* Workshops */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Schools & Organizations
          </p>

          <h2 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Bring practical guidance to your students, families, or team.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Connect 101 provides customized workshops designed to give schools,
            nonprofits, community organizations, and other teams practical
            tools they can use immediately.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Workshop Topics
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Programming built around your needs.
              </h3>

              <ul className="mt-6 space-y-3 leading-7 text-gray-300">
                <li>• College 101: Understanding the Path Ahead</li>
                <li>• College planning</li>
                <li>• FAFSA & financial aid</li>
                <li>• Essay bootcamps</li>
                <li>• College transition</li>
                <li>• Family & community engagement</li>
                <li>• Staff development</li>
                <li>• Team building</li>
                
              </ul>

            </div>
<div className="rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/40">

  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
    Leadership Development
  </p>

  <h3 className="mt-4 text-2xl font-bold">
    Develop leaders who are ready to lead.
  </h3>

  <p className="mt-5 leading-8 text-gray-300">
    Practical leadership development built around The 101 Leadership
    Framework™, helping individuals and organizations strengthen connection,
    trust, purpose, community, and leadership capacity.
  </p>

  <ul className="mt-6 space-y-3 leading-7 text-gray-300">
    <li>• Emerging leader development</li>
    <li>• Student leadership development</li>
    <li>• Staff and professional development</li>
    <li>• Team leadership development</li>
    <li>• Customized leadership programs</li>
  </ul>

  <a
    href="/services/leadership-development"
    className="mt-6 inline-block font-semibold text-white transition hover:text-[#f5c400]"
  >
    Explore Leadership Development →
  </a>

</div>

            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                School & Organization Workshops
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                $1,500
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Workshops can be tailored to your audience, goals, and
                organizational needs. Whether you are preparing students for
                college, supporting families, developing staff, or strengthening
                your team, Connect 101 can help create a practical experience
                that fits your organization.
              </p>

              <p className="mt-6 leading-8 text-gray-300">
                Tell us what you want your students, families, staff, or team
                to take away from the experience, and we can discuss the right
                approach for your organization.
              </p>

              <a
                href="mailto:gbrown101@connect101ec.onmicrosoft.com?subject=School%20%26%20Organization%20Workshop%20Inquiry"
                className="mt-8 inline-flex rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
              >
                Inquire About a Workshop →
              </a>

            </div>

          </div>

        </div>
      </section>


      {/* Final CTA */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">

          <p className="text-3xl font-bold leading-tight sm:text-4xl">
            You don't have to figure out the next step alone.
          </p>

          <p className="mt-5 text-lg leading-8 text-gray-300">
            Tell us what you're trying to accomplish, and let's determine
            whether Connect 101 can help.
          </p>

          <a
            href="mailto:gbrown101@connect101ec.onmicrosoft.com?subject=Connect%20101%20Services%20Inquiry"
            className="mt-8 inline-flex rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
          >
            Start a Conversation →
          </a>

        </div>
      </section>

    </main>
  );
}