import { Talk } from "@/utils/types";
import TalkCard from "./talk-card";

export default function TalkList({
    talks,
}: {
    talks: Talk[];
}) {
    return (
        <div className="flex flex-col gap-4">
            {talks.map((talk: Talk, idx: number) => (
                <TalkCard
                    {...talk} key={`${idx}-${talk.id}`}
                />
            ))}
        </div>
    )
}