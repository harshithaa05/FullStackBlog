const express = require("express");
const { getUserProfile, getEditForm,updateProfile,deletePost } = require("../controllers/userController");
const {ensureAuthenticated} = require("../middleware/auth");
const upload = require("../config/multer");

const userRoute = express.Router();

userRoute.get("/profile", ensureAuthenticated, getUserProfile);
//render edit page form 
userRoute.get("/edit",ensureAuthenticated,getEditForm);
userRoute.put("/profile",ensureAuthenticated, upload.single("profilePicture"),updateProfile);
//delete
userRoute.post("/delete",ensureAuthenticated,deletePost);
userRoute.delete
module.exports = userRoute;