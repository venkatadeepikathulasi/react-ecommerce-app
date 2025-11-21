import {Link} from 'react-router-dom'
const View = () =>{
    return (
<div className="min-h-screen w-full bg-gradient-to-r from-red-500 to-blue-500 overflow-hidden mx-0">
        <h1 className=" font-bold text-3xl text-white text-center m-4 md:text-8xl">🛍️FASHION STORE</h1>
        <div className="flex flex-col gap-2 justify-center ml-15 md:flex-row md:mt-64"> 
            <div className="w-64 h-64">
              <Link to="/men">
                <img src="https://australianstyleinstitute.com.au/wp-content/uploads/2022/06/Blog-Cover-Photo-8-min.png" alt="Men's Clothing" 
                className="h-40 w-64 rounded-2xl transform hover:scale-125"/>
              </Link>
              <h1 className="font-bold text-3xl text-white md:m-5">Men's</h1>
            </div>

            <div className="w-64 h-64 ">   
              <Link to="/women">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9NtWeHwgkctVhnN7uWwDGTb_Crxvc5JPhQQ&s" alt="Women's Clothing"
            className="h-40 w-64 rounded-2xl transform hover:scale-125"/></Link>         

            <h1 className="font-bold text-3xl text-white md:m-5">Women's </h1>
            </div>

            <div className="w-64 h-64 ">
              <Link to="/jewelery">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqcZupjvaQhezxNqn0rFdZV5-BU57XYVA32g&s" alt="Jewellery"
            className="h-40 w-64 rounded-2xl transform hover:scale-125"/>
              </Link>

            <h1 className="font-bold text-3xl text-white md:m-5">Jewellery</h1>
            </div>

            <div className="w-64 h-64">
              <Link to="/electronic">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV3Dypewej8FDxKVeOBblJ_XrtlZfEODPTDA&s" alt="Electronics"
            className="h-40 w-64 rounded-2xl transform hover:scale-125"/>
              </Link>
            <h1 className="font-bold text-3xl text-white md:m-5">Electronics</h1>
            </div>
            
        </div>
        </div>
    )

}
export default View