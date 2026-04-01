import { use, useEffect, useState } from "react";
import { fetchRates } from "../services/currencyApi";

const Converter = () => {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [rates, setRates] = useState({});

  // Fetch exchange rates when the component mounts or when fromCurrency changes
  useEffect(() => {
    const loadRates = async () => {
      const data = await fetchRates(fromCurrency);
      setRates(data);
    };
    loadRates();
  }, [fromCurrency]);

  const convertedAmount = rates[toCurrency]
    ? (amount * rates[toCurrency]).toFixed(2)
    : 0;

  return (
    <div className="container">
      <h2>Currency Converter</h2>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <div className="selectors">
        <select
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
        >
          {Object.keys(rates).map((currency) => (
            <option key={currency}>{currency}</option>
          ))}
        </select>
        <span>→</span>
        <select
          value={toCurrency}
          onChange={(e) => setToCurrency(e.target.value)}
        >
          {Object.keys(rates).map((currency) => (
            <option key={currency}>{currency}</option>
          ))}
        </select>

        <span className="rates">
          <p>
            {" "}
            {fromCurrency} = {rates[toCurrency]} {toCurrency}
          </p>
        </span>
      </div>

      <h3>
        {amount} {fromCurrency} = {convertedAmount} {toCurrency}
      </h3>
    </div>
  );
};

export default Converter;
