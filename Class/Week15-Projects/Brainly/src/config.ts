import dotenv from 'dotenv';
dotenv.config();

interface Config {
    MongoURL: string;
    JWT_Secret: string;
    GOOGLE_CLIENT_ID: string;
    GOOGLE_CLIENT_SECRET: string;
    GOOGLE_CALLBACK_URL: string;
}

export const config: Config = {
    MongoURL: process.env.MONGO_URL || '',
    JWT_Secret: process.env.JWT_Secret || '',
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '',
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || '',
    GOOGLE_CALLBACK_URL: process.env.GOOGLE_CALLBACK_URL || '',
}