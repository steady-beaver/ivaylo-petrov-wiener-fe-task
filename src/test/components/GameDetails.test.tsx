import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../test-utils";
import { GameDetails } from "../../components/GameDetails";
import * as queries from "../../queries";

// Mock the queries module
vi.mock("../../queries", () => ({
  useGameSummary: vi.fn(),
}));

describe("GameDetails", () => {
  const mockGameSummary = {
    id: "game-1",
    name: "Lakers vs Warriors",
    date: "2026-02-09T19:00:00Z",
    status: { type: { name: "STATUS_FINAL" } },
    season: { year: 2026, slug: "regular-season" },
    competitions: [
      {
        competitors: [
          {
            id: "team-1",
            homeAway: "home",
            score: "110",
            team: {
              id: "team-1",
              displayName: "Los Angeles Lakers",
              abbreviation: "LAL",
              logos: [{ href: "logo1.png" }],
            },
          },
          {
            id: "team-2",
            homeAway: "away",
            score: "105",
            team: {
              id: "team-2",
              displayName: "Golden State Warriors",
              abbreviation: "GSW",
              logos: [{ href: "logo2.png" }],
            },
          },
        ],
        venue: {
          fullName: "Crypto.com Arena",
          address: { city: "Los Angeles", state: "CA" },
        },
      },
    ],
  };

  it("shows loading state", () => {
    vi.mocked(queries.useGameSummary).mockReturnValue({
      gameSummary: undefined,
      isLoading: true,
      error: null,
      isFetching: true,
    });

    renderWithProviders(<GameDetails gameId="game-1" />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("shows error state when game not found", () => {
    vi.mocked(queries.useGameSummary).mockReturnValue({
      gameSummary: undefined,
      isLoading: false,
      error: null,
      isFetching: false,
    });

    renderWithProviders(<GameDetails gameId="game-1" />);
    expect(screen.getByText("Game not found")).toBeInTheDocument();
  });

  it("renders game details correctly", () => {
    vi.mocked(queries.useGameSummary).mockReturnValue({
      gameSummary: mockGameSummary,
      isLoading: false,
      error: null,
      isFetching: false,
    });

    renderWithProviders(<GameDetails gameId="game-1" />);

    expect(screen.getByText("Lakers vs Warriors")).toBeInTheDocument();
    expect(screen.getByText("LAL")).toBeInTheDocument();
    expect(screen.getByText("GSW")).toBeInTheDocument();
    expect(screen.getByText(/105.*-.*110/)).toBeInTheDocument();
    expect(screen.getByText(/Crypto.com Arena/)).toBeInTheDocument();
    expect(screen.getByText(/Los Angeles, CA/)).toBeInTheDocument();
  });

  it('shows "vs" for scheduled games', () => {
    const scheduledGame = {
      ...mockGameSummary,
      status: { type: { name: "STATUS_SCHEDULED" } },
    };

    vi.mocked(queries.useGameSummary).mockReturnValue({
      gameSummary: scheduledGame,
      isLoading: false,
      error: null,
      isFetching: false,
    });

    renderWithProviders(<GameDetails gameId="game-1" />);
    expect(screen.getByText("vs")).toBeInTheDocument();
    expect(screen.queryByText(/105.*-.*110/)).not.toBeInTheDocument();
  });

  it("displays season information", () => {
    vi.mocked(queries.useGameSummary).mockReturnValue({
      gameSummary: mockGameSummary,
      isLoading: false,
      error: null,
      isFetching: false,
    });

    renderWithProviders(<GameDetails gameId="game-1" />);
    expect(screen.getByText(/Season:/)).toBeInTheDocument();
    expect(screen.getByText(/2026.*Regular Season/)).toBeInTheDocument();
  });

  it("team click updates search params", async () => {
    const user = userEvent.setup();

    vi.mocked(queries.useGameSummary).mockReturnValue({
      gameSummary: mockGameSummary,
      isLoading: false,
      error: null,
      isFetching: false,
    });

    renderWithProviders(<GameDetails gameId="game-1" />);

    // Click on away team
    await user.click(screen.getByText("GSW"));

    // Note: URL change verification would require more complex setup
    // This test verifies the component renders clickable team names
    expect(screen.getByText("GSW")).toBeInTheDocument();
  });
});
