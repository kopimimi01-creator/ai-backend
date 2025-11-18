import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// CONTOH API untuk ambil data
app.get("/menu", async (req, res) => {
  const data = [
    { id: 1, name: "Kopi Latte", price: 20000 },
    { id: 2, name: "Matcha Latte", price: 25000 },
  ];
  res.json(data);
});

// SERVER
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
