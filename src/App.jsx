import React, { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Movies from "./components/Movies";
import WatchList from "./components/WatchList";
import Banner from "./components/Banner";
//importing react router DOM
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  //creating state for watchlist,when we add a movie means this state will get & store that
  let [watchList, setWatchList] = useState([]);
  //a function should invoked for adding a movie from movie list to watchlist

  let handleAddtoWatchList = (movieObj) => {
    //I'm taking a whole moviecard
    let newWatchList = [...watchList, movieObj];

    localStorage.setItem("moviesApp", JSON.stringify(newWatchList));
    //using spread operator , we adding a new movie to already exist movie
    setWatchList(newWatchList);
    console.log(newWatchList); //now i have to pass this as props to my movie card
  };

  //This function to remove added movie in watch List
  let handleRemoveFromWatchList = (movieObj) => {
    let filteredWatchList = watchList.filter((movie) => {
      return movie.imdbID != movieObj.imdbID;
    });

    //To make delte the movies from local storage also

    setWatchList(filteredWatchList);
    localStorage.setItem('moviesApp' , JSON.stringify(filteredWatchList))
    console.log(filteredWatchList);
  };


  useEffect(() => {
    let moviesFromLocalStorage = localStorage.getItem("moviesApp");
    if (!moviesFromLocalStorage) {
      return;
    }
    // we parsing the stringified JSON
    setWatchList(JSON.parse(moviesFromLocalStorage)); //there is any issue occur in future,but don't consider that
  }, []);

  return (
    <>
    

      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner />{" "}
                <Movies
                  watchList={watchList}
                  handleAddtoWatchList={handleAddtoWatchList}
                  handleRemoveFromWatchList={handleRemoveFromWatchList}
                />
              </>
            }
          />
          {/* Also set path to watchlist */}
          <Route
            path="/watchlist"
            element={
              <WatchList watchList={watchList} setWatchList={setWatchList} handleRemoveFromWatchList={handleRemoveFromWatchList}/>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;


