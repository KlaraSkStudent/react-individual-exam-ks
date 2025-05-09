import { create } from "zustand";

const useBookedTicketsStore = create((set) => ({
  bookedTickets: [],

  // * Lägger över innehållet från varukorgen innan den töms för att göra plats för nya bokningar. bookedTickets används för att skapa upp färdiga biljetter.
  bookTickets: (arr) => {
    set((state) => ({
      bookedTickets: [...state.bookedTickets, ...arr],
    }));
  },
}));

export default useBookedTicketsStore;
