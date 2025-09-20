import {createSlice} from "@reduxjs/toolkit";
import reducer from "./userSlice";

const moviesSlice = createSlice({
     name: "movies",
     initialState: {
        nowPlayingMovies: null,
     },
     reducers:{
        addNowPlayingMovies : (state, action)=>{
            state.nowPlayingMovies = action.payload;
        },
        addTrailerVideo: (state, action)=>{
           state.trailerVideo = action.payload;
        }
      
     }
});

export const {addNowPlayingMovies, addTrailerVideo} = moviesSlice.actions;
export default moviesSlice.reducer;