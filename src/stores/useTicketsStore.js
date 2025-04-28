import { create } from "zustand";

const useTicketsStore = create((set) => ({
  tickets: [],

  createTicket: (arr, event) => {
    set((state) => {
      const moreThenOneTicket = state.arr.find((arrItem) => arrItem.quantity > 1);
      const existingItem = state.arr.find((arrItem) => arrItem.id === event.id);

      if (existingItem) {
        return {
          tickets: state.tickets.map((ticketsItem) => {
            // Här vill vi ut de event som ligger i varukorgen som har fler en 1 i quantity och lägga till sittplatser som följer med  plus 1 på varje sittplats som redan finns i arrayen av sittplatser
            //resterande ticketsItem lämnar vi tillbaka orörda med : ticketsItem som i ternery operatorn i useCartStore rad 22
          }),
        };
      }
      return {
        // Här vill vi lägga till en sittplats på alla item som "bara" är 1
      };
    });
  },

  //   createTickets: (arr) => {
  //     set((state) => {
  //       arr.map((event) => {
  //         console.log(event);
  //       });
  //       return {
  //         tickets: [...state.tickets, ]
  //       };
  //     });
  //   },
}));

export default useTicketsStore;
