interface BuyButtonProps {
    onClick: () => void;
}

export default function BuyButton({ onClick }: BuyButtonProps) {
    return (
        <button
            onClick={onClick}
            className="w-[352px] h-[66px] mt-6 bg-brand-orange text-[#191E1F] font-bold text-[20px] rounded-xl transition-all duration-300 hover:scale-105 animate-pulse"
        >
            Купить
        </button>
    );
}