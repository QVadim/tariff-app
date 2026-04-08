'use client';

export default function InfoBlock() {
    return (
        <div className="bg-[#2D3233] rounded-[20px] mb-8 flex items-center justify-center w-full md:w-[500px] pl-[20px] pr-[18px] py-[18px]">
            <div className="flex items-center gap-2">
                <span className="text-[#FDB056] text-2xl leading-[26px]">!</span>
                <p className="text-[#CDCDCD] text-[12px] sm:text-base leading-[130%]">
                    Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц
                </p>
            </div>
        </div>
    );
}