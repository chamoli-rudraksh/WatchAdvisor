# Watch Advisor Prototype

A React-based interactive application designed to guide first-time buyers through mechanical watch ownership. It uses a dynamic, multi-step assessment to build a "Customer Profile", identifies potential risks in their purchasing decisions, and recommends the perfect timepiece based on a predefined scoring and matching engine.

## 🚀 Existing Features

### 1. Assessment Flow
- **Multi-Step Quiz**: A smooth, animated interface (`pages/Assessment.jsx`) to gather user preferences regarding lifestyle, budget, styling, and watch knowledge.
- **State Management**: Built with `Zustand` (`store/quizStore.js`) to handle the quiz state predictably without prop drilling.
- **Session Persistence**: Utilizes a custom hook (`useQuizPersistence.js`) so users don't lose their progress if they accidentally refresh the page.

### 2. Scoring & Recommendation Engine
- **Scoring Engine (`engine/scorer.js`)**: Evaluates user answers to generate a "Readiness Score" out of 100, constructs a personalized Customer Profile, and flags potential ownership risks.
- **Matching Engine (`engine/matcher.js`)**: Compares user responses against the internal watch database (`data/watches.json`) using weighted tags (budget, style, complexity) to output tailored recommendations with a "% Match" confidence rating.

### 3. UI/UX Design
- **CSS Modules Architecture**: Completely decoupled from utility frameworks (like Tailwind), utilizing pure, scoped CSS modules for complete styling control.
- **Premium Light Theme**: Minimalist, high-end aesthetic leveraging `Playfair Display` for elegant serif headings and `Inter` for clean body typography.
- **Framer Motion**: Smooth page transitions and micro-interactions throughout the assessment and results pages.

## 📂 Project Structure

```text
src/
├── components/          # Shared components (Header, etc.)
├── data/                # Static JSON data (questions.json, watches.json)
├── engine/              # Core business logic (scorer.js, matcher.js)
├── hooks/               # Custom React hooks
├── pages/               # Main route views (Welcome, Assessment, Results)
├── store/               # Zustand state management
└── styles/              # Global CSS, though mostly using CSS modules now
```

## 🔮 Future Integrations & Scaling

This application is built as a highly extensible prototype. Here is the roadmap for turning it into a production-ready system:

### 1. Dynamic Catalog Integration (E-commerce)
- **Current State**: Hardcoded in `data/watches.json`.
- **Future Integration**: Connect the `matcher.js` to a live headless CMS or e-commerce API (Shopify, Contentful, Swell) to dynamically fetch inventory, live pricing, and stock availability before recommending a watch.

### 2. Backend & Database (Lead Generation)
- **Current State**: Data strictly lives in the browser's LocalStorage.
- **Future Integration**: Implement a backend (Node/Express, Supabase, or Firebase) to store user profiles and their assessment results. This allows the business to use the tool as a powerful lead-generation engine and follow up with personalized email marketing.

### 3. Authentication
- **Current State**: Anonymous usage.
- **Future Integration**: Add Auth0, NextAuth, or Firebase Auth so users can create accounts, save multiple assessments, and track their watch collection journey over time.

### 4. AI / LLM Enhancements
- **Current State**: Rule-based matching engine.
- **Future Integration**: Replace or augment the `matcher.js` with an LLM (like OpenAI/Gemini). Pass the user's questionnaire data to the AI to generate highly personalized, conversational paragraphs explaining *why* a specific watch fits their lifestyle perfectly.

### 5. Analytics & Telemetry
- **Future Integration**: Add PostHog or Google Analytics to track drop-off rates on specific questions, monitor which watches are recommended most frequently, and A/B test question phrasing.

## 🛠️ Development

To run the project locally:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```
