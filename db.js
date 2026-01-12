const sqLite3 = require("sqlite3").verbose();
const path = require("path");
const dbPath = path.resolve(__dirname,"database.db");
const db = new sqLite3.Database(dbPath,(error)=>{
    if(error){
        console.log("cos tam");
    }else{
        console.log("połączeni");
    }
})
module.exports = db