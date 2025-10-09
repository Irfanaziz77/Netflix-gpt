import React from 'react'
import GptSearchBar from './GptSearchBar'
import GptMovieSuggestionss from './GptMovieSuggestions'
import { Background } from '../utils/constant'

const GptSearch = () => {
  return (
    <>
    <div>
       <div className='fixed -z-10'>
            <img
                className="h-screen w-screen object-cover"
                alt="background-img"
                src={Background}
              />
            </div>
        <GptSearchBar/>
        <GptMovieSuggestionss/>
    </div>
    </>
  )
}

export default GptSearch