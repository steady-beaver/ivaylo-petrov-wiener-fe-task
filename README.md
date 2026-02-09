# Sports Dashboard - ESPN API Integration

A modern, responsive sports dashboard built with React, TypeScript, and Refine.dev that integrates with ESPN's public API to display live scores, team information, and game details for NBA and NFL leagues.

## 🚀 Features

- **League Selector**: Dropdown to switch between NBA and NFL leagues (persisted in Redux)
- **Scoreboard View**: Display recent and upcoming games with real-time status updates
- **Game Details Modal**: Detailed game information including scores, statistics, and team leaders
- **Teams List**: Browse all teams in the selected league
- **Team Details Modal**: Comprehensive team information including stats, venue, and upcoming games
- **Custom API Hooks**: Reusable hooks wrapping React Query (`useScoreboard`, `useGameSummary`, `useTeams`, `useTeamDetails`)
- **Smart State Management**: React Query for server state, Redux for global UI state
- **Loading & Error States**: Comprehensive skeleton loaders and error handling across all views
- **Responsive Design**: Fully responsive UI optimized for desktop, tablet, and mobile
- **Custom Styling**: Emotion-based styled components (e.g., `LeagueCard` with custom styled components)

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.1.0 | UI library |
| **TypeScript** | 5.8.3 | Type safety |
| **Refine.dev** | 5.0.9 | App structure, routing, layout |
| **Material-UI** | 6.1.7 | Component library |
| **Emotion** | 11.14.0 | CSS-in-JS styling |
| **Vite** | 5.4.15 | Build tool |
| **React Query** | (TanStack Query) | Server state management |
| **Redux Toolkit** | 2.11.2 | Global UI state |
| **React Router** | 7.13.0 | Routing |

## 📦 Installation

Clone the repository and install dependencies using npm:

```bash
# Clone the repository
git clone <repository-url>
cd starter-vite

# Install dependencies
npm install
```

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Production Build

```bash
# Build the application
npm run build

# Start the production server
npm run start
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── LeagueCard/     # Custom Emotion-styled league card
│   ├── TeamDetails/    # Team details modal components
│   ├── GameCard.tsx    # Game display card
│   ├── GameDetails.tsx # Game details modal
│   └── ...
├── pages/              # Refine page components
│   ├── league/         # League selector page
│   ├── scoreboard/     # Scoreboard page
│   └── teams/          # Teams list page
├── queries/            # Custom React Query hooks
│   ├── useScoreboard.ts
│   ├── useGameSummary.ts
│   ├── useTeams.ts
│   └── useTeamDetails.ts
├── services/           # API service functions
│   ├── scoreboard.ts
│   ├── teams.ts
│   └── teamDetails.ts
├── store/              # Redux store and slices
│   ├── index.ts
│   ├── hooks.ts
│   └── scoreboardSlice.ts
├── types/              # TypeScript type definitions
│   ├── game.type.ts
│   ├── team.type.ts
│   ├── scoreboard.type.ts
│   └── ...
├── utils/              # Utility functions
│   ├── date.ts
│   └── formatStat.ts
├── config.ts           # App configuration
└── App.tsx             # Main application component
```

## 🏗️ Architecture

### State Management Strategy


**Redux Toolkit** manages only the selected league, keeping the saved data minimal and optimal. The state is persisted to localStorage using **Redux Perisist** to prevent additional league selection on reload

**React Query** handles all other server state

### API & Cache

All API interactions are executed through **2 layers abstraction solution** through custom React Query hooks:

#### `useScoreboard()`
- Fetches games through **month-based** requests. UseQuery cache is structured by **league and month paramethers**. This approach is chosen because of ESPN API response structure and its data size. It helps for **efficient caching** and **data deduplication**. Initailly the current month games are fetched. Then user can request additionally previous and next months. 

- Returns: `{ allGames, league, isLoading, isFetching, error, period, loadPreviousMonth, loadNextMonth }`

#### `useGameSummary(gameId: string)`
- uses under the hood `useScoreboard` because there is no dedicated endpint for a specific game and all of the needed data is already available
- Returns: `{ gameSummary, isLoading, error, isFetching }`

#### `useTeams()`
- Fetches team list for the currently selected league. Implements **long cache time** (1 hour) since team data is relatively static
- Returns: `{ teams, isLoading, isFetching, error }`

#### `useTeamDetails(teamId: string | null)`
- Fetches detailed team information including stats, venue, and next game. It implements again **long cach time**
- Returns: `{ teamDetails, isLoading, isFetching, error }`


### Refine.dev Integration

Refine handles:
- **Layout**: ThemedLayout with sidebar navigation
- **Routing**: Resource-based routing with React Router integration
- **Resources**: Dynamic resource registration based on league selection
- **Notifications**: Snackbar-based notification system

### Styling

Hybrid approach combining Material-UI's theming system with Emotion:

- **MUI Theme**: `RefineThemes.Blue` applied globally via `ThemeProvider`
- **Inline `sx` Prop**: Quick, responsive styling for most components
- **Centralized `.styles.ts` Files**: Typed `SxProps<Theme>` objects for complex components (e.g., `TeamDetails.styles.ts`)
- **Emotion Styled Components**: Custom components like `LeagueCard` using `styled()` API
- **Responsive Design**: Views are adjusted to be functional on mobile devices and `Container` component is applied for centering content on large screens

## 🧪 Testing

### Testing Approach

Implemented integration testing with `Vitest + RTL + MSW`. Tested components are GameDetails and TeamCard.

### Test Structure

Test suite is placed in `/test` root folder and vitest settings are in `vitest.config.ts`

### Running Tests

```bash
# Run tests in watch mode
npm run test
```







