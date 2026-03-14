const express = require("express");
const app = express();

app.use(express.json());

let contacts = [];

app.post("/contacts", (req, res) => {
  const contact = req.body;
  contacts.push(contact);
  res.json({ message: "Contact added", contact });
});

app.get("/contacts", (req, res) => {
  res.json(contacts);
});

app.put("/contacts/:id", (req, res) => {
  const id = req.params.id;
  contacts[id] = req.body;
  res.json({ message: "Contact updated", contact: contacts[id] });
});

app.delete("/contacts/:id", (req, res) => {
  const id = req.params.id;
  contacts.splice(id, 1);
  res.json({ message: "Contact deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});