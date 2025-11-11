# Components Documentation

Detailed documentation for all React components in the Dyslexia Assessment Prototype.

---

## Context Providers

### `SettingsContext.jsx`

Manages global accessibility and appearance settings.

**Provides:**

- Font selection (lexend, opendyslexic, verdana)
- Font size (14px-28px)
- Background color (cream, sepia, offwhite)
- Audio toggle
- Contrast mode

**Usage:**

```javascript
import { useSettings } from "../context/SettingsContext";

function MyComponent() {
  const { settings, updateSettings, getFontClass, speakText } = useSettings();

  // Access current settings
  console.log(settings.fontSize); // 18

  // Update a setting
  updateSettings({ fontSize: 20 });

  // Get Tailwind font class
  const fontClass = getFontClass(); // 'font-lexend'

  // Speak text (if audio enabled)
  speakText("Hello, world!");

  return <div className={fontClass}>Content</div>;
}
```

**Persistence:** All settings are saved to `localStorage` under key `dyslexiaSettings`

---

### `AppContext.jsx`

Manages application state and flow.

**Provides:**

- Current page/screen
- Progress percentage
- User responses from tasks
- Settings modal visibility
- Navigation functions

**Usage:**

```javascript
import { useApp } from "../context/AppContext";

function MyComponent() {
  const {
    currentPage, // Current screen name
    progress, // 0-100
    responses, // User responses object
    updateResponses, // Function to save responses
    goToNextPage, // Navigate forward
    goToPreviousPage, // Navigate backward
    showSettings, // Settings modal open?
    setShowSettings, // Toggle settings modal
    resetAssessment, // Start over
  } = useApp();

  return <button onClick={goToNextPage}>Continue</button>;
}
```

**Pages Sequence:**

1. `welcome` - Landing screen
2. `instructions` - Task overview
3. `task-word-recognition` - Task 1
4. `break-1` - Rest break
5. `task-sound-matching` - Task 2
6. `break-2` - Rest break
7. `task-survey` - Task 3
8. `results` - Results & recommendations

---

## Screen Components

### `Welcome.jsx`

Landing page introducing the assessment.

**Features:**

- Title and description
- Start Test button
- Settings button
- Audio introduction (optional)

**Props:** None (uses context)

**Accessibility:**

- ARIA labels on buttons
- Clear heading hierarchy
- Focus management

---

### `Instructions.jsx`

Overview of all three tasks with progress bar.

**Features:**

- Task descriptions with numbered cards
- Color-coded task categories
- Tips section
- Navigation buttons
- Progress bar (12.5%)

**Sub-components:**

- `ProgressBar` - Visual progress indicator
- `NavigationButtons` - Back/Next controls

---

### `TaskWordRecognition.jsx`

Task 1: Select correct word spelling.

**Features:**

- Displays word pair
- Selectable word buttons
- Feedback animation
- Auto-advance on selection
- Accessibility for keyboard users

**Behavior:**

- Accepts user selection
- Shows immediate feedback
- Auto-proceeds after 2 seconds
- Updates app state with response

**Data:** Uses mock data from `assessmentData.js`

---

### `TaskSoundMatching.jsx`

Task 2: Match audio sounds to letter combinations.

**Features:**

- "Play Sound" button with animation
- Three letter option cards
- Sound playback using Web Speech API
- Visual feedback on selection
- Audio narration (optional)

**Behavior:**

- Plays sound on button click
- User selects matching letters
- Immediate visual feedback
- Auto-proceeds after 2 seconds

---

### `TaskSurvey.jsx`

Task 3: Rate reading preference statements.

**Features:**

- Five survey statements with emoji
- Interactive range sliders
- Emoji feedback (😄 😐 😟)
- Completion button
- No time pressure

**Data:**

- Statement 1: Reading speed
- Statement 2: Audio preference
- Statement 3: Font size preference
- Statement 4: Letter perception
- Statement 5: Reading endurance

---

### `Results.jsx`

Final results screen with recommendations.

**Features:**

- Reading profile summary
- Preference metrics with progress bars
- Personalized recommendations
- Print functionality
- Restart button

**Calculations:**

- Average preference score
- Stress level (Low/Moderate/High)
- Category-specific recommendations
- Downloadable/printable summary

---

### `BreakScreen.jsx`

Rest break between tasks.

**Props:**

- `breakNumber` (number) - Which break (1 or 2)

**Features:**

- Animated coffee icon
- Encouraging messages
- Suggested rest activities
- Animated heart icon
- Navigation buttons

---

### `SettingsModal.jsx`

Accessibility settings dialog.

**Features:**

- Font style selector (3 options)
- Font size slider (14-28px)
- Background color selector (3 options)
- Audio toggle
- High contrast toggle
- Settings persistence

**Modal Behavior:**

- Overlay backdrop (closes on click)
- Smooth entrance/exit animation
- Focus trap inside modal
- ESC key to close

**All Changes:**

- Apply immediately
- Persist to localStorage
- Reflected throughout app

---

### `ErrorBoundary.jsx`

Global error handling component.

**Features:**

- Catches rendering errors
- Displays user-friendly message
- Shows error details (dev only)
- Recovery options (Try Again, Go Home)
- Wraps entire app

**Usage:**

