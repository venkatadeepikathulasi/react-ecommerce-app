import {useState,useEffect, createContext} from 'react'
import { fetchApi } from "../utils/fetchApi";

//create the context
export const ProductContext = createContext();


export const ProductProvider = ({children}) =>{
    
      const [datas, setDatas] = useState([]);
    
      useEffect(() => {
        const getData = async () => {
          const products = await fetchApi();
          setDatas(products);
        };
        getData();
      }, []);
      //wrap the children
      return(
        <ProductContext.Provider value={{datas}}>
            {children}
        </ProductContext.Provider>
      )
}