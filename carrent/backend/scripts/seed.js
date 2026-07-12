import "dotenv/config";
import ConnectDB from "../config/db.js";
import { seedDefaultData } from "../data/seedData.js";

await ConnectDB();
await seedDefaultData();
process.exit(0);
