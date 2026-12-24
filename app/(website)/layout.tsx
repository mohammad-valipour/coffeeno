interface WebsiteLayoutProps {
    children: React.ReactNode;
}

export default function WebsiteLayout({children}: WebsiteLayoutProps) {
    return (
        <div>
            {children}
        </div>
    );
}