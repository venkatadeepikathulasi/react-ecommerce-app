import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import Button from "./Button";
import { useSearch } from "../hooks/useSearch";

const Jewellery = () =>{
    const {datas} = useContext(ProductContext)
        const jeewelery = datas.filter((dat)=>dat?.category === "jewelery")
        const filtered = useSearch(jeewelery)

    
      return(
            <div className="flex flex-row flex-wrap gap-4 justify-center mt-4">
              {
                filtered.map((items)=>(
                    <div key={items.id} className="w-64  bg-gray-100 text-center flex flex-col">
                        <img src={items.image} alt="Not Found"   
                        className="w-32 h-32 object-fill transform hover:scale-110 mx-auto"/>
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
export default Jewellery