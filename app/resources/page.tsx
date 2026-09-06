export default function Resources() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white">

      {/* Hero */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#f5c400]">
            Resources
          </p>

          <h1 className="max-w-5xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Practical guidance for your next step.
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-gray-300">
            Good decisions become easier when you have the right questions,
            information, and tools. Explore practical resources designed to
            help students, families, leaders, teams, and organizations move
            forward.
          </p>

        </div>
      </section>


      {/* Resource Categories */}
      <section className="border-t border-white/10 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Explore
          </p>

          <h2 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Start with what you need most.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {/* Students & Families */}
            <a
              href="#students-families"
              className="group rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/50"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Students & Families
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                College & Student Success
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Tools and guidance to help students and families make sense
                of the college process and prepare for what comes next.
              </p>

              <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
                Explore Resources →
              </span>
            </a>


            {/* Leadership */}
            <a
              href="#leadership"
              className="group rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/50"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Leadership
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Leadership & Development
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Reflection tools and practical guidance for people who want
                to become more intentional and effective leaders.
              </p>

              <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
                Explore Resources →
              </span>
            </a>


            {/* Organizations */}
            <a
              href="#organizations"
              className="group rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/50"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Organizations & Teams
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Organizations & Teams
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Practical tools for strengthening teams, improving
                communication, and creating healthier organizations.
              </p>

              <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
                Explore Resources →
              </span>
            </a>

          </div>
        </div>
      </section>


      {/* Students & Families */}
      <section
        id="students-families"
        className="border-t border-white/10 px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Students & Families
          </p>

          <h2 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Make the college process clearer.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            College planning can feel overwhelming. These resources are
            designed to help students and families organize the process,
            ask better questions, and make informed decisions.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            <a
  href="/resources/college-planning"
  className="group block rounded-3xl border border-white/10 bg-[#151515] p-8 transition duration-200 hover:-translate-y-1 hover:border-[#f5c400]/40"
>
  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
    Planning
  </p>

  <h3 className="mt-4 text-2xl font-bold">
    College Planning Checklist
  </h3>

  <p className="mt-5 leading-8 text-gray-300">
    A practical way to organize the major steps students and families should
    consider before, during, and after the college search.
  </p>

  <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
    Open Resource →
  </span>
</a>


            <a
  href="/resources/financial-aid"
  className="group block rounded-3xl border border-white/10 bg-[#151515] p-8 transition duration-200 hover:-translate-y-1 hover:border-[#f5c400]/40"
>
  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
    Financial Aid
  </p>

  <h3 className="mt-4 text-2xl font-bold">
    Questions to Ask About Financial Aid & FAFSA
  </h3>

  <p className="mt-5 leading-8 text-gray-300">
    Important questions to ask colleges and financial aid offices before
    making a final enrollment decision.
  </p>

  <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
    Open Resource →
  </span>
</a>

                 <a
  href="/services/college-comparison"
  className="group block rounded-3xl border border-white/10 bg-[#151515] p-8 transition duration-200 hover:-translate-y-1 hover:border-[#f5c400]/40"
>
  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
    College Search
  </p>

  <h3 className="mt-4 text-2xl font-bold">
    College Comparison
  </h3>

  <p className="mt-5 leading-8 text-gray-300">
    Get personalized support comparing colleges based on academics, cost,
    programs, location, and the factors that matter most to you.
  </p>

  <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
    Explore College Comparison Services →
  </span>
</a>
        
        </div>
            </div>
    
  </section>


      {/* Leadership */}
      <section
        id="leadership"
        className="border-t border-white/10 px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Leadership
          </p>

          <h2 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Leadership is something you practice.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Leadership development begins with reflection. These resources
            are designed to help people examine how they lead, how they
            influence others, and where they can grow.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

           <a
  href="/resources/leadership-reflection"
  className="group block rounded-3xl border border-white/10 bg-[#151515] p-8 transition duration-200 hover:-translate-y-1 hover:border-[#f5c400]/40"
>
  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
    Reflection
  </p>

  <h3 className="mt-4 text-2xl font-bold">
    Leadership Reflection Questions
  </h3>

  <p className="mt-5 leading-8 text-gray-300">
    Questions designed to help you examine how you lead, how others experience
your leadership, what gives your leadership meaning, and where you can grow.
  </p>

  <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
    Open Resource →
  </span>
</a>


            <a
  href="/leadership-framework"
  className="group block rounded-3xl border border-white/10 bg-[#151515] p-8 transition duration-200 hover:-translate-y-1 hover:border-[#f5c400]/40"
>
  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
    The 101
  </p>

  <h3 className="mt-4 text-2xl font-bold">
    Putting The 101 Into Practice
  </h3>

  <p className="mt-5 leading-8 text-gray-300">
    Practical ways to use The 101 Leadership Framework™ in your everyday
    leadership, relationships, and work.
  </p>

  <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
    Explore The 101 Framework™ →
  </span>
</a>

          </div>
        </div>
      </section>


      {/* Organizations */}
      <section
        id="organizations"
        className="border-t border-white/10 px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Organizations & Teams
          </p>

          <h2 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Stronger organizations start with stronger people.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
  Practical guidance for organizations and teams focused on strengthening
  communication, leadership, relationships, and organizational effectiveness.
</p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Teams
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Stronger Team Conversations
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Questions and conversation prompts designed to help teams
                strengthen communication, clarify expectations, and build
                greater trust.
              </p>
            </div>


            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Organizational Growth
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Questions for Organizational Reflection
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                A starting point for organizations evaluating their culture,
                communication, leadership, processes, and opportunities for
                improvement.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="px-6 pb-24 pt-4 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#f5c400] px-8 py-16 text-center text-black sm:px-12">

          <p className="text-sm font-semibold uppercase tracking-[0.3em]">
            Need More Guidance?
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Sometimes the next step is a conversation.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8">
            If you need guidance that goes beyond a resource, Connect 101
            can help you identify your next step and develop a practical
            path forward.
          </p>

          <a
            href="mailto:gbrown101@connect101ec.onmicrosoft.com?subject=Connect%20101%20Resource%20Support"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-[#222222]"
          >
            Talk With Connect 101
          </a>

        </div>
      </section>

    </main>
  );
}