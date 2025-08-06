import { Client } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

async function main() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
        console.error('DATABASE_URL is not set in the environment variables');
        return;
    }

    // Create a new client instance
    const client = new Client(connectionString);

    // Establishing the connection
    try {
        await client.connect();
        console.log('Connected to the database!');

        // You can add your database queries here
        // const res = await client.query('SELECT NOW()');
        let res  = await client.query("SELECT * FROM users")
        console.log(res.rows[0]);
        const res2 = await client.query("UPDATE users SET username='harkirat' WHERE id=1")
        res  = await client.query("SELECT * FROM users")
        console.log(res.rows[0]);
    } catch (err) {
        console.error('Error connecting to the database', err);
    } finally {
        await client.end();
        console.log('Connection to the database closed.');
    }
}

main();
