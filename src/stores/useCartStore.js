import { create } from "zustand";

const useCartStore = create((set) => ({
  cart: [],

  // * Om eventet inte finns i cart läggs objektet till. Key value quantity skapas och läggs till med 1. ItemPriceTotal skapas och läggs till med priset för eventet.

  // * Om eventet redan finns i cart ökas dess quantity med 1. itemPriceTotal uppdateras genom att eventets pris multipliceras med eventets quantity + 1, eftersom quantity ännu inte hunnit uppdateras med plus 1 innan ökningen av priset.

  increase: (item) => {
    set((state) => {
      const existingItem = state.cart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return {
          cart: state.cart.map((cartItem) =>
            cartItem.id === item.id
              ? {
                  ...cartItem,
                  quantity: cartItem.quantity + 1,
                  itemPriceTotal: cartItem.price * (cartItem.quantity + 1),
                }
              : cartItem
          ),
        };
      }
      return {
        cart: [...state.cart, { ...item, quantity: 1, itemPriceTotal: item.price * 1 }],
      };
    });
  },

  decrease: (event) => {
    set((state) => {
      const existingItem = state.cart.find((cartItem) => cartItem.id === event.id);
      if (existingItem && existingItem.quantity > 1) {
        return {
          cart: state.cart.map((cartItem) =>
            cartItem.id === event.id
              ? { ...cartItem, quantity: cartItem.quantity - 1, itemPriceTotal: cartItem.itemPriceTotal - cartItem.price }
              : cartItem
          ),
        };
      }
      return { cart: state.cart.filter((item) => item.id !== event.id) };
    });
  },
}));

export default useCartStore;
