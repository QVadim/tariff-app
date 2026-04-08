import { Tariff } from '../../types/tariff';
import { calculateDiscount } from '../../utils/calculateDiscount';
import DiscountBadge from './DiscountBadge';
import HitBadge from './HitBadge';
import { PriceBlock } from './PriceBlock';
import TariffCardDesktop from './TariffCardDesktop';
import TariffCardMobile from './TariffCardMobile';
import { useEffect, useState } from 'react';

interface TariffCardProps {
    tariff: Tariff;
    isSelected: boolean;
    onSelect: () => void;
    isTimerExpired: boolean;
}

export default function TariffCard({ tariff, isSelected, onSelect, isTimerExpired }: TariffCardProps) {
    const discount = tariff.is_best ? 70 : calculateDiscount(tariff.full_price, tariff.price);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const isForever = tariff.is_best;

    if (isForever) {
        return (
            <div
                onClick={onSelect}
                className={`
                    relative cursor-pointer transition-all duration-300
                    rounded-2xl bg-gradient-to-b from-bg-dark to-bg-card
                    hover:scale-105 hover:shadow-xl
                    p-[16px_0_20px_30px] pr-0 md:pr-[80px] md:pl-[122px] md:pb-[30px]
                    ${isSelected ? 'ring-2 ring-brand-orange' : 'ring-1 ring-border-dark'}
                `}
            >
                <div className="absolute top-0 right-[14px] md:right-[50px] flex items-center gap-[8px] sm:gap-[14px]">
                    <DiscountBadge discount={discount} isTimerExpired={isTimerExpired} />
                    <HitBadge isBest={tariff.is_best} isTimerExpired={isTimerExpired} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <div className="font-medium text-[18px] md:text-[26px] leading-[120%] text-white mb-2">
                            Навсегда
                        </div>
                        <PriceBlock
                            price={tariff.price}
                            fullPrice={tariff.full_price}
                            isSelected={isSelected}
                            isTimerExpired={isTimerExpired}
                            isForever={true}
                        />
                    </div>
                    <div className="flex items-start justify-start text-[12px] sm:text-[14px] md:text-[16px] leading-[130%] text-[#CDCDCD] pt-[30px] max-w-[328px]">
                        <span className="hidden sm:inline">{tariff.text}</span>
                        <span className="inline sm:hidden">Всегда быть в форме</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="hidden md:block">
                <TariffCardDesktop
                    tariff={tariff}
                    discount={discount}
                    isSelected={isSelected}
                    onSelect={onSelect}
                    isTimerExpired={isTimerExpired}
                />
            </div>
            <div className="block md:hidden">
                <TariffCardMobile
                    tariff={tariff}
                    discount={discount}
                    isSelected={isSelected}
                    onSelect={onSelect}
                    isTimerExpired={isTimerExpired}
                />
            </div>
        </>
    );
}
