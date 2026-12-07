const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected Sucessfully");
    } catch (error) {
        console.error('mongodb connection failed');
        process.exit(1);
    }
}

module.exports = connectDb;