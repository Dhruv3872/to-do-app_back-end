- The project to serve as the back-end of the app "to-do-app-2".

## Changes introduced in this commit:

- Installed `express` package to introduce API routes etc. in the future commits.
- Installed `jsonwebtoken` package to enable JWT-based user authentication for the app.
- Installed `sequelize-cli` package as a development dependency to utilise it  
  to create database migrations using `sequelize` ORM.
- Added `express` in the app's main file, i.e., `index.js` to initialise the app  
  as an express app.
- Used `sequelize cli` to create files needed to make the database migrations work.  
  Then used the CLI to create a migration to create `Users` table, though I had to  
  manually change the migration file's extension to `.cjs` from `.js`  
  since our project uses ES6 modules whereas `Sequelize` default is still `CommonJS`  
  and since the extention change was the easiest way to fix the error raised  
  by the inconsistency.
- Added `config/config.js` created by `sequelize cli` in `.gitignore`  
  to avoid exposing database credentials to the version control system.
