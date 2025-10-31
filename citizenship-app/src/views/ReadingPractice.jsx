const ReadingPractice = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="border-l-4 border-usa-blue pl-6 mb-6">
          <h2 className="text-3xl font-bold text-usa-blue mb-2">Reading Practice</h2>
          <p className="text-usa-gray">
            Practice reading vocabulary for the citizenship test
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 border-l-4 border-usa-blue-light p-6 rounded-r">
            <h3 className="text-xl font-semibold text-usa-blue mb-3">
              Reading Test Overview
            </h3>
            <p className="text-usa-gray-dark mb-3">
              During your interview, the USCIS Officer will test your ability to read in English.
              You must read one out of three sentences correctly to demonstrate your reading ability.
            </p>
            <div className="bg-white rounded p-4 mt-4">
              <p className="text-usa-gray-dark font-semibold mb-2">Test Format:</p>
              <ul className="space-y-2 text-usa-gray-dark">
                <li className="flex items-center gap-2">
                  <span className="text-usa-blue">•</span>
                  <span>You will be given up to 3 sentences to read</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-usa-blue">•</span>
                  <span>You must read 1 sentence correctly without extended pauses</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-usa-blue">•</span>
                  <span>Sentences use USCIS approved vocabulary list</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-usa-blue text-white rounded-lg p-6 text-center">
              <div className="text-4xl font-bold mb-2">PEOPLE</div>
              <p className="text-sm opacity-90">Practice reading words about people and civics</p>
              <button className="mt-4 bg-white text-usa-blue font-semibold py-2 px-4 rounded hover:bg-gray-100 transition-colors">
                Practice
              </button>
            </div>

            <div className="bg-gradient-to-br from-red-500 to-usa-red text-white rounded-lg p-6 text-center">
              <div className="text-4xl font-bold mb-2">PLACES</div>
              <p className="text-sm opacity-90">Learn words related to American geography</p>
              <button className="mt-4 bg-white text-usa-red font-semibold py-2 px-4 rounded hover:bg-gray-100 transition-colors">
                Practice
              </button>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg p-6 text-center">
              <div className="text-4xl font-bold mb-2">CIVICS</div>
              <p className="text-sm opacity-90">Words about government and holidays</p>
              <button className="mt-4 bg-white text-purple-700 font-semibold py-2 px-4 rounded hover:bg-gray-100 transition-colors">
                Practice
              </button>
            </div>
          </div>

          <div className="border-2 border-usa-gray-light rounded-lg p-6">
            <h3 className="text-xl font-semibold text-usa-blue mb-4">Sample Reading Sentences</h3>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-usa-blue">
                <p className="text-2xl text-usa-gray-dark font-serif">
                  Abraham Lincoln was the President during the Civil War.
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-usa-red">
                <p className="text-2xl text-usa-gray-dark font-serif">
                  The people elect Congress.
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-usa-blue-light">
                <p className="text-2xl text-usa-gray-dark font-serif">
                  We have freedom of speech in the United States.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="border-2 border-usa-blue rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h4 className="text-lg font-semibold text-usa-blue mb-3 flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Vocabulary List
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Browse and study all reading vocabulary words organized by category
              </p>
              <button className="w-full bg-usa-blue hover:bg-usa-blue-light text-white font-semibold py-2 px-4 rounded transition-colors">
                View Vocabulary
              </button>
            </div>

            <div className="border-2 border-usa-red rounded-lg p-6 hover:shadow-lg transition-shadow">
              <h4 className="text-lg font-semibold text-usa-blue mb-3 flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                </svg>
                Random Practice
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Get random sentences to practice reading under test-like conditions
              </p>
              <button className="w-full bg-usa-red hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition-colors">
                Start Practicing
              </button>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <span className="font-semibold">Study Tip:</span> Practice reading out loud to build confidence and fluency!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadingPractice;
