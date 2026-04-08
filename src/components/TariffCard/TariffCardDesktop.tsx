import { Tariff } from '../../types/tariff';
import DiscountBadge from './DiscountBadge';
import HitBadge from './HitBadge';
import { PriceBlock } from './PriceBlock';

interface TariffCardDesktopProps {
    tariff: Tariff;
    discount: number;
    isSelected: boolean;
    onSelect: () => void;
    isTimerExpired: boolean;
}

export default function TariffCardDesktop({ tariff, discount, isSelected, onSelect, isTimerExpired }: TariffCardDesktopProps) {
    return (
        <div
            onClick={onSelect}
            className={`
                relative cursor-pointer transition-all duration-300 
                rounded-2xl bg-gradient-to-b from-bg-dark to-bg-card 
                hover:shadow-xl md:hover:scale-105 p-6
                ${isSelected ? 'ring-2 ring-brand-orange' : 'ring-1 ring-border-dark'}
            `}
        >
            <div className="absolute top-3 left-10 flex items-center gap-[14px] -mt-2.5 -ml-2.5">
                <DiscountBadge discount={discount} isTimerExpired={isTimerExpired} />
                <HitBadge isBest={tariff.is_best} isTimerExpired={isTimerExpired} />
            </div>

            <div className="pt-[30px]">
                <div className="font-medium text-[20px] leading-[130%] text-white mb-2">
                    {tariff.period}
                </div>

                <PriceBlock
                    price={tariff.price}
                    fullPrice={tariff.full_price}
                    isSelected={isSelected}
                    isTimerExpired={isTimerExpired}
                    isForever={false}
                />

                <p className="text-[14px] leading-[130%] text-[#CDCDCD] mt-2 min-h-[60px]">
                    {tariff.text}
                </p>
            </div>
        </div>
    );
}