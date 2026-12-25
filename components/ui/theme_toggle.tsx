"use client";

import {useEffect, useState} from "react";
import {useTheme} from "next-themes";
import {Moon, Sun} from "lucide-react";

export default function ThemeToggle() {
    const {resolvedTheme, setTheme} = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark")

    return (
        <button
            type="button"
            onClick={toggleTheme}
            disabled={!mounted}
            aria-label={
                resolvedTheme === "dark"
                    ? "فعال کردن تم روشن"
                    : "فعال کردن تم تاریک"
            }
            title="تغییر پوسته"
            className="inline-flex size-10 shrink-0 items-center justify-center text-text transition-colors disabled:cursor-not-allowed"
        >
            {
                !mounted ?
                    <span className="size-5" aria-hidden="true"/>
                    : resolvedTheme === "dark" ?
                        <Sun size={20} strokeWidth={1.8}/>
                        :
                        <Moon size={20} strokeWidth={1.8}/>
            }
        </button>
    );
}