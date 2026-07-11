# Currency Converter — Boutique Hotel Client

A simple, responsive currency converter web app built for Boutique Hotel. 
Staff can quickly convert currencies using live exchange rates.

---

## Live Demo & Repository

**GitHub Repository:** https://github.com/kashish-526/currency-converter

**Live Deployment:** https://your-vercel-url.vercel.app

---

## Project Structure

currency-converter/
│
├── index.html
├── style.css
├── script.js
└── README.md

---

## Features

- Live currency conversion using real exchange rates
- Input validation with red border on invalid input
- Loading spinner during API fetch
- Error message when connection fails
- Analytics console log on every conversion
- Responsive design — works on mobile and desktop
- Keyboard accessible — all inputs have ARIA labels

---

## Requirements Checklist

### ✅ Happy Path
| Requirement | Status | Notes |
|------------|--------|-------|
| Currency Converter interface | ✅ | Clean, simple UI |
| Immediate response | ✅ | Loading spinner shown |
| Consistent data structure | ✅ | API response parsed safely |

### ✅ Unhappy Path — Edge Cases
| Requirement | Status | Notes |
|------------|--------|-------|
| Empty input validation | ✅ | Red border + error message |
| Bad connectivity | ✅ | Loading spinner on slow 3G |
| Invalid input prevention | ✅ | Form blocked, field highlighted red |
| Offline error state | ✅ | Friendly error message shown |

### ✅ Non-Functional Requirements
| Requirement | Status | Notes |
|------------|--------|-------|
| Accessibility | ✅ | All inputs have aria-label |
| Keyboard navigable | ✅ | Tab navigation works |
| Analytics ping | ✅ | Console logs on every conversion |
| XSS sanitization | ✅ | Input sanitized before use |

---

## Technologies Used

- HTML5 — semantic structure
- CSS3 — responsive design, animations
- JavaScript ES6 — async/await, fetch API
- open.er-api.com — free exchange rate API

---

## How It Works

1. User enters amount
2. Selects source and target currency
3. Clicks Convert
4. App fetches live rates from API
5. Calculates and displays result

---

## API Used

https://open.er-api.com/v6/latest/USD


Free, no API key required. Updates every 24 hours.

---

## Browser Support

| Browser | Status |
|---------|--------|
| Chrome | ✅ |
| Edge | ✅ |
| Firefox | ✅ |
| Safari | ✅ |
| Mobile Chrome | ✅ |
| Mobile Safari | ✅ |

---

## Commit History

feat: HTML structure for currency converter

feat: CSS styling and responsive design

feat: async fetch, validation and error handling

docs: README added

---

Currency Converter — Prodesk IT Client Deliverable | Ticket ENG-38867