import { gsap } from "gsap";
import { useGSAP } from '@gsap/react'

const Bottomhero = () => {
    useGSAP(function () {
        gsap.to(".markdev", {
            rotate: 360,
            duration: 3,
            repeat: -1,
            ease: 'linear'
        })
    })

    return (
        <div className="flex justify-between items-start sm:items-end absolute w-[92%] md:w-[88%] z-10 bottom-2">
            <div className="opacity-0 md:opacity-100">
                <p className="text-white text-[0.5vw] sm:text-[1vw] font-semibold mb-2">
                    WEBSITE DESIGNS | RESPONSIVE DESIGNS
                </p>
                <p className="text-gray-400 text-sm sm:text-[0.9vw]">
                    HTML, CSS, Tailwind, javascript
                </p>
            </div>
            <div className="flex flex-col gap-4">
                <a href="https://markdev.org/" target="_blank"> <img src="https://media.licdn.com/dms/image/v2/D560BAQFc0uSJr9enAw/company-logo_100_100/B56ZhlxFQQHMAU-/0/1754054023148/markdevv_logo?e=2147483647&v=beta&t=z3EbMO7jNGcj4QkS3yp4Tvn_ARdVZKL5rikN6qDhfak" alt="" className="w-[5vw] h-[5vw] rounded-full lg:w-16 lg:h-16 markdev" /></a>
                <a href="https://www.iub.edu.pk/" target="_blank"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmEf44-ljQJn4jheGVRNrSf9SbF3bP8WTAUQ&s" alt="" className="w-[5vw] h-[5vw] rounded-full lg:w-16 lg:h-16 markdev" /></a>
            </div>

        </div>
    )
}

export default Bottomhero
