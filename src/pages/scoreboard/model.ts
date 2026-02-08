export interface League {
    title: string;
    slug: string;
}

export const leagues: League[] = [
    // Football
    {
        title: "College Football",
        slug: "/football/college-football",
    },
    {
        title: "NFL",
        slug: "/football/nfl",
    },
    // Baseball
    {
        title: "MLB",
        slug: "/baseball/mlb",
    },
    {
        title: "College Baseball",
        slug: "/baseball/college-baseball",
    },
    // Hockey
    {
        title: "NHL",
        slug: "/hockey/nhl",
    },
    // Basketball
    {
        title: "NBA",
        slug: "/basketball/nba",
    },
    {
        title: "WNBA",
        slug: "/basketball/wnba",
    },
    {
        title: "Men's College Basketball",
        slug: "/basketball/mens-college-basketball",
    },
    {
        title: "Women's College Basketball",
        slug: "/basketball/womens-college-basketball",
    },
];
