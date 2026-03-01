const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({

    username:{
        type:String,
        unique:[true,"username already exist"],
        required:[true,"username required for register"]
    },
    email:{
        type:String,
        unique:[true,"email already exist"],
        required:[true,"email required for register"]
    },
    password:{
       type:String,
        unique:[true,"password already exist"],
        required:[true,"password required for register"],
        select:false,
    }
})

// userSchema.pre("save",function(next) {})
// userSchema.post("save",function (next){})


const userModel=mongoose.model("users",userSchema);

module.exports=userModel;