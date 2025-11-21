import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { searching } from "../store/searchSlice";

function Header() {
  const [open, setOpen] = useState(false);
  const itemsLength = useSelector((state)=>state.cartSlice.cartItem)
  const cartLength = itemsLength.length
  const dispatch = useDispatch()
  const[name,setName] = useState()

  return (
    <nav className="bg-gradient-to-b from-blue-300 to-pink-300 p-4 text-white font-bold">
      <div className="flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-xl md:text-3xl">
          <Link to="/products">🛍️ FashionStore</Link>
        </h1>

        {/* Input Field*/}
        <div>
            <input
            className="border border-white rounded-l-full max-w-20 md:max-w-96 focus:outline-none text-black"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              dispatch(searching(e.target.value));  // 🔥 Global search update
            }}
          />
          <button className="border border-white rounded-r-full " onClick={()=>dispatch(searching(name))}>🔍</button>
        </div>

        {/* Hamburger menu button (Only Mobile) */}
        <button 
          className="text-4xl md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-xl">
          <li><Link to="/men">Men's</Link></li>
          <li><Link to="/women">Women's</Link></li>
          <li><Link to="/jewelery">Jewellery</Link></li>
          <li><Link to="/electronic">Electronic's</Link></li>
          <li><Link to="/cart">🛒Cart</Link><span className="text-s font-bold text-red-400">{cartLength}</span></li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="flex flex-col gap-5 mt-4 text-2xl mr-10 md:hidden">
          <li><Link to="/men" onClick={() => setOpen(false)}>Men's</Link></li>
          <li><Link to="/women" onClick={() => setOpen(false)}>Women's</Link></li>
          <li><Link to="/jewelery" onClick={() => setOpen(false)}>Jewellery</Link></li>
          <li><Link to="/electronic" onClick={() => setOpen(false)}>Electronic's</Link></li>
          <li><Link to="/cart" onClick={()=>setOpen(false)}>🛒Cart</Link><span className="text-xs font-bold text-red-400">{cartLength}</span></li>

        </ul>
      )}
    </nav>
  );
}

export default Header;
