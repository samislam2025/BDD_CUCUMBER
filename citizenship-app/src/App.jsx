import { useState } from 'react';
import Header from './components/Header';
import StudyMode from './views/StudyMode';
import TestMode from './views/TestMode';
import ReadingPractice from './views/ReadingPractice';
import WritingPractice from './views/WritingPractice';
import InterviewPractice from './views/InterviewPractice';

function App() {
  const [currentView, setCurrentView] = useState('study');

  const renderView = () => {
    switch (currentView) {
      case 'study':
        return <StudyMode />;
      case 'test':
        return <TestMode />;
      case 'reading':
        return <ReadingPractice />;
      case 'writing':
        return <WritingPractice />;
      case 'interview':
        return <InterviewPractice />;
      default:
        return <StudyMode />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="container mx-auto px-4 py-8">
        {renderView()}
      </main>
      <footer className="bg-usa-gray-dark text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">About This App</h3>
              <p className="text-usa-gray-light text-sm">
                A comprehensive study guide for the US Citizenship Test, including
                all 100 civics questions, reading and writing practice, and interview
                preparation.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
              <ul className="space-y-2 text-usa-gray-light text-sm">
                <li>
                  <a href="https://www.uscis.gov" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    USCIS Official Website
                  </a>
                </li>
                <li>
                  <a href="https://www.uscis.gov/citizenship" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Citizenship Information
                  </a>
                </li>
                <li>
                  <a href="https://www.uscis.gov/citizenship/testupdates" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Test Updates
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Resources</h3>
              <p className="text-usa-gray-light text-sm">
                This application is for educational purposes only. Please refer to
                official USCIS materials for the most current information.
              </p>
            </div>
          </div>
          <div className="border-t border-usa-gray mt-6 pt-6 text-center text-usa-gray-light text-sm">
            <p>&copy; 2025 US Citizenship Study Guide. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
