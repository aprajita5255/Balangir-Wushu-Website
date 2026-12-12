import dns from 'node:dns';
import mongoose from 'mongoose';

export async function connectDB(uri) {
    if (!uri) {
        throw new Error('MONGODB_URI is missing. Check server/.env');
    }
    dns.setServers(['8.8.8.8', '1.1.1.1']);
    await mongoose.connect(uri);
    console.log(`Database connected: ${mongoose.connection.name}`);
}