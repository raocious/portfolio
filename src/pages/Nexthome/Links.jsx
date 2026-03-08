import facebook from '../../assets/facebook.png';
import github from '../../assets/github.png';
import instagram from '../../assets/instagram.png';
import linkedin from '../../assets/linkedin.png';


const Links = () => {
    return (
        <>
            <div className='flex gap-4 items-center w-1/2 m-auto justify-center'>
                <a href="https://www.facebook.com/profile.php?id=100081342163739" target="_blank"><img src={facebook} alt="Facebook" className="h-[7vw] w-auto" /></a>
                <a href="https://www.linkedin.com/in/raoayyan-webdev/" target="_blank"><img src={linkedin} alt="LinkedIn" className="h-[7vw] w-auto" /></a>
                <a href="https://www.instagram.com/raocious/" target="_blank"><img src={instagram} alt="Instagram" className="h-[3.5vw] w-auto" /></a>
                <a href="https://github.com/raocious" target="_blank"><img src={github} alt="GitHub" className="h-[3.5vw] w-auto" /></a>
            </div>
            <div className='h-1 w-1/2 bg-gray-400 rounded-full m-auto my-8'></div>
        </>
    )
}

export default Links
