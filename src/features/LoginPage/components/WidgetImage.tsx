import Image from 'next/image';

const WidgetImage = () => {
    return (
        <div className="col-span-1 relative m-2 hidden md:block">
            <Image
                src="/images/login-img.png"
                alt="Login Image"
                fill
                quality={100}
                className="rounded-[12px] object-cover w-full h-full"
                priority
                unoptimized
            />
        </div>
    );
};

export default WidgetImage;
