# US Citizenship Test Study Application

A comprehensive React-based study application for the US Citizenship Test, featuring study modes, practice tests, and interview preparation.

## Features

- **Study Mode**: Browse and learn all 100 civics questions organized by category
- **Test Mode**: Take practice tests with realistic conditions
- **Reading Practice**: Practice reading vocabulary for the citizenship test
- **Writing Practice**: Practice writing sentences with dictation
- **Interview Practice**: Prepare for your naturalization interview
- **Language Toggle**: Switch between English and Spanish (UI only - content implementation pending)
- **Mobile-Responsive**: Fully responsive design that works on all devices
- **USA.gov Design**: Clean, accessible design inspired by USA.gov with official colors

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **USA.gov Colors**:
  - Blue: `#112e51` (primary)
  - Red: `#e31c3d` (accent)
  - Light Blue: `#205493`

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Navigate to the project directory:
   ```bash
   cd citizenship-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
citizenship-app/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Main header with navigation
│   │   └── LanguageToggle.jsx  # Language switcher component
│   ├── views/
│   │   ├── StudyMode.jsx       # Study mode view
│   │   ├── TestMode.jsx        # Test mode view
│   │   ├── ReadingPractice.jsx # Reading practice view
│   │   ├── WritingPractice.jsx # Writing practice view
│   │   └── InterviewPractice.jsx # Interview prep view
│   ├── App.jsx                 # Main app component
│   ├── index.css              # Global styles with Tailwind
│   └── main.jsx               # App entry point
├── public/                     # Static assets
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
├── vite.config.js            # Vite configuration
└── package.json              # Dependencies and scripts
```

## Current Status

✅ **Completed:**
- Basic project structure with React + Vite + Tailwind CSS
- Navigation system with 5 main views
- Language toggle component in header
- USA.gov inspired design with official colors
- Mobile-responsive layout
- Placeholder content for all sections

🚧 **To Be Implemented:**
- Actual 100 civics questions content
- Reading vocabulary lists
- Writing practice sentences
- Test functionality with scoring
- Language translation (Spanish)
- Progress tracking
- Local storage for bookmarks
- Audio for reading/writing practice

## Design Colors

The application uses USA.gov inspired colors:

- **Primary Blue** (`usa-blue`): `#112e51` - Header, primary buttons
- **Accent Red** (`usa-red`): `#e31c3d` - Call-to-action elements
- **Light Blue** (`usa-blue-light`): `#205493` - Hover states
- **Dark Gray** (`usa-gray-dark`): `#323a45` - Footer, text
- **Gray** (`usa-gray`): `#5b616b` - Secondary text
- **Light Gray** (`usa-gray-light`): `#aeb0b5` - Borders, disabled states

## Contributing

This is an educational project. Future enhancements could include:
- Integration with USCIS official question database
- Audio pronunciation guides
- Progress tracking and analytics
- Flashcard mode
- Spaced repetition system
- Multiple language support

## Disclaimer

This application is for educational purposes only. Please refer to official USCIS materials at [uscis.gov](https://www.uscis.gov) for the most current and accurate information about the US Citizenship Test.

## License

MIT License - Feel free to use this project for learning and educational purposes.
