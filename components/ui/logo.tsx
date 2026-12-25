import Image from "next/image";

export default function Logo() {
    return (
        <div className="relative h-16 w-36 shrink-0">
            <Image
                src="/images/logo.png"
                alt="لوگوی کافینو"
                fill
                priority
                sizes="144px"
                className="object-contain object-center"
            />
        </div>
    );
}