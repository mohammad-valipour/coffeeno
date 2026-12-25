"use client";

import {useState} from "react";
import Cart from "@/components/share/cart";
import {ShoppingCart} from "lucide-react";

export default function CartButton() {
    const [isOpen, setIsOpen] = useState(false);

    const cartCount = 3;

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="سبد خرید"
                aria-expanded={isOpen}
                className="relative flex size-11 items-center justify-center rounded-xl border border-border bg-surface"
            >
                <ShoppingCart size={20} />
                {
                    cartCount > 0 &&
                    <span
                        className="absolute -left-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-highlight text-[10px] font-bold text-white">
                        {cartCount.toLocaleString("fa-IR")}
                    </span>
                }
            </button>

            {
                isOpen &&
                <>
                    <button
                        type="button"
                        aria-label="بستن سبد خرید"
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 z-40 cursor-default"
                    />

                    <div
                        role="dialog"
                        aria-label="سبد خرید شما"
                        className="absolute left-0 top-full z-50 mt-3 w-[calc(100vw-2rem)] max-w-md"
                    >
                        <Cart/>
                    </div>
                </>
            }
        </div>
    );
}
