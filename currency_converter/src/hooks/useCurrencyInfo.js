// import { useEffect, useState } from "react";

// function useCurrencyInfo(currency){
//     const [currencyData, setCurrencyData] = useState({});
//     useEffect(() => {
//         fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`)
//         .then((response) => response.json())
//         .then((data)=> setCurrencyData(data[currency]))
//         .catch((error) => console.error("Error fetching currency data:", error));
//     },[currency])
//     console.log(currencyData);
//     return currencyData;
// }

// export default useCurrencyInfo;

import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [currencyData, setCurrencyData] = useState({});

  useEffect(() => {
    if (!currency) return;

    const fetchCurrency = async () => {
      try {
        const response = await fetch(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
        );
        if (!response.ok) throw new Error("Failed to fetch data");
        const data = await response.json();
        console.log("Fetched:", data[currency]);
        setCurrencyData(data[currency]);
      } catch (err) {
        console.error("Error fetching currency data:", err);
      }
    };

    fetchCurrency();
  }, [currency]);

  return currencyData;
}

export default useCurrencyInfo;
