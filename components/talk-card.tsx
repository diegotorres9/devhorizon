"use client";

import { Talk } from "@/utils/types";
import data from "@/data/data.json";
import Image from "next/image";
import { useEffect, useState } from "react";
import StarToggle from "./star_talk";
import { useStarStore } from "@/store/useStarStore";

const speakerData = data.speakers;
const trackData = data.tracks;
const talkData = data.talks;

export default function TalkCard({
    id,
    trackId,
    speakerId,
    title,
    description,
    location,
    startTime,
    endTime,
}: Talk) {
    const [isToggled, setIsToggled] = useState(false);
    const starredIds = useStarStore((state) => state.starredIds);
    const handleStarToggle = useStarStore((state) => state.handleStarToggle);


    return (
        <div className="talk-wrapper border border-neutral-600 md:grid md:grid-cols-[40px_1fr_200px] items-center" style={{ backgroundColor: `${trackData.find(track => track.id === trackId)?.color}` }}>
            <div className="talk_track bg-neutral-900 flex flex-row items-center justify-center h-full">
                {trackData.map(track => (
                    track.id === trackId ? (
                        <span className="py-1.5 font-jetbrains text-[14px] uppercase font-medium md:-rotate-90" style={{ color: track.color }} key={track.id}>
                            {track.name}
                        </span>
                    ) : null
                ))}
            </div>
            <div className="talk_copy p-4">
                <h2 className="font-chakra font-bold text-2xl md:text-[28px] lg:text-[32px] lowercase text-neutral-900">{title}</h2>
                {speakerData.map(speaker => (
                    speakerId === speaker.id ? (
                        <div className="flex flex-row items-center gap-2.5" key={speaker.id}>
                            <p className="font-jetbrains text-[16px] font-bold text-neutral-900 uppercase ">
                                {speaker.name}
                            </p>
                            <span className="text-neutral-600 font-jetbrains text-[16px]">//</span>
                            <p className="text-neutral-600 font-jetbrains text-[16px] uppercase">{speaker.company}</p>
                        </div>
                    ) : null
                ))}
                <div className="details-wrapper">
                    <details>
                        <summary className="flex flex-row items-center gap-2.5 cursor-pointer pt-3" onClick={() => setIsToggled(!isToggled)}>
                            {isToggled ?
                                <>
                                    <Image
                                        src="/assets/images/icon-minus.svg"
                                        alt="Hide Details Button"
                                        width={16}
                                        height={16}
                                    />
                                    <span className="text-neutral-900 font-jetbrains text-[12px] leading-6 tracking-[0.5px] uppercase">Hide Details</span>
                                </>
                                :
                                <>
                                    <Image
                                        src="/assets/images/icon-plus.svg"
                                        alt="Show Details Button"
                                        width={16}
                                        height={16}
                                    />
                                    <span className="text-neutral-900 font-jetbrains text-[12px] leading-6 tracking-[0.5px] uppercase">Show Details</span>
                                </>
                            }

                        </summary>
                        <div className="pb-4 pt-6">
                            <p className="text-neutral-900 font-jetbrains text-[14px] leading-6">{description}</p>
                        </div>
                        <p className="text-neutral-900 font-jetbrains text-[14px] leading-6 uppercase font-medium">Location: {location}</p>
                    </details>
                </div>
            </div>
            <div className={`p-4 border-t-2 border-dashed border-neutral-900 md:border-l-2 md:border-t-0 grid grid-cols-3 md:flex md:flex-col md:gap-2 ${isToggled ? "items-center justify-items-center h-full" : "items-center justify-items-center h-full"}`}>
                <div className="flex flex-col items-center">
                    <span className="text-neutral-900 font-chakra text-[20px] font-bold leading-6">{startTime}</span>
                    <span className="text-neutral-900 font-jetbrains text-[12px] leading-6">{endTime}</span>
                </div>
                <Image
                    src="/assets/images/pattern-barcode.svg"
                    alt="Barcode Pattern"
                    width={100}
                    height={50}
                />
                <div>
                    <StarToggle isStarred={starredIds.includes(id)} handleStarToggle={handleStarToggle} id={id} />
                </div>
            </div>
        </div>
    )
}
// p-4 border-t-2 border-dashed border-neutral-900 md:border-l-2 md:border-t-0 grid grid-cols-3 md:flex md:flex-col md:gap-2 items-center justify-items-center h-full