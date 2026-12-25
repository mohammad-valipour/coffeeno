export default function persianNumber(value: number | string): string {
    return new Intl.NumberFormat("fa-IR").format(Number(value));
}