import { Tariff } from '../../types/tariff';
import DiscountBadge from './DiscountBadge';
import HitBadge from './HitBadge';
import { PriceBlock } from './PriceBlock';

interface TariffCardMobileProps {
    tariff: Tariff;
    discount: number;
    isSelected: boolean;
    onSelect: () => void;
    isTimerExpired: boolean;
}

export default function TariffCardMobile({ tariff, discount, isSelected, onSelect, isTimerExpired }: TariffCardMobileProps) {
    return (
        <div
            onClick={onSelect}
            className={`
                relative cursor-pointer transition-all duration-300 
                rounded-2xl bg-gradient-to-b from-bg-dark to-bg-card 
                hover:shadow-xl active:scale-105 p-6
                ${isSelected ? 'ring-2 ring-brand-orange' : 'ring-1 ring-border-dark'}
            `}
        >
            <div className="absolute top-0 right-[30px] flex items-center gap-[8px] sm:gap-[14px]">
                <HitBadge isBest={tariff.is_best} isTimerExpired={isTimerExpired} />
                <DiscountBadge discount={discount} isTimerExpired={isTimerExpired} />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <div className="font-medium text-[16px] leading-[130%] text-white mb-2">
                        {tariff.period}
                    </div>
                    <PriceBlock
                        price={tariff.price}
                        fullPrice={tariff.full_price}
                        isSelected={isSelected}
                        isTimerExpired={isTimerExpired}
                        isForever={false}
                    />
                </div>
                <div className="flex items-start justify-end text-[11px] leading-[130%] text-[#CDCDCD] pt-[30px]">
                    {tariff.text}
                </div>
            </div>
        </div>
    );
}