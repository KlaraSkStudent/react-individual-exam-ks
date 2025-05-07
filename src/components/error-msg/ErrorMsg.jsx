import "./ErrorMsg.css";
import { TurquoiseButton } from "../../components-styled/buttons/Button.styles";
import { useNavigate } from "react-router-dom";

function ErrorMsg({ title, text, link, btnText }) {
  const navigate = useNavigate();
  return (
    <>
      <section className="flex flex--column error-msg">
        <h3 className="subtitle-3 font-white">{title}</h3>
        <p className="text-body font-white">{text}</p>
        <TurquoiseButton onClick={() => navigate(link)}>{btnText}</TurquoiseButton>
      </section>
    </>
  );
}

export default ErrorMsg;
