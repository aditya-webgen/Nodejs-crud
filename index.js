import express from "express";
const app = express();
import mongoose from "mongoose";
import Crudroutes from "./routes/crudRoutes.js";
import { ConnectDB } from "./config/database.js";

ConnectDB();

const PORT = process.env.PORT

app.use('/api/crud/', Crudroutes);
app.use("/uploads", express.static("uploads"));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;