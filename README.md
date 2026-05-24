# 🎸 Guitar Sanctuary

A premium, modern, highly interactive guitar education and utility website with beautiful 3D visuals, interactive tools, and biblical inspiration.

## ✨ Features

- 🎸 Interactive 3D Guitar Rendering
- 🎵 Guitar Tuner & Audio Tools
- 📚 Music Education Content
- 🙏 Biblical Foundation for Music
- 🎛️ Interactive Guitar Tools Hub
- 🌙 Dark/Light Mode
- ♿ Full Accessibility Support
- 📱 Fully Responsive Design

## 🛠️ Technology Stack

- **React 18** - UI Framework
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Three.js & React Three Fiber** - 3D Graphics
- **Tone.js** - Web Audio API
- **Framer Motion** - Animations
- **Zustand** - State Management
- **Vite** - Build Tool

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Navigation/      # Navigation components
│   ├── Footer/          # Footer component
│   ├── Guitar3D/        # 3D guitar model
│   └── Tools/           # Interactive tools
├── pages/               # Page components
│   ├── Home.tsx
│   ├── GuitarHistory.tsx
│   ├── BiblicalFoundation.tsx
│   └── ToolsHub.tsx
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── stores/              # Zustand state management
├── styles/              # Global styles
├── assets/              # Images, icons, audio
├── App.tsx              # Main App component
└── main.tsx             # Entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/aftonmumpe/guitar-sanctuary.git
cd guitar-sanctuary

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build

# Preview production build
npm run preview
```

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Cream | #FEF5E7 | Primary background |
| Warm Beige | #F4E4C1 | Secondary background |
| Light Brown | #D4A574 | Accents & buttons |
| Earthy Green | #8B9D6D | Highlights |
| Golden | #D4AF37 | Premium accents |
| Dark Wood | #3E3E3E | Dark mode background |

### Typography

- **Headlines**: Cormorant Garamond (Serif)
- **Body**: Inter (Sans-serif)

## 📄 Pages

### 1. Home
Cinematic landing page with:
- 3D rotating guitar model
- Animated hero section
- Floating leaf animations
- Call-to-action buttons
- Feature highlights

### 2. Guitar History
Edge timeline featuring:
- Evolution of guitar from 1500s to modern era
- Historical illustrations and descriptions
- Worship music significance
- Smooth scroll animations

### 3. Biblical Foundation
Spiritual exploration including:
- Key scripture cards
- Biblical themes of worship
- Theological insights
- Peaceful, reverent design

### 4. Tools Hub
Interactive utility dashboard:
- **Guitar Tuner** - Real-time pitch detection
- **Chord Library** - Searchable chord database
- **Metronome** - Adjustable BPM with tap tempo
- **Scales Explorer** - Interactive fretboard patterns

## 🎵 Tools Features

### Guitar Tuner
- Real-time microphone input
- Multiple tuning modes:
  - Standard
  - Drop D
  - Open G
  - DADGAD
  - Bass tunings
- Visual tuning meter
- Frequency indicators

### Chord Library
- Searchable chord database
- Interactive fretboard display
- Finger placement diagrams
- Left-handed mode
- Audio playback
- Difficulty ratings

### Metronome
- Adjustable BPM (40-240)
- Tap tempo detection
- Multiple time signatures
- Visual pulse animation
- Customizable click sounds

### Scales Explorer
- 6+ scale types
- Interactive fretboard
- Multiple positions
- Root note selection
- Playback functionality

## ✨ UI Features

### Glassmorphism
Soft, frosted glass effect on cards and panels

### Smooth Animations
- Framer Motion for complex animations
- Tailwind CSS for simple transitions
- Optimized for performance

### Dark Mode
- Full theme support
- Persisted user preference
- Smooth transitions

### Responsive Design
- Mobile-first approach
- Tablet optimization
- Desktop-optimized layouts

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- Lazy loading for components
- Optimized 3D rendering
- Code splitting
- Asset compression
- PWA-ready architecture

## 🔒 Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast compliance
- Screen reader support

## 📦 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👨‍💻 Author

Created with ❤️ for musicians, worship teams, and music educators.

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Built with passion for music education and worship.** 🎵
