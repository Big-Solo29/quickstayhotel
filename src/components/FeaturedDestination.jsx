import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'


const FeaturedDestination = () => {

    const navigate = useNavigate()
  return (


       <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>

        <Title title={'Featured Destination'} subTitle={'Discover our handpiced selectionof exceptional  properties around the world, offering unparalleled luxury and unforgettable experiences.'} />

  <div className='flex flex-wrap flex-row justify-center gap-6 mt-20 w-full'>
    {roomsDummyData.slice(0, 4).map((room, index) => (
      <div key={room._id} className='sm:w-[45%] md:w-[30%] lg:w-[22%]'>
        <HotelCard room={room} index={index} />
      </div>
    ))}
  </div>
  <button onClick={()=>{navigate('/rooms'); scrollTo(0,0)}} className='my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-black hover:text-white transition-all cursor-pointer'>
    View All Destinations
  </button>
</div>


    //     <div className='flex flex-wrap justify-center gap-6 mt-20 w-full'>
    // {roomsDummyData.slice(0,4).map((room, index) => (
    //     <div key={room._id} className="w-full sm:w-[45%] md:w-[30%] lg:w-[22%]">
    //         <HotelCard room={room} index={index} />
    //     </div>
    // ))}
    //     </div>
  
  )
}

export default FeaturedDestination