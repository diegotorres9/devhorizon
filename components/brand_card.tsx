import data from "@/data/data.json";

const brandData = data.conference;


export default function BrandCard() {
    return (
        <div className="brand-card-wrapper h-55 md:h-90 lg:h-100 bg-neutral-100 py-5 px-8 md:py-6 md:px-5 lg:py-7.5 grid grid-cols-1 grid-rows-[1fr_40px]" style={{
            backgroundImage: "url(/assets/images/bg-horizon-text.svg)",
            backgroundSize: "100%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
        }}>
            <div>
                <h1 className="font-chakra text-[38px] text-neutral-900 font-bold leading-[100%] tracking-[-2px] lowercase md:text-[80px]">{brandData.tagline}</h1>
            </div>
            <div className="text-neutral-900 flex flex-row justify-between items-end border-t-2 border-neutral-900">
                <div>
                    <span className="font-jetbrains text-neutral-900 font-[14px]">Nov 15-17, 2026</span>
                </div>
                <div className="font-jetbrains text-neutral-900 font-[14px]">
                    <span>{brandData.location.venue}, </span>
                    <span>{brandData.location.cityAbbreviation}</span>
                </div>
            </div>
        </div>
    )
}