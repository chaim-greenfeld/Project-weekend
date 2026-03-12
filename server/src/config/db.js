import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URL = process.env.MONGO_URI;

const DB_NAME = "user-database";
const COLLECTION_NAME = "users";

let mongocClient = null;
let mongoConn = null;

export async function initMongoDb() {
  try {
    mongocClient = new MongoClient(MONGO_URL);
    await mongocClient.connect();
    console.log("mongo connected");
    mongoConn = mongocClient.db(DB_NAME);

    const usersCollection = mongoConn.collection(COLLECTION_NAME);
    await usersCollection.createIndex({  agentCode: 1 }, { unique: true });
    console.log("Database initialized and unique index created on 'agentCode' ");
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
}

export async function getMongoDb() {
  if (!mongoConn) {
    if (!mongocClient) {
      mongocClient = new MongoClient(MONGO_URL);
      await mongocClient.connect();
    }
    mongoConn = mongocClient.db(DB_NAME);
  }
  return mongoConn;
}

export async function closeConnection() {
  if (mongocClient) {
    await mongocClient.close();
    mongocClient = null;
    mongoConn = null;
  }
}

const COLLECTION_NAME_REPORTS = "reports"

let mongocClientReports = null;
let mongoConnReports = null;


export async function connectmongoRports() {
  try {

    mongocClientReports = new MongoClient(MONGO_URL)
    await mongocClientReports.connect()
    console.log("mongo connected to reports");
    mongoConnReports = mongocClientReports.db(DB_NAME)

  }catch (err){
    console.log(err)
    throw err
  }
}


export async function getconnRports() {
  if (!mongoConnReports) {
      if (!mongocClientReports) {
        mongocClientReports = new MongoClient(MONGO_URL);
        await mongocClientReports.connect();
      }
      mongoConnReports = mongocClientReports.db(DB_NAME);
    }
    return mongoConnReports;
}
