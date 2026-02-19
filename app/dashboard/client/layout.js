import ClientSidebar from "@/app/components/clientSidebar";

export default function ClientDashboardLayout({ children }) {
  return (
    <div style={{ paddingTop: "80px" }}>
      <div className="flex min-h-screen bg-slate-50">
        <ClientSidebar />
        <main className="flex-1 px-6 pt-10 pb-10">
          {children}
        </main>
      </div>
    </div>
  );
}