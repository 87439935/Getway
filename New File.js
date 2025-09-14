console.log( "Hello World!" );const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Webhook endpoint
app.post("/webhook", (req, res) => {
  console.log("Webhook data:", req.body);

  // Example wallet update logic
  // const { userId, amount } = req.body;
  // Database update code yaha aaega

  res.status(200).send({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));