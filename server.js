const express = require("express");
const app = express();

const PORT = process.env.PORT || 10000;

app.get("/", (req, res) => {
  res.send("EUROMONT VS s.r.o працює");
});

app.listen(PORT, () => {
  console.log("Server running on " + PORT);
});
