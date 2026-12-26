import React from 'react'
import StatsCard from './StatsCard';
import { statsData } from '../constant/dummyData';


const stats = () => {
  return (
    <div className=' py-10 md:px-20 px-7 bg-zinc-200 text-white'>
        <div className='flex justify-evenly items-stretch justify-items-stretch gap-4 flex-wrap'>
          {statsData.map((elem,index)=>{
            return <StatsCard key={index} data={elem}/>
          })}
        </div>
    </div>
  )
}

export default stats