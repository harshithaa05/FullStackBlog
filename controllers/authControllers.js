const passport = require('passport');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const asyncHandler = require('express-async-handler');
 
exports.getRegister=asyncHandler((req,res)=>{
    res.render("register", {
       title: "Register",
        error: null });
 })
 exports.register=asyncHandler(async(req,res)=>{
    const {username,email,password}=req.body;
    try{
     //check if the user exists
    const user=await User.findOne({email});
    if(user){
        return res.render("register",{
          title:"Register",
          userName:username,
          error:"Already User Exists",
        });
    } 
    //hash password
    const hashPw=await bcrypt.hash(password,10);
    //create new user
     const newUser=new User({
          username,
          email,
          password:hashPw,
        });
        //save user
        await newUser.save();
        res.redirect("/auth/login");
    }
     catch(e){
       return res.render("register",{
        title:"Register",
        user:username,
        error:e.message,
       })
     }
});
exports.getLogin=asyncHandler((req,res)=>{
    console.log(req.user);
    res.render("login",{
      title:"login",
      error:"",
      user:req.user,
    });
});
exports.login=asyncHandler(async (req, res,next) => {
    passport.authenticate("local", (err, user, info) => {
  //iif function=immediately invoked function
    if (err) return next(err);

    // If login failed
    if (!user) {
      return res.render("login", {
        title: "Login",
        error: info?.message || "Invalid credentials",
      });
    }

    // If login success
    req.logIn(user, (err) => {
      if (err) return next(err);
      
      // Redirect after login
      return res.redirect("/user/profile"); 
    });
   })(req,res,next);
});
exports.logout=asyncHandler((req,res,next)=>{
   req.logout((err)=>{
    if(err){
      return next(err);
    }
    res.redirect('/auth/login');
   });
});