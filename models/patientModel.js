const mongoose=require("mongoose");

const patientSchema=new mongoose.Schema({
    patientName:String,
    age:Number,
    disease:String,
    doctorName:String,
    fees:Number
});

module.exports=mongoose.model("PatientModel",patientSchema);