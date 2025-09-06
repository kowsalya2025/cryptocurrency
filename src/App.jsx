import { CurrencyProvider, useCurrency } from "./context/CurrencyContext";
import CryptoList from "./components/CryptoList";

function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="currency-selector">
      <label>Select Currency: </label>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        <option value="usd">USD</option>
        <option value="inr">INR</option>
        <option value="gbp">GBP</option>
      </select>
    </div>
  );
}

function AppContent() {
  return (
    <div>
      <CurrencySelector />
      <CryptoList />
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <AppContent />
    </CurrencyProvider>
  );
}

