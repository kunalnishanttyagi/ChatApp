import mongoose from "mongoose";

const dbConnect = async()=>{
    try {
        console.log(process.env.PORT)
        console.log("trying to connect mongo db")
        await mongoose.connect(process.env.MONGODB_CONNECT),
        console.log("DB connected Succesfully");
    } catch (error) {
        console.log(process.env.MONGODB_CONNECT)
        console.log("error occured while starting mongodb server")
        console.log(error);
    }
}
 

export default dbConnect