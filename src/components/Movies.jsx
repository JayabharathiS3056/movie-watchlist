import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import axios from "axios";
import Pagination from "./Pagination";

function Movies({
  handleAddtoWatchList,
  handleRemoveFromWatchList,
  watchList,
}) {
  const [movies, setMovies] = useState([]); //here , we define a empty array but this array going to render our page byt setMovies instead of console.log

  // state for pageno
  const [pageNo, setPageNo] = useState(1);

  const handlePrev = () => {
    if (pageNo === 1) {
      setPageNo(pageNo);
    } else {
      setPageNo(pageNo - 1);
    }
  };

  const handleNext = () => {
    setPageNo(pageNo + 1);
  };

  //fetching our api by axios library
  //here axios.get() is a promisary function ,so it need a then() method
  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?s=Animals&page=${pageNo}&apikey=f6dbcc08`)
      .then(function (res) {
        setMovies(res.data.Search); //give here correctly in video they are writing code for tmdb but here we writing code for omdb.
      });
  }, [pageNo]); //again the current page of pageNo is rendered //giving dependency array to executing once
  return (
    <div className="p-5">
      <div className="text-2xl m-5 font-bold text-center">Trending Movies</div>
      <div className="flex flex-row flex-wrap justify-around gap-20">
        {movies.map((movieObj) => {
          //passing props to moviecard , below imdbID is valid
          return (
            <MovieCard
              key={movieObj.imdbID}
              movieObj={movieObj}
              poster={movieObj.Poster}
              title={movieObj.Title}
              handleAddtoWatchList={handleAddtoWatchList}
              handleRemoveFromWatchList={handleRemoveFromWatchList}
              watchList={watchList}
            />
          );
        })}
      </div>
      <Pagination
        pageNo={pageNo}
        handleNext={handleNext}
        handlePrev={handlePrev}
      />
    </div>
  );
}

export default Movies;
