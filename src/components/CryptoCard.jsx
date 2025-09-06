export default function CryptoCard({ name, price, currency }) {
  return (
    <div className="crypto-card">
      <h2>{name}</h2>
      <p>
        {price ? price.toLocaleString() : "--"} {currency.toUpperCase()}
      </p>
    </div>
  );
}
