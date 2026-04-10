import {useState} from "react";

const useFetch = (cb, options = {}) => {
    // these states are used to store the data, loading and error from the api call
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  const fn = async (...args) => {
    // setting default values for loading and error
    setLoading(true);
    setError(null);
    try {
        // calling the api call, callback is custom function that is passed as an argument
      const response = await cb(options, ...args);
      setData(response);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  return {data, loading, error, fn};
};

export default useFetch;