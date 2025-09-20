import Header from './header';
 import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import MainContainer from './MainContainer';
import SecondaryContainer from './SecondaryContainer';

const Browse = () => {
   useNowPlayingMovies();
  return (
    <div>
      <Header/>
      <MainContainer/>
      <SecondaryContainer/>
      {/* {
           MainConatiner
            -videoBackground
            -videoTitle
           SecondaryContainer
             -Movieslist * n
             -cards * n   

      } */}
      
      </div>
  )
}

export default Browse