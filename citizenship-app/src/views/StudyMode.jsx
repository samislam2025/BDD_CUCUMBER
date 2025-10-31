const StudyMode = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="border-l-4 border-usa-blue pl-6 mb-6">
          <h2 className="text-3xl font-bold text-usa-blue mb-2">Study Mode</h2>
          <p className="text-usa-gray">
            Learn the 100 civics questions with detailed explanations
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 border-l-4 border-usa-blue-light p-6 rounded-r">
            <h3 className="text-xl font-semibold text-usa-blue mb-3">
              How It Works
            </h3>
            <ul className="space-y-2 text-usa-gray-dark">
              <li className="flex items-start gap-2">
                <span className="text-usa-blue font-bold">1.</span>
                <span>Browse through all 100 civics questions organized by category</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-usa-blue font-bold">2.</span>
                <span>Read detailed explanations for each answer</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-usa-blue font-bold">3.</span>
                <span>Mark questions you want to review later</span>
              </li>
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="border-2 border-usa-gray-light rounded-lg p-6 hover:border-usa-blue transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-usa-red rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">A</span>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                American Government
              </h4>
              <p className="text-usa-gray text-sm">
                Questions about the Constitution, branches of government, and rights
              </p>
            </div>

            <div className="border-2 border-usa-gray-light rounded-lg p-6 hover:border-usa-blue transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-usa-blue rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">B</span>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                American History
              </h4>
              <p className="text-usa-gray text-sm">
                Colonial period, founding documents, and major historical events
              </p>
            </div>

            <div className="border-2 border-usa-gray-light rounded-lg p-6 hover:border-usa-blue transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-usa-red rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">C</span>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Integrated Civics
              </h4>
              <p className="text-usa-gray text-sm">
                Geography, symbols, and holidays of the United States
              </p>
            </div>

            <div className="border-2 border-usa-gray-light rounded-lg p-6 hover:border-usa-blue transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-usa-blue rounded-full flex items-center justify-center mb-4">
                <span className="text-white text-xl font-bold">★</span>
              </div>
              <h4 className="text-lg font-semibold text-usa-blue mb-2">
                Bookmarked Questions
              </h4>
              <p className="text-usa-gray text-sm">
                Review questions you've marked for further study
              </p>
            </div>
          </div>

          <div className="bg-usa-blue text-white rounded-lg p-6 text-center">
            <p className="text-lg mb-4">Ready to start studying?</p>
            <button className="bg-usa-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
              Begin Study Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyMode;
