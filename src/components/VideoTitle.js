import React from 'react'


const VideoTitle = ({title, overview}) => {
  return (
    <div className=' px-24 absolute text-white bg-gradient-to-r from-black w-screen aspect-video pt-[20%]'>
      <h1 className='text-3xl font-bold'>{title}</h1>
      <p className='p-6 text-lg w-1/4'>{overview}</p>

      <div className=''>
        <button className='bg-white text-black p-4  px-8 text-xl rounded-lg hover:bg-opacity-80'>▶️Play</button>

        <button className='bg-white text-black p-4  px-8 text-xl bg-opacity-50 rounded-lg mx-2'>More Info</button>
      </div>
    </div>
  )
}

export default VideoTitle;