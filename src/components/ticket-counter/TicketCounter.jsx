import { useEffect, useState } from "react";
import { CountButtonDecrease, CountButtonIncrease } from "../../components-styled/buttons/Button.styles";
import EventInfo from "../event-info/EventInfo";
import useCartStore from "../../stores/useCartStore";
import "./TicketCounter.css";

function TicketCounter({ isSingleEventPage, event }) {
  const [cartItemValue, setCartItemValue] = useState();
  const [cartItemTotal, setCartItemTotal] = useState(event.price);
  const { cart, increase, decrease } = useCartStore();

  useEffect(() => {
    const currentItem = cart.find((obj) => obj.id === event.id);

    if (currentItem) {
      setCartItemValue(currentItem.quantity);
      setCartItemTotal(currentItem.itemPriceTotal);
    } else {
      setCartItemValue(0);
    }
  }, [cart]);

  return (
    <div className="tickets-counter border-pink ">
      {isSingleEventPage ? (
        <p className="grid-row-1-span-3-columns tickets-counter__top subtitle-1 font-white">{cartItemTotal}</p>
      ) : (
        <EventInfo event={event} />
      )}
      <CountButtonDecrease onClick={() => decrease(event)}>-</CountButtonDecrease>

      <span className="tickets-counter__cart-item-value subtitle-2 font-white">{cartItemValue}</span>
      <CountButtonIncrease onClick={() => increase(event)}>+</CountButtonIncrease>
    </div>
  );
}

export default TicketCounter;
