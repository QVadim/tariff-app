interface DiscountBadgeProps {
    discount: number;
    isTimerExpired?: boolean;
}

export default function DiscountBadge({ discount, isTimerExpired }: DiscountBadgeProps) {
    if (isTimerExpired) return null;

    return (
        <div className="bg-brand-red text-white rounded-[4px] px-2 py-0.5 md:px-3 md:py-1.5 text-[13px] md:text-[16px] font-gilroy font-medium leading-[130%] whitespace-nowrap">
            -{discount}%
        </div>
    );
}