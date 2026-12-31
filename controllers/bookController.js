const books=require('../models/bookModel')

//add book

exports.addBookController=async(req,res)=>{
    console.log("Inside add Book controller");
    //get book details from req body
    const {title,author,imageURL,pages,price,discountPrice,abstract,publisher,isbn,language,category} = req.body
    const uploadImages = req.files.map(item=>item.filename)
    const sellerMail = req.payload
    console.log("title,author,imageURL,pages,price,discountPrice,abstract,publisher,isbn,language,category,uploadImages,sellerMail");
    
    
    //check book existing
    const existingBook=await books.findOne({title,sellerMail})
    //if books already exists:send response as denied
    if(existingBook){
        res.status(409).json("Book already exists...operation denied")
    }else{
        //else:add books to db,send success res to client
        const newBook=await books.create({
           title,author,imageURL,pages,price,discountPrice,abstract,publisher,isbn,language,category,uploadImages,sellerMail 
        })
        res.status(201).json(newBook)
    }
    
}

//get latest books
exports.getHomePageBookController=async(req,res)=>{
    console.log("Inside getHomePageBookController");
    const homeBooks=await books.find().sort({_id:-1}).limit(4)
    res.status(200).json(homeBooks)
}

//get all books excluding logined used uploaded book
exports.getBooksPageController=async(req,res)=>{
    console.log("Inside getBookPageController");
    const loginUserMail=req.payload
    const allBooks=await books.find({sellerMail:{$ne:loginUserMail}})
    res.status(200).json(allBooks)
}

//get user upload books : display books uploaded by logined user
exports.getUserUploadBookController=async(req,res)=>{
    console.log("Inside getUserUploadBookController");
    const loginUserMail=req.payload
    const userUploadBooks=await books.find({sellerMail:loginUserMail})
    res.status(200).json(userUploadBooks)
}