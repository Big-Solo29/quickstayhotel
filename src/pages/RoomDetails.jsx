import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { assets, facilityIcons, roomCommonData, roomsDummyData } from '../assets/assets';
import StarRating from '../components/StarRating';

const RoomDetails = () => {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const foundRoom = roomsDummyData.find(room => room._id === id);
    if (foundRoom) {
      setRoom(foundRoom);
      setMainImage(foundRoom.images?.[0] || null);
      setCurrentIndex(0);
    }
  }, [id]);

  // Navigation handlers
  const handleNext = () => {
    if (!room?.images) return;
    const newIndex = (currentIndex + 1) % room.images.length;
    setCurrentIndex(newIndex);
    setMainImage(room.images[newIndex]);
  };

  const handlePrev = () => {
    if (!room?.images) return;
    const newIndex = (currentIndex - 1 + room.images.length) % room.images.length;
    setCurrentIndex(newIndex);
    setMainImage(room.images[newIndex]);
  };

  return room && (
    <div className='py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32'>
      {/* ROOM DETAILS */}
      <div className='flex flex-col md:flex-row items-start md:items-center gap-2'>
        <h1 className='text-3xl md:text-4xl font-playfair'>
          {room.hotel.name} <span className='font-inter text-sm'>({room.roomType})</span>
        </h1>
        <p className='text-xs font-inter py-1.5 px-3 text-white bg-orange-500 rounded-full'>
          20% OFF
        </p>
      </div>

      {/* ROOM RATING */}
      <div className='flex items-center gap-1 mt-2'>
        <StarRating />
        <p className='ml-2'>200+ reviews</p>
      </div>

      {/* ROOM ADDRESS */}
      <div className='flex items-center gap-1 text-gray-500 mt-2'>
        <img src={assets.locationIcon} alt="location icon" />
        <span>{room.hotel.address}</span>
      </div>

      {/* ROOM IMAGES */}
      <div className='flex flex-col lg:flex-row mt-6 gap-6'>
        {/* Main Image with navigation */}
        <div className='relative lg:w-1/2 w-full'>
          <img
            src={mainImage}
            alt="Room"
            className='w-full rounded-xl shadow-lg object-cover'
          />

          {/* Prev button */}
          <button
            onClick={handlePrev}
            className='absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-2 rounded-full shadow-md'
          >
            ‹
          </button>

          {/* Next button */}
          <button
            onClick={handleNext}
            className='absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-2 rounded-full shadow-md'
          >
            ›
          </button>
        </div>

        {/* Thumbnails */}
        <div className='grid grid-cols-2 gap-4 lg:w-1/2 w-full'>
          {room.images?.length > 1 &&
            room.images.map((image, index) => (
              <img
                onClick={() => {
                  setMainImage(image);
                  setCurrentIndex(index);
                }}
                key={index}
                src={image}
                alt="Room thumbnail"
                className={`w-full rounded-xl shadow-md object-cover cursor-pointer 
                  ${mainImage === image ? 'outline outline-3 outline-orange-500' : ''}`}
              />
            ))}
        </div>
      </div>
      {/* ROOM HIGHLIGHTS */}
      <div className='flex flex-col md:flex-row md:justify-between mt-10'>
        <div className='flex flex-col'>
            <h1 className='text-3xl md:text-4xl font-playfair'>Experience Luxury Like Never Before</h1>
            <div className='flex flex-wrap items-center mt-3 mb-6  gap-4'>
                {room.amenities.map((item, index)=>(
                    <div key={index} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100'> 
                    <img src={facilityIcons[item]} alt={item} className='w-5 h-5' />
                    <p className='text-xs'>{item}</p>
                    </div>
                ))}
            </div>
        </div>
        {/* ROOM PRICE */}
        <p className='text-2xl font-medium'>${room.pricePerNight}/night</p>
      </div>

 {/* CHECKIN CHECKOUT FORM */}
<form className='flex flex-col md:flex-row items-start md:items-center justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-6 rounded-md mx-auto mt-16 max-w-6xl'>
  <div className='flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500'>

    {/* Check In */}
    <div className='flex flex-col'>
      <label htmlFor='checkInDate'>Check In</label>
      <input 
        type="date" 
        id="checkInDate" 
        className='w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none' 
        required 
      />
    </div>

    {/* Check Out */}
     <div className='w-px h-12 bg-gray-300/70 max-md:hidden'></div>
    <div className='flex flex-col'>
      <label htmlFor='checkOutDate'>Check Out</label>
      <input 
        type="date" 
        id="checkOutDate" 
        className='w-full rounded border border-gray-300 px-3 py-2 mt-1.5 outline-none' 
        required 
      />
    </div>

    {/* Guests */}
    <div className='w-px h-12 bg-gray-300/70 max-md:hidden'></div>
    <div className='flex flex-col'>
      <label htmlFor='guests'>Guests</label>
      <input 
        type="number" 
        id="guests" 
        placeholder='0' 
        min="1" 
        className='w-20 rounded border border-gray-300 px-3 py-2 mt-1.5 mb-6 outline-none'  
        required 
      />
    </div>
  </div>

  {/* Submit Button */}
  <button 
    type='submit' 
    className='bg-blue-700 hover:bg-blue-800 active:scale-95 transition-all text-white rounded-md w-full py-2 text-lg cursor-pointer md:w-auto md:px-6 md:py-4 md:text-base'
  >
    Check Availability
  </button>
</form>

{/* COMMON SPECIFICATIONS */}
<div className='mt-20 space-y-4'>
    {roomCommonData.map((spec, index)=>(
        <div key={index} className='flex items-start gap-2'>
            <img src={spec.icon} about='alt={`${spec.title}-icon`}' className='w-6.5'/> 
            <div>
                <p className='text-base'>{spec.title}</p>
                <p className='text-base'>{spec.description}</p>
            </div>
        </div>
    ))}
</div>

<div>
    <p className='max-w-3xl border-y border-gray-300 my-14 py-10 text-gray-500  text-justify'>Guests will be allocated on the ground floor according to availability. You get a comfortable Two bedroom apartment has a true city feeling. The price quoted is for two guest slot please mark the number of guests to get the exact price for groups. The Guests will be allocated ground floor according to availability. You get the comfortable two bedroom apartment that has a true city feeling.

    </p>
</div>

{/* HOSTED BY */}
<div className='flex flex-col items-start gap-4'>
    <div className='flex gap-4'>
        <img src={room.hotel.owner.image} alt="Host" className='h-14 w-14 md:h-18 md:w-18 rounded-full' />
        <div>
            <p>Hosted by {room.hotel.name}</p>
            <div className='flex items-center mt-1'>
                <StarRating/>
                <p className='ml-2'>200+ reviews</p>
            </div>
        </div>
    </div>
    <button className='px-6 py-2.5 mt-4 rounded text-white bg-blue-700 hover:bg-blue-800 transition-all cursor-pointer'>Contact Now</button>
</div>



      
    </div>
  );
};

export default RoomDetails;
