import React, { useRef } from 'react'
import lang from '../utils/languageConstant';
import { useDispatch, useSelector } from 'react-redux';
import GoogleGenAIS from '../utils/Openai';
import { API_OPTIONS } from '../utils/constant';
import {addGptMovieResult} from '../utils/gptSlice'


const GptSearchBar = () => {
 const dispatch = useDispatch();
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);

     const searchMovieTMDB = async (movie)=>{
      const data = await fetch("https://api.themoviedb.org/3/search/movie?query=" + movie + "&include_adult=false&language=en-US&page=1", API_OPTIONS);

      const json = await data.json();
      return json.results;
     };


const handleGptSearchClick = async () => {
    const gptQuery = "Act as a Movie Recommendation system and some movies for the query : " + searchText.current.value + ". only give me names of 5 movies, comma seperated like the example result give ahead. Example Result : Gadar, Sholay, Don, Golmaal, Koi mil Gaya";

    try {
      const result = await GoogleGenAIS.models.generateContent({
      
        model: "gemini-2.5-flash",
        contents: gptQuery,
      });
      // console.log(result.text.split(","));
      const gptMovies = result.text.split(",");

      const promiseArray = gptMovies.map((movie)=> searchMovieTMDB(movie));

      const tmdbResults = await Promise.all(promiseArray);

      console.log(tmdbResults);
       
      dispatch(addGptMovieResult({movieName: gptMovies, movieResult: tmdbResults}));
      
    } catch (error) {
      console.error("Error generating content:", error);
    }
    
  };
 
  

  return (
    <div className='pt-[35%] md:pt-[10%] flex justify-center'>

        <form className='md:w-1/2 w-full bg-black grid grid-cols-12' onSubmit={(e)=> e.preventDefault()}>

         <input ref={searchText} type='text' placeholder={lang[langKey].gptSearchPlaceholder}
         className='p-4 m-4 col-span-9'></input>

         <button onClick={handleGptSearchClick} className='py-2 px-4 bg-red-700 text-white rounded-lg col-span-3 m-4'>{lang[langKey].search}</button>

        </form>

    </div>
  )
}

export default GptSearchBar;





