const express = require("express");

const app = express();
const PORT = 3000;


app.use(express.json());


let users = [
  { id: 1, name: "Alice", age: 22 },
  { id: 2, name: "Bob", age: 25 },
];


app.get("/", (req, res) => {
  res.send("Express server is running 🚀");
});



app.post("/api/users", (req, res) => {
  const { name, age } = req.body;

  const newUser = {
    id: users.length + 1,
    name,
    age,
  };

  users.push(newUser);

  
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
