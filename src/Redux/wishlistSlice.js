import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    items: [],
};

export const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        addToWishlist: (state, action) => {
            const itemExists = state.items.find((item) => item.id === action.payload.id);
            if (!itemExists) {
                state.items.push(action.payload);
            }
        },
        
        removeFromWishlist: (state, action) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
        },
        
        clearWishlist: (state) => {
            state.items = [];
        },
        
        moveToCart: (state, action) => {
            const itemIndex = state.items.findIndex((item) => item.id === action.payload);
            if (itemIndex !== -1) {
                state.items.splice(itemIndex, 1);
            }
        }
    },
});

export const { addToWishlist, removeFromWishlist, clearWishlist, moveToCart } = wishlistSlice.actions;
export default wishlistSlice.reducer;