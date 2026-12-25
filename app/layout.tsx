import type {Metadata} from "next";
import {Vazirmatn} from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/providers/theme_provider";

const vazirmatn = Vazirmatn({
    variable: "--font-vazirmatn",
    subsets: ["arabic", "latin"],
    display: "swap",
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"]
});


export const metadata: Metadata = {
    title: "کافینو | کافه و رستوران",
    description: "کافینو",
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="fa" dir="rtl" className={`${vazirmatn.variable} h-full antialiased`}>
        <body>
        <ThemeProvider>
            {children}
        </ThemeProvider>
        </body>
        </html>
    );
}
