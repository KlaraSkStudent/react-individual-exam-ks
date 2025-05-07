import "./ErrorPage.css";
import { TurquoiseButton } from "../../components-styled/buttons/Button.styles";
import { Link } from "react-router-dom";
Link;

function ErrorPage() {
  return (
    <>
      <section className="page__section page__section--100vh  error-page">
        <h1 className="font-white title-1">The show must go on</h1>
        <p className="font-white text-body error-page__text">
          Men inte här tydligen... Äsch, något blev sådär 404-fel. Typiskt! Vi tar och gör som Sven-Ingvars...
        </p>
        <Link to={"/"} className="error-page__link">
          <TurquoiseButton>Börja om från början</TurquoiseButton>
        </Link>
        <img src="/error-page-microphone.png" alt="Drawing of a vintage microphone" className="error-page__img" />
      </section>
    </>
  );
}

export default ErrorPage;
