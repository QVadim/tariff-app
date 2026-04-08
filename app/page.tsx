'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Tariff } from '../src/types/tariff';
import { fetchTariffs } from '../src/services/tariffsApi';
import TariffCard from '../src/components/TariffCard/TariffCard';
import HeaderTimer from '../src/components/blocks/HeaderTimer';
import InfoBlock from '../src/components/blocks/InfoBlock';
import CheckboxAgreement from '../src/components/common/CheckboxAgreement';
import BuyButton from '../src/components/common/BuyButton';
import Disclaimer from '../src/components/Disclaimer';
import GuaranteeBlock from '../src/components/blocks/GuaranteeBlock';
import Person from '../public/People_pic/Desctop_People_pic.svg';
import PersonMobile370 from '../public/People_pic/Mobile_People_pic370.svg';
import PersonMobile320 from '../public/People_pic/Mobile_People_pic320.svg';

export default function Home() {
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);
  const [isCheckboxError, setIsCheckboxError] = useState(false);
  const [isTimerExpired, setIsTimerExpired] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTariffs().then((data) => {
      const order = ["3 месяца", "1 месяц", "1 неделя"];
      const sorted = [...data].sort((a, b) => {
        if (a.is_best) return -1;
        if (b.is_best) return 1;
        return order.indexOf(a.period) - order.indexOf(b.period);
      });

      setTariffs(sorted);
      const bestIndex = sorted.findIndex((t) => t.is_best);
      setSelectedIndex(bestIndex !== -1 ? bestIndex : null);
      setLoading(false);
    });
  }, []);

  const handleBuy = () => {
    if (!isCheckboxChecked) {
      setIsCheckboxError(true);
      setTimeout(() => setIsCheckboxError(false), 2000);
      return;
    }
    alert('Покупка! (демо-режим)');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-bg-dark to-bg-card flex items-center justify-center">
        <div className="text-white text-xl">Загрузка тарифов...</div>
      </div>
    );
  }

  const bestIndex = tariffs.findIndex((t) => t.is_best);
  const bestTariff = tariffs[bestIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-bg-dark to-bg-card">
      <HeaderTimer onExpire={() => setIsTimerExpired(true)} />

      <main className="max-w-[1920px] mx-auto pt-[74px] md:pt-32 pb-20 px-4 md:px-[352px]">
        <h1 className="font-bold text-left text-white mt-[22px] mb-12 text-[22px] leading-[110%] tracking-[0.01em] sm:text-[24px] md:text-center md:text-4xl">
          Выбери подходящий для себя <span className="text-[#fdb056]">тариф</span>
        </h1>

        <div className="flex flex-col md:flex-row gap-6 md:gap-[87px]">
          <div className="w-full md:w-[380px] md:h-[767px] flex-shrink-0 flex justify-center">
            <picture>
              <source media="(min-width: 768px)" srcSet={Person.src} />
              <source media="(min-width: 376px)" srcSet={PersonMobile320.src} />
              <source media="(min-width: 320px)" srcSet={PersonMobile370.src} />
              <Image
                src={PersonMobile320}
                alt="Person"
                className="w-full max-w-[280px] sm:max-w-[320px] md:max-w-none md:w-full h-auto object-cover rounded-2xl"
                priority
              />
            </picture>
          </div>

          <div className="flex-1 min-w-0">
            {bestTariff && (
              <div className="mb-6 md:mb-8">
                <TariffCard
                  tariff={bestTariff}
                  isSelected={selectedIndex === bestIndex}
                  onSelect={() => setSelectedIndex(bestIndex)}
                  isTimerExpired={isTimerExpired}
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
              {tariffs.map(
                (tariff, idx) =>
                  !tariff.is_best && (
                    <TariffCard
                      key={idx}
                      tariff={tariff}
                      isSelected={selectedIndex === idx}
                      onSelect={() => setSelectedIndex(idx)}
                      isTimerExpired={isTimerExpired}
                    />
                  )
              )}
            </div>

            <InfoBlock />

            <div className="mt-4">
              <CheckboxAgreement
                isChecked={isCheckboxChecked}
                isError={isCheckboxError}
                onChange={setIsCheckboxChecked}
              />
              <div className="flex justify-center md:justify-start">
                <BuyButton onClick={handleBuy} />
              </div>
              <Disclaimer />
            </div>
          </div>
        </div>

        <GuaranteeBlock />
      </main>
    </div>
  );
}