import mongoose from "mongoose";

const crudSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  image: {
    type: String
  }
});

const CrudModel = mongoose.model('Crud', crudSchema);

export default CrudModel;