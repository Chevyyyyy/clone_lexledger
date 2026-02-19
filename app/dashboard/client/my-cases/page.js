export default function MyCasesPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-[#111B45]">My Cases</h1>

      <p className="mt-2 text-sm text-slate-700">
        View the status and details of your active and past cases.
      </p>

      <div className="mt-8 space-y-4">
        <CaseCard />
        <CaseCard />
        <CaseCard />
      </div>
    </>
  );
}

function CaseCard() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-slate-200" />
        <div>
          <p className="font-semibold text-slate-800">Case Title</p>
          <p className="text-sm text-slate-600">Status: Ongoing</p>
        </div>
      </div>
    </div>
  );
}