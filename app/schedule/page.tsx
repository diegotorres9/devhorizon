"use client";

import ConferenceData from "@/data/data.json";
import { Talk } from "@/utils/types";
import TalkCard from "@/components/talk-card";
import { useEffect, useState } from "react";
import { useStarStore } from "@/store/useStarStore";

const scheduleData = ConferenceData.talks;


export default function SchedulePage() {
    const [activeDay, setActiveDay] = useState(String);
    const [filterDay, setFilterDay] = useState(Number);
    const [activeTrack, setActiveTrack] = useState(String);
    const [filterTrack, setFilterTrack] = useState(String);
    const [selectedDay, setSelectedDay] = useState<Number | null>(null);
    const [selectedTrack, setSelectedTrack] = useState<String | null>(null);
    const [savedTalks, setSavedTalks] = useState<string[]>([]);
    const starredIds = useStarStore((state) => state.starredIds);
    const clearStars = useStarStore((state) => state.clearStarredArray);
    const [showStarredTalks, setShowStarredTalks] = useState(false);

    useEffect(() => {
        const savedStarredTalks = localStorage.getItem("starred");

        if (savedStarredTalks) {
            try {
                setSavedTalks(JSON.parse(savedStarredTalks));

            } catch (error) {
                console.error("Failed to load localStorage data:", error);
            }
        }
    }, []);


    const filteredData = scheduleData.filter((data) => {
        const matchesDay = selectedDay === null || data.day === selectedDay
        const matchesTrack = selectedTrack === null || data.trackId === selectedTrack

        return matchesDay && matchesTrack
    });

    const buttons = [
        {
            day: "Day 01",
            number: 1
        },
        {
            day: "Day 02",
            number: 2
        },
        {
            day: "Day 03",
            number: 3
        }
    ];

    const trackButtons = [
        {
            name: "frontend",
            track: "Frontend",
            track_id: "tr_1"
        },
        {
            name: "performance",
            track: "Performance",
            track_id: "tr_2"
        },
        {
            name: "a11y",
            track: "Accessibility",
            track_id: "tr_3"
        },
        {
            name: "tooling",
            track: "Tooling",
            track_id: "tr_4"

        }
    ];

    const toggleTalks = () => {
        setShowStarredTalks(!showStarredTalks);
    }

    return (
        <div>
            <p className="font-chakra font-bold text-green-200 text-[32px] md:text-[28px] sm:text-[24px]">// schedule</p>
            <div className="flex flex-col w-full gap-5 mb-6">
                <div className="flex flex-row gap-2.5">
                    {buttons.map((button) => (
                        <button
                            key={button.day}
                            onClick={() => { setFilterDay(button.number); setActiveDay(button.day); setSelectedDay(button.number) }}
                            className={`
                            py-2 
                            px-4  
                            font-jetbrains 
                            text-[14px] 
                            leading-[140%] 
                            font-extrabold 
                            uppercase 
                            cursor-pointer 
                            hover:border-green-200 
                            hover:shadow-[2px_1px_0_1px_rgba(209,255,102,1)]
                            focus:border-dashed
                            focus:border-green-200
                            transition-all
                            ${activeDay === button.day ? "bg-green-200 text-neutral-900" : "border border-neutral-100 text-neutral-100 "
                                }`}
                        >
                            {button.day}
                        </button>
                    ))}
                    <span > | </span>
                </div>

                <div className="flex flex-row flex-wrap gap-2.5">
                    {trackButtons.map((trackButton) => (
                        <button key={trackButton.name}
                            onClick={() => { setFilterTrack(trackButton.track_id); setActiveTrack(trackButton.track_id); setSelectedTrack(trackButton.track_id) }}
                            className={`
                            text-neutral-100 
                            uppercase 
                            font-jetbrains 
                            text-[14px] 
                            leading-[140%] 
                            font-medium 
                            py-2 
                            px-4 
                            border 
                            cursor-pointer 
                            hover:border-green-200
                            hover:border
                            hover:shadow-[2px_1px_0_1px_rgba(209,255,102,1)]
                            transition-all
                            ${activeTrack === trackButton.track_id ? "border border-green-200 bg-green-200 text-neutral-900 rounded-full" : "border border-neutral-500 rounded-full focus:border-dashed"}`}
                        >
                            {trackButton.name}
                        </button>
                    ))}
                    <button className=
                        {` cursor-pointer 
                    border 
                    border-dashed 
                    border-green-200 
                    text-green-200 
                    py-2 
                    px-4 
                    rounded-full 
                    uppercase 
                    font-jetbrains 
                    font-medium 
                    text-[14px] 
                    leading-[140%]
                    hover:shadow-[2px_1px_0_1px_rgba(209,255,102,1)]
                    transition-all 
                    ${showStarredTalks ? "bg-green-200 text-neutral-900" : ""}`}
                        onClick={() => toggleTalks()}>my schedule</button>

                    <button className="
                    cursor-pointer  
                    border 
                    border-red-300 
                    text-red-300 
                    py-2 
                    px-4 
                    rounded-full 
                    uppercase 
                    font-jetbrains 
                    font-medium 
                    text-[14px] 
                    leading-[140%]
                    hover:shadow-[2px_1px_0_1px_rgba(255,128,128,1)]
                    focus:border-dashed
                    focus:border-red-300
                    transition-all
                    "
                        onClick={() => {
                            setSelectedDay(1);
                            setSelectedTrack(null);
                            setFilterDay(1);
                            setActiveTrack('');
                            setActiveDay('');
                            clearStars();
                        }}>clear</button>
                </div>
            </div>
            <div className="flex flex-col gap-4 border-t border-b border-neutral-600 py-5">
                {showStarredTalks ? (
                    // Array 1: Starred Talks Logic
                    starredIds.length > 0 ? (
                        starredIds.map((talkId: string, idx: number) => {
                            const talk = scheduleData.find((talk) => talk.id === talkId);
                            if (talk) {
                                return <TalkCard {...talk} key={`starred-${idx}-${talk.id}`} />;
                            }
                            return null;
                        })
                    ) : (
                        <p className="text-neutral-100 font-jetbrains text-[14px] leading-[140%]">
                            No talks saved yet.
                        </p>
                    )
                ) : (
                    // Array 2: Filtered Data Logic
                    filteredData.map((talk: any, idx: number) => (
                        <TalkCard {...talk} key={`filtered-${idx}-${talk.id}`} />
                    ))
                )}
            </div>
        </div>
    )
}

// {filteredData.map((talk: Talk, idx: number) => (
//     <TalkCard {...talk} key={`${idx}-${talk.id}`} />
// ))}