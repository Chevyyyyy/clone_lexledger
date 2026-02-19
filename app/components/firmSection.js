export default function FirmSection() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-12">
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <iframe
            title="C and C Law Firm Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.5165232568056!2d125.60544209999999!3d7.0659491999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f96d797558028f%3A0x44a62d76efd8314e!2sSeven%20Colors!5e0!3m2!1sen!2sph!4v1771463764434!5m2!1sen!2sph"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full md:h-full"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-semibold tracking-tight text-[#111B45]">
            Cagatin and Cagatin Law Firm
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-700">
            A family-established legal practice providing competent and ethical legal
            and notarial services. Founded by Atty. Leopoldo Cagatin and later strengthened through
            a multi-generational partnership, the firm continues its tradition of
            principled advocacy under the leadership of its current partners.
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-700">
            Guided by a commitment to justice, integrity, and client-focused representation,
            the firm offers reliable legal counsel across various practice areas, supported
            by dedicated administrative staff who ensure efficient and responsive service.
            Clients are assisted with diligence, transparency, and respect from consultation
            through case resolution.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <LawyerCard
              name="Atty. Leonard V. Cagatin"
              phone="Contact Number"
              email="Email"
            />
            <LawyerCard
              name="Atty. Rachel Marie S. Cagatin"
              phone="Contact Number"
              email="Email"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function LawyerCard({ name, phone, email }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 text-slate-500"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.42 0-8 2-8 4.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5C20 16 16.42 14 12 14Z" />
        </svg>
      </div>

      <div className="min-w-0">
        <p className="font-semibold text-[#111B45]">{name}</p>
        <p className="text-sm text-slate-600">{phone}</p>
        <p className="text-sm text-slate-600">{email}</p>
      </div>
    </div>
  );
}