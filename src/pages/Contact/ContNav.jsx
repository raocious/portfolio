
const ContNav = () => {

    return (
        <div className="text-black w-fit mx-auto">
            <nav className="py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">

                    <div className="flex items-center gap-4">
                        <a href="#home" className="md:w-10 md:h-10 w-5 h-5 flex items-center justify-center transition-colors text-black content-center  hover:bg-black hover:text-white rounded-full group" >
                            <i className="ri-home-4-line md:text-2xl text-sm text-black group-hover:text-white"></i>
                        </a>

                        <a
                            href="#about"
                            className="text-[1.3vw] px-2 py-1 md:px-6 md:py-2 rounded-full font-semibold hover:bg-black hover:text-white transition-colors"
                        >
                            ABOUT
                        </a>

                        <a
                            href="#projects"
                            className="text-[1.3vw] px-2 py-1 md:px-6 md:py-2 rounded-full font-semibold hover:bg-black hover:text-white transition-colors"
                        >
                            PROJECTS
                        </a>

                        <a
                            href="#contact"
                            className="text-[1.3vw] px-2 py-1 md:px-6 md:py-2 rounded-full font-semibold bg-black text-white transition-colors"
                        >
                            CONTACT
                        </a>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default ContNav;
