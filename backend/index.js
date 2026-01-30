import express from "express";
import cors from "cors";
import { Connection, PublicKey } from "@solana/web3.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
// Connect to Solana Devnet
const connection = new Connection("https://api.devnet.solana.com");

// Merchant wallet address (replace with your Phantom wallet)
const MERCHANT_WALLET = process.env.MERCHANT_WALLET;

// Check payments endpoint
app.get("/check-payment/:amount", async (req, res) => {
  const amount = parseFloat(req.params.amount);

  try {
    const publicKey = new PublicKey(MERCHANT_WALLET);
    const balanceLamports = await connection.getBalance(publicKey);
    const balanceSOL = balanceLamports / 1e9;

    res.json({
      success: true,
      balance: balanceSOL,
      expectedAmount: amount,
      paid: balanceSOL >= amount,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log("🚀 Backend running on http://localhost:${PORT} ");
});
