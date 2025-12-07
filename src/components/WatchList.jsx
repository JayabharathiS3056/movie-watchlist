import React, { useEffect, useState } from "react";

function WatchList({ watchList, setWatchList,handleRemoveFromWatchList }) {
  //for search query
  const [search, setSearch] = useState("");

  //State for Genre like action or series
  const [genreList, setGenreList] = useState(["All Genres"]);

  //State to maintain current Genres
  const [currentGenre, setCurrentGenre] = useState("All Genres");

  let handleSearch = (e) => {
    setSearch(e.target.value);
  };

  //handle filter is used to change the color of button by state
  let handleFilter = (genre) => {
    setCurrentGenre(genre);
  };

  //This below function is not necessary bcoz we don't have ratings in our API
  //Using sorting method for Ratings
  let sortIncreasing = () => {
    let sortedIncreasing = watchList.sort((movieA, movieB) => {
      return 10 - 1;
      // movieA.imdbID - movieB.imdbID
    });

    setWatchList({ ...sortedIncreasing });
  };

  let sortDecreasing = () => {
    let sortedDecreasing = watchList.sort((movieA, movieB) => {
      return 10 - 2;
      //movieB.imdbID - movieA.imdbID
    });
    setWatchList({ ...sortedDecreasing });
  };

  //for genre list
  useEffect(() => {
    let temp = watchList.map((movieObj) => {
      return movieObj.Type;
    });
    
    //Use set method in Array to don't repeat the genres
    temp = new Set(temp)
    setGenreList(["All Genres", ...temp]);
    console.log(temp);
  }, [watchList]);

  return (
    //my-margin
    <>
      <div className="flex justify-center flex-wrap m-4 gap-4">
        {genreList.map((genre) => {
          return (
            <div
              onClick={() => handleFilter(genre)}
              className={ currentGenre ==genre ? "flex justify-center items-center h-[3rem] w-[9rem] bg-black rounded-xl curser-pointer text-yellow-500 font-bold" : "flex justify-center items-center h-[3rem] w-[9rem] bg-gray-400/50 rounded-xl text-white font-bold" }
            >
              {genre}
            </div>
          );
        })}
      </div>


      <div className="flex justify-center my-4">
        <input
          onChange={handleSearch}
          value={search}
          type="text"
          className="h-[3rem] w-[18rem] bg-gray-200 outline-none px-4"
          placeholder=" Search Movies"
        />
      </div>

      {/* table div */}

      <div className="overflow-hidden rounded-lg border border-gray-200 m-8">
        {/* w-full = width full */}
        <table className="w-full text-gray-500 text-center">
          {/* b-2 = gives 3D effect */}
          <thead className="border-b-2">
            <tr>
              <th>Name</th>
              <th className="flex justify-center">
                <div onClick={sortIncreasing} className="p-2">
                  <i class="fa-solid fa-arrow-up"></i>
                </div>
                <div className="p-2">Ratings</div>
                <div onClick={sortDecreasing} className="p-2">
                  <i class="fa-solid fa-arrow-down"></i>
                </div>
              </th>
              <th>Year</th>
              <th>Type</th>
            </tr>
          </thead>

          <tbody>
            {/* javascript code through "watchList" we adding movies to watchList*/}
            {watchList.filter((movieObj)=>{
              if(currentGenre == 'All Genres'){
                return true
              }else{
                return movieObj.Type ==currentGenre
              }
            })
              .filter((movieObj) => {
                //writing code for,search bar,using filter method
                return movieObj.Title.toLowerCase().includes(
                  search.toLocaleLowerCase()
                );
              })
              .map((movieObj) => {
                return (
                  <tr className="border-b-2">
                    <td className="flex items-center px-6 py-4">
                      {/* inside this row give both poster and its name */}
                      <img
                        className="h-[6rem] w-[7rem]"
                        src={`${movieObj.Poster}`}
                      />
                      <div className="mx-10">{movieObj.Title}</div>
                    </td>

                    <td>8.7</td>
                    <td>{movieObj.Year}</td>
                    <td>{movieObj.Type}</td>

                    <td onClick={()=>handleRemoveFromWatchList(movieObj)} className="text-red-800">
                      Delete
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default WatchList;

