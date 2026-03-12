import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors"
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";

import { getMongoDb, initMongoDb, connectmongoRports, getconnRports } from "./src/config/db.js";

import adminRoutes from './src/routes/adminRoutes.js'
import authRoutes from './src/routes/authRoutes.js'
import reportRoutes from './src/routes/reportRoutes.js'


// =========
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// ========
dotenv.config();

const app = express();
const PORT = process.env.PORT;


app.use(cors({origin: "http://localhost:5173",credentials: true}))
app.use(express.json());
app.use(cookieParser())
app.use(morgan("tiny"));
app.use(fileUpload())


app.use(async (req, res, next) => {
  try {
    req.mongoConn = await getMongoDb();
    req.mongoConnReports = await getconnRports();
    
    next();
  } catch (err) {
    next(err);
  }
});
// ===================================

app.use('/auth', authRoutes)
app.use('/reports', reportRoutes)
app.use('/admin', adminRoutes)


// ====================================
app.listen(PORT, async () => {
  
  await initMongoDb();
  await connectmongoRports();
  console.log(`Server is running on port ${PORT}...`);
});
