const knex = require("knex")({
    client: "pg",
    connection: {
        host: process.env.DB_HOST || "localhost",
        user: process.env.DB_USER || "postgres",
        password: process.env.DB_PASSWORD || "",
        database: process.env.DB_NAME || "country_catalog",
        port: Number(process.env.DB_PORT || 5432),
        ssl: process.env.DB_SSL === "true"
    }
});

module.exports = knex;
