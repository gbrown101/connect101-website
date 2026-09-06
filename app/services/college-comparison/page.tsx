export default function CollegeComparisonPage() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white">

      {/* Hero */}
      <section className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-6xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#f5c400]">
            College Comparison Service
          </p>

          <h1 className="max-w-5xl text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Choosing a college is easier when you know what you're comparing.
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-300">
            Connect 101 provides personalized college comparison support to
            help students and families evaluate their options, understand the
            differences, and make a more informed college decision.
          </p>

          <a
            href="mailto:gbrown101@connect101ec.onmicrosoft.com?subject=College%20Comparison%20Service"
            className="mt-8 inline-flex rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
          >
            Get Started →
          </a>

        </div>
      </section>


      {/* Why Compare */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Why Compare?
          </p>

          <h2 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            A college decision is about more than choosing a name.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Two colleges can look very different on paper and still have
            important similarities. The right comparison looks beyond
            reputation and considers the factors that actually matter to the
            student and family.
          </p>


          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* Academics */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Academics
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                What will the student study?
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Compare academic programs, majors, areas of study, and the
                academic opportunities that align with the student's goals.
              </p>
            </div>


            {/* Cost */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Cost
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                What will college actually cost?
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Look beyond tuition and consider financial aid, scholarships,
                estimated costs, and the overall financial picture.
              </p>
            </div>


            {/* Location */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Location
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Where will the student live and learn?
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Consider distance from home, campus setting, community,
                transportation, and the environment in which the student will
                spend the next several years.
              </p>
            </div>


            {/* Programs */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Programs
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Does the college offer what matters?
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Compare the programs, opportunities, and resources that are
                important to the student's academic and career interests.
              </p>
            </div>


            {/* Fit */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Fit
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Which option makes the most sense?
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Every student is different. We help families consider the
                factors that matter most to the student's goals, priorities,
                circumstances, and preferences.
              </p>
            </div>


            {/* Decision */}
            <div className="rounded-3xl border border-[#f5c400]/30 bg-[#151515] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Decision
              </p>

              <h3 className="mt-4 text-2xl font-bold">
                Turn information into a decision.
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                The goal isn't simply to collect information. It's to organize
                the information so students and families can move forward with
                greater confidence.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* Personalized Support */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Personalized Support
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            What you'll receive.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Connect 101 works with the student and family to organize their
            college options and focus the comparison on the factors that
            matter most.
          </p>


          <div className="mt-10 rounded-3xl border border-white/10 bg-[#151515] p-8 sm:p-10">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
              College Comparison
            </p>

            <ul className="mt-6 grid gap-4 text-gray-300 sm:grid-cols-2">

              <li className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-4">
                • Review selected college options
              </li>

              <li className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-4">
                • Compare academics and programs
              </li>

              <li className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-4">
                • Compare estimated college costs
              </li>

              <li className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-4">
                • Consider location and campus factors
              </li>

              <li className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-4">
                • Identify important differences between colleges
              </li>

              <li className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-4">
                • Discuss factors that matter most to the student
              </li>

            </ul>

          </div>

        </div>
      </section>

      {/* Pricing */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Your Comparison
          </p>

          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">

            <div>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Personalized comparison support.
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
                Get a focused comparison of the colleges you're considering,
                organized around the factors that matter most to your student
                and family.
              </p>
            </div>

            <div className="rounded-3xl border border-[#f5c400]/30 bg-[#151515] p-8 sm:p-10">

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                College Comparison Service
              </p>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-bold">
                  $150
                </span>

                <span className="text-gray-400">
                  per comparison
                </span>
              </div>

              <p className="mt-5 leading-8 text-gray-300">
                Compare up to four colleges selected by the student or family for one flat $150 fee, with personalized guidance focused on the factors that matter most to your student.
              </p>

              <ul className="mt-7 space-y-4 text-gray-300">

                <li>Comparison of up to 4 colleges selected by the student or family</li>

                <li>Academic programs and majors</li>

                <li>Estimated college costs</li>

                <li>Financial aid and scholarship considerations</li>

                <li>Location and campus factors</li>

                <li>Student priorities and preferences</li>

                <li>Personalized comparison worksheet</li>

                <li>45-minute consultation</li>

                <li>Written summary of key differences</li>

              </ul>

              <a
                href="mailto:gbrown101@connect101ec.onmicrosoft.com?subject=College%20Comparison%20Service"
                className="mt-8 inline-flex rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
              >
                Start Your College Comparison →
              </a>

            </div>

          </div>

        </div>
      </section>


      {/* The Goal */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-5xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            The Goal
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Clarity, not pressure.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Connect 101 does not choose a college for the student. Instead,
            we help students and families organize the information they need
            to make a decision that fits their goals and circumstances.
          </p>

        </div>
      </section>


      {/* How It Works */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            How It Works
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            A simple process designed around your student.
          </h2>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {/* Step 01 */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">

              <p className="text-4xl font-bold text-[#f5c400]">
                01
              </p>

              <h3 className="mt-6 text-2xl font-bold">
                Identify your options
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Start with the colleges the student is considering or the
                options you want help evaluating.
              </p>

            </div>


            {/* Step 02 */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">

              <p className="text-4xl font-bold text-[#f5c400]">
                02
              </p>

              <h3 className="mt-6 text-2xl font-bold">
                Compare what matters
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                We focus the comparison on academics, programs, cost,
                location, fit, and the priorities that matter to your student.
              </p>

            </div>


            {/* Step 03 */}
            <div className="rounded-3xl border border-white/10 bg-[#151515] p-8">

              <p className="text-4xl font-bold text-[#f5c400]">
                03
              </p>

              <h3 className="mt-6 text-2xl font-bold">
                Move forward
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Use the information to have a clearer conversation about
                which option may be the right next step.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* Final CTA */}
      <section className="border-t border-white/10 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            Ready to Compare?
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Let's make your college options easier to understand.
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            If you have questions about your college options or want
            personalized help comparing them, Connect 101 can help you take
            the next step.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <a
              href="mailto:gbrown101@connect101ec.onmicrosoft.com?subject=College%20Comparison%20Service"
              className="inline-flex rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
            >
              Start a College Comparison →
            </a>

            <a
              href="/resources/college-planning"
              className="inline-flex rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition hover:border-[#f5c400] hover:text-[#f5c400]"
            >
              Explore Free College Planning Resources →
            </a>

          </div>

          <a
            href="/services"
            className="mt-10 inline-block font-semibold text-[#f5c400] transition hover:text-white"
          >
            ← Back to Services
          </a>

        </div>
      </section>

    </main>
  );
}
