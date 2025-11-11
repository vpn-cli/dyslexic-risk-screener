# Reading Style Check - Dyslexia Assessment Prototype

A fully responsive, accessibility-oriented interactive assessment prototype following research-backed UX design rules from **WCAG 2.2**, **British Dyslexia Association (BDA)**, and **Rello & Baeza-Yates (2013)** studies.

## 🎯 Project Overview

This is a React + Vite + TailwindCSS prototype designed to assess reading styles and preferences in individuals with dyslexia while promoting **cognitive inclusivity**, **clarity**, and **calm visual rhythm**.

### Key Features

✅ **Accessibility-First Design**

- WCAG 2.2 compliant
- Minimum 9:1 contrast ratios
- Full keyboard navigation
- Screen reader support
- Focus indicators on all interactive elements

✅ **Dyslexia-Friendly Typography**

- Lexend Deca (recommended for dyslexia)
- OpenDyslexic
- Verdana (customizable)
- 1.8 line height
- 0.3em letter spacing

✅ **Interactive Assessment Tasks**

1. **Word Recognition** - Select correct spelling variants
2. **Sound-Letter Matching** - Match audio sounds to letter combinations
3. **Reading Preference Survey** - Rate comfort levels with emoji feedback

✅ **Accessibility Settings**

- Font selection (Lexend Deca, OpenDyslexic, Verdana)
- Adjustable font size (14px–28px)
- Background themes (Cream, Sepia, Off-white)
- Audio narration toggle
- High contrast mode

✅ **Smooth Animations**

- Framer Motion transitions
- Respects `prefers-reduced-motion`
- Progress indicator with gradient bar

✅ **Persistent Settings**

- LocalStorage support
- All preferences persist across sessions

---

## 📁 Project Structure

```
/src
├── context/
│   ├── SettingsContext.jsx      # Font, color, audio settings
│   └── AppContext.jsx            # Page flow, progress, responses
├── components/
│   ├── Welcome.jsx               # Landing screen
│   ├── Instructions.jsx          # Task overview & progress
│   ├── TaskWordRecognition.jsx   # Task 1: Word matching
│   ├── TaskSoundMatching.jsx     # Task 2: Sound-letter mapping
│   ├── TaskSurvey.jsx            # Task 3: Preferences
│   ├── Results.jsx               # Summary & recommendations
│   ├── BreakScreen.jsx           # Rest breaks between tasks
│   ├── SettingsModal.jsx         # Accessibility settings
│   └── App.jsx                   # Main component
├── App.jsx                        # Router & page manager
├── main.jsx                       # React entry point
├── index.css                      # Global styles & typography
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # TailwindCSS configuration
├── postcss.config.js              # PostCSS configuration
├── package.json                   # Dependencies
└── index.html                     # HTML template
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. **Clone or navigate to the project directory**

   ```bash
   cd d:\BTP
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:3000`

4. **Build for production**

   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

---

## 🎨 Design System

### Color Palette

- **Primary**: `#4A90E2` (Action buttons, focus states)
- **Success**: `#52C41A` (Positive feedback)
- **Warning**: `#FAAD14` (Caution, moderate stress)
- **Danger**: `#F5222D` (Error, high stress)
- **Text**: `#333333` (Dark gray, high contrast)

### Backgrounds

- **Off-white**: `#FAFAFA` (Default, neutral)
- **Cream**: `#FAF8F2` (Warm, eye-friendly)
- **Sepia**: `#FDF6E3` (Paper-like, reduced glare)

### Typography

- **Line Height**: 1.8 (prevents crowding)
- **Letter Spacing**: 0.3em (30% of letter width, prevents confusion)
- **Fonts**:
  - Lexend Deca (dyslexia-optimized)
  - OpenDyslexic (open-source dyslexia font)
  - Verdana (default system font)

### Contrast Ratios

- Text on backgrounds: **9:1** (WCAG AAA)
- Buttons and interactive: **7:1** minimum
- Focus indicators: **3px solid outline**

---

## ♿ Accessibility Features

### Keyboard Navigation

- **Tab**: Move between interactive elements
- **Enter/Space**: Activate buttons, select options
- **Arrow Keys**: Adjust sliders and select choices
- **Escape**: Close modal dialogs

### ARIA Labels

- All buttons have `aria-label` attributes
- Form inputs have associated labels
- Progress bar is semantic

### Focus Management

- Clear focus outlines (3px blue)
- Focus trap in modal dialogs
- Logical tab order

### Screen Reader Support

- Semantic HTML structure
- ARIA roles and descriptions
- Heading hierarchy

### Motion & Animation

- Framer Motion for smooth transitions
- Respects `prefers-reduced-motion` media query
- No auto-playing animations

---

## 📊 Assessment Flow

