import {configureStore} from '@reduxjs/toolkit'
import cartSlice from './cartSlice'
import searchSlice from './searchSlice'
export const store = configureStore({
    reducer :{
        cartSlice : cartSlice,
        searchSlice : searchSlice
    }
})