import axios from "axios";
import { useState, useEffect } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(null);
  const [isError, setIsError] = useState(false);

  //* Timern är bara till för att visa hur det ser ut om eventsPage och singleEventsPage laddar.
  useEffect(() => {
    setIsLoading(true);

    setTimeout(() => {
      axios
        .get(url)
        .then((response) => response.data.events && setData([...response.data.events]))
        .catch((error) => setIsError(true))
        .finally(() => setIsLoading(false));
    }, 1500);
  }, [url]);

  return { data, isLoading, isError };
};
