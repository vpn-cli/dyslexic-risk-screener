# Contributing Guidelines

Thank you for your interest in contributing to the Dyslexia Assessment Prototype! This document provides guidelines for contributing.

---

## Core Principles

All contributions must uphold:

1. **Accessibility First** - WCAG 2.2 AAA compliance
2. **Dyslexia Awareness** - Follow BDA and Rello & Baeza-Yates principles
3. **Code Quality** - Clean, maintainable, well-documented code
4. **User Experience** - Calm, clear, inclusive design

---

## Getting Started

### Fork & Clone

```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/YOUR_USERNAME/dyslexia-assessment.git
cd dyslexia-assessment

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/dyslexia-assessment.git
```

### Setup Development Environment

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# The app runs at http://localhost:3000
```

### Create a Branch

```bash
# Always create a new branch for your work
git checkout -b feature/your-feature-name

# Or for bug fixes:
git checkout -b bugfix/issue-description
```

---

## Development Workflow

### 1. Make Your Changes

**File Organization:**

```
src/
├── components/     # React components
├── context/        # Context providers
├── hooks/          # Custom hooks
├── utils/          # Utility functions
├── App.jsx         # Main app component
├── main.jsx        # Entry point
└── index.css       # Global styles
```

### 2. Follow Code Style

**JavaScript/React:**

```javascript
// Use clear variable names
const handleUserSelection = (value) => {
  // Implementation
};

// Use comments for complex logic
// Calculate average preference score
const avgScore = responses.reduce((a, b) => a + b, 0) / responses.length;

// JSDoc for functions
/**
 * Generates a reading profile from survey responses
 * @param {Object} responses - User survey responses
 * @returns {Object} - Reading profile with style and recommendations
 */
export const generateReadingProfile = (responses) => {
  // Implementation
};
```

**CSS/Tailwind:**

```css
/* Use dyslexia-friendly values */
.readable-text {
  line-height: 1.8; /* Prevent crowding */
  letter-spacing: 0.1em; /* Prevent confusion */
  font-size: 18px; /* Readable size */
  color: #333333; /* High contrast */
}

/* Use semantic class names */
.button-primary {
} /* Good */
.blue-button {
} /* Avoid */
```

### 3. Maintain Accessibility

**Every Component Must Have:**

```javascript
// Descriptive ARIA labels
<button aria-label="Open accessibility settings">
  <SettingsIcon />
</button>

// Keyboard event handling
<input
  onKeyDown={(e) => {
    if (e.key === 'Enter') handleSubmit();
    if (e.key === 'Escape') handleCancel();
  }}
/>

// Focus management
className="focus:outline-none focus:ring-4 focus:ring-dyslexia-primary"

// Semantic HTML
<header>...</header>
<main>...</main>
<footer>...</footer>
```

**Checklist Before Committing:**

- [ ] Component has ARIA labels
- [ ] Keyboard navigation works
- [ ] Focus indicators are visible
- [ ] Text contrast is 7:1+ minimum
- [ ] Font respects user settings
- [ ] Component tested with screen reader
- [ ] No information conveyed by color alone
- [ ] Respects `prefers-reduced-motion`

### 4. Test Your Changes

```bash
# Run linter
npm run lint

# Build locally
npm run build

# Preview production build
npm run preview

# Test keyboard navigation (Tab through entire app)
# Test with settings:
# - Different fonts (Lexend, OpenDyslexic, Verdana)
# - Different sizes (14px, 20px, 28px)
# - Different backgrounds (Off-white, Cream, Sepia)
# - Audio on/off

# Test at 200% browser zoom

# Test with screen reader (NVDA or similar)
```

### 5. Commit Your Changes

```bash
# Stage changes
git add .

# Write clear, descriptive commit messages
git commit -m "feat: Add high contrast mode to settings

- Add toggle in SettingsModal
- Update all components to respect contrast preference
- Add 7:1 minimum contrast validation
- Update tests for contrast mode"

# Commit message format:
# feat: Add new feature
# fix: Bug fix
# docs: Documentation changes
# style: Code style changes
# refactor: Code refactor
# test: Add tests
# chore: Maintenance tasks
```

### 6. Push & Create Pull Request

```bash
# Push to your fork
git push origin feature/your-feature-name

# Create Pull Request on GitHub
# Title: Clear description
# Description: Why? What? How?
```

---

## Pull Request Template

When creating a PR, include:

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] New feature
- [ ] Bug fix
- [ ] Documentation update
- [ ] Accessibility improvement

## Changes Made

- Change 1
- Change 2
- Change 3

## Testing Done

- [ ] Keyboard navigation tested
- [ ] Screen reader tested (NVDA/other)
- [ ] Tested at 200% zoom
- [ ] Tested with different fonts/colors
- [ ] WAVE scan completed
- [ ] Axe DevTools scan completed

## Screenshots (if applicable)

[Add screenshots or GIFs]

## Accessibility Checklist

- [ ] ARIA labels added where needed
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Color contrast 7:1+ minimum
- [ ] No information by color alone
- [ ] Dyslexia-friendly principles followed
- [ ] Respects prefers-reduced-motion

## Closes

Closes #[issue number]
```

---

## Types of Contributions

### Bug Fixes

1. Describe the bug clearly
2. Include steps to reproduce
3. Fix the issue
4. Add test case (if applicable)
5. Update documentation

