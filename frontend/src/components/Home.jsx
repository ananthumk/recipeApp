import React from 'react'
import { Funnel, Search, Clock10, Users  } from 'lucide-react';

const Home = () => {
  return (
    <div className='w-[85%] flex flex-col gap-5 mx-auto p-8'>
        <div className="">
        <h2 className="text-2xl text-black font-medium">Recipe Collection</h2>
        <p className="text-lg text-black">Browse through our curated collection of recipes from around the world. 
            Use filters to find exactly what you're looking for, and click on any recipe to see detailed information.</p>
        </div>

        <div className="bg-white border-1  border-neutral-600 rounded-xl w-full py-7 px-4">
            <h2 className="flex gap-2 items-center text-xl font-medium text-neutral-900">
                <Funnel /> <span>Filters</span>
            </h2>
            <div className="flex justify-between items-center mt-3">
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
                  <option value="15">15</option>
                  <option value="15">25</option>
                  <option value="15">50</option>
                  
               </select>
            </div>
        </div>
         
         <table>
            <thead className=''>
                <tr className='h-[50px] bg-orange-200'>
                    <th>Recipe</th>
                    <th>Cuisine</th>
                    <th>Rating</th>
                    <th>Time</th>
                    <th>Serves</th>
                </tr>
                <tbody>
                    <tr className='p-2'>
                        <td >car</td>
                        <td>truck</td>
                        <td>base</td>
                        <td>bass</td>
                        <td>blah</td>
                    </tr>
                </tbody>
            </thead>
         </table>
    </div>
  )
}

export default Home