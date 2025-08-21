import React, { useEffect, useState } from 'react'
import { Funnel, Search, ChevronLeft, ChevronRight   } from 'lucide-react';
import axios from 'axios';

const Home = () => {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [data, setData] = useState([])
  const [filter, setFilter] = useState({
    recipe: '',cuisine: '', rating: '', calories: '', time: ''
  })
 
  useEffect(() => {
    const fetchData = async() => {
        try {
            let query = `?page=${page}&limit=${limit}`

            if (filter.recipe) query += `&recipe=${filter.recipe}`
            if (filter.cuisine) query += `&cuisine=${filter.cuisine}`
            if (filter.rating) query += `&rating=${filter.rating}`
            if (filter.calories) query += `&calories=${filter.calories}`
            if (filter.time) query += `&time=${filter.time}`

            const url =
            filter.recipe || filter.cuisine || filter.rating || filter.calories || filter.time
                ? `https://recipeapp-ezwz.onrender.com/api/recipes/search${query}`
                : `https://recipeapp-ezwz.onrender.com/api/recipes${query}`

                const response = await axios.get(url)
            setData(response.data)
         } catch (error) {
            console.error('Error fetching recipes:', error.message)
        }
       
    }
    fetchData()
  }, [page, limit, filter])
  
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
                <div value={filter.recipe}
                     onChange={e => setFilter({ ...filter, recipe: e.target.value })} 
                     className=" flex gap-2 p-2 mt-2 items-center border-1 bg-neutral-400/50 rounded-lg border-neutral-500">
                    <Search /> 
                    <input type="search" className="outline-0 border-0" placeholder='Search recipes' />
                </div>
                <input value={filter.cuisine}
            onChange={e => setFilter({ ...filter, cuisine: e.target.value })} type="text" className="p-2 outline-0 mt-2 border-1 bg-neutral-400/50 rounded-lg border-neutral-500" placeholder='Search Cuisine' />
                <input value={filter.rating}
            onChange={e => setFilter({ ...filter, rating: e.target.value })} type="number" 
            className="p-2 outline-0 mt-2 border-1 bg-neutral-400/50 rounded-lg border-neutral-500" placeholder='Min Rating' />
                <input value={filter.time}
            onChange={e => setFilter({ ...filter, time: e.target.value })} type="number" className="p-2 outline-0 mt-2 border-1 bg-neutral-400/50 rounded-lg border-neutral-500" placeholder='Max calories' />
                <input  type="number" className="p-2 outline-0 mt-2 border-1 bg-neutral-400/50 rounded-lg border-neutral-500" placeholder='Max time (min)'/>
            </div>
        </div>
        
        <div className="flex justify-between items-center">
            <p className="text-sm md:text-md text-neutral-500">{`Showing ${limit} of ${data.total} recipes`}</p>
            <div className='flex gap-2 items-center'>
               <p className="text-sm md:text-md text-neutral-500">Results per page:</p>
               <select name="" onChange={() => setLimit(e.target.value)} id="" className="md:px-2 text-sm md:text-lg  md:py-1 outline-0 border-1 rounded">
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="30">30</option>
                  
               </select>
            </div>
        </div>
         
         <table className="table-auto overflow-auto w-full border-collapse border border-gray-300 shadow-md rounded-lg md:overflow-hidden">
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
                {data?.data?.map((eachData, idx) => {
                const { title, cuisine, rating, URL, total_time, serves, nutrients } = eachData;
                return (
                    <tr
                    key={idx}
                    className="hover:bg-orange-100 border-b-neutral-300 transition duration-200 ease-in-out"
                    >
                    <td className="flex flex-col gap-1 px-4 py-3">
                        <a target='_blank' className='hover:text-blue-700' href={URL}>{title}</a>
                        <p className="">{nutrients.calories.split(' ')[0]} calories</p></td>
                    <td className="px-4 py-3">{cuisine}</td>
                    <td className="px-4 py-3">{rating}</td>
                    <td className="px-4 py-3">{total_time} mins</td>
                    <td className="px-4 py-3">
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