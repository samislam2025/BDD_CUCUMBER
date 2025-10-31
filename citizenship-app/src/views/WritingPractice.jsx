const WritingPractice = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="border-l-4 border-usa-red pl-6 mb-6">
          <h2 className="text-3xl font-bold text-usa-blue mb-2">Writing Practice</h2>
          <p className="text-usa-gray">
            Practice writing vocabulary for the citizenship test
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-red-50 border-l-4 border-usa-red p-6 rounded-r">
            <h3 className="text-xl font-semibold text-usa-blue mb-3">
              Writing Test Overview
            </h3>
            <p className="text-usa-gray-dark mb-3">
              The USCIS Officer will read a sentence to you, and you must write it correctly.
              You will have up to three chances to write one sentence correctly in English.
            </p>
            <div className="bg-white rounded p-4 mt-4">
              <p className="text-usa-gray-dark font-semibold mb-2">Test Format:</p>
              <ul className="space-y-2 text-usa-gray-dark">
                <li className="flex items-center gap-2">
                  <span className="text-usa-red">•</span>
                  <span>The officer will dictate one sentence at a time</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-usa-red">•</span>
                  <span>You must write 1 out of 3 sentences correctly</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-usa-red">•</span>
                  <span>Sentences use USCIS approved vocabulary list</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-usa-red">•</span>
                  <span>Minor spelling and capitalization errors may be acceptable</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-lg p-6 text-center">
              <div className="text-4xl font-bold mb-2">PEOPLE</div>
              <p className="text-sm opacity-90">Write sentences about people and roles</p>
              <button className="mt-4 bg-white text-green-700 font-semibold py-2 px-4 rounded hover:bg-gray-100 transition-colors">
                Practice
              </button>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-usa-red text-white rounded-lg p-6 text-center">
              <div className="text-4xl font-bold mb-2">PLACES</div>
              <p className="text-sm opacity-90">Write about American cities and locations</p>
              <button className="mt-4 bg-white text-orange-700 font-semibold py-2 px-4 rounded hover:bg-gray-100 transition-colors">
                Practice
              </button>
            </div>

            <div className="bg-gradient-to-br from-indigo-500 to-usa-blue text-white rounded-lg p-6 text-center">
              <div className="text-4xl font-bold mb-2">CIVICS</div>
              <p className="text-sm opacity-90">Write about rights and government</p>
              <button className="mt-4 bg-white text-indigo-700 font-semibold py-2 px-4 rounded hover:bg-gray-100 transition-colors">
                Practice
              </button>
            </div>
          </div>

          <div className="border-2 border-usa-gray-light rounded-lg p-6">
            <h3 className="text-xl font-semibold text-usa-blue mb-4">Practice Writing Area</h3>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-usa-gray-dark mb-2 font-semibold">
                  Listen to the sentence (audio will be played):
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <button className="bg-usa-blue hover:bg-usa-blue-light text-white p-3 rounded-full transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                  </button>
                  <span className="text-usa-gray-dark">Click to hear the sentence</span>
                </div>
                <p className="text-sm text-usa-gray-dark mb-2 font-semibold">
                  Write the sentence below:
                </p>
                <textarea
                  className="w-full p-4 border-2 border-usa-gray-light rounded-lg focus:border-usa-blue focus:outline-none min-h-32 text-lg"
                  placeholder="Type what you hear..."
                />
                <div className="flex gap-2 mt-4">
                  <button className="bg-usa-blue hover:bg-usa-blue-light text-white font-semibold py-2 px-6 rounded transition-colors">
                    Check Answer
                  </button>
                  <button className="bg-usa-gray-light hover:bg-usa-gray text-white font-semibold py-2 px-6 rounded transition-colors">
                    Skip
                  </button>
                  <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded transition-colors">
                    Show Sentence
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white border-2 border-usa-blue rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-usa-blue rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Sample Sentences
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                View and practice with all official USCIS writing test sentences
              </p>
              <button className="w-full bg-usa-blue hover:bg-usa-blue-light text-white font-semibold py-2 px-4 rounded transition-colors">
                View All Sentences
              </button>
            </div>

            <div className="bg-white border-2 border-usa-red rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-usa-red rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Vocabulary Builder
              </h4>
              <p className="text-usa-gray text-sm mb-4">
                Learn and practice individual words used in the writing test
              </p>
              <button className="w-full bg-usa-red hover:bg-red-700 text-white font-semibold py-2 px-4 rounded transition-colors">
                Practice Vocabulary
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-usa-red to-usa-blue text-white rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-semibold mb-2">Writing Tips</p>
                <ul className="space-y-1 text-sm">
                  <li>• Use proper capitalization and punctuation</li>
                  <li>• Write legibly if writing by hand</li>
                  <li>• Don't worry too much about minor spelling errors</li>
                  <li>• Practice writing complete sentences daily</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WritingPractice;
