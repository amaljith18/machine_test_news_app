# React + TypeScript + Vite  " NEWS PROJECT "

1️⃣ Project Overview

The News Portal Project is designed to fetch and display news dynamically. The app is:

Dynamic: Loads news from an API in real-time.

Scalable: Built using React with TypeScript for type safety.

Responsive: Works on desktop, tablet, and mobile screens.

User-Friendly: Infinite scroll, loading indicators, and error handling.

2️⃣ Features

Fetch news from Newsdata.io API

Infinite scroll to load more news items as user scrolls

Loading spinners and error messages for smooth UX

Clean, reusable React components: NewsCard, NewsContainer

Custom hook useFetchNews for API requests

Responsive UI for mobile, tablet, and desktop


3️⃣ Technologies Used

React 16.8+ (with hooks)

TypeScript for type safety

Axios for HTTP requests

SCSS / CSS Modules for styling

React Router DOM (optional, for multiple pages)

Custom Hooks for modular API fetching


4️⃣ Folder Structure
news-portal/
│
├─ public/
│   └─ index.html
│
├─ src/
│   ├─ assets/                # Images, icons, logos
│   ├─ components/            # Reusable UI components
│   │   ├─ NewsCard/
│   │   │   ├─ NewsCard.tsx
│   │   │   └─ NewsCard.scss
│   │   └─ NewsContainer/
│   │       ├─ NewsContainer.tsx
│   │       └─ NewsContainer.scss
│   ├─ hooks/
│   │   └─ useFetchNews.ts    # Custom hook for API calls
│   ├─ pages/
│   │   └─ Home.tsx
│   ├─ styles/
│   │   └─ global.scss
│   ├─ App.tsx
│   └─ index.tsx
│
├─ package.json
├─ tsconfig.json
└─ README.md



5️⃣ Installation & Setup

Step 1: Clone the repository
git clone https://github.com/yourusername/news-portal.git
cd news-portal


Step 2: Install dependencies

npm install
# or
yarn install

6️⃣ Environment Variables

REACT_APP_NEWS_API_KEY=your_api_key_here
REACT_APP_API_URL=https://newsdata.io/api/1/news

7️⃣ Running the Project

npm start
# or
yarn start
