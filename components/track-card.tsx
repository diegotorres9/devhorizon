import { Track } from "@/utils/types";

export default function TrackCard({
    name, description, color
}: Track) {
    return (
        <div className="track-card flex flex-col gap-1.5 px-5 py-4 border border-neutral-100 shadow-[2px_3px_0_1px_rgba(255,255,255,1)] cursor-pointer hover:border-green-200 hover:shadow-[2px_3px_0_1px_rgba(209,255,102,1)] active:border-dashed active:border-green-200 active:shadow-[2px_3px_0_1px_rgba(209,255,102,1)] transition-all">
            <h3 className="font-chakra font-semibold text-2xl lowercase" style={{ color: color }}>{name}</h3>
            <p className="font-jetbrains text-[14px] text-neutral-200 uppercase">{description}</p>
        </div>
    )
}