import { http, HttpResponse } from "msw";

const ESPN_API_BASE_URL = "https://site.api.espn.com/apis/site/v2/sports";

export const scoreboardHandler = http.get(
  `${ESPN_API_BASE_URL}/:sport/:league/scoreboard`,
  ({ params }) => {
    return HttpResponse.json({
      leagues: [
        {
          id: "1",
          name: params.league?.toString().toUpperCase() || "NBA",
          slug: params.league?.toString() || "nba",
        },
      ],
      events: [
        {
          id: "401584876",
          name: "Los Angeles Lakers at Golden State Warriors",
          shortName: "LAL @ GSW",
          date: "2026-02-09T19:00:00Z",
          status: {
            type: {
              id: "3",
              name: "STATUS_FINAL",
              state: "post",
              completed: true,
              description: "Final",
              detail: "Final",
              shortDetail: "Final",
            },
          },
          competitions: [
            {
              id: "401584876",
              competitors: [
                {
                  id: "9",
                  homeAway: "home",
                  score: "110",
                  team: {
                    id: "9",
                    displayName: "Golden State Warriors",
                    abbreviation: "GSW",
                    logos: [
                      {
                        href: "https://a.espncdn.com/i/teamlogos/nba/500/gs.png",
                      },
                    ],
                  },
                },
                {
                  id: "13",
                  homeAway: "away",
                  score: "105",
                  team: {
                    id: "13",
                    displayName: "Los Angeles Lakers",
                    abbreviation: "LAL",
                    logos: [
                      {
                        href: "https://a.espncdn.com/i/teamlogos/nba/500/lal.png",
                      },
                    ],
                  },
                },
              ],
              venue: {
                fullName: "Chase Center",
                address: {
                  city: "San Francisco",
                  state: "CA",
                },
              },
            },
          ],
        },
      ],
    });
  },
);
