import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../test-utils";
import { TeamCard } from "../../components/TeamCard";

describe("TeamCard", () => {
  const mockTeamItem = {
    team: {
      id: "123",
      uid: "s:40~l:46~t:123",
      slug: "los-angeles-lakers",
      location: "Los Angeles",
      name: "Lakers",
      abbreviation: "LAL",
      displayName: "Los Angeles Lakers",
      shortDisplayName: "Lakers",
      isActive: true,
      logo: "https://example.com/logo.png",
      logos: [{ href: "https://example.com/logo.png" }],
    },
  };

  it("renders team information correctly", () => {
    renderWithProviders(<TeamCard teamItem={mockTeamItem} />);

    expect(screen.getByText("Los Angeles Lakers")).toBeInTheDocument();
    expect(screen.getByText("LAL")).toBeInTheDocument();
    expect(screen.getByAltText("Los Angeles Lakers")).toHaveAttribute(
      "src",
      "https://example.com/logo.png",
    );
  });

  it("calls onClick with team id when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    renderWithProviders(
      <TeamCard teamItem={mockTeamItem} onClick={handleClick} />,
    );

    await user.click(screen.getByText("Los Angeles Lakers"));
    expect(handleClick).toHaveBeenCalledWith("123");
  });

  it("renders without logo if not provided", () => {
    const teamWithoutLogo = {
      team: { ...mockTeamItem.team, logos: [] },
    };

    renderWithProviders(<TeamCard teamItem={teamWithoutLogo} />);
    expect(screen.queryByAltText("Los Angeles Lakers")).not.toBeInTheDocument();
  });

  it("renders without onClick handler", () => {
    renderWithProviders(<TeamCard teamItem={mockTeamItem} />);
    expect(screen.getByText("Los Angeles Lakers")).toBeInTheDocument();
  });
});
