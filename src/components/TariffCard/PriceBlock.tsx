interface PriceBlockProps {
    price: number;
    fullPrice: number;
    isSelected: boolean;
    isTimerExpired: boolean;
    isForever?: boolean;
}

export function PriceBlock({ price, fullPrice, isSelected, isTimerExpired }: PriceBlockProps) {
    const formatPrice = (p: number) => p.toString() + ' ₽';
    const priceSize = "text-[28px] sm:text-[30px] md:text-[50px]";
    const priceColor = isSelected ? "text-brand-orange" : "text-white";

    if (isTimerExpired) {
        return (
            <div className={`font-bold ${priceSize} leading-[100%] ${priceColor} transition-colors duration-300`}>
                {formatPrice(fullPrice)}
            </div>
        );
    }

    return (
        <div>
            <div className={`font-bold ${priceSize} leading-[100%] ${priceColor} transition-colors duration-300`}>
                {formatPrice(price)}
            </div>
            <div className="text-[11px] md:text-[18px] lg:text-[24px] leading-[130%] text-[#919191] line-through mt-1">
                {formatPrice(fullPrice)}
            </div>
        </div>
    );
}