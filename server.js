const express = require("express");
const userRoutes = require("./routes/userRoutes");
const session = require("express-session");
const app = express();
const dotenv = require("dotenv")

dotenv.config()



app.set("view engine", "ejs");
app.use(express.static(__dirname + "/public"));
app.use(express.urlencoded());
app.use(express.json());

app.use(session({
    secret: process.env.SECRET_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false
    }
}))


app.use(userRoutes)

app.listen(3000, () => console.log("Server is running"));
