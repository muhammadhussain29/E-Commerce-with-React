import React from 'react'
import Hero from '../Components/Hero'
import Stats from '../Components/Stats'
import WhyUs from '../Components/WhyUs'
import Products from '../Components/Products'
import Testimonal from '../Components/Testimonal'
import BlogsSection from '../Components/BlogsSection'
import FAQ from '../Components/FAQ'
import { faqs, blogs } from '../constant/dummyData'


const Home = () => {
  return (
    <>
    <Hero/>
    <WhyUs/>
    <Stats/>
    <Products/>
    <BlogsSection heading={"Stay In Style"} subheading={"Discover Fashion Stories, Tips, and Trends."} blogs={blogs.slice(0,3)}/>
    <Testimonal/>
    <FAQ heading={"Frequently Asked, Expertly Answered"} subheading={"Everything You Need to Know About FashionVista"} faqs={faqs} />
    </>
  )
}

export default Home