import Image from 'next/image';

const IconCorner = () => {
    return (
        <div className="absolute top-4 left-0 hidden md:flex bg-[#F0DB2B] p-2 rounded-r-lg w-[130px] h-[72px]">
            <Image
                src="/TIW-login-logo.svg"
                alt="Login logo"
                fill
                className="object-contain px-[26px]"
            />
        </div>
    );
};

export default IconCorner;
