import { useEffect, useState } from "react";
import "./SearchForm.css";
import { Search } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { SubmitButton } from "../../components-styled/buttons/Button.styles";

function SearchForm({ events }) {
  const [inputValue, setInputValue] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();

  const handleSearchInput = (e) => {
    setInputValue(e.target.value);
  };

  // * Sökningen startar efter att användaren skrivit in en bokstav. Om det blir minst en träff visas listan, annars visas ett meddelande om 0 träffar. Både sökinmatning och namnen från events formateras om till gemener. På så vis spelar det ingen roll om användaren skriver "Klubb" eller "klubb", Klubb Untz hittas ändå.

  useEffect(() => {
    const results = events.filter((obj) => inputValue.length >= 1 && obj.name.toLowerCase().includes(inputValue.toLowerCase()));
    setIsVisible(true);
    const noResultsMsg = [
      {
        id: "no-results-msg-id",
        name: "Inga träffar.",
      },
    ];

    results.length === 0 ? setSearchResults(noResultsMsg) : setSearchResults(results);
    inputValue.length < 1 && setIsVisible(false);
  }, [inputValue]);

  // * Om användaren trycker enter eller på submitknappen används det första sökresultatet i navigeringen till SingleEventsPage.
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsVisible(false);
    navigate(`/event/${searchResults[0].id}`);
  };

  return (
    <form onSubmit={handleSubmit} className="form flex " autoComplete="off">
      <SubmitButton aria-label="Search">
        <Search className="form__icon" />
      </SubmitButton>
      <label htmlFor="searchinput" className="sr-only">
        Sök event
      </label>
      <input className="form__input" id="searchinput" type="text" name="searchinput" onChange={handleSearchInput} value={inputValue} />

      <AnimatePresence initial={false}>
        {isVisible && (
          <motion.ul
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key={"form__search-list"}
            className="form__search-list flex  flex--column"
          >
            {searchResults.map((result) => {
              return (
                <li className="form__list-item" key={result.id}>
                  <Link className=" text-body form__list-link" to={`/event/${result.id}`}>
                    {result.name}
                  </Link>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </form>
  );
}

export default SearchForm;
