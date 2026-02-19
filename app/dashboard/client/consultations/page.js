export default function ConsultationsPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[#111B45]">
          Book Consultations
        </h1>
        <p className="mt-2 text-sm text-slate-700">
          Schedule a consultation with your preferred attorney.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          <div className="border-b border-slate-200 p-8 lg:border-b-0 lg:border-r">
            <p className="text-sm font-semibold text-slate-500">
              Consultation Type
            </p>

            <h2 className="mt-2 text-xl font-semibold text-slate-800">
              30-Minute Legal Consultation
            </h2>

            <div className="mt-6 space-y-4 text-sm text-slate-700">
              <InfoRow label="Attorney" value="Assigned Counsel / Preferred Attorney" />
              <InfoRow label="Duration" value="30 minutes" />
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-slate-600">
                Select Consultation Type
              </label>
              <select className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2 text-sm">
                <option>Select…</option>
                <option>Initial Consultation</option>
                <option>Follow-up Consultation</option>
                <option>Case Review</option>
              </select>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              Please select a date and time on the calendar to view available
              consultation slots. Availability depends on your assigned or
              preferred attorney.
            </p>
          </div>

          <div className="p-8">
            <CalendarPlaceholder />
          </div>
        </div>
      </div>
    </>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800">{value}</span>
    </div>
  );
}

function CalendarPlaceholder() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="font-semibold text-slate-800">Febuary 2026</p>
        <div className="flex gap-2">
          <button className="h-8 w-8 rounded-full border">‹</button>
          <button className="h-8 w-8 rounded-full border">›</button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-3 text-center text-sm">
        {["SU", "MO", "TU", "WE", "TH", "FR", "SA"].map((d) => (
          <span key={d} className="font-medium text-slate-500">
            {d}
          </span>
        ))}

        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="flex h-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-[#111B45]/10 cursor-pointer"
          >
            {i + 1}
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Choose a day to see available times.
      </p>
    </div>
  );
}