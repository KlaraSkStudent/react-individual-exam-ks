import { useEffect, useState } from "react";
import Header from "../../components/header/Header";
import TicketCounter from "../../components/ticket-counter/TicketCounter";
import useCartStore from "../../stores/useCartStore";
import { TurquoiseButton } from "../../components-styled/buttons/Button.styles";
import { useNavigate } from "react-router-dom";
import useBookedTicketsStore from "../../stores/useBookedTicketsStore";
import ErrorMsg from "../../components/error-msg/ErrorMsg";
import "./OrderPage.css";

function OrderPage() {
  const { cart, deleteCart } = useCartStore();
  const [isCart, setIsCart] = useState(true);
  const [totalPrice, setTotalPrice] = useState();
  const navigate = useNavigate();

  const { bookTickets } = useBookedTicketsStore();

  const currentOrders = () => cart.map((cartItem) => <TicketCounter key={cartItem.id} event={cartItem} />);

  // * När varukorgen är tom slås setIsCart av. När setIsCart är false visas knappen Gå till events istället för gå till varukorg.
  useEffect(() => {
    cart.length === 0 && setIsCart(false);

    const total = cart.reduce((acc, item) => acc + item.itemPriceTotal, 0);
    setTotalPrice(total);
  }, [cart]);

  // * Lägger reserverade biljetter från cart till in i bokade biljetter i useBookedTicketsStore. Tömmer varukorgen med deleteCart från useCartStore.
  const orderTickets = () => {
    bookTickets(cart);
    deleteCart();
    navigate("/tickets");
  };

  return (
    <>
      <Header title={"Order"} />
      <section className="page__section order">
        {currentOrders()}
        {isCart ? (
          <>
            <TurquoiseButton onClick={orderTickets}>Skicka order</TurquoiseButton>
            <p className="order__total-text text-body font-white-80-op font-italic">Totalt värde på order</p>
            <span className="order__total-price subtitle-1 font-white font-shadow">{totalPrice}</span>
          </>
        ) : (
          <ErrorMsg
            title={"Redo att boka något kul?"}
            text={"Du har inte lagt till några biljetter än. Utforska våra evenemang och hitta något som passar dig!"}
            link={"/events"}
            btnText={"Gå till events"}
          ></ErrorMsg>
        )}
      </section>
    </>
  );
}

export default OrderPage;
