/*
- continue with file handling
- working with express
- query parameters in express
- basic processing
*/

const PORT = 3000;
const fs = require("fs");

const express = require("express");

const app = express();
app.use(express.json());

const data = JSON.parse(fs.readFileSync("snacks.json"));

app.get("/snacks", (req, res) => {
  //console.log(req.query)

  const { name, price, qty } = req.query;
  if (name) {
    res.send(
      data.filter((obj) => {
        return obj.name == name;
      }),
    );
  }
  if (price) {
    //demo sending back diffferent status
    const snacks = data.filter((obj) => {
      return obj.price <= price;
    });
    if (!snacks) {
      //empty array
      return res.status(404).json({ eerror: "No snacks found" });
    }
    return res.send(snacks);
  }
  //if qty is passed in give me all snacks that have that much or more
  if (qty) {
    const snacks = data.filter((obj) => {
      return obj.qty >= qty;
    });
    if (snacks.length === 0) {
      return res.status(404).json({ error: "no snacks found" });
    }
    return res.send(snacks);
  }

  res.send(data);
});

//endpoint for adding snacks
app.post("/snacks", (req, res) => {
  const { name, price, qty } = req.body;
  //should add some validation
  if (!name || name.trim().length == 0) {
    return res.status(400).json({ success: false, error: "name is required" });
  }
  if (!Number.isFinite(price)) {
    return res
      .status(400)
      .json({ success: false, error: "valid price is required" });
  }
  if (!Number.isFinite(qty)) {
    return res
      .status(400)
      .json({ success: false, error: "valid qty is required" });
  }
  //res.json({ msg: "valid" });
  data.push(req.body);
  fs.writeFileSync("snacks.json", JSON.stringify(data, null, 2));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
