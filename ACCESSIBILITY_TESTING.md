# Accessibility Testing Guide

Comprehensive guide for testing accessibility features in the Dyslexia Assessment Prototype.

---

## Quick Start

```bash
# Start the dev server
npm run dev

# Navigate to http://localhost:3000
# Open DevTools (F12)
```

---

## Manual Testing Checklist

### 1. Keyboard Navigation

**Test Steps:**

1. Reload the page
2. **Do NOT use your mouse**
3. Use only:
   - **Tab** - Move to next element
   - **Shift + Tab** - Move to previous element
   - **Enter** / **Space** - Activate buttons/checkboxes
   - **Arrow Keys** - Adjust sliders
   - **Escape** - Close modals

**Expected Behavior:**

- [ ] Tab focus moves through all interactive elements
- [ ] Focus is always visible (blue outline)
- [ ] Focus order is logical (top-to-bottom, left-to-right)
- [ ] Can open Settings modal with Tab
- [ ] Can adjust all sliders with arrow keys
- [ ] Can select options with Tab + Enter
- [ ] Can close modal with Escape key
- [ ] No keyboard trap (can always move focus)

**Common Issues:**

- Focus outline not visible → Update CSS
- Can't focus certain buttons → Add `tabIndex="0"`
- Focus jumps around → Review tab order

---

### 2. Color Contrast

**Test in DevTools:**

1. Open DevTools (F12)
2. Right-click any text element
3. Select "Inspect"
4. In DevTools, click "Accessibility" tab
5. Look for "Contrast ratio"

**Requirements:**

- [ ] Normal text: 7:1 minimum (AAA target: 9:1)
- [ ] Large text (18px+): 4.5:1 minimum
- [ ] UI components: 3:1 minimum
- [ ] Focus indicators: 3:1 minimum

**Test All Themes:**

- Off-white background
- Cream background
- Sepia background
- High contrast mode

**Example Check:**

```
Text on #FAFAFA background
Text color: #333333
Contrast: 9.5:1 ✓ (WCAG AAA)
```

---

### 3. Focus Indicators

**Visual Inspection:**

1. Tab through the interface
2. For each focused element, verify:
   - [ ] Blue outline clearly visible
   - [ ] Outline is 3px thick
   - [ ] Outline has sufficient contrast
   - [ ] No other elements have disappearing focus
   - [ ] Focus indicator doesn't obscure content

**Special Cases:**

- Buttons: Should have clear ring
- Text inputs: Should have visible outline
- Range sliders: Should have colored thumb
- Modal: Focus should stay inside modal

---

### 4. Font Accessibility

**Test Font Options:**

1. Open Settings (click Settings button or tab there)
2. Try each font:

   - [ ] **Lexend Deca** - Load without errors
   - [ ] **OpenDyslexic** - Load without errors
   - [ ] **Verdana** - System font, always available

3. For each font, verify:
   - [ ] Text renders clearly
   - [ ] No characters are ambiguous (like O vs 0)
   - [ ] Letter spacing is adequate (0.3em)
   - [ ] Line height is tall (1.8)

**Font Size Testing:**

1. Adjust slider from 14px to 28px
2. Verify:
   - [ ] Text resizes smoothly
   - [ ] Layout doesn't break
   - [ ] All text remains readable
   - [ ] Buttons resize appropriately
   - [ ] No horizontal scroll needed at 200% zoom

**Test Browser Zoom:**

1. Set font to 20px in settings
2. Use browser zoom (Ctrl + Plus):
   - [ ] At 200% zoom: Text still readable
   - [ ] At 200% zoom: Layout reflows (no horizontal scroll)
   - [ ] At 400% zoom: Can still read (browser default)

---

### 5. Screen Reader Testing

#### NVDA (Windows - Free)

**Download:** https://www.nvaccess.org/

**Basic Testing:**

1. Start NVDA (Ctrl + Alt + N)
2. Start Firefox or Chrome
3. Navigate page using:
   - **Down Arrow** - Read next line
   - **H** - Jump to next heading
   - **B** - Jump to next button
   - **L** - Jump to next list
   - **F** - Jump to next form field

