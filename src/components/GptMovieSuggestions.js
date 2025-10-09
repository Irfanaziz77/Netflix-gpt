import React from 'react'
import { useSelector } from 'react-redux';
import MovieList from "./MovieList"

const GptMovieSuggestions = () => {
  const {movieName, movieResult} = useSelector(store => store.gpt);
  
  
  if(!movieName) return null;

  return (
    <div className='p-4 m-4 bg-black text-white bg-opacity-90'>
      {movieName.map((movieName, index) => (
         <MovieList key={movieName} 
         title={movieName}
          movies ={movieResult[index]}
          /> 
          ))}

      
    </div>
  )
}

export default GptMovieSuggestions;