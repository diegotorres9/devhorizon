import Image from "next/image";
import data from "@/data/data.json";
import Link from "next/link";

const speakerData = data.speakers;
const talkData = data.talks;
const trackData = data.tracks;

export default function FeaturedKeynote() {
    return (
        <div className="py-4 px-5 md:p-6 md:grid md:grid-cols-2 relative" style={{ backgroundColor: trackData[0].color }}>
            <div className="flex flex-col gap-8">
                <div>
                    <span className="text-neutral-900 font-jetbrains text-[14px] uppercase">// Featured Keynote</span>
                    {speakerData[0] && (
                        <div>
                            <h2 className="text-neutral-900 font-chakra font-bold text-2xl lowercase md:text-3xl lg:text-4xl">{speakerData[0].name}</h2>
                            <span className="text-neutral-600 font-jetbrains text-[14px] font-medium uppercase">{speakerData[0].role} @ {speakerData[0].company}</span>
                        </div>
                    )}
                </div>
                {talkData[0] && (
                    <div className="flex flex-col gap-2">
                        <h3 className="text-neutral-900 font-jetbrains font-bold text-[16px] uppercase">{talkData[0].title}</h3>
                        <div className="flex flex-row gap-2 text-neutral-600 font-jetbrains text-[14px] font-medium uppercase">
                            <span>Nov 15 /</span>
                            <span> {talkData[0].startTime} /</span>
                            <span> {talkData[0].location}</span>
                        </div>
                    </div>
                )}
                <Link href="/schedule" className="
                group
                font-jetbrains 
                text-[16px] 
                font-bold 
                text-neutral-900 
                uppercase 
                flex 
                flex-row 
                items-center 
                justify-center 
                gap-2 
                border 
                border-neutral-900 
                py-4 
                shadow-[2px_2px_0_1px_rgba(0,21,29,1)] 
                md:w-41.75
                hover:bg-neutral-900
                hover:text-neutral-100
                hover:shadow-[2px_2px_0_1px_rgba(51,68,74,1)]
                focus:bg-transparent
                focus:text-neutral-900
                focus:border-dashed
                focus:shadow-[2px_2px_0_1px_rgba(51,68,74,1)]
                transition-all
                ">
                    View Talk
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20">
                        <path className="group-hover:fill-neutral-100 group-focus:fill-neutral-900" fill="#00151d" d="M9.816 3.203c.125-.156.375-.156.532 0l6.53 6.531a.36.36 0 0 1 0 .532l-6.53 6.53c-.157.157-.407.157-.532 0l-.625-.593c-.156-.156-.156-.406 0-.531l4.844-4.875H3.38a.36.36 0 0 1-.375-.375v-.875a.38.38 0 0 1 .375-.375h10.656L9.191 4.328c-.156-.125-.156-.375 0-.531z" />
                    </svg>
                </Link>
            </div>
            <Image
                src={speakerData[0].avatar}
                alt={speakerData[0].name}
                width={350}
                height={350}
                className="hidden md:block absolute bottom-0 -right-9 overflow-hidden"
            />
        </div>
    )
}