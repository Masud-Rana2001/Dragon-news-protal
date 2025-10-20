import { useState, useEffect } from 'react';

import Header from '../components/Header'
import MyContainer from '../components/MyContainer'
import LatestNew from '../components/LatestNew'
import Navbar from '../components/Navbar'
import AllCategories from '../components/AllCategories'

import RightAside from '../components/RightAside/RightAside'
import NewsDetailsCard from './NewsDetailsCard'
import { useLoaderData ,useParams} from 'react-router';


function NewsDetails() {
  const [news, setNews] = useState({});
  const allNews = useLoaderData();
  const {id} = useParams();

  useEffect(() => {
    const singleNews = allNews.find(n => n.id === id);
    setNews(singleNews)
  },[allNews,id])

  return (
    <MyContainer >
      <Header />
      <LatestNew />
      <Navbar />
       <main className="grid grid-cols-12 my-10 gap-5">
        <section className="col-span-9 ">
          <NewsDetailsCard news={ news} />
        </section>
        <aside className='col-span-3 sticky top-0 h-fit'>
          <RightAside/>
        </aside>

      </main>
    </MyContainer>
  )
}

export default NewsDetails