const express=require("express");
const route=express.Router();
const patientController=require("../controllers/patientController");

route.get("/",patientController.home);
route.get("/addPatient",patientController.addPatientPage);
route.post("/addPatient",patientController.addPatient);
route.get("/viewPatients",patientController.viewPatients);
route.get("/deletePatient/:id",patientController.deletePatient);
route.get("/updatePatient/:id",patientController.updatePatientPage);
route.post("/updatePatient/:id",patientController.updatePatient);
route.get("/searchPatient",patientController.searchPatient);

module.exports=route;