**What to Verify:**

- [ ] All buttons are announced
- [ ] Buttons have descriptive labels
- [ ] Form fields have associated labels
- [ ] Headings are in proper order (H1 → H2 → H3)
- [ ] No "buttons" that are actually divs
- [ ] Skip links work (if implemented)

**Example Good Announcement:**

```
"Start Test, button"
```

**Example Bad Announcement:**

```
"Button" (no description)
```

#### Testing Specific Features

**Settings Modal:**

```
1. Press Tab to Settings button
2. NVDA: "Settings, button"
3. Press Enter
4. NVDA: "Accessibility Settings, dialog"
5. Tab through: font options, sliders, checkboxes
6. Press Escape or Tab to Close button
```

**Survey Questions:**

```
1. NVDA: "I read slower than most people, slider"
2. Press Left/Right arrow to adjust
3. NVDA: "3 out of 5" (or similar)
```

**Task Feedback:**

```
1. Select answer
2. NVDA announces: "Correct! Great job!" (or similar)
```

---

### 6. Motion Preferences

**Enable "Reduce Motion":**

1. **Windows:**

   - Settings → Ease of Access → Display
   - Toggle "Show animations"

2. **macOS:**

   - System Preferences → Accessibility → Display
   - Check "Reduce motion"

3. **Browser DevTools:**
   - F12 → Rendering tab
   - Check "Emulate CSS media feature prefers-reduced-motion"

**Verify:**

- [ ] Animations still work but are instant
- [ ] No animation delays
- [ ] Page is still usable
- [ ] No animation loops

---

### 7. High Contrast Mode

**Windows High Contrast:**

1. Settings → Ease of Access → Display
2. Toggle "High contrast"
3. Select a preset theme

**Verify:**

- [ ] All text remains readable
- [ ] Color-coded elements are still distinguishable
- [ ] Focus indicators are visible
- [ ] Buttons are clearly identifiable
- [ ] No information loss

**Test in App:**

1. Open Settings
2. Check "High contrast mode"
3. Verify:
   - [ ] Text contrast is enhanced
   - [ ] Buttons have stronger borders
   - [ ] Background colors are adjusted

---

## Automated Testing Tools

### WAVE (WebAIM)

**Browser Extension:**

- Chrome: https://chrome.google.com/webstore/detail/wave-evaluation-tool/
- Firefox: https://addons.mozilla.org/en-US/firefox/addon/wave-accessibility-tool/

**How to Use:**

1. Install extension
2. Visit http://localhost:3000
3. Click WAVE icon
4. Review issues:
   - Errors (must fix)
   - Contrast errors (must review)
   - Warnings (should review)

**Expected Issues:** None (or minor)

---

### Axe DevTools

**Installation:**

- Chrome: https://chrome.google.com/webstore/detail/axe-devtools-web-accessibility/lhdoppojpmngadmnkpklempisson/

**Usage:**

1. Right-click → Inspect
2. Click "Axe DevTools" tab
3. Click "Scan this page"
4. Review results

**Interpret Results:**

- **Violations** (red) - WCAG failures
- **Best Practices** (blue) - Recommended practices
- **Needs Review** (orange) - Manual review needed

---

### Lighthouse (Chrome DevTools)

**Built into Chrome:**

1. Open DevTools (F12)
2. Go to "Lighthouse" tab
3. Click "Analyze page load"
4. Review "Accessibility" score

**Target:** 90+ score

**Common Issues:**

- Low contrast
- Missing labels
- Poor heading structure

---

## Page-by-Page Testing

### Welcome Screen

**Manual Tests:**

- [ ] Title is H1
- [ ] Description is readable (1.8 line height, 0.3em letter spacing)
- [ ] "Start Test" button is primary (blue, large)
- [ ] "Settings" button is secondary
- [ ] Audio icon visible with state
- [ ] All text has 9:1 contrast

