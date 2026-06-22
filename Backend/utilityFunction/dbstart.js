
const mongoose = require("mongoose")
async function main(){
     await mongoose.connect('mongodb://127.0.0.1:27017/crudDb');
}

main().then((res)=>{
    console.log("db connected successfully")
}).catch((err)=>{
    console.log("somthing went wrong while connecting the db! ",err);
})
