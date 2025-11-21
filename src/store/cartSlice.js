import { createSlice } from '@reduxjs/toolkit';

// Load cart from localStorage when app starts
const savedCart = JSON.parse(localStorage.getItem("cartItem")) || [];

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartItem: savedCart   // ← load here
    },

    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.cartItem.find(item => item.id === action.payload.id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.cartItem.push({ ...action.payload, quantity: 1 });
            }

            // SAVE to localStorage after update
            localStorage.setItem("cartItem", JSON.stringify(state.cartItem));
        },

        removeToCart: (state, action) => {
            state.cartItem = state.cartItem.filter(item => item.id !== action.payload);

            // SAVE to localStorage after update
            localStorage.setItem("cartItem", JSON.stringify(state.cartItem));
        }
    }
});

export const { addToCart, removeToCart } = cartSlice.actions;
export default cartSlice.reducer;
