# SEM-commission
GitHub repository for Group 6 of the Software Engineering &amp; Modeling course at Turku University of Applied Sciences. Below are included instructions on how to build
and configure this application.

### Database Migration
1. Choose your preferred SQL database (MySQL, SQLite, postgresql, etc...)
2. Create a configuration provider file for that database in src/config
3. Import that configuration and replace the existing config instance with that configuration
4. Create a new database migration with the command `npm run migrate:create`
5. When the migration is created, run the command `npm run migrate:up`
6. Your database is now configured

### Running Docker
1. Install the Docker application
2. Navigate to this directory in your terminal and run `docker-compose build`
3. Run the container with the command `docker-compose up -d`
4. Run the db migration with `docker-compose exec api npx mikro-orm-esm migration:up`
5. Preview the container in the Docker desktop application