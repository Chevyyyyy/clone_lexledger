import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#111B45] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="text-lg font-semibold tracking-wide">Cagatin and Cagatin Law Firm</p>
            <p className="mt-3 text-sm leading-6 text-white/80">
              Committed to justice, integrity, and client-focused legal service.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-wide">Quick Links</p>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white">
                  Log In
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-wide">Office</p>
            <div className="mt-4 space-y-2 text-sm text-white/80">
              <p>Suite 205, Carriedo Building, A. Pichon Street, Barangay 2-A</p>
              <p>Davao City, Davao del Sur</p>
              <p>Philippines</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold tracking-wide">Contact</p>
            <div className="mt-4 space-y-2 text-sm text-white/80">
              <p>(+63) 9XX XXX XXXX</p>
              <p>cagatinlaw@gmail.com</p>
              <p className="text-white/60">Mon–Fri, 9:00 AM – 5:00 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-sm text-white/70">
          <p>© {new Date().getFullYear()} Cagatin and Cagatin Law Firm. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}