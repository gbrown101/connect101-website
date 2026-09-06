"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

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
  className="h-auto w-[110px] object-contain md:w-[140px]"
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
  href="/#about"
  className="text-sm font-medium text-white transition hover:text-[#f5c400]"
>
  About
</a>

<a
  href="/services"
  className="text-sm font-medium text-white transition hover:text-[#f5c400]"
>
  Services
</a>

<a
  href="/resources"
  className="text-sm font-medium text-white transition hover:text-[#f5c400]"
>
  Resources
</a>

<a
  href="/#contact"
  className="text-sm font-medium text-white transition hover:text-[#f5c400]"
>
  Contact
</a>
          </div>

          {/* Mobile Menu */}
<div className="md:hidden">
  <button
    onClick={() => setMenuOpen(!menuOpen)}
    className="rounded-md border border-white/20 px-3 py-2 text-sm font-medium transition hover:border-[#f5c400] hover:text-[#f5c400]"
    aria-label="Toggle navigation menu"
    aria-expanded={menuOpen}
  >
    {menuOpen ? "Close" : "Menu"}
  </button>

  {menuOpen && (
    <div className="absolute left-0 right-0 top-[140px] z-50 border-b border-white/10 bg-[#0d0d0d] px-6 py-6 shadow-xl">
      <div className="flex flex-col gap-5">

        <a
          href="/"
          onClick={() => setMenuOpen(false)}
          className="text-sm font-medium text-white transition hover:text-[#f5c400]"
        >
          Home
        </a>

        <a
          href="/#about"
          onClick={() => setMenuOpen(false)}
          className="text-sm font-medium text-white transition hover:text-[#f5c400]"
        >
          About
        </a>

        <a
          href="/services"
          onClick={() => setMenuOpen(false)}
          className="text-sm font-medium text-white transition hover:text-[#f5c400]"
        >
          Services
        </a>

        <a
          href="/resources"
          onClick={() => setMenuOpen(false)}
          className="text-sm font-medium text-white transition hover:text-[#f5c400]"
        >
          Resources
        </a>

                <a
          href="/#contact"
          onClick={() => setMenuOpen(false)}
          className="text-sm font-medium text-white transition hover:text-[#f5c400]"
        >
          Contact
        </a>

      </div>
    </div>
  )}
</div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-12 lg:min-h-[calc(100vh-101px)] lg:grid-cols-2 lg:px-10 lg:py-20">
        {/* Hero Text */}
        <div className="max-w-2xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#f5c400]">
            Connect 101 Education Consulting
          </p>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-6xl">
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
              href="/services"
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

      

           {/* What We Do */}
      <section
        id="services"
        className="border-t border-white/10 px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#f5c400]">
            What We Do
          </p>

          <h2 className="max-w-5xl text-4xl font-bold tracking-tight sm:text-5xl">
            Three ways we help people, leaders, and organizations move forward.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {/* Student Success */}
            <a
  href="/services"
              className="group rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/50"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Students & Families
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Students & Families
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Personalized guidance for students and families navigating
                college exploration, applications, financial aid, college
                comparisons, decision-making, and the transition to higher
                education.
              </p>

              <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
                Explore College Services →
              </span>
            </a>


            {/* Organizations & Teams */}
            <a
              href="/organizations"
              className="group rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/50"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Organizations
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Organizations & Teams
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                Practical consulting for organizations that want to strengthen
                their teams, develop leaders, improve programs, and build stronger community and family engagement.
              </p>

              <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
                Explore Organizations →
              </span>
            </a>


            {/* The 101 Leadership Framework */}
            <a
              href="/leadership-framework"
              className="group rounded-3xl border border-white/10 bg-[#151515] p-8 transition hover:-translate-y-1 hover:border-[#f5c400]/50"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f5c400]">
                Leadership
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                The 101 Leadership Framework™
              </h3>

              <p className="mt-5 leading-8 text-gray-300">
                A practical leadership framework that helps people understand
                themselves as leaders, build meaningful connections, take
                responsibility, remove barriers, and intentionally develop
                others.
              </p>

              <span className="mt-6 inline-block font-semibold text-white transition group-hover:text-[#f5c400]">
                Explore The 101 Framework →
              </span>
            </a>

          </div>
        </div>
      </section>

      {/* Resources Section */}
<section
  id="resources"
  className="border-t border-white/10 px-6 py-24 lg:px-10"