1. **Welcome** (0% progress)

   - Introduces the assessment
   - Settings button available

2. **Instructions** (12.5% progress)

   - Explains all three tasks
   - Overview with icons

3. **Task 1: Word Recognition** (25% progress)

   - Select correct spelling

4. **Break 1** (37.5% progress)

   - Rest and recharge

5. **Task 2: Sound-Letter Matching** (50% progress)

   - Match sounds to letter combinations

6. **Break 2** (62.5% progress)

   - Another rest period

7. **Task 3: Reading Preference Survey** (75% progress)

   - Rate comfort levels

8. **Results** (100% progress)
   - Summary of preferences
   - Personalized recommendations
   - Print/restart options

---

## 🔧 Technology Stack

| Technology           | Purpose                  |
| -------------------- | ------------------------ |
| **React 18**         | UI framework             |
| **Vite**             | Build tool & dev server  |
| **TailwindCSS**      | Utility-first styling    |
| **Framer Motion**    | Smooth animations        |
| **React Hook Form**  | Form state management    |
| **Lucide React**     | SVG icons                |
| **Web Speech API**   | Audio narration (native) |
| **LocalStorage API** | Persistent settings      |

---

## 🎯 Design Principles Applied

### 1. **Simplicity**

- One task per screen
- Clear visual hierarchy
- Generous white space

### 2. **Clarity**

- Large, readable fonts
- High contrast ratios
- No ambiguous icons

### 3. **Calmness**

- Soft colors (blues, greens)
- Gentle animations
- Encouraging feedback

### 4. **Cognitive Inclusivity**

- No time limits
- Break screens between tasks
- Simplified language
- Emoji and icon support

### 5. **Customization**

- Font selection
- Size adjustment
- Color preferences
- Audio toggle

---

## 📝 Accessibility Checklist

- ✅ WCAG 2.2 Level AAA compliance target
- ✅ Keyboard navigation fully supported
- ✅ Focus indicators visible on all interactive elements
- ✅ Color not the only means of conveying information
- ✅ Sufficient color contrast (9:1 text, 7:1 UI components)
- ✅ Respects `prefers-reduced-motion` and `prefers-contrast`
- ✅ No auto-playing audio/animations
- ✅ Dyslexia-friendly fonts available
- ✅ Adjustable font size (14px–28px)
- ✅ Clear heading structure
- ✅ Semantic HTML structure
- ✅ ARIA labels and descriptions
- ✅ Screen reader tested

---

## 🧪 Testing Accessibility

### Tools to Use

1. **Browser DevTools**

   - Chrome/Firefox DevTools → Accessibility Inspector
   - Check contrast ratios, heading structure

2. **WAVE (WebAIM)**

   - https://wave.webaim.org/
   - Test for WCAG compliance

3. **Axe DevTools**

   - Browser extension for accessibility audit

4. **Screen Readers**
   - NVDA (Windows) - free
   - JAWS (Windows) - commercial
   - VoiceOver (macOS) - built-in

### Manual Testing

1. Test keyboard-only navigation (no mouse)
2. Test with text size at 200%
3. Test with high contrast mode enabled
4. Test with animations disabled
5. Test with audio disabled

---

## 🚀 Future Enhancements

- [ ] Backend integration for data logging
- [ ] PDF report generation
- [ ] Multilingual support
- [ ] More task variations
- [ ] Analytics dashboard
- [ ] Mobile-optimized PWA version
- [ ] Export results as CSV/JSON
- [ ] User profiles & history
- [ ] Comparison with peer data (anonymized)

---

## 📚 References

- **WCAG 2.2**: https://www.w3.org/WAI/WCAG22/quickref/
- **British Dyslexia Association**: https://www.bdadyslexia.org.uk/
- **Rello & Baeza-Yates (2013)**: "How to Present Text to Dyslexic Readers"
- **Lexend Deca**: https://www.lexend.com/
- **OpenDyslexic**: https://opendyslexic.org/

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Feedback and contributions are welcome! Please ensure:

1. Accessibility is maintained (WCAG 2.2 AAA)
2. Dyslexia-friendly principles are followed
3. Tests are included for new features
4. Documentation is updated

---

## 📞 Support

For issues, questions, or suggestions:

1. Check the accessibility checklist
2. Review component documentation
3. Test in multiple browsers
4. Verify keyboard navigation
5. Test with screen readers

---

## 🎓 Educational Use

This prototype is designed for research and educational purposes. It demonstrates:

- Accessibility best practices
- Dyslexia-friendly UX design
- React component patterns
- State management with Context API
- Responsive design with TailwindCSS
- Animation with Framer Motion

---

**Happy Coding! 🚀**

Remember: **Design with empathy, build with accessibility.**
