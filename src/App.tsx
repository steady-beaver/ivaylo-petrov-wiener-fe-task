import { Refine } from "@refinedev/core";
import routerProvider, { NavigateToResource } from "@refinedev/react-router";
import { BrowserRouter, Route, Routes, Outlet } from "react-router";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import {
  ThemedLayout,
  ErrorComponent,
  RefineThemes,
  useNotificationProvider,
  RefineSnackbarProvider,
} from "@refinedev/mui";
import { CssBaseline, GlobalStyles } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import ScoreboardIcon from "@mui/icons-material/Scoreboard";
import GroupsIcon from "@mui/icons-material/Groups";

import { Scoreboard, League, Teams } from "./pages";
import { useAppSelector } from "./store/hooks";

function AppContent() {
  const selectedLeague = useAppSelector(
    (state) => state.scoreboard.selectedLeague,
  );

  return (
    <Refine
      routerProvider={routerProvider}
      notificationProvider={useNotificationProvider}
      resources={[
        {
          name: "league",
          list: "/league",
          meta: {
            icon: <SportsBasketballIcon />,
          },
        },
        ...(selectedLeague
          ? [
              {
                name: "scoreboard",
                list: "/scoreboard",
                meta: {
                  icon: <ScoreboardIcon />,
                },
              },
            ]
          : []),
        ...(selectedLeague
          ? [
              {
                name: "teams",
                list: "/teams",
                meta: {
                  icon: <GroupsIcon />,
                },
              },
            ]
          : []),
      ]}
      options={{
        syncWithLocation: true,
        disableTelemetry: true,
      }}
    >
      <Routes>
        <Route
          element={
            <ThemedLayout>
              <Outlet />
            </ThemedLayout>
          }
        >
          <Route index element={<NavigateToResource resource="league" />} />
          <Route path="/scoreboard" element={<Scoreboard />} />
          <Route path="/league" element={<League />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="*" element={<ErrorComponent />} />
        </Route>
      </Routes>
      <ReactQueryDevtools initialIsOpen={false} />
    </Refine>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={RefineThemes.Blue}>
        <CssBaseline />
        <GlobalStyles styles={{ html: { WebkitFontSmoothing: "auto" } }} />
        <RefineSnackbarProvider>
          <AppContent />
        </RefineSnackbarProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
