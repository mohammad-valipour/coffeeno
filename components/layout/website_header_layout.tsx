import Logo from "@/components/ui/logo";
import Navbar from "@/components/share/navbar";
import Login from "@/components/ui/login";
import ThemeToggle from "@/components/ui/theme_toggle";
import CartButton from "@/components/ui/cart_button";

export default function WebsiteHeaderLayout() {
    return (
        <header className="w-full border-b border-border bg-background">
            <div
                className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
                <Logo/>

                <Navbar display="desktop"/>

                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    <ThemeToggle/>
                    <CartButton/>
                    <Login/>
                </div>
            </div>

            <Navbar display="mobile"/>
        </header>
    );
}