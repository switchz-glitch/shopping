import React from 'react'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Product from './Pages/Product'
import NavBar from './Layout/NavBar'
import Shop from './Pages/Shop'
import Footer from './Layout/Footer'
import Collection from './Pages/Collection'

const App = () => {
  return (
   <>
   <NavBar />
    <Routes>
      <Route path='/' element={ <Home />}/>
         <Route path='/Collection' element={ <Collection />}/>
      <Route path='/Shop' element={ <Shop />}/>
      <Route path='/product/:id' element={<Product />}/>
    </Routes>
<Footer/>
   

   </>
  )
}

export default App