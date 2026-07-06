"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const menuToggle = () => {
        setMenuOpen(!menuOpen);
    };

    const pathname = usePathname();

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Schedule', href: '/schedule' },
        { name: 'Speakers', href: '/speakers' },
    ];

    return (
        <div>
            {/* DESKTOP MENU */}
            <nav className="hidden md:flex md:flex-row md:gap-4">
                {navLinks.map((link) => {
                    const isActiveLink = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={
                                `py-2.5 px-5 font-jetbrains text-[14px] leading-[140%] font-medium uppercase flex flex-row hover:shadow-[2px_2px_0_1px_rgba(209,255,102,1)] hover:border-green-200 hover:text-green-200 focus:border-dashed transition-all
                                ${isActiveLink
                                    ?
                                    'border border-green-200 shadow-[2px_1px_0_1px_rgba(209,255,102,1)] text-green-200'
                                    :
                                    'border border-neutral-100 py-2.5 px-5'
                                }`
                            }
                        >{link.name}
                        </Link>
                    );
                })}
            </nav>
            {/* MOBILE MENU BUTTON */}
            <div className="md:hidden flex items-center">
                <button
                    onClick={menuToggle}
                    type="button"
                    className="text-neutral-100 border border-neutral-100 p-2.5 cursor-pointer hover:shadow-[2px_2px_0_1px_rgba(252,239,232,1)] focus:shadow-[2px_2px_0_1px_rgba(209,255,102,1)] focus:border-dashed focus:border-green-200 transtion-all"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20"><path fill="#fcefe8" d="m11.392 9.985 3.164 3.164a.497.497 0 0 1 0 .674l-.733.733a.497.497 0 0 1-.674 0l-3.134-3.164-3.164 3.164a.497.497 0 0 1-.674 0l-.733-.733a.496.496 0 0 1 0-.674l3.164-3.164-3.164-3.134a.496.496 0 0 1 0-.674l.733-.733a.496.496 0 0 1 .674 0l3.164 3.164 3.134-3.164a.496.496 0 0 1 .674 0l.733.733a.497.497 0 0 1 0 .674z" /></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20"><path fill="#fcefe8" d="M16.21 6.133H3.79a.34.34 0 0 1-.353-.352v-.937c0-.176.147-.352.352-.352h12.422c.176 0 .352.176.352.352v.937a.356.356 0 0 1-.352.352m0 4.687H3.79a.34.34 0 0 1-.353-.351V9.53c0-.176.147-.351.352-.351h12.422c.176 0 .352.175.352.351v.938a.356.356 0 0 1-.352.351m0 4.688H3.79a.34.34 0 0 1-.353-.352v-.937c0-.176.147-.352.352-.352h12.422c.176 0 .352.176.352.352v.937a.356.356 0 0 1-.352.352" /></svg>
                    )}
                </button>
            </div>
            {/* MOBILE MENU */}
            <div className={`md:hidden fixed inset-x-0 bg-neutral-800 transition-all max-h-fit px-4 pt-14 pb-10 ${menuOpen ? "opacity-100 translate-y-4" : "opacity-0 -translate-y-4 pointer-events-none"}`}>
                <hr className="border-t border-neutral-600 absolute top-7 w-full h-2 -pl-4 -pr-4" />
                <div className="flex flex-col gap-4 relative">
                    {navLinks.map((link) => {
                        const isActiveLink = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="py-2.5 px-5 font-jetbrains text-[14px] leading-[140%] font-medium uppercase flex items-center justify-center border border-neutral-100"
                                onClick={() => setMenuOpen(false)}
                            >{link.name}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}