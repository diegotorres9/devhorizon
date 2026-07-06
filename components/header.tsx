"use client";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Navbar from "./navbar";

export default function Header() {
    const pathname = usePathname();

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Schedule', href: '/schedule' },
        { name: 'Speakers', href: '/speakers' },
    ];

    return (
        <header className="min-w-full flex flex-row items-center justify-between py-5 border-b border-neutral-600 mb-10">
            <Image
                src="/assets/images/logo.svg"
                alt="Dev Horizon Logo."
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: 'auto', height: 'auto' }}
            />
            <Navbar />
        </header>
    )
}