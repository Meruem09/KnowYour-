# 🚩 Know Your Red Flags

A fun, self-reflective web app that helps developers discover their coding red flags with humor and style!

![Red Flags](https://img.shields.io/badge/Red%20Flags-Discover%20Yours-ff4081)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Mobile Ready](https://img.shields.io/badge/Mobile-Ready-success)

## ✨ Features

- 🎨 **Beautiful Valentine-themed UI** with pink gradients and smooth animations
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- 🎭 **10 Unique Red Flag Types** - Deterministic results based on your profile
- 💖 **Custom Dropdown Components** - Styled to match the theme
- 🚀 **Production Ready** - Optimized for performance and SEO
- ♿ **Accessible** - Supports reduced motion preferences
- 📤 **Social Sharing** - Share your results on Twitter/X
- 🌐 **PWA Ready** - Installable as a mobile app

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS with custom properties
- **Fonts**: Google Fonts (Poppins)
- **Animations**: Pure CSS animations
- **Icons**: Emoji-based (no dependencies)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd loveweek

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📱 Mobile Optimization

The app is fully optimized for mobile devices with:

- ✅ Responsive breakpoints (480px, 768px, 1024px)
- ✅ Touch-friendly buttons (44px minimum)
- ✅ Prevents zoom on input focus (iOS)
- ✅ Safe area support for notched devices
- ✅ Landscape orientation support
- ✅ Reduced animations on mobile for performance
- ✅ PWA manifest for installation

## 🎯 User Flow

1. **Landing Screen** - Introduction and CTA
2. **Input Screen** - Select role, work style, and vibe
3. **Generation Screen** - Animated loading with fun messages
4. **Result Screen** - Your red flag reveal with explanation
5. **Share Screen** - Share on Twitter/X
6. **Delight Screen** - Celebration with fireworks

## 🎨 Design Features

- **Color Palette**: Pink gradients (#ff4081, #f50057, #ffc1d4)
- **Animations**: Float, heartbeat, pulse, confetti, fireworks
- **Typography**: Poppins font family
- **Components**: Cards, buttons, dropdowns, badges
- **Effects**: Glassmorphism, gradients, shadows

## 📊 Red Flag Types

The app includes 10 unique red flag types:
- Works Directly on Main
- No Documentation Needed
- "It Works on My Machine"
- Over-Refactor and Never Ship
- Console.log Everything
- Don't Believe in Tests
- Copy-Paste from Stack Overflow
- Create Merge Conflicts Everywhere
- Premature Optimizer
- Schedule Too Many Meetings

## 🔧 Configuration

### Environment Variables

No environment variables required! The app is fully client-side.

### Customization

Edit these files to customize:
- `app/globals.css` - Colors, animations, styles
- `app/components/MatchResultScreen.tsx` - Red flag types
- `app/layout.tsx` - Metadata and SEO

## 📦 Project Structure

```
loveweek/
├── app/
│   ├── components/
│   │   ├── LandingScreen.tsx
│   │   ├── UsernameInputScreen.tsx
│   │   ├── MatchGenerationScreen.tsx
│   │   ├── MatchResultScreen.tsx
│   │   ├── ShareScreen.tsx
│   │   ├── DelightScreen.tsx
│   │   ├── CustomDropdown.tsx
│   │   └── FloatingBackground.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   └── manifest.json
└── package.json
```

## 🌐 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility

- Semantic HTML
- Keyboard navigation support
- Reduced motion support
- ARIA labels where needed
- Sufficient color contrast

## 📄 License

MIT License - feel free to use this project!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 💖 Credits

Built with love and a sprinkle of self-awareness! 🚩

---

**Remember**: Self-awareness is the first step to growth ❤️
