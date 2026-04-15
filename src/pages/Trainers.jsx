import SectionHeading from '../components/SectionHeading'
import { trainers } from '../data/siteData'

function Trainers() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        
        <SectionHeading
          eyebrow="Trainers"
          title="Meet the mentors guiding every learning path"
          description="Our trainers combine teaching excellence with field experience, giving students practical direction and industry insights from day one."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {trainers.map((trainer) => (
            <article
              key={trainer.name}
              className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/70 hover:shadow-xl transition text-center"
            >

              {/* IMAGE */}
              <img
                src={trainer.image}
                alt={trainer.name}
                className="mx-auto h-28 w-28 rounded-full object-cover border-4 border-amber-100"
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

      </div>
    </section>
  )
}

export default Trainers