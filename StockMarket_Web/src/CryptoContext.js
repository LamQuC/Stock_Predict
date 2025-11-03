import React, { createContext, useContext, useEffect, useState } from "react";
const Crypto = createContext();
const CryptoContext = ({ children }) => {
  const [currency, setCurrency] = useState("VND");
  const [symbol, setSymbol] = useState("đ");
  useEffect(() => {
    if (currency === "VND") setSymbol("đ");
    else if (currency === "USD") setSymbol("$");
  }, [currency]);
  return (
    <Crypto.Provider value={{ currency, setCurrency, symbol}}>
      {children}
    </Crypto.Provider>
  );
};
export default CryptoContext;

export const CryptoState = () => {
  return useContext(Crypto);
};

