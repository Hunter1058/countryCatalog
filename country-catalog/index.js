require("dotenv").config();

let express = require("express");
let app = express();
let path = require("path");
let bodyParser = require("body-parser");
let session = require("express-session");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

const port = process.env.PORT || 3000;

// These settings belong in the .env file, not in the code
if (!process.env.LOGIN_USERNAME || !process.env.LOGIN_PASSWORD || !process.env.SESSION_SECRET) {
    throw new Error("Please set LOGIN_USERNAME, LOGIN_PASSWORD, and SESSION_SECRET in .env");
}

// Trust the hosting service's proxy when running online
if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    }
}));

let authRoutes = require("./routes/auth");
let countryRoutes = require("./routes/countries");

app.use("/", authRoutes);
app.use("/", countryRoutes);

app.listen(port, () => console.log("The server is listening on port " + port));
