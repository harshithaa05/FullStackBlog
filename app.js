require("dotenv").config();
const express=require('express');
const session=require('express-session');
const app=express();
const MongoStore=require('connect-mongo');
const mongoose=require('mongoose');
const passport=require('passport');
const authRoute = require('./routes/authRoutes');
const passportConfig = require("./config/passport"); 
const postRoute = require("./routes/postRoute");
const errorHandler = require("./middleware/errorHandler"); 
const commentRoutes = require("./routes/commentRoute");
const methodOverride=require("method-override");
const userRoute = require("./routes/userRoute");
const port=process.env.PORT ||1092;
//!ejs
app.set("view engine","ejs")
app.use(express.urlencoded({ extended: true }));
//session middleware
app.use(
    session({
        secret:"keyboard cat",
        resave:false,
        saveUninitialized:false,
        store:MongoStore.create({mongoUrl:process.env.MONGODB_URL}),
    })
)
//adding method override as a middleware
app.use(methodOverride('_method'));
//passport
passportConfig(passport);
app.use(passport.initialize());
app.use(passport.session());
 
 app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});
//!Home route
app.get("/",(req,res)=>{
    res.render("home",{
        user:req.user,
        error:"",
        title:"Home"
    });
});
//!routes
app.use('/',authRoute);
//!post route
app.use("/posts",postRoute);
app.use('/', commentRoutes);
//!user route
app.use("/user",userRoute);
//!error handler
app.use(errorHandler);
//!CONNECT MONGODB
mongoose.connect(process.env.MONGODB_URL).then(()=>{ 
    console.log("connected");
 //!start the server
app.listen(port,console.log(`Server is up and running on http://localhost:${port}`))
}).catch((e)=>console.log(e));