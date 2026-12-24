import type {Metadata} from "next";
import {Vazirmatn} from "next/font/google";
import "./globals.css";

const vazirmtn = Vazirmatn({
    variable: "--font-vazirmtn",
    subsets: ["arabic"],
    display: "swap",
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"]
});


export const metadata: Metadata = {
    title: "کافینو | کافه و رستوران",
    description: "کافینو",
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="fa" dir="rtl" className={`${vazirmtn.variable} h-full antialiased`}>
        <body>
        {children}
        </body>
        </html>
    );
}
