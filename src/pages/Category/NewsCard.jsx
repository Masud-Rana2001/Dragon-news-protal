import React from "react";
import { Star, Eye, Share2 ,Bookmark} from "lucide-react";
import { Link } from 'react-router';

function NewsCard({ news }) {
  const {
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
    
  } = news;

  

  // তারিখ format
  const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 max-w-md mx-auto my-3">
      {/* Author Info */}
      <div className="flex items-center justify-between p-4  bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="text-sm font-semibold text-gray-800">
              {author.name}
            </h3>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-2">

        <Bookmark className="w-4 h-4 text-gray-500 cursor-pointer" />
        <Share2 className="w-4 h-4 text-gray-500 cursor-pointer" />
        </div>
      </div>

      {/* Title */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-3 leading-snug">
          {title}
        </h2>

        {/* Thumbnail */}
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-48 object-cover rounded-xl mb-3"
        />

        {/* Details */}
        <p className="text-gray-700 text-sm line-clamp-3">
          {details.slice(0, 180)}...
        </p>

        <Link to={`/news-details/${news.id}`} className="text-orange-500 font-semibold text-sm mt-2 hover:underline">
          Read More
        </Link>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-4 border-t border-gray-100 text-sm text-gray-600">
        {/* Rating */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < rating.number ? "text-orange-400 fill-orange-400" : "text-gray-300"
              }`}
            />
          ))}
          <span className="ml-1 font-medium">{rating.number}</span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-1">
          <Eye className="w-4 h-4 text-gray-500" />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;
