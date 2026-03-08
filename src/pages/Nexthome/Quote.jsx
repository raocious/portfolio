import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Quote = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            gsap.from(".rotateText", {
                rotateX: -80,
                opacity: 0,
                duration: 1,
                stagger: 1, 
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 85%",
                    end: "bottom 45%",
                    scrub: 0.6,
                    // markers: true,
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            id="quote"
            className="text-black text-center relative my-5 py-4 w-full h-auto overflow-hidden"
        >
            <div className="rotateText uppercase text-[20vw] font-bold leading-[15vw] font-[font3]">
                <h1>Design</h1>
            </div>
            <div className="rotateText uppercase text-[20vw] font-bold leading-[15vw] font-[font3]">
                <h1>is</h1>
            </div>
            <div className="rotateText uppercase text-[20vw] font-bold leading-[15vw] font-[font3]">
                <h1>thinking</h1>
            </div>
            <div className="rotateText uppercase text-[20vw] font-bold leading-[15vw] font-[font3]">
                <h1>made</h1>
            </div>
            <div className="rotateText uppercase text-[20vw] font-bold leading-[15vw] font-[font3]">
                <h1>visual</h1>
            </div>
        </div>
    );
};

export default Quote;
