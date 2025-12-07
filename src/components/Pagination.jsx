import React from 'react'

function Pagination({handlePrev, handleNext , pageNo}) {
  return (
    <div className='bg-gray-400 p-4 mt-8 flex justify-center'>
      {/* this below is for left arrow */}
      <div onClick={handlePrev} className='px-8 hover:cursor-pointer'><i class="fa-solid fa-arrow-left"></i></div>
      {/* this below line for number of the page */}
      <div className='font-bold'>{pageNo}</div>
      {/* this  below code right arrow */}
      <div onClick={handleNext} className='px-8 hover:scale-110 duration-300 hover:curser-pointer'><i class="fa-solid fa-arrow-right"></i></div>
    
    </div>
  )
}

export default Pagination