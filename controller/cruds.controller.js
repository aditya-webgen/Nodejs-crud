import path from "path";
import CrudModel from "../models/crudModels.js";
import fs from "fs";

export const getUsers = async (req, res) => {
    try {
        const records = await CrudModel.find();
        res.status(200).json(records);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

export const findUser = async (req, res) => {
    try {
        const records = await CrudModel.findById(req.params.id);
        res.status(200).json(records);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

export const CreateUsers = async (req, res) => {
  try {
    const user = new CrudModel(req.body);

    if (req.file) {
      user.image = req.file.filename;
    }

    const newRecord = await user.save();
    res.status(201).json(newRecord);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const UpdateUsers = async (req, res) => {
    try{
        const existingUser = await CrudModel.findById(req.params.id);
        if(!existingUser){
            return res.status(404).json({ error: 'Record not found' });
        } else {
            if(req.file){
                if(existingUser.image){
                    const oldimagepath = path.join('./uploads/', existingUser.image);
                    fs.unlink(oldimagepath, (err)=>{
                        if(err) console.log('Faild to Delete Old image: ', err)
                    });
                }
            }
            req.body.image = req.file.filename;
        }
        
        const updateRecord = await CrudModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updateRecord);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

export const DeleteUsers = async (req, res) => {
    try {
        const deleteRecord = await CrudModel.findByIdAndDelete(req.params.id);
        if (!deleteRecord) {
            return res.status(404).json({ error: 'Record not found' });
        }

        if(deleteRecord.image){
            const filepath = path.join('./uploads/', deleteRecord.image);
            
            fs.unlink(filepath, (err)=>{
                if(err) console.log('Faild to Delete: ', err)
            });
        }
        res.status(200).json({ message: 'Record deleted successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}