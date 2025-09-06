import { useEffect, useState } from "react";
import { useCurrency } from "../context/CurrencyContext";
import { useFetch } from "../hooks/useFetch";
import CryptoCard from "./CryptoCard";

export default function CryptoList() {
  const { currency } = useCurrency();
  const [refresh, setRefresh] = useState(0);

  // API URL (CoinGecko free endpoint)
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=${currency}`;

  const { data, loading, error } = useFetch(url);

  // Auto-refresh every 10s
  useEffect(() => {
    const interval = setInterval(() => {
      setRefresh((r) => r + 1); // trigger re-render
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="crypto-list">
      <h1>Crypto Price Tracker</h1>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {data && (
        <div className="cards">
          <CryptoCard
            name="Bitcoin (BTC)"
            price={data.bitcoin?.[currency]}
            currency={currency}
          />
          <CryptoCard
            name="Ethereum (ETH)"
            price={data.ethereum?.[currency]}
            currency={currency}
          />
          <CryptoCard
            name="Dogecoin (DOGE)"
            price={data.dogecoin?.[currency]}
            currency={currency}
          />
        </div>
      )}
    </div>
  );
}
