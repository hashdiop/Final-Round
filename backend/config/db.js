import mongoose from "mongoose";

const ConnectDB = async ()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log('Connected successfully to : --| '+conn.connection.name+' |-- Database');
        
    } catch (error) {
        console.log(error.message);
        process.exit(1)
    }
}

export default ConnectDB