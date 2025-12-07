import React from "react";
import WatchList from "./WatchList";

function MovieCard({
  movieObj,
  poster,
  title,
  handleAddtoWatchList,
  handleRemoveFromWatchList,
  watchList,
}) {
  function doesContain(movieObj) {
    for (let i = 0; i < watchList.length; i++) {

      if (watchList[i].imdbID == movieObj.imdbID) {
        return true;
      }
    }
    return false;
  }

  return (
    <div
      className="h-[40vh] w-[200px] bg-center bg-cover rounded-xl hover:scale-110 duration-300 hover:curser-pointer flex flex-col justify-between items-end "
      style={{ backgroundImage: `url(${poster})` }}
    >

      {doesContain(movieObj) ? (
        <div
          onClick={() => {
            handleRemoveFromWatchList(movieObj);
          }}
          className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60"
        >
          &#10060;
        </div>
      ) : (
        <div
          onClick={() => {
            handleAddtoWatchList(movieObj);
          }}
          className="m-4 flex justify-center h-8 w-8 items-center rounded-lg bg-gray-900/60"
        >
          &#128525;
        </div>
      )}

      <div className="text-white text-xl w-full p-2 text-center bg-gray-900/60">
        {title}
      </div>
    </div>
  );
}

export default MovieCard;

