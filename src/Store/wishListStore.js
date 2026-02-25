import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWishList = create(
    persist((set)=>({
        wishListItems: [],

        addToWishList: (product)=> set((state)=>{
            if (!product || !product.id) {
                console.error('Invalid product passed to addToCart:', product);
                return state;
              }
            const inWishList = state.wishListItems.find((item)=> item.id === product.id)

            if(inWishList) return{
                wishListItems: state.wishListItems.filter((item)=> item.id !== product.id)
            }
            return {
                wishListItems: [...state.wishListItems, product]
            }
        }),
        
        resetWishList: () => set({ wishListItems: [] })

        
        
    }),
    {
        name: 'wishlist-items', 
    }
)
)