**Keyboard:**

- [ ] Tab: Welcome → Settings (button order makes sense)
- [ ] Enter on Start Test → Goes to Instructions
- [ ] Enter on Settings → Opens modal

**Screen Reader:**

- [ ] "Reading Style Check, heading 1"
- [ ] Description announced
- [ ] "Start Test, button"
- [ ] "Settings, button"

---

### Settings Modal

**Manual Tests:**

- [ ] Modal is centered
- [ ] Backdrop is semi-transparent
- [ ] Close (X) button is visible
- [ ] Font options are clearly labeled
- [ ] All controls are interactive

**Keyboard:**

- [ ] Tab focuses first control (font selector)
- [ ] Tab cycles through all controls
- [ ] Shift + Tab goes backward
- [ ] Escape closes modal
- [ ] Focus returns to Settings button when closed

**Screen Reader:**

- [ ] "Accessibility Settings, dialog"
- [ ] "Font Style" announced as group
- [ ] Font options announced with selection state
- [ ] Sliders announced with current value
- [ ] Checkboxes announced with checked state

**Contrast:**

- [ ] All labels readable
- [ ] Selected options clearly visible
- [ ] Disabled state clear

---

### Word Recognition Task

**Manual Tests:**

- [ ] Two words displayed large (20px+)
- [ ] Button click triggers feedback
- [ ] Feedback animation is smooth
- [ ] Correct answer shows green with checkmark
- [ ] Auto-advances to next screen

**Keyboard:**

- [ ] Tab selects each word button
- [ ] Enter confirms selection
- [ ] No mouse required

**Screen Reader:**

- [ ] Task title announced
- [ ] Question announced: "Which word looks correct?"
- [ ] Both options announced: "Select word: friend" / "Select word: freind"
- [ ] Feedback announced: "Correct! Great job!"

**Contrast:**

- [ ] Words clearly visible
- [ ] Button states clearly distinguished
- [ ] Feedback text has good contrast

---

### Sound Matching Task

**Manual Tests:**

- [ ] "Play Sound" button is prominent
- [ ] Three letter options are large buttons
- [ ] Selection triggers visual feedback
- [ ] Audio plays when button clicked
- [ ] Feedback is given after selection

**Keyboard:**

- [ ] Can focus "Play Sound" button
- [ ] Can focus letter options
- [ ] Can select with Enter/Space

**Screen Reader:**

- [ ] "Sound to Letter Matching, heading"
- [ ] "Play Sound, button"
- [ ] Letter options announced: "Select letter combination: CH" etc.
- [ ] Feedback announced

**Audio (if enabled):**

- [ ] Instructions spoken at task start
- [ ] Sound plays on button click
- [ ] Feedback spoken after selection

---

### Survey Task

**Manual Tests:**

- [ ] All 5 statements visible with emoji
- [ ] Range sliders work with mouse drag
- [ ] Emoji feedback updates (😄 😐 😟)
- [ ] "See Results" button at bottom

**Keyboard:**

- [ ] Tab to each slider
- [ ] Arrow keys adjust slider
- [ ] Shift + Tab goes backward
- [ ] Can navigate to results button

**Screen Reader:**

- [ ] Each statement announced with emoji
- [ ] Slider announces: "I read slower than most people, slider"
- [ ] Current value announced when adjusted
- [ ] Results button announced

**Contrast:**

- [ ] All text readable
- [ ] Slider track has sufficient contrast
- [ ] Labels clearly visible

---

### Results Screen

**Manual Tests:**

- [ ] Reading profile summary displayed
- [ ] Metrics bars fill smoothly
- [ ] Recommendations in clear cards
- [ ] Print button works
- [ ] "Start Again" button resets assessment

**Keyboard:**

- [ ] All buttons focusable
- [ ] Can reach all recommendations

**Screen Reader:**

- [ ] Results title announced
- [ ] Profile summary announced
- [ ] Each metric announced with value
- [ ] Recommendations announced
- [ ] Buttons announced

**Contrast:**

