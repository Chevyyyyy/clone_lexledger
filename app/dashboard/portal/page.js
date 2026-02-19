export default function PortalDashboard() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-[#111B45]">
              Lawyer / Staff Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-700">
              Shared dashboard for lawyers and staff.
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-700">
            Features to be Added.
          </p>
        </div>
      </div>
    </main>
  );
}