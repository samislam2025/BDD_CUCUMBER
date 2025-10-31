import LanguageToggle from './LanguageToggle';

const Header = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: 'study', label: 'Study Mode' },
    { id: 'test', label: 'Test Mode' },
    { id: 'reading', label: 'Reading Practice' },
    { id: 'writing', label: 'Writing Practice' },
    { id: 'interview', label: 'Interview Practice' },
  ];

  return (
    <header className="bg-usa-blue text-white shadow-lg">
      <div className="container mx-auto px-4">
        {/* Top bar with title and language toggle */}
        <div className="flex justify-between items-center py-4 border-b border-usa-blue-light">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-usa-red rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold">US Citizenship Test</h1>
              <p className="text-sm text-usa-gray-light">Study & Practice Guide</p>
            </div>
          </div>
          <LanguageToggle />
        </div>

        {/* Navigation */}
        <nav className="py-2">
          <ul className="flex flex-wrap gap-2 md:gap-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentView(item.id)}
                  className={`px-4 py-2 rounded-t-md transition-colors font-medium ${
                    currentView === item.id
                      ? 'bg-white text-usa-blue'
                      : 'text-white hover:bg-usa-blue-light'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
