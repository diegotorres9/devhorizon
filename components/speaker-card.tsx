"use client"
import { Speaker } from "@/utils/types";
import { Talk } from "@/utils/types";
import data from "@/data/data.json";
import Image from "next/image";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogClose, DialogDescription } from "./ui/dialog"
import { useState } from "react";
import TalkCard from "./talk-card";

const talkData = data.talks;
const trackData = data.tracks;

// max-w-200! max-h-fit!

export default function SpeakerCard({
    id, name, role, company, avatar, bio
}: Speaker) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger className="                
                focus:border-green-200
                focus:shadow-[3px_3px_0_1px_rgba(209,255,102,1)]
                focus:border-dashed
                transition-all
                "
            >
                <div className="card-wrapper 
                border 
                border-neutral-600 
                cursor-pointer 
                max-w-full 
                h-full 
                hover:border-neutral-100 
                hover:shadow-[3px_3px_0_1px_rgba(252,239,232,1)]
                transition-all
                " onClick={() => setIsOpen(true)}
                >
                    <div className="card-image" style={{
                        backgroundColor: `${trackData.find(track => track.id === talkData.find(talk => talk.speakerId === id)?.trackId)?.color
                            }`, backgroundImage: "url(/assets/images/pattern-avatar-bg.svg)", backgroundSize: "cover", backgroundPosition: "center"
                    }}>
                        <Image
                            src={avatar}
                            alt={name}
                            width={250}
                            height={250}
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <div className="card-details flex gap-1 flex-col p-4">
                        <div className="copy_role-company border-b border-neutral-600 pb-3">
                            <h3 className="font-jetbrains font-bold text-2xl lowercase text-neutral-100">{name}</h3>
                            <span className="text-neutral-200 font-jetbrains text-[14px] uppercase ">{role} @ {company}</span>
                        </div>
                        <div className="text-left">
                            {talkData.map(spId => (
                                id === spId.speakerId ? (
                                    <span className="text-green-200 font-jetbrains font-medium text-[14px] uppercase" key={spId.id}>{spId.title}</span>
                                ) : null
                            ))}
                        </div>
                    </div>
                </div>
            </DialogTrigger>
            <DialogContent className="[&>button:last-child]:hidden bg-neutral-900 text-neutral-100 max-h-[85vh] overflow-y-auto p-10 flex flex-col gap-10 border border-neutral-500">
                <DialogTitle className="hidden"></DialogTitle>
                <DialogDescription className="hidden"></DialogDescription>
                <div className="p-2.5 border border-neutral-100 w-10 h-10 cursor-pointer absolute right-5 top-5 hover:border hover:border-green-200 hover:shadow-[2px_1px_0_1px_rgba(209,255,102,1)]" onClick={() => setIsOpen(false)}>
                    <Image
                        src="/assets/images/icon-cross.svg"
                        alt="close dialog"
                        width={20}
                        height={20}
                    />
                </div>
                <div className="flex flex-col items-start md:flex-row md:items-center gap-4">
                    <div className="max-w-fit max-h-fit" style={{
                        backgroundColor: `${trackData.find(track => track.id === talkData.find(talk => talk.speakerId === id)?.trackId)?.color
                            }`, backgroundImage: "url(/assets/images/pattern-avatar-bg.svg)", backgroundSize: "cover", backgroundPosition: "center"
                    }}>
                        <Image
                            src={avatar}
                            alt={name}
                            width={155}
                            height={120}
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <h2 className="font-chakra font-semibold text-2xl leading-[130%] lowercase">{name}</h2>
                        <p className="text-neutral-200 font-jetbrains text-[14px] font-medium leading-[140%] uppercase">{role} @{company}</p>
                    </div>
                </div>
                <div className="border-t border-b border-b-neutral-600 border-t-neutral-600 py-5">
                    <p className="font-jetbrains text-[14px] leading-[140%] font-medium text-neutral-200">{bio}</p>
                </div>
                <div className="flex flex-col gap-5">
                    <span className="text-green-200 font-jetbrains font-extrabold text-[14px] leading-[140%] uppercase">// Talk</span>
                    {talkData.map((talk: Talk, idx: number) => (
                        talk.speakerId === id ? (
                            <TalkCard
                                {...talk} key={`${idx}-${talk.id}`}
                            />
                        ) : null
                    ))}
                </div>
            </DialogContent>

        </Dialog >
    )
}