// app/dashboard/client/page.js
export default function ClientDashboardHome() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-[#111B45]">
        Welcome to your Dashboard
      </h1>

      <p className="mt-2 max-w-2xl text-sm text-slate-700">
        Access your cases, book consultations, and review your payment history
        using the menu on the left.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <DashboardCard title="My Cases" />
        <DashboardCard title="Book Consultations" />
        <DashboardCard title="Payment History" />
      </div>
    </>
  );
}

function DashboardCard({ title }) {
  return (
    <div className="h-32 rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <p className="font-semibold text-slate-700">{title}</p>
      <div className="mt-4 h-4 w-3/4 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-slate-200" />
    </div>
  );
}