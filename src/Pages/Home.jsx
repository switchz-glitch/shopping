import React from 'react'







import ProductBar from '../Compoents/ProductBar'
import DeatilsBar from '../Compoents/DeatilsBar'
import CategoryBar from '../Compoents/CategoryBar'
import Offer from '../Compoents/Offer'
import DealBar from '../Compoents/Home/DealBar'
import Hero from '../Compoents/Home/Hero'
import DiscontBar from '../Compoents/Home/DiscontBar'


import Newsletter from '../Compoents/Newsletter'
import Shop from './Shop'

const Home = () => {
  return (
    <>
    <Hero/> 
        <DeatilsBar />
        <CategoryBar />
      <ProductBar/>
        <Offer/>
      <DealBar/>
      <DiscontBar/>
      <Newsletter/>
      <Shop/>
      
    </>
  )
}

export default Home