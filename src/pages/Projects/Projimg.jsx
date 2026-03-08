
const Projimg = ({ img1, img2 }) => {
    return (
        <>
            <div className="w-1/2 h-full hover:rounded-4xl overflow-hidden transition-all relative group">
                <img className="w-full h-full object-cover" src={img1} alt="" />
                <div className="absolute top-0 left-0 w-full h-full bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                    <a href="" target="_blank"><h1 className="uppercase font-[font1] border-2 rounded-full text-[3.5vw] px-2 text-white border-white pt-2 hover:border-yellow-200 hover:text-yellow-200">View Project</h1></a>
                </div>
            </div>

            <div className="w-1/2 h-full hover:rounded-4xl overflow-hidden transition-all relative group">
                <img className="w-full h-full object-cover" src={img2} alt="" />
                <div className="absolute top-0 left-0 w-full h-full bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                    <a href="" target="_blank"><h1 className="uppercase font-[font1] border-2 rounded-full text-[3.5vw] px-2 text-white border-white pt-2 hover:border-yellow-200 hover:text-yellow-200">View Project</h1></a>
                </div>
            </div>
        </>
    )
}

export default Projimg
