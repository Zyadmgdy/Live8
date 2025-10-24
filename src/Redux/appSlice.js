import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    products: [],
};

export const appSlice = createSlice({
    name: "Ecommerce",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = state.products.find((item) => item.id === action.payload.id);
            if (item) {
                item.quantity += action.payload.quantity;
            } else {
                state.products.push(action.payload);
            }
        },
        
        incrementQuantity: (state, action) => {
            const item = state.products.find((item) => item.id === action.payload);
            if (item) {
                item.quantity++;
            }
        },
        
        decrementQuantity: (state, action) => {
            const item = state.products.find((item) => item.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity--;
            }
        },
        
        removeItem: (state, action) => {
            state.products = state.products.filter((item) => item.id !== action.payload);
        },
        
        clearCart: (state) => {
            state.products = [];
        }
    },
});

export const { addToCart, incrementQuantity, decrementQuantity, removeItem, clearCart } = appSlice.actions;
export default appSlice.reducer;