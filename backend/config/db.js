const mongoose=require('mongoose')

const connectDB=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log('connected successfully');
    } catch (error) {
        console.log('not connected',error);
    }
}

module.exports=connectDB;