const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
        if (!uri) throw new Error("Mongo URI is not defined");

        console.log(`Connecting to MongoDB at: ${uri}`);

        const conn = await mongoose.connect(uri, {
            // Standard timeout for Atlas or local
            serverSelectionTimeoutMS: 30000,
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        console.error("CRITICAL: MongoDB Connection Failed.");
        // We do NOT exit here, so the server stays alive to log more errors if retry happens, 
        // or to allow frontend to show 'Server Error' instead of dead connection.
    }
};

module.exports = connectDB;
