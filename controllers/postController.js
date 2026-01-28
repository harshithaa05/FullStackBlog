const asyncHandler = require("express-async-handler");
const Post = require("../models/Post");
const File = require("../models/File");
const cloudinary=require("../config/cloudinary");

//Rendering post form
exports.getPostForm=asyncHandler((req,res)=>{
    res.render("newPost",{
        title:"Create Post",
        user:req.user,
         error:"",
        success:"",
    });
});
exports.createPost=asyncHandler(async(req,res)=>{
    console.log("REQ BODY:", req.body); 
    const {title,content}=req.body;
    //validation
    // if(!req.files || req.files.length===0){
    //   return res.render("newPost",{
    //     title:"Create Post",
    //     user:req.user,
    //     error:"At least one image is required",
    //     success:"",
    //   })
    // }
    const images=await Promise.all(req.files.map(async(file)=>{
        //save the images to database
        const newFile=new File({
           url: file.path,
           public_id:file.filename,
           uploaded_by:req.user._id,
        });
        await newFile.save();
        console.log(newFile);
        return {
            url:newFile.url,
            public_id:newFile.public_id,
        };
    }))
   //create posts
   const newPost=new Post({
    title,
    content,
    author:req.user._id,
    images,
   });
   await newPost.save();
   res.render("newPost",{
    title:"Create Post",
    user:req.user,
    success:"Post successfully created",
    error:"",
   });
});
//get all posts
exports.getPosts=asyncHandler(async(req,res)=>{
    const posts=await Post.find().populate("author","username");
    res.render("posts",{
        title:"Posts",
        posts,
        user:req.user,
        success:"",
        error:"",
    });
});
//GET POST BY ID
exports.getPostsById=asyncHandler(async(req,res)=>{
    const post = await Post.findById(req.params.id)
  .populate("author", "username")
  .populate({
    path: "comments",
    populate: { path: "author", model: "User", select: "username" }
  });
      if (!post) {
    return res.status(404).render("error", {
      title: "Post Not Found",
      user: req.user,
      message: "This post does not exist",
    });
  }
    res.render("postDetails",{
        title:"Posts",
        post,
        user: req.user,
        success:"",
        error:"",
    });
});
//get edit post form 
exports.getEditPostForm=asyncHandler(async(req,res)=>{
const post = await Post.findById(req.params.id).populate("author");
  if(!post){
    return res.render('postDetails',{
    title:'Post',
    post,
    user:req.user,
    error:"POST NOT FOUND",
    success:"",
  })
  }
  res.render('editPost',{
    title:'Edit Post',
    post,
    user:req.user,
    error:"",
    success:"",
  });
}); 
//update the post in data base
exports.updatePost=asyncHandler(async(req,res)=>{
    const {title,content}=req.body;
    const post = await Post.findById(req.params.id);
    if(!post){
        return res.render("postDetails",{
            title:'Post',
            post,
            user:req.user,
            error:"POST NOT FOUND",
            success:"",
        });
    }
    if(post.author.toString() !== req.user._id.toString()){
        return res.render("postDetails",{
            title:'Post',
            post,
            user:req.user,
            error:"User is not authenticated to edit",
            success:"",
        });
    }
    post.title=title || post.title;
    post.content=content || post.content;
    if (req.files && req.files.length > 0) {

  // delete old images from cloudinary
  await Promise.all(
    post.images.map(image =>
      cloudinary.uploader.destroy(image.public_id)
    )
  );

  // upload new images
  post.images = await Promise.all(
    req.files.map(async (file) => {
      const newFile = new File({
        url: file.path,
        public_id: file.filename,
        uploaded_by: req.user._id,
      });

      await newFile.save();

      return {
        url: newFile.url,
        public_id: newFile.public_id,
      };
    })
  );
}
    await post.save();
    res.redirect(`/posts/${post._id}`);
});
//DELETE THE POST
exports.deletePost=asyncHandler(async(req,res)=>{
   const post = await Post.findById(req.params.id);
     if(!post){
        return res.render("postDetails",{
            title:'Post',
            post,
            user:req.user,
            error:"POST NOT FOUND",
            success:"",
        });
    }
    if(post.author.toString() !== req.user._id.toString()){
        return res.render("postDetails",{
            title:'Post',
            post,
            user:req.user,
            error:"User is not authenticated to edit",
            success:"",
        });
    }
    await Promise.all(
      post.images.map(async(image)=>{
        await cloudinary.uploader.destroy(image.public_id);
      })
    );
    await Post.findByIdAndDelete(req.params.id);
    res.redirect("/posts");
})