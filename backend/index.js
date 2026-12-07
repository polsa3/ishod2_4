const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

// Parser za JSON podatke
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
// CORS
app.use(cors({origin: '*'}))

app.post("/pozdrav", (req, res) => {
  const k_ime = req.body.ime;
  
  results = "Pozdrav "+ k_ime;
  console.log("Rezultat: "+results);
  return res.send(results);
});

app.get("/pozdrav/:ime", (req, res) => {
  const k_ime = req.params.ime;
  
  results = "Još jedan pozdrav "+ k_ime;
  console.log("Rezultat: "+results);
  return res.send(results);
});


app.listen(port, function () {
    console.log('Node app is running on port '+ port);
});

