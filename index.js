import express from "express";

const app = express();

app.get('/', (req, res) => { 
  res.json([
    {
      id: 1,
      name: "rana",
      saliry:800000
    },
    {
      id: 2,
      name: "kaleem",
      saliry:600000
    },
    {
      id: 3,
      name: "abdul",
      saliry:700000
    },
  ])
});

app.listen(3000, () => {
  console.log(`server is running http://localhost:${3000}`);
});