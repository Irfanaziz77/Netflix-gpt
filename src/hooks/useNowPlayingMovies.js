



import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constant";
import { addNowPlayingMovie } from "../utils/moviesSlice";
import { useEffect } from "react";

const useNowPlayingMovies = () => {
  // Hook logic to fetch and return now playing movies
  const dispatch = useDispatch();

  const nowPlayingMovie = useSelector((store) => store.movies.nowPlayingMovie);

  const getNowPlayingMovie = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing?page=1",
      API_OPTIONS
    );
    const json = await data.json();
    
    dispatch(addNowPlayingMovie(json.results));
  };

  useEffect(() => {
    !nowPlayingMovie && getNowPlayingMovie();
  }, []);

  return nowPlayingMovie;
};

export default useNowPlayingMovies;


