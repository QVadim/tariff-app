'use client';

export default function GuaranteeBlock() {
    return (
        <div className="mt-5 border border-[#484D4E] rounded-xl bg-[#232829] p-2">
            <h3 className="text-[#81FE95] text-[16px] sm:text-[18px] md:text-[28px] font-medium leading-[120%] border border-[#81FE95] bg-[#2D3233] rounded-[30px] px-[10px] md:px-[30px] py-3 md:py-4 w-fit">
                гарантия возврата 30 дней
            </h3>
            <p className="text-[#CDCDCD] text-[13px] sm:text-[14px] md:text-[24px] leading-[130%] mt-[20px] md:mt-[30px]">
                Мы уверены, что наш план сработает для тебя и ты увидишь видимые результаты уже через 4 недели!
                Мы готовы полностью вернуть твои деньги в течение 30 дней с момента покупки, если ты не получишь видимых результатов.
            </p>
        </div>
    );
}