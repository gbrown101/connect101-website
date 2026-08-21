import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white">
      {/* Navigation */}
      <header className="w-full border-b border-white/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <Image
  src="/connect101-header-logo.png"
  alt="Connect 101 Education Consulting"
  width={220}
  height={140}
  className="h-auto w-[170px] object-contain"
  priority
/>
          </a>

          {/* Navigation Links */}
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="/"
              className="text-sm font-medium text-white transition hover:text-[#f5c400]"
            >
              Home
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-white transition hover:text-[#f5c400]"
            >
              About
            </a>

            <a
              href="#services"
              className="text-sm font-medium text-white transition hover:text-[#f5c400]"
            >
              Services
            </a>

            <a
              href="#resources"
              className="text-sm font-medium text-white transition hover:text-[#f5c400]"
            >
              Resources
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-white transition hover:text-[#f5c400]"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Placeholder */}
          <button
            className="rounded-md border border-white/20 px-3 py-2 text-sm md:hidden"
            aria-label="Open menu"
          >
            Menu
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid min-h-[calc(100vh-101px)] max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-20">
        {/* Hero Text */}
        <div className="max-w-2xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#f5c400]">
            Connect 101 Education Consulting
          </p>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Helping Students.
            <br />
            Empowering Families.
            <br />
            Strengthening Organizations.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-300">
  Connect 101 provides education consulting, leadership development, team building, and organizational consulting that helps students, families, teams, and organizations navigate challenges, develop their people, and move forward with confidence.
</p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
            >
              Schedule a Consultation
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white transition hover:border-[#f5c400] hover:text-[#f5c400]"
            >
              Explore Our Services
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
            <Image
              src="/gabe-profile.png"
              alt="Dr. Gabe Brown"
              width={600}
              height={750}
              className="h-auto w-full max-w-[500px] object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Connect 101 */}
<section
  id="about"
  className="border-t border-white/10 bg-[#111111] px-6 py-24 lg:px-10"
>
  <div className="mx-auto max-w-7xl">
    <div className="max-w-3xl">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
        About Connect 101
      </p>

      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Helping People Move Forward.
        <br />
        Strengthening the Organizations They Lead.
      </h2>

      <p className="mt-8 text-lg leading-8 text-gray-300">
        Education, leadership, and organizational success are connected.
        Connect 101 Education Consulting was created to help students,
        families, teams, and organizations navigate challenges, recognize
        opportunities, and move forward with greater confidence.
      </p>

      <p className="mt-6 text-lg leading-8 text-gray-300">
        Founded by <span className="font-semibold text-white">Dr. Gabe Brown</span>,
        Connect 101 brings more than a decade of higher-education and
        leadership experience to the work. We provide practical guidance
        for students and families while helping organizations build stronger
        teams, develop their people, and create healthier, more effective
        organizations.
      </p>

      <p className="mt-6 text-lg leading-8 text-gray-300">
        At the heart of our leadership work is{" "}
        <span className="font-semibold text-white">
          The 101 Leadership Framework
        </span>
        , a practical approach to leadership development designed to help
        individuals understand how they lead, strengthen their relationships,
        take responsibility, and lead with intention.
      </p>

      <div className="mt-10 border-l-2 border-[#f5c400] pl-6">
        <p className="text-2xl font-semibold leading-relaxed text-white sm:text-3xl">
          Help people move forward.
          <br />
          Help organizations grow stronger.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* Services Preview */}
      <section
        id="services"
        className="px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            What We Do
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Three ways we help people and organizations move forward
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-[#f5c400]/50">
              <h3 className="text-2xl font-bold">
                Student Success
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                Guidance through college exploration, applications,
                financial aid, decision-making, and the transition to
                higher education.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-[#f5c400]/50">
              <h3 className="text-2xl font-bold">
                Organizations & Teams
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                Helping organizations strengthen their teams, develop their people,
improve their systems, and build healthier, more effective organizations.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-[#f5c400]/50">
              <h3 className="text-2xl font-bold">
                The 101 Leadership Framework
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                A practical leadership framework that helps people understand how they
lead, strengthen relationships, take responsibility, and lead with intention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section
        id="resources"
        className="border-t border-white/10 bg-[#111111] px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
              Resources
            </p>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Practical guidance for the journey.
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-300">
              Explore insights, tools, and resources designed to help
              students, families, and organizations make informed
              decisions and move forward with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#f5c400] px-8 py-14 text-center text-black sm:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.3em]">
            Let's Connect
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Ready to take the next step?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8">
            Whether you're supporting a student, navigating the college
            process, or strengthening an organization, we're here to help
            you move forward.
          </p>

          <button className="mt-8 rounded-full bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-gray-800">
            Schedule a Consultation
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Connect 101 Education Consulting, LLC.
          </p>

          <p>
            Helping Students. Empowering Families. Strengthening Organizations.
          </p>
        </div>
      </footer>
    </main>
  );
}