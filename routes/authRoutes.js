const express=require('express'); 
const { getRegister, getLogin, register, login, logout } = require('../controllers/authControllers');
const authRoute=express.Router();
authRoute.get("/auth/login", getLogin)
authRoute.get("/auth/register", getRegister)
authRoute.post("/auth/register",register)
authRoute.get('/auth/logout',logout)
//!main login logic 
authRoute.post("/auth/login", login );
module.exports=authRoute;