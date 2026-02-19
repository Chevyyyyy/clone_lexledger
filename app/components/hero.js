import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[70vh] min-h-[520px] w-full overflow-hidden">
      
      <Image
        src="/images/hero-bg.jpg"
        alt="Law books background"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/55" />

      <div className="relative mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 pt-16 text-center sm:px-6">
        <h1 className="max-w-3xl text-3xl font-medium leading-tight text-white sm:text-4xl md:text-5xl">
          Committed to justice, integrity, and client-focused legal service
        </h1>

        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-[#111B45] shadow-sm transition hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/60"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
}