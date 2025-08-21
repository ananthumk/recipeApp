import React from 'react'
import bannerImg from '../assets/bannerImg.jpg'

const Banner = () => {
  return (
    <>
    <div style={{ backgroundImage: `url(${bannerImg})` }} className='absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20'>
        
    </div>
    <div className="relative z-1 conatiner m-auto px-4 h-full flex flex-col justify-center items-center">
        <h1 className="text-2xl md:text-5xl z-1 text-white text-center font-extrabold">Kitchen Chronicles</h1>
        <p className="text-lg md:text-xl mt-4 text-white text-center">Discover, manage, and organize your favorite recipes with our comprehensive dashboard</p>
    </div>
    </>
  )
}

export default Banner