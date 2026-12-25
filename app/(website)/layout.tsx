import WebsiteHeaderLayout from "@/components/layout/website_header_layout";

interface WebsiteLayoutProps {
    children: React.ReactNode;
}

export default function WebsiteLayout({children}: WebsiteLayoutProps) {
    return (
        <div className="w-full">
            <WebsiteHeaderLayout/>

            <main className="">
                {children}
            </main>

        </div>
    );
}