import React from 'react'
import Aboutnav from './Aboutnav'

const About = () => {
    return (
        <div className="relative lg:min-h-screen w-full overflow-hidden pt-10 p-4" id='about'>
            <Aboutnav />
            <div className="heading">
                <h1 className="font-[font2] uppercase text-[8vw]">About</h1>
            </div>

            <div className='w-2/3 mx-auto'>
                <p className="text-[2vw]">
                    I’m a passionate Front-End Developer and BS Artificial Intelligence student who loves
                    turning ideas into engaging, responsive, and visually stunning web experiences. With
                    expertise in React.js, Tailwind CSS, and modern frontend technologies, I build designs that
                    feel smooth and alive. I believe in learning through challenges, growing through creativity,
                    and coding with purpose,t inspire innovation and make an impact
                </p>

                <button className="bg-black text-white text-[1.5vw] px-4 py-2 rounded-full hover:bg-gray-800 transition-colors duration-300  hover:shadow-xl transform hover:scale-105 cursor-pointer my-4">
                    Contact Me &gt;
                </button>
                <button className="bg-black text-white text-[1.5vw] px-4 py-2 rounded-full hover:bg-gray-800 transition-colors duration-300  hover:shadow-xl transform hover:scale-105 cursor-pointer my-4 mx-4">
                    Resume &gt;
                </button>
            </div>
            <div className='h-1 w-1/2 bg-gray-400 rounded-full m-auto my-8'></div>

        </div>

    )
}

export default About
