

import React from "react";
import { API_OPTIONS } from "../utils/constant";
import { addNowTrendingMovie } from "../utils/moviesSlice";
import { useDispatch } from "react-redux";
import { useEffect } from "react";


const useNowTrendingMovies = () => {
  const dispatch = useDispatch();
  const getNowTrendingMovie = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/trending/all/day?language=en-US",
      API_OPTIONS
    );
    const json = await data.json();
    dispatch(addNowTrendingMovie(json.results));
  };

  useEffect(() => {
    getNowTrendingMovie();
  }, []);
};

export default useNowTrendingMovies;
