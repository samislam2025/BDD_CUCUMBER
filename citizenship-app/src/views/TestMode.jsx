const TestMode = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="border-l-4 border-usa-red pl-6 mb-6">
          <h2 className="text-3xl font-bold text-usa-blue mb-2">Test Mode</h2>
          <p className="text-usa-gray">
            Practice with realistic test conditions
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-red-50 border-l-4 border-usa-red p-6 rounded-r">
            <h3 className="text-xl font-semibold text-usa-blue mb-3">
              Test Information
            </h3>
            <p className="text-usa-gray-dark mb-3">
              During the actual civics test, the USCIS Officer will ask you up to 10 questions
              from the list of 100 civics questions. You must answer at least 6 questions correctly
              to pass the civics portion of the test.
            </p>
            <ul className="space-y-2 text-usa-gray-dark">
              <li className="flex items-center gap-2">
                <span className="text-usa-red">✓</span>
                <span>Questions are randomly selected</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-usa-red">✓</span>
                <span>You need 6 out of 10 correct to pass</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-usa-red">✓</span>
                <span>You can stop after 6 correct answers</span>
              </li>
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="border-2 border-usa-gray-light rounded-lg p-6 hover:border-usa-red hover:shadow-lg transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-usa-blue rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="bg-usa-blue-light text-white px-3 py-1 rounded-full text-sm font-semibold">
                  10 Questions
                </span>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Quick Practice Test
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Take a full practice test with 10 random questions. Great for quick review!
              </p>
              <button className="w-full bg-usa-blue hover:bg-usa-blue-light text-white font-semibold py-2 px-4 rounded transition-colors">
                Start Quick Test
              </button>
            </div>

            <div className="border-2 border-usa-gray-light rounded-lg p-6 hover:border-usa-red hover:shadow-lg transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-usa-red rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="bg-usa-red text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Timed
                </span>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Full Practice Test
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Complete test simulation with timing. Prepare for the real test experience!
              </p>
              <button className="w-full bg-usa-red hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition-colors">
                Start Full Test
              </button>
            </div>

            <div className="border-2 border-usa-gray-light rounded-lg p-6 hover:border-usa-blue hover:shadow-lg transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-usa-blue-light rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Custom
                </span>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Custom Test
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Choose specific categories or the number of questions you want to practice
              </p>
              <button className="w-full bg-usa-blue-light hover:bg-usa-blue text-white font-semibold py-2 px-4 rounded transition-colors">
                Create Custom Test
              </button>
            </div>

            <div className="border-2 border-usa-gray-light rounded-lg p-6 hover:border-usa-blue hover:shadow-lg transition-all cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Results
                </span>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                View Past Results
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Review your previous test scores and track your progress over time
              </p>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition-colors">
                View Results
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-usa-blue to-usa-blue-light text-white rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold mb-1">💡 Pro Tip</p>
                <p className="text-sm">
                  Take multiple practice tests to build confidence. Most applicants pass on their first try!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestMode;
