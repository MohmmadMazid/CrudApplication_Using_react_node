const mongoose    =  require("mongoose");
const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        
    },
    rollno:{
        type:String,

    },
    collegeName:{
        type:String,
    },
    age:{
        type:Number
    },
    subjects:{
        type:Array
    }

})

const student = mongoose.model('student',studentSchema);
module.exports = student