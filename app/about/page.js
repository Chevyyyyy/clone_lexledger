export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6">
        <h1 className="text-4xl font-semibold tracking-tight text-[#111B45]">
          About Us
        </h1>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-700">
          Cagatin and Cagatin Law Firm is a family-established legal practice committed to
          principled advocacy, ethical counsel, and responsive client service.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <InfoCard title="Our Story">
            Brief background (to be added).
          </InfoCard>

          <InfoCard title="Our Values">
            Justice, integrity, diligence, transparency, and respect for clients.
          </InfoCard>

          <InfoCard title="Our Practice">
            A short list of practice areas (to be added).
          </InfoCard>
        </div>
      </div>
    </main>
  );
}

function InfoCard({ title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-[#111B45]">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-700">{children}</p>
    </div>
  );
}