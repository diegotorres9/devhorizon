import ConferenceData from "@/data/data.json";
import SpeakerList from "@/components/speaker-list";

export default function SpeakersPage() {
    const speakerData = ConferenceData.speakers;
    return (
        <div className="flex flex-col flex-1">
            <div>
                <p className="font-chakra font-bold text-green-200 text-[32px] md:text-[28px] sm:text-[24px]">// speakers</p>
            </div>
            <SpeakerList speakers={speakerData} />
        </div>
    )
}