import './App.css'
import { Routes, Route } from 'react-router-dom'
import View from './components/View'
import MainLayout from './components/MainLayout'
import Body from './components/Body'
import Mens from './components/Mens'
import Womens from './components/Womens'
import Electronic from './components/Electronic'
import Jewellery from './components/Jewelery'
import Cart from './components/Cart';

function App() {
  return (
    <>
      <Routes>

        {/* HOME PAGE -> ONLY View */}
        <Route path="/" element={<View />} />

        {/* PAGES WITH HEADER */}
        <Route element={<MainLayout />}>
          {/* Fashion Store button → Header + Body */}
          <Route path="/products" element={<Body />} />
          {/* Categories → Header + Category Component */}
          <Route path="/men" element={<Mens />} />
          <Route path="/women" element={<Womens />} />
          <Route path="/electronic" element={<Electronic />} />
          <Route path="/jewelery" element={<Jewellery />} />
        </Route>
        <Route path='/cart' element={<Cart/>}/>

      </Routes>
    </>
  )
}

export default App
