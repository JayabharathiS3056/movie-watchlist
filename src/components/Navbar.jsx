import React from 'react'
//importing our image as the name "Logo"
import Logo from '../Movie1.png'
//import  link from 'react-router-dom
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='bg-yellow-500 flex border space-x-8 items-center pl-3 py-4'>
     
<img className='w-[60px]' src={Logo} alt=''/>
<Link to='/' className=' text-2xl font-bold'>Movies</Link>
<Link to='/watchlist' className=' text-2xl font-bold'>WatchList</Link>

    </div>
  )
}

export default Navbar