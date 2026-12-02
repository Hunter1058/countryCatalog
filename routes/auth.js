let express = require("express");
let router = express.Router();

router.get("/", (req, res) => {
    res.render("index", { loggedIn: req.session.loggedIn, error: null });
});

router.post("/login", (req, res) => {
    if (req.body.username === process.env.LOGIN_USERNAME &&
        req.body.password === process.env.LOGIN_PASSWORD) {
        // Start a new session when somebody logs in
        req.session.regenerate(err => {
            if (err) {
                console.log(err);
                return res.status(500).send("Could not log in. Please try again.");
            }
            req.session.loggedIn = true;
            res.redirect("/");
        });
    } else {
        res.status(401).render("index", {
            loggedIn: false,
            error: "Incorrect username or password. Try again."
        });
    }
});

router.get("/logout", (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.log(err);
            return res.status(500).send("Could not log out. Please try again.");
        }
        res.clearCookie("connect.sid");
        res.redirect("/");
    });
});

module.exports = router;
