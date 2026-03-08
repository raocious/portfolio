import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import Projimg from "./Projimg"
import ProjNav from "./ProjNav"


const Projects = () => {
  let projImages = [
    {
      img1: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7WaQocwhOSMnB2nuUdv1vknzcuph6zPYYWw&s",
      img2: "https://bootstrapmade.com/content/templatefiles/Green/Green-bootstrap-website-template.webp"
    },
    {
      img1: "https://i0.wp.com/htmlcodex.com/wp-content/uploads/2023/06/it-solutions-website-template.jpg?fit=740%2C463&ssl=1",
      img2: "https://i0.wp.com/htmlcodex.com/wp-content/uploads/2021/06/organic-farm-website-template.jpg?fit=740%2C463&ssl=1"
    }
  ]

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.from('.projects', {
      height: '100px',
      stagger: {
        amount: 0.3
      },
      scrollTrigger: {
        trigger: '.main',
        // markers: true,
        start: 'top 90%',
        end: 'top -165%',
        scrub: true
      }
    })
  })

  return (
    <div className="w-full overflow-hidden pt-10 p-4" id="projects">
      <ProjNav />
      <div className="heading">
        <h1 className="font-[font2] uppercase text-[8vw]">Projects</h1>
      </div>

      <div className="mt-4 main">
        {
          projImages.map(function (elem, ind) {
            return <div className="projects lg:w-full lg:h-[450px] h-full flex gap-2 lg:gap-3 mt-3">
              <Projimg img1={elem.img1} img2={elem.img2} key={ind} />
            </div>
          })
        }
      </div>
      <div className='h-1 w-1/2 bg-gray-400 rounded-full m-auto my-8'></div>

    </div>

  )
}

export default Projects