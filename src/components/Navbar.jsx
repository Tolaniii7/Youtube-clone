import React from 'react'
import {Stack} from '@mui/material'
import {Link} from 'react-router-dom'
import {logo}  from '../utils/constants';
import SearchBar from './SearchBar'

const Navbar = () => 
   (
    <Stack
      direction= 'row'
      alignItems='center' p={2}
      className='bg-black top-0 sticky justify-between'
    > 
      <Link to="/" className='flex items-center'>
        <img src={logo} alt="logo" className='max-sm:w-15' width={100} height={14}/>
      </Link>
      <SearchBar/>
    </Stack>
  )


export default Navbar
