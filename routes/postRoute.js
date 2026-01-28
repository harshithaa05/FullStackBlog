const express=require("express");
const {getPostForm, createPost,getPosts,getPostsById, getEditPostForm, updatePost, deletePost}=require("../controllers/postController");
const upload = require("../config/multer");
const { ensureAuthenticated } = require("../middleware/auth");
 

const postRoute=express.Router();
postRoute.get("/add",getPostForm);

postRoute.post("/add",
    ensureAuthenticated,
    upload.array("images",5),
    createPost);
//get all posts
postRoute.get("/",getPosts)
//get post by id
postRoute.get("/:id",getPostsById)
postRoute.get("/:id/edit",ensureAuthenticated,getEditPostForm)
//actual update route
postRoute.put("/:id",ensureAuthenticated,upload.array(5) ,updatePost);
//delete post
postRoute.delete("/:id",deletePost);
module.exports=postRoute;
