const LocalStrategy=require('passport-local').Strategy;
const bcrypt=require('bcryptjs');
const User=require('../models/User');
module.exports=function(passport){
    //define the local strategy with email and password authentication
    passport.use(new LocalStrategy({usernameField:"email"},
    async(email,password,done)=>{
  try{
  //find the user
  const user=await User.findOne({email});
  if(!user){
    return done(null,false,{
        message:"User not found with that email",
    });
  }
  //compare the provided pw with the hashed pw in db
  const isMatch=await bcrypt.compare(password,user.password);
  if(!isMatch){
    return done(null,false,{message:"Incorrect Pw"});
  }
  //authentication is successful,return the user object
  return done(null,user);
  }catch(error){
     return done(error);
  }
    }))
   //serialize the user :determine which data of the user object should be stored in the session.Here,we store the user id
   passport.serializeUser(function(user,done){
    done(null,user.id);
   })
   //deserialize the user object based on the user id stored in the DB
  passport.deserializeUser(async (id, done) => {
    try{
     const user=await User.findById(id);
     done(null,user);
    }catch(e){
     done(e);
    }
   })
}