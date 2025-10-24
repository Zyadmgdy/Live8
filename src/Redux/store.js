import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./appSlice";
import wishlistReducer from "./wishlistSlice";

export const store = configureStore({
    reducer: { 
        appReducer,
        wishlistReducer 
    },
});