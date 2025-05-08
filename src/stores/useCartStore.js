import { create } from "zustand";
import convertUuidTo5 from "../utils/convertUuidTo5";
import generateSection from "../utils/generateSection";
import generateSeat from "../utils/generateSeat";
import getTimeStamp from "../utils/getTimeStamp";
import getOrderNumber from "../utils/getOrderNumber";

const useCartStore = create((set) => ({
  cart: [],
  count: 0,

  // * Om eventet inte finns i cart läggs objektet till. Nyckelvärdena quantity, ItemPriceTotal, orderId och orderTimeStamp läggs till i objektet. För att hålla ordning på reserverade biljetter skapas en array bestående av tickets. Varje ticket får slumpad sektion, sittplats och uuid. När en andra biljett läggs till i varukorgen kollar vi efter sista indexets värde m.h.a. at(-1) och lägger på 1.

  increase: (item) => {
    set((state) => {
      const existingItem = state.cart.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        return {
          count: state.count + 1,
          cart: state.cart.map((cartItem) =>
            cartItem.id === item.id
              ? {
                  ...cartItem,
                  quantity: cartItem.quantity + 1,
                  itemPriceTotal: cartItem.price * (cartItem.quantity + 1),
                  tickets: [
                    ...cartItem.tickets,
                    {
                      uuid: convertUuidTo5(),
                      section: cartItem.tickets.at(-1).section,
                      seat: cartItem.tickets.at(-1).seat + 1,
                      info: "bring umbrella",
                    },
                  ],
                }
              : cartItem
          ),
        };
      }
      return {
        count: state.count + 1,
        cart: [
          ...state.cart,
          {
            ...item,
            quantity: 1,
            itemPriceTotal: item.price * 1,
            orderTimeStamp: getTimeStamp().date,
            orderId: getOrderNumber(),
            tickets: [{ uuid: convertUuidTo5(), section: generateSection(), seat: generateSeat(), info: "bring umbrella" }],
          },
        ],
      };
    });
  },

  // * Vid tryck på minusknappen minskar antalet varor i varukorgen och objektets quantity med 1. Totalpriset dras ned och biljetten som ligger längst bort i biljettarrayen (alltså senast tillagd) kapas bort.

  decrease: (event) => {
    set((state) => {
      const existingItem = state.cart.find((cartItem) => cartItem.id === event.id);
      if (existingItem && existingItem.quantity > 1) {
        return {
          count: state.count - 1,
          cart: state.cart.map((cartItem) =>
            cartItem.id === event.id
              ? {
                  ...cartItem,
                  quantity: cartItem.quantity - 1,
                  itemPriceTotal: cartItem.itemPriceTotal - cartItem.price,
                  tickets: cartItem.tickets.slice(0, -1),
                }
              : cartItem
          ),
        };
      }
      return { count: 0, cart: state.cart.filter((item) => item.id !== event.id) };
    });
  },

  // * deleteItem används när användaren trycker på papperskorgen vid ett event på ordersidan. Då minskas först antalet varor i varukorgon med objektets quantity. Sedan tas alla förekomster av objektet bort från varukorgen.

  deleteItem: (event) => {
    set((state) => {
      return {
        count: state.count - event.quantity,
        cart: state.cart.filter((item) => item.id !== event.id),
      };
    });
  },

  // * deleteCart används i funktionen orderTickets när en "köpet" genomförs och ordern placeras i useBookedTickets. Nollställer varukorgen för att göra plats för en ny order.

  deleteCart: () => set({ cart: [], count: 0 }),
}));

export default useCartStore;
