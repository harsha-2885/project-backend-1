// src/index.js
import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./db/index.js"; // <-- relative path inside src

dotenv.config({ path: "./.env" }); // .env is at root, one level up from src

const port = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Example app listening on port http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
    process.exit(1);
  });