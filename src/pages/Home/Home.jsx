import Bottomhero from "./Bottomhero"
import Header from "./Header"
import Hero from "./Hero"

const Home = () => {

  return (
    <div className="bg-white lg:h-screen h-atuo p-5 "  id="home">
      <div className="bg-[url(https://images.unsplash.com/photo-1690983320828-c01b88baacb0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870)] w-full lg:h-full h-auto rounded-4xl lg:px-20 sm:px-10 px-4 relative" id="main">
        <Header />
        <Hero />
        <Bottomhero />
      </div>
    </div>
  )
}

export default Home
