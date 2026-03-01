const app=require("../MoodifyBackend/src/app");
const connectToDB=require("../MoodifyBackend/src/config/database");

connectToDB();

app.listen(3000,()=>{
    console.log("server ir Running on port 3000");
    
})
