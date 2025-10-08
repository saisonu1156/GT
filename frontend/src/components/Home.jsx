import React from 'react'
import Hero from './Hero'
import Categories from './Cetegories'
import Products from './Products'
import BestRentals from './BestRentals'
import BikeRentals from './BikeRentals'
import MiniBar from './MiniBar'
import HouseRentals from './HouseRentals'
import BestLenders from './BestLenders'

function Home() {
  return (
    <>
<hr className="h-4 border-none " />
    <MiniBar />
    <Hero/>
    <Categories/>
    <BestLenders/>
   
    <Products/>
    <BestRentals/>
    <BikeRentals/>
    <HouseRentals/>
    
    </>
  )
}

export default Home