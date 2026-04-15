import SectionHeading from '../components/SectionHeading'
import { courses } from '../data/siteData'

function Courses() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading
        eyebrow="Courses"
        title="Explore practical programs for modern careers"
        description="Our courses are structured for students who want strong fundamentals, guided project experience, and the confidence to apply their skills professionally."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {courses.map((course) => (
          <article
            key={course.title}
            className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-lg shadow-slate-100 hover:shadow-xl transition"
          >
            {/* TOP INFO */}
            <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
              <span>{course.duration}</span>
              <span>{course.level}</span>
            </div>

            {/* TITLE */}
            <h3 className="mt-4 text-2xl font-semibold text-slate-950">
              {course.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="mt-4 text-base leading-7 text-slate-600">
              {course.description}
            </p>

            {/* FEES */}
            <p className="mt-4 text-lg font-semibold text-slate-900">
              Fees: <span className="text-amber-600">₹{course.fees}</span>
            </p>

            {/* BUTTONS */}
            <div className="mt-6 flex gap-3">
              <button
                className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Enroll Now
              </button>

              <button
                className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-amber-100 transition"
              >
                Inquiry
              </button>
            </div>

          </article>
        ))}
      </div>
    </section>
  )
}

export default Courses