let express = require("express");
let router = express.Router();
let knex = require("../database/db");

// Send anyone who has not logged in back to the home page
function requireLogin(req, res, next) {
    if (req.session.loggedIn) {
        next();
    } else {
        res.redirect("/");
    }
}

// Every route in this file requires a login
router.use(requireLogin);

// Read the fields from the Add or Edit form
function getCountry(req) {
    return {
        country_name: typeof req.body.country_name === "string" ? req.body.country_name.trim() : "",
        popular_site: typeof req.body.popular_site === "string" ? req.body.popular_site.trim() : "",
        capital: typeof req.body.capital === "string" ? req.body.capital.trim() : "",
        population: typeof req.body.population === "string" ? req.body.population.trim() : "",
        visited: typeof req.body.visited === "string" && req.body.visited !== "" ? req.body.visited : null
    };
}

// Check the same rules that are in the PostgreSQL table
function validateCountry(country) {
    if (country.country_name.length === 0 || country.country_name.length > 30) {
        return "Country name is required and must be 30 characters or less.";
    }
    if (country.popular_site.length === 0 || country.popular_site.length > 50) {
        return "Popular site is required and must be 50 characters or less.";
    }
    if (country.capital.length === 0 || country.capital.length > 30) {
        return "Capital is required and must be 30 characters or less.";
    }
    if (!/^\d+$/.test(country.population) || Number(country.population) > 2147483647) {
        return "Population must be a whole number from 0 to 2,147,483,647.";
    }
    if (country.visited !== null && country.visited !== "Y" && country.visited !== "N") {
        return "Visited must be Y, N, or left blank.";
    }
    return null;
}

function checkId(req, res, next) {
    let id = req.params.id;
    if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) {
        return res.status(404).send("Country not found.");
    }
    next();
}

router.get("/countries", (req, res) => {
    knex.select().from("country").orderBy("country_id", "asc")
        .then(countries => {
            res.render("countries", { countries: countries });
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Database error. Please check your database connection.");
        });
});

router.get("/addCountry", (req, res) => {
    res.render("add", { country: {}, error: null });
});

router.post("/addCountry", (req, res) => {
    let country = getCountry(req);
    let error = validateCountry(country);

    if (error) {
        return res.status(400).render("add", { country: country, error: error });
    }

    knex.insert({
        country_name: country.country_name,
        popular_site: country.popular_site,
        capital: country.capital,
        population: Number(country.population),
        visited: country.visited
    }).into("country")
        .then(() => {
            res.redirect("/countries");
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Database error. Could not add the country.");
        });
});

router.get("/editCountry/:id", checkId, (req, res) => {
    knex.select().from("country")
        .where("country_id", req.params.id)
        .first()
        .then(country => {
            if (!country) {
                return res.status(404).send("Country not found.");
            }
            res.render("edit", { country: country, error: null });
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Database error. Could not find the country.");
        });
});

router.post("/editCountry/:id", checkId, (req, res) => {
    let country = getCountry(req);
    let error = validateCountry(country);
    country.country_id = req.params.id;

    if (error) {
        return res.status(400).render("edit", { country: country, error: error });
    }

    knex.update({
        country_name: country.country_name,
        popular_site: country.popular_site,
        capital: country.capital,
        population: Number(country.population),
        visited: country.visited
    }).from("country")
        .where("country_id", req.params.id)
        .then(count => {
            if (count === 0) {
                return res.status(404).send("Country not found.");
            }
            res.redirect("/countries");
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Database error. Could not edit the country.");
        });
});

router.post("/deleteCountry/:id", checkId, (req, res) => {
    knex.delete().from("country")
        .where("country_id", req.params.id)
        .then(() => {
            res.redirect("/countries");
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Database error. Could not delete the country.");
        });
});

router.get("/mapCountry/:id", checkId, (req, res) => {
    knex.select().from("country")
        .where("country_id", req.params.id)
        .first()
        .then(country => {
            if (!country) {
                return res.status(404).send("Country not found.");
            }
            res.render("map", { country: country });
        })
        .catch(err => {
            console.log(err);
            res.status(500).send("Database error. Could not show the map.");
        });
});

module.exports = router;
