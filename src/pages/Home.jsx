import Hero from '../components/home/Hero'
import Stats from '../components/home/Stats'
import WhyUs from '../components/home/WhyUs'
import Products from '../components/home/Products'
import Testimonials from '../components/home/Testimonials'
import BlogsSection from '../components/home/BlogsSection'
import FAQ from '../components/home/FAQ'
import { faqs, blogs } from '../data/content'


const Home = ({ addToCart }) => {
  return (
    <>
    <Hero/>
    <WhyUs/>
    <Stats/>
    <Products addToCart={addToCart}/>
    <BlogsSection heading={"Stay In Style"} subheading={"Discover Fashion Stories, Tips, and Trends."} blogs={blogs.slice(0,3)}/>
    <Testimonials/>
    <FAQ heading={"Frequently Asked, Expertly Answered"} subheading={"Everything You Need to Know About FashionVista"} faqs={faqs} />
    </>
  )
}

export default Home
