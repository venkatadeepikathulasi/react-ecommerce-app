import { useDispatch } from "react-redux"
import { addToCart } from "../store/cartSlice"

const Button =({value})=>{
    const dispatch = useDispatch()
    const handleClick = () =>{
        dispatch(addToCart(value))
    }
    return(
        <div>
            <button className="text-white bg-green-900 w-30 rounded-2xl h-10 cursor-pointer "  onClick={handleClick}>Add to Cart</button>
        </div>
    )

}
export default Button