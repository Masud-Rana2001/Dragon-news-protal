import React from 'react'
import Header from '../components/Header'
import MyContainer from '../components/MyContainer'
import LatestNew from '../components/LatestNew'
import Navbar from '../components/Navbar'
import AllCategories from '../components/AllCategories'
import { Outlet } from 'react-router';
import RightAside from '../components/RightAside/RightAside'

function HomeLayout() {
  return (
    <MyContainer>
      <Header />
      <LatestNew />
      <Navbar />
       <main className="grid grid-cols-12 my-10 gap-5">
        <aside className='col-span-3 sticky top-0 h-fit'>
          <AllCategories/>
        </aside>
        <section className="col-span-6 ">
         <Outlet/> 
        </section>
        <aside className='col-span-3 sticky top-0 h-fit'>
          <RightAside/>
        </aside>

      </main>
    </MyContainer>
  )
}

export default HomeLayout