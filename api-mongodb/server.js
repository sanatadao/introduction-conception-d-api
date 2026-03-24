require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database.config");

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
    return res.status(200).send("<h1 style=\"font-family: sans-serif;\">Bienvenue sur l'API!</h1>");   
});

connectDB();

const PORT = process.env.APP_PORT || 3000;

// Products routes
app.use('/products', require("./src/routes/products.routes"));

app.listen(PORT, () => {
    console.log(`Application démarrée sur : http://localhost:${PORT}`);
});