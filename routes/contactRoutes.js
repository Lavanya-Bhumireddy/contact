const express=require("express");
const router=express.Router();
const {getallContacts,createContact,updateContact,deleteContact,getContact}=require("../controllers/contactController")
const validateToken=require("../middleware/validateToken");

router.use(validateToken);
router.route("/").get(getallContacts).post(createContact);

router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);


module.exports=router;