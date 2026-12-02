# Country Catalog

A simple full-stack website for an IS class assignment. Built with Node.js, Express, EJS, Knex, PostgreSQL, Bootstrap, and express-session. It follows the same routes and `.then()` / `.catch()` style as the Cougar Bytes example project.

## What it does

- Anyone can open the landing page and see the image and login form.
- After signing in, the home page shows a **Maintain Countries** button.
- The Countries page lists every record, with **Edit**, **Delete**, and **Map** on each row.
- **Add Country** is at the bottom of the Countries page.
- Add and Edit let you change every field except `country_id`, which PostgreSQL generates.
- Delete asks for confirmation. Map shows a Google Maps embed on its own page.
- Country pages and changes redirect to login when the user is signed out.

## Project files

```text
country-catalog/
  index.js                  Main Express application and sessions
  routes/auth.js            Login, logout, and landing page
  routes/countries.js       Country CRUD routes and validation
  database/db.js            PostgreSQL connection (Knex)
  database/schema.sql       Table creation script
  database/sample_data.sql  Optional example countries
  views/                    EJS pages
  public/                   CSS and the landing-page image
  .env.example              Environment settings to copy
```

## Run it on your Mac

1. Install Node.js and PostgreSQL if you do not have them already.
2. Open a Terminal in the `country-catalog` folder and run:

   ```bash
   npm install
   cp .env.example .env
   ```

3. Open `.env` and change the login password, session secret, and PostgreSQL settings. Keep this file private; do not commit it to GitHub.
4. Create a PostgreSQL database named `country_catalog` (or change `DB_NAME` to your database name).
5. Run `database/schema.sql` **in that database** using pgAdmin, Postgres.app, or `psql`. The table is called `country`.
6. Optional: run `database/sample_data.sql` once to see four example rows.
7. Start the website:

   ```bash
   npm start
   ```

8. Open `http://localhost:3000`. Log in with the `LOGIN_USERNAME` and `LOGIN_PASSWORD` values from your `.env` file.

If the database is not created yet, the landing page can load, but the Countries page will show a database connection error until PostgreSQL is configured.

## Hosting it later

- Put these project files in GitHub (without `.env` or `node_modules`).
- Create a hosted PostgreSQL database and run `database/schema.sql` there.
- Create a Node web service on your host, using `npm install` to build and `npm start` to start.
- Add the `.env` values as the host's environment variables; do not upload the `.env` file. Set `NODE_ENV=production` on the host, and use its assigned `PORT`.
- Set `DB_SSL=true` only if the remote PostgreSQL server requires encrypted connections. Certificate validation remains on.
- Use a strong login password and a long random session secret.

**Note:** This assignment version uses Express's default in-memory session store, like your example project. It works for a single-server class demonstration, but a real production app with multiple instances should use a persistent session store. The app has one login from `.env` and does not need a users table.

## Database fields

| Column | Type | Rules |
| --- | --- | --- |
| `country_id` | `INTEGER GENERATED ALWAYS AS IDENTITY` | Primary key, auto-numbered from 1 |
| `country_name` | `VARCHAR(30)` | Required |
| `popular_site` | `VARCHAR(50)` | Required |
| `capital` | `VARCHAR(30)` | Required |
| `population` | `INTEGER` | Required, whole number, 0 or higher |
| `visited` | `VARCHAR(1)` | Optional; `Y`, `N`, or `NULL` |

The add/edit routes validate length and number rules before trying to save them to PostgreSQL. The SQL table enforces its own type, null, and population rules too.
