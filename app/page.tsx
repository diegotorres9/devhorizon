import { Speaker, Track, Talk } from "@/utils/types";

import ConferenceData from "@/data/data.json"
import SpeakerCard from "@/components/speaker-card";
import Link from "next/link";
import TalkCard from "@/components/talk-card";
import TrackCard from "@/components/track-card";
import BrandCard from "@/components/brand_card";
import FeaturedKeynote from "@/components/featured_keynote";

export default function Home({
  speakers,
  talks,
  tracks,
}: {
  speakers: Speaker[];
  talks: Talk[];
  tracks: Track[];

}) {

  const speakerData = ConferenceData.speakers;
  const talkData = ConferenceData.talks;
  const trackData = ConferenceData.tracks;


  return (
    <main>
      <div className="min-w-full grid grid-cols-1 lg:grid-cols-2 gap-8 mb-11">
        <BrandCard />
        <FeaturedKeynote />
      </div>
      <div className="mb-11">
        <h3 className="font-jetbrains font-extrabold text-green-200 text-[14px] uppercase mb-6">// Tracks</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {trackData.slice(1).map((track: Track, idx: number) => (
            <TrackCard {...track} key={`${idx}-${track.name}`} />
          ))}
        </div>
      </div>
      <div className="featured-speakers mb-11 flex flex-col">
        <h3 className="font-jetbrains font-extrabold text-green-200 text-[14px] uppercase">// Featured_Speakers</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 mb-12">
          {speakerData.map((speaker: Speaker, idx: number) => (
            speaker.featured ? (
              <SpeakerCard {...speaker} key={`${idx}-${speaker.name}`} />
            ) : null
          ))}
        </div>
        <Link href="/speakers" className="
        uppercase 
        border 
        border-neutral-100 
        shadow-[2px_1px_0_1px_rgba(255,255,255,1)] 
        px-4 
        py-6 
        text-center 
        m-0 
        m-auto 
        text-neutral-100 
        font-jetbrains 
        font-bold 
        text-lg 
        leading-[140%]
        hover:bg-green-200 
        hover:text-neutral-900
        hover:border-green-200
        hover:shadow-[2px_2px_0_1px_rgba(51,68,74,1)]
        focus:border-dashed
        focus:border-green-200
        focus:bg-neutral-900
        focus:text-neutral-100
        focus:shadow-[2px_2px_0_1px_rgba(209,255,102,1)]
        transition-all
        ">View All Speakers</Link>
      </div>
      {/* Featured Talks */}
      <div className="featured-talks mb-11 flex flex-col">
        <h3 className="font-jetbrains font-extrabold text-green-200 text-[14px] uppercase mb-6">// Schedule_Highlights</h3>
        <div className="flex flex-col gap-4 mb-12">
          {talkData.map((talk: Talk, idx: number) => (
            talk.highlighted ? (
              <TalkCard {...talk} key={`${idx}-${talk.id}`} />
            ) : null
          ))}
        </div>
        <Link href="/schedule" className="
        uppercase 
        border 
        border-neutral-100 
        shadow-[2px_2px_0_1px_rgba(255,255,255,1)] 
        px-4 
        py-6 
        text-center 
        m-0 
        m-auto 
        text-neutral-100 
        font-jetbrains 
        font-bold 
        text-lg 
        leading-[140%] 
        hover:bg-green-200 
        hover:text-neutral-900
        hover:border-green-200
        hover:shadow-[2px_2px_0_1px_rgba(51,68,74,1)]
        focus:border-dashed
        focus:border-green-200
        focus:bg-neutral-900
        focus:text-neutral-100
        focus:shadow-[2px_2px_0_1px_rgba(209,255,102,1)]
        transition-all
        ">View Full Schedule</Link>
      </div>
    </main>
  );
}
