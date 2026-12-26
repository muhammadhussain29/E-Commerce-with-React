import React from 'react'
import WhyUsCard from './WhyUsCard'
import { whyUsData } from '../constant/dummyData'

const WhyUs = () => {
    return (
        <div className='md:mx-20 mx-7 mt-20 text-white'>
            <h2 className='text-5xl text-orange-500 capitalize font-bold text-center '>Why Chose Us</h2>
            <div className="w-40 py-0.5 mt-3 rounded-full mx-auto bg-orange-500"></div>
            <div className="flex justify-evenly justify-items-stretch items-stretch flex-wrap my-14">
                {whyUsData.map((elem, index) => {
                    return <WhyUsCard key={index} data={elem} />
                })}
            </div>
        </div>
    )
}

export default WhyUs