import axios from "axios";
import { useState, useEffect } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get(url)
      .then((response) => response.data.events && setData([...response.data.events]))
      .catch((error) => setIsError(true))
      .finally(() => setIsLoading(false));
  }, [url]);

  return { data, isLoading, isError };
};

// response.data ? setData([...response.data]) : setData([...response.data])
