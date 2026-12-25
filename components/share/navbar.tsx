"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import isActive from "@/lib/isActive";
import {NAVBAR_ITEMS} from "@/constants/navbar_items_constants";

interface NavbarProps {
    display: "mobile" | "desktop" | "panel";
}

export default function Navbar({display}: NavbarProps) {
    const pathname: string = usePathname();

    function render() {
        switch (display) {
            case "mobile":
                return (
                    <ul className="fixed inset-x-2 bottom-2 z-50 grid grid-cols-5 border border-border rounded-xl bg-background/95 p-2 shadow-lg md:hidden">
                        {
                            NAVBAR_ITEMS.map(item =>
                                <li key={item.id}>
                                    <Link
                                        href={item.url}
                                        className={`${isActive(item.url, pathname)
                                            ? "bg-primary/10 font-semibold text-primary"
                                            : "text-muted-foreground hover:bg-primary/5"}
                                            flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-xs transition-colors`}
                                    >
                                        {
                                            item.icon &&
                                            <item.icon size={22}
                                                       strokeWidth={isActive(item.url, pathname) ? 2.4 : 1.8}/>
                                        }

                                        <span className="truncate">
                                                {item.label}
                                        </span>
                                    </Link>
                                </li>
                            )
                        }
                    </ul>
                );

            case "desktop":
                return (
                    <ul className="hidden md:inline-flex items-center gap-4">
                        {
                            NAVBAR_ITEMS.map(item =>
                                <li key={item.id} className="">
                                    <Link
                                        href={item.url}
                                        className={`${isActive(item.url, pathname)
                                            ? "text-primary font-semibold"
                                            : ""}
                                    font-normal hover:text-primary-dark`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            )
                        }
                    </ul>
                );

            case "panel":
                return (
                    <ul className="">
                        {
                            NAVBAR_ITEMS.map(item =>
                                <li key={item.id} className="">
                                    <Link href={item.url} className="">

                                    </Link>
                                </li>
                            )
                        }
                    </ul>
                );
        }
    }

    return (
        <nav>
            {render()}
        </nav>
    );
}