### New Features

1. Open an issue first (discuss design)
2. Implement feature
3. Add accessibility support
4. Test thoroughly
5. Document changes
6. Update README if needed

### Accessibility Improvements

1. Identify accessibility gap
2. Implement fix
3. Document improvement
4. Test with assistive technologies
5. Add to accessibility checklist

### Documentation

1. Clarify existing docs
2. Add code examples
3. Update deployment guides
4. Add accessibility notes
5. Keep tests in sync

---

## Code Review Process

Your PR will be reviewed for:

**Accessibility:**

- ✓ Keyboard navigation
- ✓ Screen reader compatibility
- ✓ Color contrast
- ✓ ARIA attributes
- ✓ Focus management

**Code Quality:**

- ✓ Follows style guide
- ✓ No console errors/warnings
- ✓ Proper error handling
- ✓ Performance impact
- ✓ Tests pass

**Dyslexia Awareness:**

- ✓ Typography considerations
- ✓ Visual simplicity
- ✓ Clear feedback
- ✓ No overwhelming animations
- ✓ Customization options

**Documentation:**

- ✓ Code comments
- ✓ Commit messages clear
- ✓ README updated
- ✓ Docs updated

---

## Reporting Issues

### Bug Report Template

```markdown
## Description

Clear description of the bug

## Steps to Reproduce

1. Go to...
2. Click on...
3. See error

## Expected Behavior

What should happen?

## Actual Behavior

What actually happens?

## Environment

- Browser: Chrome/Firefox/Safari/Edge
- OS: Windows/macOS/Linux
- Font size: Default/Reduced motion: On/Off
- Screen reader (if applicable): NVDA/JAWS/VoiceOver

## Screenshots

[Attach screenshots or recordings]

## Accessibility Impact

Does this affect accessibility? How?
```

### Feature Request Template

```markdown
## Description

Clear description of the feature

## Use Case

Why would this feature be useful?

## Proposed Solution

How should it work?

## Dyslexia Considerations

How does this help users with dyslexia?

## Alternatives Considered

What else could work?
```

---

## Dependency Guidelines

### When Adding Dependencies

1. **Check if necessary** - Can it be done with existing libraries?
2. **Check size** - Is bundle size reasonable?
3. **Check accessibility** - Does it support ARIA/keyboard nav?
4. **Check maintenance** - Is it actively maintained?
5. **Get approval** - Discuss in issue first

### Current Dependencies

All dependencies should align with:

```json
{
  "react": "^18.2.0",
  "framer-motion": "^10.16.4",
  "tailwindcss": "^3.3.6"
}
```

---

## Documentation Standards

### Component Documentation

```javascript
/**
 * Component for displaying task instructions
 *
 * @component
 * @example
 * return <Instructions />
 *
 * Features:
 * - Dyslexia-friendly typography
 * - Full keyboard navigation
 * - Screen reader compatible
 * - Respects user settings (font, size, color)
 *
 * @returns {JSX.Element} Rendered instructions
 */
```

### Function Documentation

```javascript
/**
 * Calculate reading preference metrics from survey responses
 *
 * @param {Object} responses - User survey responses
 * @param {number} responses[1] - Audio preference (0-5)
 * @param {number} responses[2] - Reading speed (0-5)
 * @returns {Object} Metrics object with calculated values
 * @throws {Error} If responses is not a valid object
 *
 * @example
 * const metrics = calculatePreferenceMetrics({1: 3, 2: 4});
 */
```

---

## Performance Guidelines

- Keep bundle size < 500KB
- Don't add heavy animations on every page
- Lazy load components if possible
- Test at 3G speed (Chrome DevTools)
- Monitor Core Web Vitals

---

## Security Guidelines

- Never commit `.env` files
- Sanitize user input
- Use Content Security Policy
- Validate data server-side (when implemented)
- Report security issues privately

---

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT).

---

## Getting Help

- **Questions?** Open a discussion
- **Found a bug?** File an issue
- **Have an idea?** Suggest a feature
- **Need accessibility help?** Ask in accessibility issues

---

## Recognition

Contributors will be:

- Listed in README.md
- Thanked in release notes
- Given credit in documentation

---

## Code of Conduct

- Be respectful and inclusive
- No harassment or discrimination
- Assume good intent
- Report violations to maintainers

---

## FAQ

### Q: How long does review take?

A: Usually 3-7 days. Complex changes may take longer.

### Q: Can I work on existing issues?

A: Please comment on the issue first so work isn't duplicated.

### Q: Should I add tests?

A: Yes, if applicable. Tests help ensure reliability.

### Q: Is this accessible enough?

A: When in doubt, test with WAVE, Axe, and a screen reader.

### Q: Who can I contact?

A: Open an issue or discussion on GitHub.

---

**Thank you for contributing to making reading assessment tools more accessible!** 🎉

---

## Quick Reference

```bash
# Setup
git clone <fork-url>
npm install
npm run dev

# Development
git checkout -b feature/your-feature
# Make changes
npm run lint
npm run build

# Test
# - Keyboard navigation
# - Screen reader (NVDA)
# - 200% zoom
# - Different fonts/colors

# Commit
git add .
git commit -m "feat: Description"
git push origin feature/your-feature

# Create PR on GitHub
```

---

Happy contributing! 🚀
