import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import {
  courses,
  features,
  stats,
  testimonials,
  trainers,
} from "../data/siteData";

function Home() {
  return (
    <div>
      <section className="overflow-hidden bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
              Upskill with confidence
            </p>
            <h1 className="mt-6 max-w-2xl text-5xl font-bold tracking-tight text-white sm:text-6xl">
              Transform your future with expert-led training programs.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Elevate Institute helps students, graduates, and professionals
              build practical skills in web development, analytics, design, and
              digital marketing.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/courses"
                className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
              >
                Explore Courses
              </Link>
              <Link
                to="/contact"
                className="rounded-full border-2 border-white bg-amber-50 px-6 py-3 text-sm font-semibold text-white transition-all duration-200  hover:text-slate-950 hover:border-amber-400"
              >
                Book a Free Counselling Session
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur"
              >
                <p className="text-4xl font-bold text-white">{stat.value}</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Training built around real career outcomes"
          description="We combine practical teaching, personal guidance, and industry-relevant projects so learners are ready for jobs, internships, and freelance opportunities."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8"
            >
              <h3 className="text-2xl font-semibold text-slate-950">
                {feature.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-amber-50/70">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Popular Programs"
            title="Programs that match today’s market demand"
            description="Every course includes concept sessions, guided projects, and mentor feedback to keep learners progressing with clarity."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {courses.slice(0, 2).map((course) => (
              <article
                key={course.title}
                className="rounded-[2rem] bg-white p-8 shadow-lg shadow-amber-100"
              >
                <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
                  <span>{course.duration}</span>
                  <span>{course.level}</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-slate-950">
                  {course.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {course.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

<section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
  <SectionHeading
    eyebrow="Mentors"
    title="Learn from industry professionals"
    description="Our trainers bring real project experience into every class so students understand how concepts work in professional environments."
  />

  <div className="mt-12 grid gap-6 md:grid-cols-2">
    {trainers.slice(0, 2).map((trainer) => (
      <article
        key={trainer.name}
        className="rounded-[2rem] border border-slate-200 p-8 shadow-md hover:shadow-xl transition text-center"
      >
        
        {/* IMAGE */}
        <img
          src={trainer.image}
          alt={trainer.name}
          className="mx-auto h-20 w-20 rounded-full object-cover border-4 border-amber-100"
        />

        {/* EXPERIENCE */}
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
          {trainer.experience} experience
        </p>

        {/* NAME */}
        <h3 className="mt-2 text-2xl font-semibold text-slate-950">
          {trainer.name}
        </h3>

        {/* ROLE */}
        <p className="mt-1 text-lg text-slate-700">
          {trainer.role}
        </p>

        {/* SPECIALTY */}
        <p className="mt-4 text-base leading-7 text-slate-600">
          Specialty: {trainer.specialty}
        </p>

      </article>
    ))}
  </div>
</section>

      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Success Stories"
            title="Learners who turned training into momentum"
            description="Focused support, practical assignments, and strong mentorship make a visible difference in student confidence and outcomes."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-white"
              >
                <p className="text-lg leading-8 text-slate-200">
                  "{item.quote}"
                </p>
                <p className="mt-6 text-base font-semibold">{item.name}</p>
                <p className="text-sm uppercase tracking-[0.25em] text-amber-300">
                  {item.outcome}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
