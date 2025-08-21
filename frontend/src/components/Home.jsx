import React, { useEffect, useState } from 'react'
import { Funnel, Search, ChevronLeft, ChevronRight   } from 'lucide-react';
import axios from 'axios';

const Home = () => {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [data, setData] = useState([])
 
  useEffect(() => {
    const fetchData = async() => {
        const response = await axios.get(`https://recipeapp-ezwz.onrender.com/api/recipes/?page=${page}&limit=${limit}`)
        setData(response.data.data)
    }
    fetchData()
  }, [])
  
  const handlePaginationLeft = () => {
      if (page > 1){
        setPage(prevState => prevState - 1)
      }
  }
      
      const handlePaginationRight = () => {
        setPage(prevState => prevState + 1)         
      }
  
  return (
    <div className='w-[92%] md:w-[85%] flex flex-col gap-5 mx-auto p-8'>
        <div className="">
        <h2 className="text-xl md:text-2xl text-black font-medium">Recipe Collection</h2>
        <p className="text-md md:text-lg text-black">Browse through our curated collection of recipes from around the world. 
            Use filters to find exactly what you're looking for, and click on any recipe to see detailed information.</p>
        </div>

        <div className="bg-white border-1  border-neutral-600 rounded-xl w-full py-7 px-4">
            <h2 className="flex gap-2 items-center text-xl font-medium text-neutral-900">
                <Funnel /> <span>Filters</span>
            </h2>
            <div className="flex flex-wrap justify-between items-center mt-3">
                <div className=" flex gap-2 p-2 items-center border-1 bg-neutral-400/50 rounded-lg border-neutral-500">
                    <Search /> 
                    <input type="search" className="outline-0 border-0" placeholder='Search recipes' />
                </div>
                <input type="text" className="p-2 outline-0 border-1 bg-neutral-400/50 rounded-lg border-neutral-500" placeholder='Search Cuisine' />
                <input type="number" className="p-2 outline-0 border-1 bg-neutral-400/50 rounded-lg border-neutral-500" placeholder='rating' />
                <input type="number" className="p-2 outline-0 border-1 bg-neutral-400/50 rounded-lg border-neutral-500" placeholder='Max calories' />
                <input type="number" className="p-2 outline-0 border-1 bg-neutral-400/50 rounded-lg border-neutral-500" placeholder='Max time (min)'/>
            </div>
        </div>
        
        <div className="flex justify-between items-center">
            <p className="text-md text-neutral-500">Showing 6 of 6 recipes</p>
            <div className='flex gap-2 items-center'>
               <p className="text-neutral-500">Results per page:</p>
               <select name="" id="" className="px-2 text-lg  py-1 outline-0 border-1 rounded">
                  <option value="15">10</option>
                  <option value="15">20</option>
                  <option value="15">30</option>
                  
               </select>
            </div>
        </div>
         
         <table className="table-auto w-full border-collapse border border-gray-300 shadow-md rounded-lg overflow-hidden">
            <thead>
                <tr className="h-[50px] bg-orange-200 text-gray-800">
                <th className="px-4 py-2 text-left">Recipe</th>
                <th className="px-4 py-2 text-left">Cuisine</th>
                <th className="px-4 py-2 text-left">Rating</th>
                <th className="px-4 py-2 text-left">Time</th>
                <th className="px-4 py-2 text-left">Serves</th>
                </tr>
            </thead>
            <tbody>
                {data.map((eachData, idx) => {
                const { title, cuisine, rating, total_time, serves } = eachData;
                return (
                    <tr
                    key={idx}
                    className="hover:bg-orange-100 transition duration-200 ease-in-out"
                    >
                    <td className="border border-gray-300 px-4 py-2">{title}</td>
                    <td className="border border-gray-300 px-4 py-2">{cuisine}</td>
                    <td className="border border-gray-300 px-4 py-2">{rating}</td>
                    <td className="border border-gray-300 px-4 py-2">{total_time} mins</td>
                    <td className="border border-gray-300 px-4 py-2">
                        {serves.split("")[0]} people
                    </td>
                    </tr>
                );
                })}
            </tbody>
         </table>


         <div className="flex justify-end items-center gap-2">
             <button onClick={handlePaginationLeft} className="bg-transparent cursor-pointer border-1 border-neutral-600">
                <ChevronLeft />
             </button>
             <p className="text-lg font-medium">{page}</p>
             <button onClick={handlePaginationRight} className="bg-transparent cursor-pointer border-1 border-neutral-600">
                <ChevronRight />
             </button>
         </div>
    </div>
  )
}

export default Home