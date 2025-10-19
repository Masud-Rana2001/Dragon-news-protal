import React from 'react'

import { use } from 'react';
import { NavLink } from 'react-router';
import { Suspense } from 'react';

const categoriesPromise  = fetch("/categories.json").then(res=>res.json())
function AllCategories() {
  const categories = use(categoriesPromise);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3 ">All Category</h2>
      <Suspense fallback={<span className="loading loading-spinner text-error"></span>}>

      <div className="flex flex-col">
        {
          categories.map(category => (
            <NavLink
            key={category.id}
            to={`/category/${category.id}`}
            className='btn border-none'
            >{category.name}</NavLink>
          ))
        }
      </div>
        </Suspense>
    </div>
  )
}

export default AllCategories