const patientModel=require("../models/patientModel");

const patientController={
    home:(req,res)=>{
        res.render("patientHome");
    },

    addPatientPage:(req,res)=>{
        res.render("addPatient");
    },

    addPatient:async(req,res)=>{
        try{
            const {
                patientName,
                age,
                disease,
                doctorName,
                fees
            } = req.body;

            await patientModel.create({
                patientName,
                age,
                disease,
                doctorName,
                fees
            });
            res.redirect("/viewPatients");
        }catch(err){
            console.log(err);
        }

    },

    viewPatients:async(req,res)=>{
        try{
            const patients=await patientModel.find();
            res.render("viewPatients",{patients});
        }catch(err){
            console.log(err);
        }
    },

    deletePatient:async(req,res)=>{
        try{
            await patientModel.findByIdAndDelete(req.params.id);
            res.redirect("/viewPatients");
        }catch(err){
            console.log(err);
        }
    },

    updatePatientPage:async(req,res)=>{
        try{
            const patient=await patientModel.findById(req.params.id);
            res.render("updatePatient",{patient});
        }catch(err){
            console.log(err);
        }
    },

    updatePatient:async(req,res)=>{
        try{
            await patientModel.findByIdAndUpdate(
                req.params.id,
                req.body
            );
            res.redirect("/viewPatients");
        }catch(err){
            console.log(err);
        }
    },

    searchPatient:async(req,res)=>{
        try{
            const patient=await patientModel.find({
                patientName:req.query.patientName
            });
            res.render("viewPatients",{patients:patient});
        }
        catch(err){
            console.log(err);
        }
    }
}

module.exports=patientController;