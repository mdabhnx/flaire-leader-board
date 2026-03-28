# Flaire Leaderboard

A modern, responsive leaderboard application built with Next.js, TypeScript, and Tailwind CSS. This project follows a clean architecture with custom hooks, reusable components, and optimized styling.

## 🚀 Features

- **Dynamic Ranking**: Automatically calculates and displays ranks based on player scores.
- **Top 3 Highlighting**: Special styling for the top 3 ranked players.
- **Responsive Table**: Fully responsive design with rank-based row highlighting.
- **Modular Architecture**: Separated logic using custom hooks and reusable components.
- **Type Safety**: Built with TypeScript for a robust developer experience.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/) (implied by design needs)

## 📂 Project Structure

```text
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── leadership/         # Main leaderboard page
│   │   │   ├── layout.tsx      # Page-specific layout
│   │   │   ├── loading.tsx     # Loading state
│   │   │   └── page.tsx        # Leaderboard implementation
│   │   ├── globals.css         # Global Tailwind styles
│   │   └── layout.tsx          # Root layout
│   ├── components/             # Reusable UI components
│   │   ├── Header.tsx          # Page header component
│   │   └── Table.tsx           # Generic, styled data table
│   ├── hooks/                  # Custom React hooks
│   │   └── usePlayers.tsx      # Logic for fetching/ranking players
│   ├── data/                   # Mock data and constants
│   │   └── users.ts            # Player data
│   ├── types/                  # TypeScript interfaces
│   │   └── players.ts          # Player and Table type definitions
├── public/                     # Static assets
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # Project documentation
```

## ⚙️ Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd interview
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

4.  **Open the application:**
    Navigate to [http://localhost:3000/leadership](http://localhost:3000/leadership) to view the leaderboard.

## 🧪 Development

### Recommended Workflow

- Use `src/hooks/usePlayers.tsx` for any logic related to data processing or state management.
- Add/Modify components in `src/components/` and ensure they are reusable.
- Keep types updated in `src/types/players.ts`.

### Linting

Run the linter to ensure code quality:

```bash
npm run lint
```