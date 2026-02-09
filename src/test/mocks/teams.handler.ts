import { http, HttpResponse } from "msw";

const ESPN_API_BASE_URL = "https://site.api.espn.com/apis/site/v2/sports";

export const teamsHandler = http.get(`${ESPN_API_BASE_URL}*/teams`, () => {
  return HttpResponse.json({
    sports: [
      {
        leagues: [
          {
            name: "NBA",
            slug: "nba",
            teams: [
              {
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
              {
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
            ],
          },
        ],
      },
    ],
  });
});
