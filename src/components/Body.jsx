import Button from "./Button"
import { useContext } from "react"
import { ProductContext } from "../context/ProductContext";
import { useSearch } from "../hooks/useSearch";
 
const Body = () =>{
      const {datas} = useContext(ProductContext)
      const filtered = useSearch(datas)
 

    return(
        <div className="flex flex-row flex-wrap gap-4 justify-center mt-4">
          {
            filtered.map((items)=>(
                <div key={items.id} className="w-64 p-4 flex flex-col bg-gray-100 text-center ">
                    <img src={items.image} alt="Not Found"   
                    className="w-full h-48 object-contain transform hover:scale-110 mx-auto"/>
                    <p>{items.title}</p>
                    <div className="mt-auto">
                        <Button value={items}/>
                    </div>
                </div>
                
            ))
          }


        </div>
    )
}
export default Body