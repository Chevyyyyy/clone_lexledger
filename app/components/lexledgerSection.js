import Image from "next/image";
import Link from "next/link";

export default function LexLedgerSection() {
  return (
    <section className="bg-white pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch px-4 sm:px-6 md:grid-cols-2">
        <div className="flex flex-col justify-center py-14 md:py-20">
          <h2 className="text-3xl font-semibold tracking-tight text-[#111B45] sm:text-4xl">
            How We Serve Clients Better
          </h2>

          <p className="mt-4 max-w-md text-sm leading-6 text-slate-700">
            LexLedger is the firm’s web-based legal accounting and case management
            system, developed to improve accountability, organization, and client
            communication.
          </p>

          <div className="mt-8">
            <Link
              href="/lexledger"
              className="inline-flex items-center justify-center rounded-full bg-[#111B45] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#111B45]/40"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden md:min-h-[420px] md:rounded-none">
          <Image
            src="/images/laptop.jpg"
            alt="Laptop"
            fill
            className="object-cover"
            priority={false}
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
      </div>
    </section>
  );
}