const InterviewPractice = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="border-l-4 border-usa-blue-light pl-6 mb-6">
          <h2 className="text-3xl font-bold text-usa-blue mb-2">Interview Practice</h2>
          <p className="text-usa-gray">
            Prepare for your naturalization interview
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-r from-usa-blue to-usa-blue-light text-white rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-3">
              What to Expect at Your Interview
            </h3>
            <p className="mb-4 opacity-90">
              The naturalization interview includes reviewing your N-400 application,
              the civics test, and the English test (reading and writing). The entire
              interview typically lasts about 20 minutes.
            </p>
            <div className="grid md:grid-cols-3 gap-3">
              <div className="bg-white/20 rounded p-3">
                <div className="text-2xl font-bold">Part 1</div>
                <div className="text-sm">Application Review</div>
              </div>
              <div className="bg-white/20 rounded p-3">
                <div className="text-2xl font-bold">Part 2</div>
                <div className="text-sm">English Test</div>
              </div>
              <div className="bg-white/20 rounded p-3">
                <div className="text-2xl font-bold">Part 3</div>
                <div className="text-sm">Civics Test</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="border-2 border-usa-blue rounded-lg p-6 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-usa-blue rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                N-400 Application Questions
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Practice answering common questions about your application form
              </p>
              <div className="space-y-2 mb-4">
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded">
                  • Personal Information
                </div>
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded">
                  • Residence & Travel History
                </div>
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded">
                  • Employment & Education
                </div>
              </div>
              <button className="w-full bg-usa-blue hover:bg-usa-blue-light text-white font-semibold py-2 px-4 rounded transition-colors">
                Practice Application Q&A
              </button>
            </div>

            <div className="border-2 border-usa-red rounded-lg p-6 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-usa-red rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Full Interview Simulation
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Experience a complete mock interview with all three sections
              </p>
              <div className="space-y-2 mb-4">
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded">
                  • 20-minute simulation
                </div>
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded">
                  • Includes all test sections
                </div>
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded">
                  • Realistic officer interactions
                </div>
              </div>
              <button className="w-full bg-usa-red hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition-colors">
                Start Mock Interview
              </button>
            </div>

            <div className="border-2 border-green-600 rounded-lg p-6 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Interview Checklist
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Essential items and documents to bring to your interview
              </p>
              <div className="space-y-2 mb-4">
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded flex items-center gap-2">
                  <span className="text-green-600">✓</span> Green Card & Photo ID
                </div>
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded flex items-center gap-2">
                  <span className="text-green-600">✓</span> Interview Notice
                </div>
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded flex items-center gap-2">
                  <span className="text-green-600">✓</span> Supporting Documents
                </div>
              </div>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition-colors">
                View Full Checklist
              </button>
            </div>

            <div className="border-2 border-purple-600 rounded-lg p-6 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Common Interview Questions
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Review frequently asked questions and best practices for answering
              </p>
              <div className="space-y-2 mb-4">
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded">
                  • Why do you want to be a citizen?
                </div>
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded">
                  • Tell me about your background
                </div>
                <div className="text-xs text-usa-gray-dark bg-gray-50 p-2 rounded">
                  • Have you traveled recently?
                </div>
              </div>
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition-colors">
                View All Questions
              </button>
            </div>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-usa-blue mb-2">
                  Interview Day Tips
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-2 text-sm text-usa-gray-dark">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span>Arrive 15-30 minutes early</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span>Dress professionally and conservatively</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span>Bring all required documents</span>
                    </li>
                  </ul>
                  <ul className="space-y-2 text-sm text-usa-gray-dark">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span>Be honest and confident</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span>Speak clearly and respectfully</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span>Ask if you don't understand a question</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg p-6 text-center">
            <h3 className="text-2xl font-bold mb-2">Ready for Your Interview?</h3>
            <p className="mb-4 opacity-90">
              Most applicants who prepare thoroughly pass on their first attempt!
            </p>
            <button className="bg-white text-green-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-colors">
              Start Comprehensive Practice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPractice;
