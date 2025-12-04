function MainInformation() {
    return ( <>
         <section className="w-full lg:w-1/2 bg-white rounded-2xl p-8 ">
          <header className="mb-6 ">
            <h1 className="text-3xl font-bold text-blue-800">Contract Analyzer</h1>
            <p className="mt-2 text-lg text-gray-600">
              Analyze your employment contract with this powerful AI-driven tool based on the{" "}
              <a
                href="https://www.fairwork.gov.au/employment-conditions/national-employment-standards"
                target="_blank"
                className="text-blue-600 hover:underline font-semibold"
              >
                Fair Work Act 2009
              </a>.
            </p>
          </header>

          <article className="space-y-4">
            <h2 className="text-xl font-semibold text-blue-700">Free Features Included:</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Automatic detection of potentially unlawful clauses.</li>
              <li>Alerts on contract terms you should review in detail, with associated risk levels.</li>
              <li>General summary of how your contract aligns with Australian employment law.</li>
            </ul>

            <p className="text-sm text-gray-500 mt-6">
              <strong>Disclaimer:</strong> This application does not constitute legal advice and is not a substitute for consulting a certified lawyer. It is an informational tool that provides speculative insights based on the <a href="https://www.fairwork.gov.au/employment-conditions/national-employment-standards" className="underline">Fair Work Act 2009</a>.
            </p>
          </article>
        </section>
    </> );
}

export default MainInformation;