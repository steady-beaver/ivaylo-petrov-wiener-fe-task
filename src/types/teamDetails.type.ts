import type { Venue } from "./competition.type";

export interface TeamDetailsResponse {
    team: {
        id: string;
        uid: string;
        slug: string;
        location: string;
        name: string;
        nickname?: string;
        abbreviation: string;
        displayName: string;
        shortDisplayName: string;
        color?: string;
        alternateColor?: string;
        isActive: boolean;
        isAllStar?: boolean;
        logos: Array<{
            href: string;
            alt?: string;
            rel?: string[];
            width?: number;
            height?: number;
        }>;
        record?: {
            items: Array<{
                description: string;
                type: string;
                summary: string;
                stats: Array<{
                    name: string;
                    value: number;
                }>;
            }>;
        };
        venue?: Venue;
        groups?: {
            id: string;
            parent?: {
                id: string;
            };
            isConference?: boolean;
        };
        standingSummary?: string;
        nextEvent?: Array<NextEvent>;
        links?: Array<{
            href: string;
            text: string;
            shortText?: string;
            isExternal?: boolean;
            isPremium?: boolean;
        }>;
        franchise?: {
            id: string;
            uid: string;
            slug: string;
            location: string;
            name: string;
            nickname?: string;
            abbreviation: string;
            displayName: string;
            shortDisplayName: string;
            logos: Array<{
                href: string;
                alt?: string;
                rel?: string[];
                width?: number;
                height?: number;
            }>;
            venue?: Venue;
        };
    };
    team2?: {
        roster?: {
            items: RosterPlayer[];
        };
    };
}

export interface NextEvent {
    id: string;
    date: string;
    name: string;
    shortName: string;
    season: {
        year: number;
        displayName: string;
    };
    competitions: Array<{
        id: string;
        date: string;
        attendance?: number;
        competitors: Array<{
            id: string;
            type: string;
            order: number;
            homeAway: string;
            team: {
                id: string;
                location: string;
                abbreviation: string;
                displayName: string;
                shortDisplayName: string;
                logos: Array<{
                    href: string;
                    width?: number;
                    height?: number;
                }>;
            };
        }>;
        venue?: {
            fullName: string;
        };
    }>;
}

export interface RosterPlayer {
    id: string;
    uid: string;
    guid?: string;
    firstName: string;
    lastName: string;
    displayName: string;
    shortName: string;
    weight?: number;
    displayWeight?: string;
    height?: number;
    displayHeight?: string;
    age?: number;
    dateOfBirth?: string;
    jersey?: string;
    position?: {
        name: string;
        displayName: string;
        abbreviation: string;
    };
    headshot?: {
        href: string;
        alt?: string;
    };
}
