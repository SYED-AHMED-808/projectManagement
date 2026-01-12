import mongoose from "mongoose";


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongodb is connected")
    } catch (error) {
        console.error("Mongodb connection Error", error)
        process.exit(1)
    }
}

export default connectDB;