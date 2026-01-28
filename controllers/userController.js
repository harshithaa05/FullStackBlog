const asyncHandler = require("express-async-handler");
const User=require("../models/User");
const Post = require("../models/Post");
const File= require("../models/File");
const cloudinary = require("../config/cloudinary");
const Comment=require("../models/Comment");

//get user profile
exports.getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    return res.render("login", {
      title: "Login",
      error: "User not found",
      user: null,
    });
  }

  // Fetch logged-in user's posts
  const posts = await Post.find({ author: req.user._id })
    .sort({ createdAt: -1 }); // newest first

  res.render("Profile", {
    title: "Profile",
    user,
    posts,
    postCount: posts.length,
    error: "",
  });
});
//edit the get profile form
exports.getEditForm = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");

  if (!user) {
    return res.render("login", {
      title: "Login",
      error: "User not found",
      user: null,
    });
  } 
  res.render("editProfile", {
    title: "Edit Profile",
    user, 
    error: "",
  });
});
//update the form
exports.updateProfile = asyncHandler(async (req, res) => {
  const {username,email,bio}=req.body;
  const user = await User.findById(req.user._id).select("-password");

  if (!user) {
    return res.render("login", {
      title: "Login",
      error: "User not found",
      user: req.user,
    });
  } 
  user.username=username||user.username;
  user.email=email||user.email;
  user.bio=bio||user.bio;
  if(req.file){
    if(user.profilePicture && user.profilePicture.public_id){
      await cloudinary.uploader.destroy(user.profilePicture.public_id);
    }
    const file = await File.create({
  url: req.file.path,
  public_id: req.file.filename,
  uploaded_by: req.user._id,
}); 
  user.profilePicture={
    url:file.url,
    public_id:file.public_id,
  }
}
  await user.save();
  res.render("editProfile",{
   title:"Edit Profile",
   user,
   error:"",
   success:"Profile updated Successfully",
  });
});
//!deleting the post
exports.deletePost=asyncHandler(async(req,res)=>{
  const user=await User.findById(req.user._id);
  if(!user){
    res.render("login",{
      title:"Login",
      user:req.user,
      error:"Not Found",
    })
  }
  //delete the user profile picture form cloudinary
  if(user.profilePicture && user.profilePicture.public_id){
    await cloudinary.uploader.destroy(user.profilePicture.public_id);
  }
  //delete all post created by the author
  const posts=await Post.find({author:req.user._id});
  for(const post of posts){
    for(const image of post.images){
       await cloudinary.uploader.destroy(image.public_id);
    }
    await Comment.deleteMany({post:post._id});
    await Post.findByIdAndDelete(post._id);
  }
  //delete the comment made by the user
  await Comment.deleteMany({author:req.user._id});
  //delete all the files uploaded by the user
  const files=await File.find({uploaded_by:req.user._id});
  for(const file of files){
    await cloudinary.uploader.destroy(file.public_id);
  }
  //delete the user
  await User.findByIdAndDelete(req.user._id);
  res.redirect("/auth/register");
})