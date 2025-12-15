import express from "express";
const router = express.Router();
import { getUsers, findUser, CreateUsers, UpdateUsers, DeleteUsers } from "../controller/cruds.controller.js";
import multer from "multer";
import path from "path";
// import { error } from "console";

const storage = multer.diskStorage({
    destination:(req, file, cb) =>{
        cb(null, 'uploads');
    },
    filename:(req, file, cb) =>{
        const newFileName = Date.now() + path.extname(file.originalname);
        cb(null, newFileName)
    }
});

const fileFilter = (req, file, cb) => {
    if(file.mimetype.startsWith('image/')){
        cb(null, true)
    } else {
        cb(new Error('Only images are allowed!'), false)
    }
}

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 1024 * 1024 * 3
    }
});

// Create a new record
router.get('/all', getUsers);

router.post('/find-user/:id', findUser);

router.post('/create', upload.single('image'), CreateUsers);

router.put('/update/:id', upload.single("image"), UpdateUsers)

router.delete('/delete/:id', DeleteUsers);

export default router;
