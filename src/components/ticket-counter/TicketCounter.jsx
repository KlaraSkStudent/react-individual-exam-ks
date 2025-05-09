import { useEffect, useState } from "react";
import { CountButtonDecrease, CountButtonIncrease, DeleteButton } from "../../components-styled/buttons/Button.styles";
import EventInfo from "../event-info/EventInfo";
import useCartStore from "../../stores/useCartStore";
import "./TicketCounter.css";
import { Delete } from "@mui/icons-material";

function TicketCounter({ isSingleEventPage, event }) {
  const [cartItemValue, setCartItemValue] = useState();
  const [cartItemTotal, setCartItemTotal] = useState(event.price);
  const { cart, increase, decrease, deleteItem } = useCartStore();

  // * Letar upp aktuellt objekt i varukorgen för att kunna visa rätt antal och totalpris.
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
    <>
      <div className="tickets-counter">
        <div className="tickets-counter__inner-div border-pink ">
          {isSingleEventPage ? (
            <p className="grid-row-1-span-3-columns tickets-counter__top subtitle-1 font-white">{cartItemTotal}</p>
          ) : (
            <>
              <EventInfo event={event} />
            </>
          )}
          <CountButtonDecrease onClick={() => decrease(event)} aria-label={`Ta bort en biljett till ${event.name} från varukorgen.`}>
            -
          </CountButtonDecrease>

          <span className="tickets-counter__cart-item-value subtitle-2 font-white">{cartItemValue}</span>
          <CountButtonIncrease onClick={() => increase(event)} aria-label={`Lägg till en biljett till ${event.name} från varukorgen.`}>
            +
          </CountButtonIncrease>
        </div>
        {!isSingleEventPage && (
          <DeleteButton
            $variant={"noBackground"}
            onClick={() => deleteItem(event)}
            aria-label={`Ta bort alla biljetter till ${event.name} från varukorgen.`}
          >
            <Delete sx={{ color: "var(--pink)", "&:hover": { color: "var(--white)", transition: "0.5s all ease-out" } }} />
          </DeleteButton>
        )}
      </div>
    </>
  );
}

export default TicketCounter;
