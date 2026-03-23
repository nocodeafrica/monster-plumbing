
const PrivacyPolicyPage = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto py-20">
        <h1 className="text-4xl font-bold font-serif text-center mb-12">
          Privacy Policy
        </h1>
        <div className="max-w-3xl mx-auto space-y-4">
          <p>
            This privacy policy sets out how Monster Plumbing uses and protects
            any information that you give Monster Plumbing when you use this
            website.
          </p>
          <p>
            Monster Plumbing is committed to ensuring that your privacy is
            protected. Should we ask you to provide certain information by which
            you can be identified when using this website, then you can be
            assured that it will only be used in accordance with this privacy
            statement.
          </p>
          <p>
            Monster Plumbing may change this policy from time to time by updating
            this page. You should check this page from time to time to ensure
            that you are happy with any changes.
          </p>
          <h2 className="text-2xl font-bold font-serif pt-8">What we collect</h2>
          <p>We may collect the following information:</p>
          <ul className="list-disc list-inside">
            <li>name and job title</li>
            <li>contact information including email address</li>
            <li>
              demographic information such as postcode, preferences and interests
            </li>
            <li>other information relevant to customer surveys and/or offers</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
