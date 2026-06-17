require('dotenv').config()
const connectDB = require('./src/db/mongodb')
const { connectDBP, sequelize } = require("./src/db/postgres");
const app = require('./src/app')


connectDB();
connectDBP();

app.listen(8000, ()=>{
    console.log("The Server is live on http://localhost:8000");    
})