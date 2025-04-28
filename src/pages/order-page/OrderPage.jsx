import { useEffect, useState } from "react";
import Header from "../../components/header/Header";
import TicketCounter from "../../components/ticket-counter/TicketCounter";
import useCartStore from "../../stores/useCartStore";
import { TurquoiseButton } from "../../components/Button/Button.styles";
import { useNavigate } from "react-router-dom";

function OrderPage() {
  const { cart } = useCartStore();
  const [isCart, setIsCart] = useState(true);
  const [totalPrice, setTotalPrice] = useState();
  const navigate = useNavigate();

  const currentOrders = () => cart.map((cartItem) => <TicketCounter key={cartItem.id} event={cartItem} />);
  console.log(cart);

  useEffect(() => {
    cart.length === 0 && setIsCart(false);

    const total = cart.reduce((acc, item) => acc + item.itemPriceTotal, 0);
    setTotalPrice(total);
    console.log(totalPrice);
  }, [cart]);

  return (
    // * as={"a"} omvandlar den stylade komponenten till en a-tag. A-taggar används för navigation och buttons för när "knappen" gör något mer än att bara navigera (t ex skicka ett formulär, öppna en modal etc.).
    <section className="page">
      <Header title={"Order"} />
      {currentOrders()}
      {isCart && (
        <>
          <TurquoiseButton onClick={() => navigate("/tickets")}>Skicka order</TurquoiseButton>
          <p>Totalt värde på order</p>
          <span>{totalPrice}</span>
        </>
      )}
      {!isCart && (
        <TurquoiseButton as={"a"} onClick={() => navigate("/events")}>
          Gå till events
        </TurquoiseButton>
      )}
    </section>
  );
}

export default OrderPage;
