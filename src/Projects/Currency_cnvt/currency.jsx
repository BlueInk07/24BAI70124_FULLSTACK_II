import { useEffect, useState } from "react";
import "./currency.css";

export default function Currency() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [rates, setRates] = useState({});
  const [result, setResult] = useState("");

  const currencies = ["USD", "INR", "EUR", "GBP", "JPY", "KRW"];

  useEffect(() => {
    fetch(`https://open.er-api.com/v6/latest/${from}`)
      .then((response) => response.json())
      .then((data) => {
        setRates(data.rates);
      });
  }, [from]);

  function convertCurrency() {
    if (rates[to]) {
      const converted = amount * rates[to];
      setResult(converted.toFixed(2));
    }
  }

  return (
    <div className="container">
      <h1>Currency Converter</h1>

      <input
        type="number"
        min="1"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <div className="dropdowns">
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          {currencies.map((currency) => (
            <option key={currency}>{currency}</option>
          ))}
        </select>

        <span>To</span>

        <select value={to} onChange={(e) => setTo(e.target.value)}>
          {currencies.map((currency) => (
            <option key={currency}>{currency}</option>
          ))}
        </select>
      </div>

      <button onClick={convertCurrency}>
        Convert
      </button>

      {result && (
        <h2>
          {amount} {from} = {result} {to}
        </h2>
      )}
    </div>
  );
}