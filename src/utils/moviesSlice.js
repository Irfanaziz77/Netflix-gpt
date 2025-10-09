import { createSlice } from "@reduxjs/toolkit";

const movieSlices = createSlice({
  name: "movies",
  initialState: {
    nowPlayingMovie: null,
    nowPopularMovie: null,
    nowTrendingMovie: null,
    nowUpcomingMovie: null,
    nowTopRatedMovie: null,
    trailerVideo: null,
  },
  reducers: {
    addNowPlayingMovie: (state, action) => {
      state.nowPlayingMovie = action.payload;
    },
    addNowPopularMovie: (state, action) => {
      state.nowPopularMovie = action.payload;
    },
    addNowTrendingMovie: (state, action) => {
      state.nowTrendingMovie = action.payload;
    },
    addNowUpcomingMovie: (state, action) => {
      state.nowUpcomingMovie = action.payload;
    },
    addNowTopRatedMovie: (state, action) => {
      state.nowTopRatedMovie = action.payload;
    },
    addTrailerVideo: (state, action) => {
      state.trailerVideo = action.payload;
    },
  },
});

export const {
  addNowPlayingMovie,
  addNowPopularMovie,
  addNowTrendingMovie,
  addNowUpcomingMovie,
  addNowTopRatedMovie,
  addTrailerVideo,
} = movieSlices.actions;

export default movieSlices.reducer;
