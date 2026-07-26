import { useLocation } from 'wouter';

export function DemoBanner() {
    const [, setLocation] = useLocation();

    const handleClick = () => {
        setLocation('/disclaimer');
    };

    return (
        <div
            onClick={handleClick}
            className="fixed top-0 left-0 right-0 z-50 bg-[#dc2626] text-white text-center text-[13px] leading-[18px] py-[9px] px-4 font-bold cursor-pointer select-none hover:bg-[#b91c1c] transition-colors"
            style={{ fontFamily: 'system-ui, sans-serif', letterSpacing: '0.02em' }}
            data-testid="demo-banner"
        >
            PRIVATE DEMO • Not an Official Business Website • Evaluation Purposes Only
        </div>
    );
}

