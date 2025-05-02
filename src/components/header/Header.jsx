import "./Header.css";

function Header({ title }) {
  return (
    <header className="header">
      <h1 className="heading-1 font-pink">{title}</h1>
    </header>
  );
}

export default Header;
