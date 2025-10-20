import React from 'react'
import MyContainer from './../components/MyContainer';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';


function Authlayout() {
  return (
    <MyContainer className='min-h-screen bg-gradient-to-br from-pink-100 via-white to-pink-50'>
      <Navbar />
      <main>
        <Outlet/>
      </main>
   </MyContainer>
  )
}

export default Authlayout