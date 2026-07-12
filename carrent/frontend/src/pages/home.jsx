import Banner from "../components/banner"
import Testimonial from "../components/testimonial"
import FeaturedSection from "../components/FeaturedSection"
import Hero from "../components/hero"
import Newsletter from "../components/newsletter"
const Home=()=>{
    return(
        <>
        <Hero/>
        <FeaturedSection/>
        <Banner/>
        <Testimonial/>
        <Newsletter/>
        </>
    )
}
export default Home