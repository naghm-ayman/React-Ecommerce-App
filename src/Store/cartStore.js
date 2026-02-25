import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCart = create(
  persist(
    (set) => ({
      cartItems: [],

      // Add item to cart
      addToCart: (product) =>
        set((state) => {
          if (!product || !product.id) {
            console.error('Invalid product passed to addToCart:', product);
            return state;
          }
          const inCart = state.cartItems.find((item) => item.id === product.id);

          if (inCart) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return {
            cartItems: [...state.cartItems, { ...product, quantity: 1 }],
          };
        }),
        increaseQuantity: (id) =>
          set((state) => ({
            cartItems: state.cartItems.map((item) =>
              item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          })),
      
        
        decreaseQuantity: (id) =>
          set((state) => ({
            cartItems: state.cartItems
              .map((item) =>
                item.id === id
                  ? { ...item, quantity: item.quantity - 1 }
                  : item
              )
              .filter((item) => item.quantity > 0),
          })),
      removeFromCart: (id) =>
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== id)
        })),

        resetCart: () => set({ cartItems: [] })
    }),

    {
      name: 'cart-items',
    }
  )
);
