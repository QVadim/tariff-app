export function calculateDiscount(fullPrice: number, price: number): number {
    if (fullPrice === 0) return 0;
    const discount = Math.round(((fullPrice - price) / fullPrice) * 100);
    return discount;
}