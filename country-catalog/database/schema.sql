-- Run this script in the country_catalog PostgreSQL database

CREATE TABLE IF NOT EXISTS country (
    country_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    country_name VARCHAR(30) NOT NULL,
    popular_site VARCHAR(50) NOT NULL,
    capital VARCHAR(30) NOT NULL,
    population INTEGER NOT NULL CHECK (population >= 0),
    visited VARCHAR(1) CHECK (visited IN ('Y', 'N'))
);