```javascript
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

---

## Shared Components

### `ProgressBar`

Visual progress indicator (shared from Instructions.jsx).

**Props:**

- `progress` (number) - 0-100

**Styling:**

- Gradient from blue to light blue
- Smooth animation
- Full width

---

### `NavigationButtons`

Standard back/next button pair.

**Props:**

- `onNext` (function) - Next button callback
- `onPrev` (function) - Back button callback

**Behavior:**

- Back button disabled on first screen
- Responsive layout (stacked on mobile)
- Keyboard accessible
- Font respects user settings

---

## Custom Hooks

### `useAccessibility.js`

Collection of accessibility-related hooks.

#### `useLocalStorage(key, initialValue)`

Store and retrieve values from browser localStorage.

```javascript
const [value, setValue] = useLocalStorage("myKey", defaultValue);
```

#### `usePrefersReducedMotion()`

Detect user's motion preference.

```javascript
const prefersReducedMotion = usePrefersReducedMotion();
if (!prefersReducedMotion) {
  // Play animation
}
```

#### `usePrefersContrast()`

Detect user's contrast preference.

```javascript
const prefersContrast = usePrefersContrast();
// Adjust colors if needed
```

#### `useFocusManager()`

Accessibility utilities for focus management.

```javascript
const { announceToScreenReader } = useFocusManager();
announceToScreenReader("Task completed successfully!");
```

#### `useKeyboardEvents(keyMap)`

Handle keyboard events globally.

```javascript
useKeyboardEvents({
  Enter: () => handleSubmit(),
  Escape: () => closeModal(),
});
```

---

## Utility Functions

### `assessmentData.js`

Mock data and calculation functions.

#### `mockAssessmentData`

Pre-defined assessment data:

- `wordPairs` - Word matching tasks
- `soundTasks` - Sound-letter tasks
- `surveyQuestions` - Survey statements
- `recommendations` - Personalized tips

#### `generateReadingProfile(responses)`

Calculate reading profile from survey responses.

**Returns:**

```javascript
{
  readingStyle: 'String',      // e.g., "Balanced Reader"
  stressLevel: 'String',        // Low, Moderate, or High
  recommendations: Array,       // Personalized tips
}
```

#### `calculatePreferenceMetrics(responses)`

Extract individual preference metrics.

**Returns:**

```javascript
{
  audioPreference: Number,
  readingSpeed: Number,
  fontSizePreference: Number,
  letterPerception: Number,
  readingEndurance: Number,
}
```

#### `generateSummaryText(profile)`

Create human-readable summary.

**Returns:** String describing the reading profile

---

## Styling Patterns

### Responsive Breakpoints

- Mobile: Default (< 768px)
- Tablet: `md:` class prefix (≥ 768px)
- Desktop: `lg:` class prefix (≥ 1024px)

### Dyslexia-Friendly Styling

```javascript
// Standard dyslexia-friendly text styling
style={{
  color: '#333333',
  lineHeight: '1.8',
  letterSpacing: '0.1em',
  fontSize: `${settings.fontSize}px`,
}}
```

### Button Styling Pattern

```javascript
<button
  className="px-6 py-3 bg-dyslexia-primary text-white rounded-lg 
             font-semibold hover:opacity-90 focus:ring-4 
             focus:ring-dyslexia-primary focus:ring-opacity-50"
  aria-label="Descriptive label"
>
  Button Text
</button>
```

### Color System

- Primary: `#4A90E2` (actions, focus)
- Success: `#52C41A` (positive feedback)
- Warning: `#FAAD14` (caution, moderate)
- Danger: `#F5222D` (errors, high stress)
- Text: `#333333` (high contrast)

---

## State Flow Diagram

```
App.jsx (top level)
  ├── ErrorBoundary (error handling)
  ├── SettingsProvider (manages appearance)
  │   └── font, fontSize, backgroundColor, audio
  ├── AppProvider (manages flow)
  │   └── currentPage, progress, responses
  └── Renders current screen based on currentPage
      ├── Welcome
      ├── Instructions
      ├── TaskWordRecognition
      ├── BreakScreen
      ├── TaskSoundMatching
      ├── BreakScreen
      ├── TaskSurvey
      └── Results

SettingsModal (always available)
  └── Updates SettingsContext when closed
```

---

## Best Practices

### When Creating New Components

1. **Add JSDoc comments**

   ```javascript
   /**
    * Component description
    * @param {Type} propName - Description
    * @returns {JSX.Element}
    */
   ```

2. **Use TypeScript-style prop documentation**

   ```javascript
   const MyComponent = ({
     // @prop {string} text - Display text
     text,
     // @prop {Function} onClick - Click handler
     onClick,
   }) => { ... }
   ```

3. **Include accessibility features**

   - ARIA labels
   - Keyboard navigation
   - Focus states
   - Color not only indicator

4. **Respect user settings**

   ```javascript
   const { settings, getFontClass } = useSettings();
   ```

5. **Use motion responsibly**
   ```javascript
   const prefersReducedMotion = usePrefersReducedMotion();
   ```

---

## Component Checklist

Before finalizing a component:

- [ ] Has clear ARIA labels
- [ ] Keyboard navigable
- [ ] Respects user font/color settings
- [ ] Respects prefers-reduced-motion
- [ ] Tested with screen reader
- [ ] Has focus indicators
- [ ] Responsive on mobile/tablet/desktop
- [ ] Uses semantic HTML
- [ ] Has proper heading hierarchy
- [ ] Documented with JSDoc
- [ ] All interactive elements are tab-able
- [ ] Works without mouse

---

This documentation should be kept updated as components evolve!
