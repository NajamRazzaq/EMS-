import mongoose from "mongoose";

mongoose.connect(`${process.env.MONGODB_URI}/EMS`)
.then(()=> {
    console.log('connected');
}) 
.catch((e) => {
    console.log(e);
    
})


module.exports = mongoose.connection;