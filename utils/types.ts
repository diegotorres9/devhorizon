export interface Speaker {
    id: string;
    name: string;
    role: string;
    company: string;
    avatar: string;
    bio: string;
    featured: boolean;
}
export interface Talk {
    id: string;
    title: string;
    speakerId: string;
    day: number;
    trackId: string;
    startTime: string;
    endTime: string;
    location: string;
    description: string;
    highlighted: boolean;
}
export interface Track {
    id: string;
    name: string;
    description: string;
    color: string;
}
export interface Brand {
    name: string;
    tagline: string;
    venue: string;
    city: string;
    cityAbbreviation: string;
    startDate: string;
    endDate: string;
}