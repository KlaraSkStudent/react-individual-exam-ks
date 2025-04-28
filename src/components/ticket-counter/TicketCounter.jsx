import { useEffect, useState } from "react";
import StyledButton from "../Button/Button";
import { TurqouiseButton } from "../Button/Button.styles";
import EventInfo from "../event-info/EventInfo";
import useCartStore from "../../stores/useCartStore";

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

    console.log(cart);
  }, [cart]);

  return (
    <div>
      {isSingleEventPage ? <p>{cartItemTotal}</p> : <EventInfo event={event} />}
      <StyledButton onClick={() => decrease(event)}>-</StyledButton>

      <span>{cartItemValue}</span>
      <StyledButton onClick={() => increase(event)}>+</StyledButton>
      <TurqouiseButton>Lägg i varukorgen</TurqouiseButton>
    </div>
  );
}

export default TicketCounter;
