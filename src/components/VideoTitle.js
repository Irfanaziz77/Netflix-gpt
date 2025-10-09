import React from 'react'


const VideoTitle = ({ title, overview }) => {
  return (
    <div className=' md:px-24 absolute text-white bg-gradient-to-r from-black w-screen aspect-video pt-[13%] px-12'>
      <h1 className='text-2xl md:text-3xl font-bold pl-15'>{title}</h1>
      
      <p className='hidden md:inline-block p-6 text-lg w-1/4 pt-1'>{overview}</p>

      <div className='my-4 md:m-0'>
        <button className='bg-white text-black py-1 md:py-4 px-3 md:px-12 text-xl rounded-lg hover:bg-opacity-80'>▶️Play</button>

        <button className='bg-white text-black p-4  px-8 text-xl bg-opacity-50 rounded-lg mx-2 hidden md:inline-block'>More Info</button>
      </div>
    </div>
  )
}

 
export default VideoTitle;