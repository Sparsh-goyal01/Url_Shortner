require("dotenv").config();

const express = require("express");
const app = express();
const PORT = Number(process.env.PORT) || 8005;
const URL = require("./models/url");
const path = require("path");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
// routes
const UrlRoute = require("./routes/url");

// middlewares
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

// SSR
app.set("view engine", "ejs");
app.set('views', path.resolve("./views"));

app.get("/", (req, res) => res.redirect("/url"));


// mongoDB connection
mongoose
.connect(process.env.MONGO_URL)
.then(() => console.log("Mongo Connected!"))
.catch((err) => console.log("Error occured"));


// Route call
app.use("/url", UrlRoute);

app.listen(PORT, () => console.log("Server Started"));