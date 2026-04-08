'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import StarRed from '../../../public/Star_HeaderTimer/Star_HeaderTimerRed.svg';
import StarWhite from '../../../public/Star_HeaderTimer/Star_HeaderTimerWhite.svg';
import StarYellow from '../../../public/Star_HeaderTimer/Star_HeaderTimerYellow.svg';

interface HeaderTimerProps {
    onExpire: () => void;
}

export default function HeaderTimer({ onExpire }: HeaderTimerProps) {
    const [timeLeft, setTimeLeft] = useState(120);

    useEffect(() => {
        if (timeLeft <= 0) {
            onExpire();
            return;
        }
        const timer = setInterval(() => setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1)), 1000);
        return () => clearInterval(timer);
    }, [timeLeft, onExpire]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getTimerColor = () => {
        if (timeLeft <= 0) return '#FFFFFF';
        if (timeLeft <= 30) return '#FF4E4E';
        return '#FFBB00';
    };

    const getStarIcon = () => {
        if (timeLeft <= 0) return StarWhite;
        if (timeLeft <= 30) return StarRed;
        return StarYellow;
    };

    return (
        <div className="fixed top-0 left-0 right-0 bg-[#1D5B43] z-50 rounded-t-[15px] h-[74px] sm:h-[85px]">
            <div className="w-full px-4 text-center h-full flex flex-col justify-center">
                <p className="text-white text-[14px] sm:text-[18px]">Успейте открыть пробную неделю</p>
                <div className="flex items-center justify-center gap-1 sm:gap-2 mt-1">
                    <div className="w-3 h-3 sm:w-4 sm:h-4 relative">
                        <Image src={getStarIcon()} alt="star" fill className="object-contain" />
                    </div>
                    <div className="text-[28px] sm:text-[32px] font-bold leading-none" style={{ color: getTimerColor() }}>
                        {formatTime(timeLeft)}
                    </div>
                    <div className="w-3 h-3 sm:w-4 sm:h-4 relative">
                        <Image src={getStarIcon()} alt="star" fill className="object-contain" />
                    </div>
                </div>
            </div>
        </div>
    );
}
