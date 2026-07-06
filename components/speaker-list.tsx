import { Speaker } from "@/utils/types";
import SpeakerCard from "./speaker-card";
export default function SpeakerList({
    speakers,
}: {
    speakers: Speaker[];
}) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
            {speakers.map((speaker: Speaker, idx: number) => (
                <SpeakerCard
                    {...speaker} key={`${idx}-${speaker.name}`}
                />
            ))}
        </div>
    )
}