>
  <div className="mx-auto max-w-7xl">

    <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

      {/* Resource Introduction */}
      <div>
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#f5c400]">
          Resources
        </p>

        <h2 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Practical guidance for wherever you are.
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
          From college planning and student success to leadership development
          and organizational development, Connect 101 is building practical
          resources designed to help you understand challenges, ask better
          questions, and take the next step.
        </p>

        <a
          href="/resources"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
        >
          Explore Connect 101 Resources
          <span className="ml-2">→</span>
        </a>
      </div>


      {/* Resource Focus */}
      <div className="rounded-[2rem] border border-white/10 bg-[#151515] p-8 sm:p-10">

        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f5c400]">
          What You'll Find
        </p>

        <div className="mt-8 space-y-6">

          <div>
            <h3 className="text-xl font-bold text-white">
              Students & Families
            </h3>

            <p className="mt-2 leading-7 text-gray-300">
              Guidance for college planning, financial aid, decision-making,
              and student success.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">
              Leadership
            </h3>

            <p className="mt-2 leading-7 text-gray-300">
              Ideas and practical guidance for developing stronger leaders and
              putting The 101 Leadership Framework™ into practice.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">
              Organizations & Teams
            </h3>

            <p className="mt-2 leading-7 text-gray-300">
              Practical guidance for strengthening teams, developing people,
              and creating healthier organizations.
            </p>
          </div>

        </div>

      </div>

    </div>
  </div>
</section>
{/* About Section */}
<section
  id="about"
  className="border-t border-white/10 bg-[#111111] px-6 py-20 lg:px-10 lg:py-24"
>
  <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

    {/* About Text */}
    <div>
      <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#f5c400]">
        About Connect 101
      </p>

      <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Helping people find clarity and move forward.
      </h2>

      <p className="mt-6 text-lg leading-8 text-gray-300">
        Connect 101 was built around a simple belief: people and organizations
        can move forward when they have the right guidance, meaningful
        connections, and a clear path toward what comes next.
      </p>

      <p className="mt-5 text-lg leading-8 text-gray-300">
        Our work brings together experience in higher education, student
        success, leadership development, community engagement, and
        organizational development to provide practical support where it
        matters most.
      </p>

      <p className="mt-5 text-lg leading-8 text-gray-300">
        Whether we are helping a student navigate the college process,
        developing a leader, strengthening a team, or helping an organization
        navigate change, our goal is the same: turn uncertainty into
        understanding and understanding into meaningful action.
      </p>

      <a
        href="#contact"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-[#f5c400] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#ffd633]"
      >
        Let's Work Together
      </a>
    </div>


    {/* About Highlight */}
    <div className="rounded-3xl border border-white/10 bg-[#151515] p-8 sm:p-10">

      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f5c400]">
        What We Believe
      </p>

      <h3 className="mt-5 text-3xl font-bold tracking-tight text-white">
        Progress starts with connection.
      </h3>

      <p className="mt-5 text-lg leading-8 text-gray-300">
        The best solutions are not always the most complicated ones. Sometimes
        people need someone to help them see their options, ask better
        questions, recognize their strengths, and take the next step.
      </p>

      <div className="mt-8 border-t border-white/10 pt-8">
        <p className="text-xl font-semibold leading-8 text-white">
          Clear guidance.
          <br />
          Meaningful connection.
          <br />
          Forward movement.
        </p>
      </div>

    </div>

  </div>
</section>
      {/* Contact */}
<section
  id="contact"
  className="px-6 py-24 lg:px-10"
>
  <div className="mx-auto max-w-5xl">
    <div className="rounded-[2rem] bg-[#f5c400] px-8 py-14 text-black sm:px-12 lg:px-16 lg:py-16">
      
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em]">
        LET'S MOVE FORWARD
      </p>

      <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
        Ready to take the next step?
      </h2>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-black/75">
        Whether you are planning for college, supporting a student,
        strengthening your organization, or developing your leadership,
        Connect 101 can help you find a clearer path forward.
      </p>

      <div className="mt-9 flex flex-col gap-4 sm:flex-row">
        <a
          href="mailto:gbrown101@connect101ec.onmicrosoft.com"
          className="inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-[#222222]"
        >
          Start a Conversation
        </a>

        <a
          href="/services"
          className="inline-flex items-center justify-center rounded-full border border-black/30 px-8 py-4 text-sm font-bold text-black transition hover:bg-black/10"
        >
          Explore Our Services
        </a>
      </div>

    </div>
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