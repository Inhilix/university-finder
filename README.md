# StudyAI — University Finder

Browse, filter, and explore universities across 9 countries.

## Features
- 15+ universities with live search, country, program, and tuition filters
- Debounced search with loading, error, and empty states
- University detail pages with ranking, tuition, acceptance rate, min GPA and IELTS
- Custom hooks: useUniversities, useDebounce
- React Router v6 with 3 routes

## Tech Stack
- React 19, TypeScript, React Router v6, Axios, Vite, json-server

## Run Locally
npm install
npx json-server --watch db.json --port 4000
npm run dev
