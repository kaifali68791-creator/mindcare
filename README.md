# MindCare – Student Mental Health Support System

> **Your Well-being Matters.**

MindCare is a modern, student-friendly mental health support platform designed for college students. This repository contains the **initial frontend scaffold**: a global design system, responsive layout, navigation, a complete homepage, and basic page skeletons.

This is a **Design Thinking & Innovation (DTI)** college project. The current stage is **frontend only** — no backend, authentication, database, AI, mood-tracking logic, or appointment functionality is implemented yet.

---

## Tech Stack

- **HTML5**
- **CSS3**
- **Vanilla JavaScript** (no frameworks)

No React, backend frameworks, databases, or AI APIs are used at this stage.

---

## Project Structure

```
student-mental-health-care/
│
├── index.html                # Homepage
├── pages/
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── mood-checkin.html
│   ├── support.html
│   ├── resources.html
│   ├── counsellors.html
│   ├── appointment.html
│   ├── feedback.html
│   ├── emergency.html
│   └── profile.html
│
├── css/
│   ├── style.css             # Design tokens, base, layout, nav, hero, footer
│   ├── components.css        # Buttons, cards, badges, forms, alerts
│   └── responsive.css        # Tablet / mobile breakpoints
│
├── js/
│   ├── main.js               # Progressive enhancements (demo form guard, year)
│   └── navigation.js         # Mobile menu toggle + active link highlighting
│
├── assets/
│   ├── images/               # (empty – add images here later)
│   └── icons/                # (empty – add icons here later)
│
└── README.md
```

---

## Getting Started

No build step or dependencies are required.

1. Open the project folder.
2. Open `index.html` directly in your browser **or** serve it locally (recommended):

   ```bash
   # Python 3
   python -m http.server 8000

   # or Node.js
   npx serve .
   ```

3. Visit `http://localhost:8000` (or the URL printed by `serve`).

---

## Design System

- **Palette:** calm teal primary, soft lavender accent, neutral surfaces — healthcare-inspired, not clinical.
- **Typography:** clean system font stack with a clear type scale.
- **Components:** rounded cards, subtle shadows, pill buttons, soft alerts.
- **Accessibility:** skip link, visible focus states, ARIA labels, `prefers-reduced-motion` support.
- **Responsive:** layouts adapt across desktop, tablet, and mobile.

Design tokens live at the top of `css/style.css` (`:root` variables) — adjust them there to re-theme the whole site.

---

## Important Notes / Scope

This stage intentionally does **not**:

- Implement backend, authentication, or a database.
- Provide real counsellor information, emergency numbers, or research statistics.
- Perform diagnosis or clinical assessments.
- Collect sensitive personal information.
- Store mood, appointment, or feedback data.

Forms marked `data-demo-form` are visual only and show a friendly "preview" message instead of submitting data.

---

## Next Steps (Future Stages)

- Connect real authentication and a secure backend.
- Add verified counsellor profiles and appointment booking.
- Implement mood check-in storage and trends (with consent).
- Add vetted mental-wellness resources and crisis information.
- Integrate feedback collection and analytics.

---

## License

Created for educational purposes as part of a Design Thinking & Innovation (DTI) college project.