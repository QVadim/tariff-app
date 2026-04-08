interface CheckboxAgreementProps {
    isChecked: boolean;
    isError: boolean;
    onChange: (checked: boolean) => void;
}

export default function CheckboxAgreement({ isChecked, isError, onChange }: CheckboxAgreementProps) {
    return (
        <label className="flex items-start gap-3 cursor-pointer">
            <div className="relative">
                <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) => onChange(e.target.checked)}
                    className="absolute opacity-0 w-8 h-8 cursor-pointer"
                />
                <div className={`
                    w-8 h-8 rounded-[4px] transition-all duration-200 flex items-center justify-center pointer-events-none
                    ${isChecked ? 'bg-[#424748]' : 'bg-[#606566]'}
                    ${isError ? 'ring-2 ring-[#FD5656]' : ''}
                `}>
                    {isChecked && (
                        <svg className="w-5 h-5 text-[#FDB056]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    )}
                </div>
            </div>
            <span className="text-[#CDCDCD] text-[12px] sm:text-sm leading-[120%] align-bottom">
                Я согласен с <u className="cursor-pointer">офертой рекуррентных платежей</u> и{' '}
                <u className="cursor-pointer">Политикой конфиденциальности</u>
            </span>
        </label>
    );
}