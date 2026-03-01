require("dotenv").config();
const mongoose=require('mongoose');

 function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
       console.log("connected To Database");
    })
   .catch((err)=>{
      console.log("error message are",err);
      
   })
}

module.exports=connectToDB;
