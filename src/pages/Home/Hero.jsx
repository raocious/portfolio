import me from '../../assets/me.png';

const Hero = () => {
    return (
        <div className="flex items-end justify-between gap-2 sm:gap-4 md:gap-6 lg:gap-8 h-[87%] overflow-hidden">

            <div className="flex-1 min-w-0 space-y-2 sm:space-y-3 md:space-y-4 mb-4 sm:mb-8 md:mb-12 lg:mb-20 self-center lg:my-10">
                <div className="space-y-1 sm:space-y-2">
                    <h2 className="text-[3vw] sm:text-[3.5vw] font-bold text-white leading-tight">
                        DESIGNING THE WEB,
                    </h2>
                    <h2 className="text-[3vw] sm:text-[3.5vw] font-bold leading-tight">
                        <span className="text-black text-[6vw] sm:text-[5.5vw] md:text-[5vw] lg:text-[4.5vw] xl:text-[4vw] font-[font3] tracking-[2vw]">
                            ONE PIXEL
                        </span>
                        <span className="text-white"> AT A TIME.</span>
                    </h2>
                    <div className="space-y-1 pt-1 sm:pt-2 md:pt-3">
                        <h3 className="text-[2.5vw] sm:text-[3vw] font-bold text-white leading-tight">
                            I CODE INTERFACES THAT
                        </h3>
                        <h3 className="text-[2.5vw] sm:text-[3vw] font-bold text-white leading-tight">
                            LEAVE A LASTING IMPRESSION.
                        </h3>
                    </div>
                </div>
            </div>

            <div className="shrink-0 self-end w-[40%] sm:w-[30%] md:w-auto md:max-w-[280px] lg:max-w-[350px] xl:max-w-[450px]">
                <img
                    src={me}
                    alt="Rao Ayyan Akhtar"
                    className="w-full h-auto object-contain max-h-[70vh]"
                />
            </div>
        </div>
    );
};

export default Hero
