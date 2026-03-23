
const TermsOfServicePage = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto py-20">
        <h1 className="text-4xl font-bold font-serif text-center mb-12">
          Terms of Service
        </h1>
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold font-serif pt-8">1. Terms</h2>
          <p>
            By accessing the website at http://monsterplumbing.co.za, you are
            agreeing to be bound by these terms of service, all applicable laws
            and regulations, and agree that you are responsible for compliance
            with any applicable local laws. If you do not agree with any of these
            terms, you are prohibited from using or accessing this site. The
            materials contained in this website are protected by applicable
            copyright and trademark law.
          </p>
          <h2 className="text-2xl font-bold font-serif pt-8">2. Use License</h2>
          <ol type="a" className="list-decimal list-inside space-y-2">
            <li>
              Permission is granted to temporarily download one copy of the
              materials (information or software) on Monster Plumbing's website
              for personal, non-commercial transitory viewing only. This is the
              grant of a license, not a transfer of title, and under this
              license you may not:
              <ol type="i" className="list-decimal list-inside ml-4">
                <li>modify or copy the materials;</li>
                <li>
                  use the materials for any commercial purpose, or for any
                  public display (commercial or non-commercial);
                </li>
                <li>
                  attempt to decompile or reverse engineer any software
                  contained on Monster Plumbing's website;
                </li>
                <li>
                  remove any copyright or other proprietary notations from the
                  materials; or
                </li>
                <li>
                  transfer the materials to another person or "mirror" the
                  materials on any other server.
                </li>
              </ol>
            </li>
            <li>
              This license shall automatically terminate if you violate any of
              these restrictions and may be terminated by Monster Plumbing at any
              time. Upon terminating your viewing of these materials or upon
              the termination of this license, you must destroy any downloaded
              materials in your possession whether in electronic or printed
              format.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