- [ ] All text readable at any background
- [ ] Metrics clearly distinguished (green, yellow, red)

---

## Accessibility Audit Checklist

### WCAG 2.2 Level AAA Compliance

**Perceivable:**

- [ ] Text has sufficient contrast (7:1 minimum, 9:1 target)
- [ ] Text can be resized (up to 200%)
- [ ] Color is not the only way to convey information
- [ ] Audio-only content has transcript
- [ ] Images have alt text (if any)

**Operable:**

- [ ] Keyboard accessible (all features, no traps)
- [ ] Focus is visible
- [ ] Focus order is logical
- [ ] No seizure triggers (no flashing > 3/second)
- [ ] No time limits on tasks

**Understandable:**

- [ ] Language is clear and simple
- [ ] Content is organized logically
- [ ] Headings describe content
- [ ] Instructions are clear
- [ ] Error prevention/recovery

**Robust:**

- [ ] Valid HTML
- [ ] ARIA used correctly
- [ ] Works with screen readers
- [ ] Works across browsers
- [ ] Supports text size changes

---

## Common Issues & Fixes

### Issue: Focus outline not visible

**Fix:**

```css
button:focus-visible {
  outline: 3px solid #4a90e2;
  outline-offset: 2px;
}
```

### Issue: Color only conveying status

**Fix:**

```javascript
// Instead of:
<div style={{color: '#52C41A'}}>Success</div>

// Use:
<div>✓ Success</div>
```

### Issue: Image has no alt text

**Fix:**

```html
<!-- Instead of: -->
<img src="icon.png" />

<!-- Use: -->
<img src="icon.png" alt="Descriptive text" />
```

### Issue: Form field has no label

**Fix:**

```html
<!-- Instead of: -->
<input type="range" />

<!-- Use: -->
<label htmlFor="font-size">Font Size</label>
<input id="font-size" type="range" />
```

---

## Continuous Testing

### Before Each Commit

1. Run through keyboard navigation (5 min)
2. Test at 200% zoom (3 min)
3. Run WAVE scan (2 min)
4. Quick screen reader test (5 min)

### Before Each Release

1. Full manual testing (all screens, all settings)
2. WAVE + Axe DevTools scans
3. Lighthouse accessibility audit
4. Screen reader testing (NVDA + at least one other)
5. Real device testing (phone, tablet)

### Ongoing

- Monitor user feedback
- Track accessibility issues
- Update tests for new features
- Review WCAG updates

---

## Resources

- **WCAG 2.2 Guidelines:** https://www.w3.org/WAI/WCAG22/quickref/
- **WebAIM:** https://webaim.org/
- **A11y Project:** https://www.a11yproject.com/
- **ARIA Authoring Practices Guide:** https://www.w3.org/WAI/ARIA/apg/
- **MDN Accessibility:** https://developer.mozilla.org/en-US/docs/Web/Accessibility

---

## Accessibility Compliance Report Template

```
# Accessibility Test Report

**Date:** [Date]
**Tester:** [Name]
**Version:** [App version]

## Summary
[Overall assessment]

## Test Results

### Keyboard Navigation: ✓ PASS
- All interactive elements are keyboard accessible
- No keyboard traps identified
- Tab order is logical

### Screen Reader: ✓ PASS
- Content properly announced
- Headings structure is correct
- ARIA labels are appropriate

### Color Contrast: ✓ PASS
- All text meets 7:1 minimum
- Focus indicators have sufficient contrast

### Font & Text: ✓ PASS
- All fonts load correctly
- Text resizes without breaking layout
- Line height and letter spacing are adequate

### Automated Tools: ✓ PASS
- WAVE: No errors
- Axe: No violations
- Lighthouse: 95+ accessibility score

## Issues Found
[List any issues with severity]

## Recommendations
[Suggested improvements]

## Sign-off
Tested by: [Name]
Date: [Date]
Status: Ready for deployment
```

---

Happy testing! Remember: Accessibility is not a feature, it's a fundamental requirement. 🎯
