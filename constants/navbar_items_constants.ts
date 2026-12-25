import { NavbarType } from "@/types/navbar_types";
import { WEBSITE_NAVBAR_ROUTES } from "@/constants/routes";
import {House, ShoppingBag, LayoutGrid, Info, Phone,} from "lucide-react";

export const NAVBAR_ITEMS: NavbarType[] = [
    {
        id: "home",
        label: "خانه",
        icon: House,
        url: WEBSITE_NAVBAR_ROUTES.HOME,
    },
    {
        id: "products",
        label: "محصولات",
        icon: ShoppingBag,
        url: WEBSITE_NAVBAR_ROUTES.PRODUCTS,
    },
    {
        id: "categories",
        label: "دسته‌بندی‌ها",
        icon: LayoutGrid,
        url: WEBSITE_NAVBAR_ROUTES.CATEGORIES,
    },
    {
        id: "about",
        label: "درباره ما",
        icon: Info,
        url: WEBSITE_NAVBAR_ROUTES.ABOUT,
    },
    {
        id: "contact",
        label: "تماس با ما",
        icon: Phone,
        url: WEBSITE_NAVBAR_ROUTES.CONTACT,
    },
];