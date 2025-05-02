import "./SearchForm.css";
import { Search, Event, ShoppingBasket } from "@mui/icons-material";

function SearchForm() {
  return (
    <form className="form flex">
      <Search className="form__search" />
      <label htmlFor="searchinput"></label>
      <input className="form__input" type="text" name="searchinput" />
    </form>
  );
}

export default SearchForm;
