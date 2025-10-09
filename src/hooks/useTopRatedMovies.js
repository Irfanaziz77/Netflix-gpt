
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constant";
import { addNowTopRatedMovie } from "../utils/moviesSlice";
import { useEffect } from "react";

const useTopRatedMovies = () => {
  const dispatch = useDispatch();

  // const topRatedMovies = useSelector((store) => store.movies.topRatedMovies);

  const getNowTopRatedMovie = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/top_rated?page=1",
      API_OPTIONS
    );

    const json = await data.json();
    dispatch(addNowTopRatedMovie(json.results));
  };

  useEffect(() => {
     getNowTopRatedMovie();
  }, []);

  
};

export default useTopRatedMovies;
