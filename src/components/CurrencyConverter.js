import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CurrencyConverter.css';

const API_KEY = 'b1bb48ff97f3e2c5111daee3';

const CurrencyConverter = () => {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [exchangeRate, setExchangeRate] = useState(null);
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [currencies, setCurrencies] = useState([]);
  const [lastUpdated, setLastUpdated] = useState('');
  const [countrySymbols, setCountrySymbols] = useState([]);

  // Fetch exchange rates
  useEffect(() => {
    axios
      .get(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurrency}`)
      .then((response) => {
        setCurrencies(Object.keys(response.data.conversion_rates));
        setExchangeRate(response.data.conversion_rates[toCurrency]);
        setLastUpdated(new Date().toLocaleString());
      })
      .catch((error) => console.error('Exchange Rate Error:', error));
  }, [fromCurrency, toCurrency]);

  // Fetch country currency symbols
  useEffect(() => {
    fetch('https://aaapis.com/api/v1/info/countries/', {
      method: 'GET',
      headers: {
        Authorization: 'Token 4dcba1cb68b93a32e3151f1851786fc5cd2f7c97',
        'Content-Type': 'application/json',
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setCountrySymbols(data.countries || []);
      })
      .catch((error) => console.error('Country API Error:', error));
  }, []);

  // Convert currency
  useEffect(() => {
    if (exchangeRate !== null) {
      setConvertedAmount((amount * exchangeRate).toFixed(2));
    }
  }, [amount, exchangeRate]);

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const getCurrencySymbol = (currencyCode) => {
    const country = countrySymbols.find((c) => c.currency.code === currencyCode);
    
    return country ? country.currency.symbol : '';
  };

  return (
    <div className="converter-wrapper">
      <div className="converter-container">
        <h1>Currency Converter</h1>

        {/* Amount Input */}
        <div className="input-section">
          <label>Amount</label>
          <div className="amount-input">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
            />
            <span className="currency-symbol">{getCurrencySymbol(fromCurrency)}</span>
          </div>
        </div>

        {/* Currency Selection */}
        <div className="currency-section">
          {/* From Currency */}
          <div className="currency-input">
            <label>From</label>
            <div className="select-wrapper">
              <div className="currency-flag">
                <img
                  src={`https://flagcdn.com/24x18/${fromCurrency
                    .slice(0, 2)
                    .toLowerCase()}.png`}
                  alt=""
                />
              </div>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
              >
                {currencies.map((currency) => (
                  <option key={currency} value={currency}>
                    {currency} ({getCurrencySymbol(currency)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Swap Button */}
          <button className="swap-button" onClick={handleSwapCurrencies}>
            ↔
          </button>

          {/* To Currency */}
          <div className="currency-input">
            <label>To</label>
            <div className="select-wrapper">
              <div className="currency-flag">
                <img
                  src={`https://flagcdn.com/24x18/${toCurrency
                    .slice(0, 2)
                    .toLowerCase()}.png`}
                  alt=""
                />
              </div>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
              >
                {currencies.map((currency) => (
                  <option key={currency} value={currency}>
                    {currency} ({getCurrencySymbol(currency)})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Conversion Result */}
        <div className="result-section">
          <div className="exchange-rate">
            <span className="rate-icon">📊</span>
            1 {fromCurrency} = {exchangeRate} {toCurrency}
            <div className="update-time">Updated: {lastUpdated}</div>
          </div>

          <div className="converted-amount">
            <span className="amount">{convertedAmount}</span>
            <span className="currency">{toCurrency}</span>
          </div>
        </div>

        <button
          className="refresh-button"
          onClick={() => window.location.reload()}
        >
          Refresh Rates
        </button>
      </div>
    </div>
  );
};

export default CurrencyConverter;
