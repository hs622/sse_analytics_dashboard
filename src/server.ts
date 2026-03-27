import { Request } from "express";
import app from "./app.js";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
  debug: true,
});

// Envorinment Variables
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://192.168.0.101:${PORT}`);
});
