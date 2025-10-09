
import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  console.log(movies);

  // Add null/undefined checks to prevent the error
  if (!movies || movies.length === 0) {
    return (
      <div>
        <h1>{title}</h1>
        <p>No movies available</p>
      </div>
    );
  }

  return (
    <div className="px-6 ">
         <h1 className="md:text-3xl text-lg font-bold py-4 text-white">{title}</h1>
      <div className="flex overflow-x-scroll ">
        <div className="flex">
        {movies.map((movies) => (
          <MovieCard key={movies.id} posterpath={movies.poster_path}/>
        ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;