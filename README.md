# Workout Timer

A fast, lightweight PWA for interval training. Pick from HIIT, Tabata, EMOM presets or create custom workouts. Designed for gym use with big readable display, audio cues, and screen wake lock.

**Live:** https://gcicc.github.io/workout-timer/

## Features

- **Presets:** HIIT (30s/10s), Tabata (20s/10s), EMOM (45s/15s), Custom
- **Big Timer Display:** 5rem responsive font, readable across the gym
- **Color Coding:** Green during work, red during rest phases
- **Audio Cues:** Web Audio beeps at phase transitions
- **Voice Countdown:** Speaks "3, 2, 1" using speech synthesis (falls back to beeps)
- **Screen Wake Lock:** Keeps display on during workouts
- **Progressive Web App:** Installable on home screen, works offline
- **No Ads, No Tracking, No Permissions**

## Tech Stack

- Vanilla JavaScript (no dependencies)
- Service Worker for offline support
- Web Audio API for beeps
- Web Speech API for voice countdown
- Screen Wake Lock API for keeping display on
- CSS Grid + Flexbox responsive design

## Files

- `index.html` — Main app (17 KB with embedded fonts + styling + logic)
- `manifest.json` — PWA metadata with inline SVG icons
- `sw.js` — Service worker with network-first caching
- `.gitignore` — Standard ignores

## Design System

- **Background:** #0d1117 (GitHub dark)
- **Accent:** #c4a882 (gold)
- **Work Phase:** #4caf50 (green)
- **Rest Phase:** #c47d7d (dusty red)
- **Fonts:** Cormorant Garamond (serif, headings) + Inter (sans, body)

## Setup

### Local Development

```bash
cd workout-timer
python -m http.server 8000
# Visit http://localhost:8000
```

### Install as PWA

1. Open https://gcicc.github.io/workout-timer/ on your phone/tablet
2. Tap "Add to Home Screen" (iOS) or "Install App" (Android)
3. Launch from home screen — works offline with cached assets

### Browser Support

- Chrome 49+ (full PWA support)
- Firefox 44+ (PWA support)
- Safari 11.3+ (PWA support, limited)
- Edge 15+ (full support)

## Customization

All settings are configurable via the UI:
- Work time (1–300 seconds)
- Rest time (1–300 seconds)
- Rounds (1–100)
- Rest between rounds (0–300 seconds)

Settings persist during the session. Refresh to reset.

## Economics

- **Distribution:** Free, self-hosted on GitHub Pages
- **Monetization:** $2.99 standalone app or feature in fitness app (undercuts $3–20/mo competitors)
- **Cost:** $0/month (no API calls, no backend, no infrastructure)
- **Maintenance:** Minimal (static PWA, no dependencies)

## Accessibility

- Keyboard controls (Start, Pause, Reset are focus-friendly)
- High contrast (WCAG AA compliant colors)
- Semantic HTML with proper labels
- Voice feedback for vision-impaired users

## License

MIT. Use as you like.
