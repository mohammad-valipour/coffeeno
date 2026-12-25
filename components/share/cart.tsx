import {
    ShoppingBag, Coffee, Minus, Plus, Trash2,
    ArrowLeft, Tag, Truck, X,
} from "lucide-react";
import persianNumber from "@/lib/persian_format";

const cartItems = [
    {
        id: 1,
        name: "قهوه اسپرسو",
        description: "دانه قهوه ۲۵۰ گرمی",
        price: 420000,
        quantity: 1,
        icon: Coffee,
        color: "bg-secondary text-primary",
    },
    {
        id: 2,
        name: "قهوه فوری",
        description: "بسته ۲۰۰ گرمی",
        price: 280000,
        quantity: 1,
        icon: Coffee,
        color: "bg-amber-100 text-amber-700",
    },
    {
        id: 3,
        name: "ماگ سرامیکی",
        description: "رنگ کرم",
        price: 350000,
        quantity: 1,
        icon: ShoppingBag,
        color: "bg-orange-100 text-highlight",
    },
];

export default function Cart() {
    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <section className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-background shadow-xl">
            <header className="flex items-center justify-between border-b border-border p-5">
                <div className="flex items-center gap-3">
                    <div className="grid size-11 place-items-center rounded-xl bg-secondary text-primary">
                        <ShoppingBag size={22}/>
                    </div>
                    <div>
                        <h2 className="font-bold text-text">سبد خرید</h2>
                        <p className="mt-1 text-xs text-muted">
                            {persianNumber(cartItems.length)} محصول در سبد خرید
                        </p>
                    </div>
                </div>
            </header>

            <div className="max-h-96 space-y-4 overflow-y-auto p-5">
                {
                    cartItems.map(({id, name, description, price, quantity, icon: Icon, color}) =>
                        <article key={id} className="flex gap-3 border-b border-border pb-4 last:border-0 last:pb-0">
                            <div className={`grid size-20 shrink-0 place-items-center rounded-xl ${color}`}>
                                <Icon size={30} strokeWidth={1.6}/>
                            </div>

                            <div className="flex min-w-0 flex-1 flex-col justify-between">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <h3 className="truncate text-sm font-semibold text-text">{name}</h3>
                                        <p className="mt-1 text-xs text-muted">{description}</p>
                                    </div>
                                    <span className="shrink-0 text-sm font-bold text-text">
                                    {persianNumber(price)}
                                </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex h-8 items-center gap-3 rounded-lg border border-border px-2">
                                        <Minus size={14} className="text-muted"/>
                                        <span className="text-xs font-semibold text-text">
                                        {persianNumber(quantity)}
                                    </span>
                                        <Plus size={14} className="text-primary"/>
                                    </div>
                                    <Trash2 size={17} className="text-muted"/>
                                </div>
                            </div>
                        </article>
                    )
                }
            </div>

            <div className="mx-5 flex items-center justify-between rounded-xl bg-secondary p-3">
                <div className="flex items-center gap-2 text-xs font-medium text-text">
                    <Tag size={18} className="text-primary"/>
                    کد تخفیف دارید؟
                </div>
                <span className="text-xs font-semibold text-primary">افزودن کد تخفیف</span>
            </div>

            <div className="mx-5 mt-4 flex items-center gap-2 text-xs text-muted">
                <Truck size={17} className="text-primary"/>
                هزینه ارسال در مرحله ثبت سفارش محاسبه می‌شود.
            </div>

            <footer className="mt-5 space-y-3 border-t border-border bg-surface-secondary p-5">
                <div className="flex justify-between text-sm">
                    <span className="text-muted">جمع جزء</span>
                    <span className="font-medium text-text">{persianNumber(subtotal)} تومان</span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-muted">تخفیف</span>
                    <span className="font-medium text-success">۰ تومان</span>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-3">
                    <span className="font-bold text-text">مبلغ قابل پرداخت</span>
                    <div className="text-left">
                        <p className="text-lg font-bold text-primary">{persianNumber(subtotal)}</p>
                        <span className="text-xs text-muted">تومان</span>
                    </div>
                </div>

                <button type="button" disabled
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-white disabled:cursor-default">
                    ادامه فرایند خرید
                    <ArrowLeft size={18}/>
                </button>

                <p className="text-center text-[11px] text-muted">
                    خریدی آسان، سریع و لذت‌بخش با کافینو
                </p>
            </footer>
        </section>
    );
}