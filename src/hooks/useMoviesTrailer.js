import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constant";
import { addTrailerVideo } from "../utils/moviesSlice";
import { useEffect } from "react";

const useMoviesTrailer = (movieId)=>{
     const dispatch = useDispatch();
        //fetch trailer video
         const getMovieVideo = async ()=>{
             const data = await fetch("https://api.themoviedb.org/3/movie/" + movieId + "/videos?language=en-US", API_OPTIONS);

             const json = await data.json();
             // console.log(json);

             if (!json.results || !Array.isArray(json.results)) {
                 console.error("No results found for movie videos");
                 return;
             }

             const filterData = json.results.filter(video => video.type === "Trailer");
             const trailer = filterData.length? filterData[0] : json.results[0];

             console.log(trailer);
             // setTrailerId(trailer.key);
             dispatch(addTrailerVideo(trailer));
         };
         useEffect(()=>{
              getMovieVideo();
              
         },[movieId]);
}
export default useMoviesTrailer;