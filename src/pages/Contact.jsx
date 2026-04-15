import SectionHeading from '../components/SectionHeading'
import { contactDetails } from '../data/siteData'

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Inquiry submitted successfully!");
    e.target.reset();
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">

        {/* LEFT */}
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s plan the right learning path for you"
            description="Reach out for admissions guidance, batch schedules, course recommendations, or a free counselling session with our team."
          />

          <div className="mt-10 space-y-6">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
                  {item.label}
                </p>
                <p className="mt-3 text-base leading-7 text-slate-700">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-300/30">
          <h3 className="text-3xl font-semibold">Request a Callback</h3>
          <p className="mt-4 text-base leading-7 text-slate-300">
            Fill in your details and our team will connect with you.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">

            <input required type="text" placeholder="Full Name"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
            />

            <input required type="email" placeholder="Email Address"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
            />

            <input required type="tel" placeholder="Phone Number"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
            />

            <select required
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-amber-400"
            >
              <option className="text-slate-950">Full Stack Web Development</option>
              <option className="text-slate-950">Data Analytics</option>
              <option className="text-slate-950">Digital Marketing</option>
              <option className="text-slate-950">UI/UX Design</option>
            </select>

            <textarea required rows="4" placeholder="Your Message"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-amber-400"
            />

            <button
              type="submit"
              className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              Submit Enquiry
            </button>
          </form>

          {/* GOOGLE MAP */}
          <div className="mt-8 rounded-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps?q=Bengaluru&output=embed"
              width="100%"
              height="250"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact