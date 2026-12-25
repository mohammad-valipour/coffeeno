import Link from "next/link";

export default function Login() {
    return (
        <Link
            href="/login"
            className="rounded-xl bg-primary px-4 py-2.5 text-background transition-colors hover:bg-primary-dark"
        >
            ورود
        </Link>
    );
}