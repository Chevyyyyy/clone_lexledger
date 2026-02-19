export default function PaymentsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-[#111B45]">
        Payment History
      </h1>

      <p className="mt-2 text-sm text-slate-700">
        Review your payments, download receipts, and view your statement of account.
      </p>

      <div className="mt-8 space-y-4">
        <PaymentRow />
        <PaymentRow />
        <PaymentRow />
      </div>
    </>
  );
}

function PaymentRow() {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
      <div>
        <p className="font-semibold text-slate-800">₱10,000.00</p>
        <p className="text-sm text-slate-600">Date: MM/DD/YYYY</p>
      </div>

      <div className="flex gap-3">
        <button className="rounded-full border px-4 py-1.5 text-sm">
          Download Receipt
        </button>
        <button className="rounded-full border px-4 py-1.5 text-sm">
          View SOA
        </button>
      </div>
    </div>
  );
}