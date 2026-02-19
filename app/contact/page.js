export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6">
        <div className="mb-10">
          <h1 className="text-4xl font-semibold tracking-tight text-[#111B45]">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-700">
            For consultations and inquiries, you may reach us using the details below
            or book an appointment through the form.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
          <section className="space-y-8">
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <iframe
                title="Cagatin and Cagatin Law Firm Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.5165232568056!2d125.60544209999999!3d7.0659491999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f96d797558028f%3A0x44a62d76efd8314e!2sSeven%20Colors!5e0!3m2!1sen!2sph!4v1771463764434!5m2!1sen!2sph"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[280px] w-full sm:h-[320px]"
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[#111B45]">
                Firm Contact Information
              </h2>

              <div className="mt-5 space-y-5 text-sm text-slate-700">
                <InfoRow
                  label="Office Address"
                  value={
                    <>
                      Suite 205, Carriedo Building, A. Pichon Street, Barangay 2-A <br />
                      Davao City, Davao del Sur <br />
                      Philippines
                    </>
                  }
                />
                <InfoRow label="Phone" value="(+63) 9XX XXX XXXX" />
                <InfoRow label="Email" value="cagatinlaw@gmail.com" />
                <InfoRow label="Office Hours" value="Mon–Fri, 9:00 AM – 5:00 PM" />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-semibold text-[#111B45]">
              Book your appointment now
            </h2>
            <div className="mt-2 h-[2px] w-40 bg-slate-200" />

            <form className="mt-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="First Name" placeholder="First Name" />
                  <Field label="Last Name" placeholder="Last Name" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Email" type="email" placeholder="name@email.com" />
                <Field label="Phone Number" placeholder="+63..." />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-slate-700">
                    Preferred Attorney
                  </label>
                  <select className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#111B45]/60 focus:ring-2 focus:ring-[#111B45]/15">
                    <option value="">Select</option>
                    <option value="atty1">Atty. Leonard V. Cagatin</option>
                    <option value="atty2">Atty. Rachel Marie S. Cagatin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700">
                    Legal Matter
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Briefly describe your concern..."
                    className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#111B45]/60 focus:ring-2 focus:ring-[#111B45]/15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700">
                  Appointment Date and Time
                </label>

                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-600">
                      Date
                    </label>
                    <input
                      type="date"
                      className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#111B45]/60 focus:ring-2 focus:ring-[#111B45]/15"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600">
                        From
                      </label>
                      <input
                        type="time"
                        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#111B45]/60 focus:ring-2 focus:ring-[#111B45]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600">
                        To
                      </label>
                      <input
                        type="time"
                        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#111B45]/60 focus:ring-2 focus:ring-[#111B45]/15"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  className="mx-auto block rounded-full bg-[#111B45] px-10 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#111B45]/35"
                >
                  Submit
                </button>

                <p className="mt-3 text-center text-xs text-slate-500">
                  UI-only for now (no sending yet).
                </p>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

function Field({ label, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#111B45]/60 focus:ring-2 focus:ring-[#111B45]/15"
      />
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <div className="mt-1 text-sm text-slate-700">{value}</div>
    </div>
  );
}