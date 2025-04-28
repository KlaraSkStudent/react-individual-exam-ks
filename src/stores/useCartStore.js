import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

const useCartStore = create((set) => ({
  cart: [],

  // * Om eventet inte finns i cart läggs objektet till. Key value quantity skapas och läggs till med 1. ItemPriceTotal skapas och läggs till med priset för eventet.

  // * Om eventet redan finns i cart ökas dess quantity med 1. itemPriceTotal uppdateras genom att eventets pris multipliceras med eventets quantity + 1, eftersom quantity ännu inte hunnit uppdateras med plus 1 innan ökningen av priset.

  // * Första gången eventet läggs till får det en första sittplats på nr 200. Därefter tittar vi vilket det sista indexets värde är genom at(-1) och adderar 1. På så vis får biljett 2 nr 201, biljett 3, 203 osv.

  // * Testar även att göra en variant där varje nytt objekt får en key med tickets. I Tickets läggs ett objekt med biljettinfo (sektion, platsreservation, uuid)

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
                  seats: [...cartItem.seats, cartItem.seats.at(-1) + 1],
                  tickets: [
                    ...cartItem.tickets,
                    { name: cartItem.name, uuid: uuidv4(), section: "A", seat: cartItem.tickets.at(-1).seat + 1 },
                  ],
                }
              : cartItem
          ),
        };
      }
      return {
        cart: [
          ...state.cart,
          {
            ...item,
            quantity: 1,
            itemPriceTotal: item.price * 1,
            seats: [200],
            uuid: uuidv4(),
            tickets: [{ name: item.name, uuid: uuidv4(), section: "A", seat: 1 }],
          },
        ],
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
              ? {
                  ...cartItem,
                  quantity: cartItem.quantity - 1,
                  itemPriceTotal: cartItem.itemPriceTotal - cartItem.price,
                  seats: cartItem.seats.slice(0, -1),
                }
              : cartItem
          ),
        };
      }
      return { cart: state.cart.filter((item) => item.id !== event.id) };
    });
  },
}));

export default useCartStore;
