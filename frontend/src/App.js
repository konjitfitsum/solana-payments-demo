import { useState } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

const MERCHANT_WALLET = process.env.REACT_APP_MERCHANT_WALLET;

function App() {
  const [amount, setAmount] = useState(0.1);
  const [paid, setPaid] = useState(false);

  const paymentLink = `solana:${MERCHANT_WALLET}?amount=${amount}`;

  const checkPayment = async () => {
    const res = await axios.get(
      `http://localhost:4000/check-payment/${amount}`,
    );
    setPaid(res.data.paid);
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>💳 Solana Merchant Payment Demo</h1>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <h3>Scan to Pay:</h3>
      <QRCodeCanvas value={paymentLink} size={200} />

      <p>{paymentLink}</p>

      <button onClick={checkPayment}>Check Payment</button>

      {paid && <h2 style={{ color: "green" }}>✅ Payment Received!</h2>}
    </div>
  );
}

export default App;
