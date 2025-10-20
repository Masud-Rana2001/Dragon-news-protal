import React from "react";
import { FaEye, FaStar } from "react-icons/fa";
import { Link } from 'react-router';

const NewsDetailsCard = ({ news }) => {
  const {
    title,
    rating,
    total_view,
    author,
    image_url,
    details,
    
  } = news;
  

  const formattedDate = new Date(author?.published_date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl overflow-hidden border border-gray-200">
      {/* Image */}
      <img
        src={image_url}
        alt={title}
        className="w-full h-64 object-cover"
      />

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-800 leading-snug">
          {title}
        </h2>

        {/* Author Info */}
        <div className="flex items-center gap-3 mt-2">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover border"
          />
          <div>
            <p className="text-sm font-medium text-gray-800">{author?.name}</p>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>

        {/* Details */}
        <p className="text-gray-700 text-justify leading-relaxed">
          {details}
        </p>



        {/* Footer */}
        <div className="flex justify-between items-center border-t pt-3 mt-3 text-gray-600 text-sm">
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-500" />
            <span>{rating?.number} / 5 ({rating?.badge})</span>
          </div>
          <div className="flex items-center gap-1">
            <FaEye />
            <span>{total_view} views</span>
          </div>
        </div>

        <div>
          <Link to={`/category/${news.category_id}`} className='btn btn-secondary'> ⬅ All news in this Category</Link>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailsCard;
