const multer=require('multer')

const storage=multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,'./uploads')
    },
    filename:(req,file,callback)=>{
        callback(null,`Image-${Date.now()}-${file.originalname}`)
    }
})
const filefilter=(req,file,callback)=>{
    if(file.mimetype.startsWith("image/")){
        callback(null,true)
    }else{
        callback(null,false)
    }
}

const multerMiddleware=multer({
    storage,
    fileFilter: filefilter
})

module.exports=multerMiddleware