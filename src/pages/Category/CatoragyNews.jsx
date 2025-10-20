
import { useParams } from 'react-router';
import { useEffect,useState } from 'react';
import { useLoaderData } from 'react-router';
import NewsCard from './NewsCard';

function CatoragyNews() {
  const [categoryNews, setCategoryNews] = useState([]);
  let { id } = useParams();
  id=Number(id)
  const  allNews  = useLoaderData();
  useEffect(() => {
    if (id === 0) {
      
      setCategoryNews(allNews);
      
    } else if (id===1) {
      
     const fiteredData =  allNews?.filter(news => news.others.
       is_today_pick === true);
      setCategoryNews(fiteredData);
      
    } else {
      
      const filteredData = allNews?.filter(news => news.category_id === id);
      setCategoryNews(filteredData);
      
    }
  },[id,allNews])
  return (
    <div>
      <h2 className="text-xl font-semibold">Dragon News Home</h2>
      
      <div>
        {
          categoryNews.map(news => (<NewsCard key={news.id} news={ news} />))
        }
        </div>
    </div>
  )
}

export default CatoragyNews