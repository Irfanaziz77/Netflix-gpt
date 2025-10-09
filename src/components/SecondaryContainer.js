
import React from "react";
import MovieList from "./MovieList";
import { useSelector } from "react-redux";

const SecondarContainer = () => {
  const movies = useSelector((store) => store.movies);
  return (
    <div className="bg-black">
      <div className="mt-0 md:-mt-72 md:pl-6 pl-4 relative z-20 ">
        <MovieList title={"Now Playing"} movies={movies.nowPlayingMovie} />
        <MovieList title={"Trending Movies "} movies={movies.nowTrendingMovie} />
        <MovieList title={"Popular "} movies={movies.nowPopularMovie} />
        <MovieList title={"Upcoming Movie "} movies={movies.nowUpcomingMovie} />
        <MovieList title={"Top Rated Movies "} movies={movies.nowTopRatedMovie} />

      </div>
    </div>
  );
};

export default SecondarContainer;