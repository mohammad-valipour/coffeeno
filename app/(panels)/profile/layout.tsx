interface ProfileLayoutProps {
    children: React.ReactNode;
}

export default function ProfileLayout({children}: ProfileLayoutProps) {
    return (
        <div>
            {children}
        </div>
    );
}