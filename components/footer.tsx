"use client";
import Link from "next/link"
import Image from "next/image"
import conferenceData from "@/data/data.json"

const tracksData = conferenceData.tracks;
const scrollTop = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

export default function Footer() {
    return (
        <footer className="min-w-full flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:grid-rows-[1fr_auto} border-t border-neutral-600">
            <div className="flex flex-col gap-5 lg:flex-row lg:justify-between lg:col-span-2 py-10 border-b border-neutral-600">
                <div>
                    <Image
                        src="/assets/images/logo.svg"
                        alt="Dev Horizon Logo."
                        width={0}
                        height={0}
                        sizes="100vw"
                        style={{ width: 'auto', height: 'auto' }}
                        className="mb-4"
                    />
                    <p className="text-neutral-200 text-[14px] font-jetbrains font-normal leading-[140%]">A three-day conference for engineers who build the interfaces humans use every day.</p>
                </div>
                <div className="details-wrapper flex flex-col gap-8 md:grid md:grid-cols-3">
                    <div>
                        <h2 className="text-green-200 uppercase font-jetbrains font-medium text-[14px] leading-[140%] mb-4">// Navigate</h2>
                        <nav className="flex flex-col gap-3">
                            <Link href="/" className="text-neutral-200 text-[14px] font-jetbrains font-normal leading-[140%] hover:text-neutral-100 transition-all">Home</Link>
                            <Link href="schedule" className="text-neutral-200 text-[14px] font-jetbrains font-normal leading-[140%] hover:text-neutral-100 transition-all">Schedule</Link>
                            <Link href="/speakers" className="text-neutral-200 text-[14px] font-jetbrains font-normal leading-[140%] hover:text-neutral-100 transition-all">Speakers</Link>
                        </nav>
                    </div>
                    <div>
                        <h2 className="text-green-200 uppercase font-jetbrains font-medium text-[14px] leading-[140%] mb-4">// Tracks</h2>
                        <ul className="flex flex-col gap-3">
                            {tracksData.slice(1).map((track) => (
                                <li key={track.id} className="text-neutral-200 text-[14px] font-jetbrains font-normal leading-[140%]">{track.name}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-green-200 uppercase font-jetbrains font-medium text-[14px] leading-[140%] mb-4">// Venue</h2>
                        <p className="text-neutral-200 text-[14px] font-jetbrains font-normal leading-[140%]">Pier 70</p>
                        <p className="text-neutral-200 text-[14px] font-jetbrains font-normal leading-[140%]">San Francisco, CA</p>
                        <p className="text-neutral-200 text-[14px] font-jetbrains font-normal leading-[140%]">Nov 15-17, 2026</p>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-3 lg:row-start-2 lg:col-span-2 lg:flex lg:flex-row lg:justify-between">
                <p className="text-neutral-200 uppercase font-jetbrains text-[12px] leading-[140%] tracking-[0.5px]">© 2026 DEVHORIZON. ALL RIGHTS RESERVED.</p>
                <p onClick={scrollTop} className="cursor-pointer text-neutral-200 uppercase font-jetbrains text-[12px] leading-[140%] tracking-[0.5px]">Back to top ↑</p>
            </div>
        </footer>
    )
}