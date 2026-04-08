interface HitBadgeProps {
    isBest: boolean;
    isTimerExpired: boolean;
}

export default function HitBadge({ isBest, isTimerExpired }: HitBadgeProps) {
    if (!isBest || isTimerExpired) return null;

    return (
        <div className="text-brand-orange text-[13px] sm:text-[16px] md:text-[22px] font-medium leading-[130%] tracking-[0.03em] whitespace-nowrap">
            хит!
        </div>
    );
}