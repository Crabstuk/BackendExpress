const db = require("./db");
const express = require("express");
const cors = require("cors");
const e = require("express");
const app = express();

const arduinoIP = "192.168.1.133";

app.use(express.json());
app.use(cors());
app.get("/leds",(req,res) =>{
    const led1 = req.query.led1;
    const led2 = req.query.led2;
    res.status(200).json({
        message:{
            leds:{
                led1:led1,
                led2:led2
            }
        }
    })
    var bodyOfFetch;
    if(led1){
        if(led2){
            bodyOfFetch = JSON.stringify({led1:led1,led2:led2})
        }else{
            bodyOfFetch = JSON.stringify({led1:led1})
        }
    }else if(led2){
        bodyOfFetch = JSON.stringify({led2:led2})
    }else{
        bodyOfFetch = {}
    }
    /*fetch(arduinoIP,{
        method:"POST",
        headers:{ 'Content-Type': 'application/json'},
        body:bodyOfFetch
    }).then((resFetch)=>{
        if(resFetch.ok){
            console.log("updatedData");
        }else{
            console.log("thats for future me to figure out")
        }
    })*/
});


app.get("/e",(req,res)=>{
    db.all("SELECT * FROM e",[],(err,rows)=>{
        if(err){
            console.log("ERROR idfk");
            console.log(err)
        }else{
            return res.json(rows);
        }
    })
})
app.post("/e",(req,res)=>{
    const {name,email} = req.body;
    const sql = "INSERT INTO e (NAME, EMAIL) VALUES(?,?)";
    db.run(sql,[name,email],err=>{
        if(err){
            console.log("cant post sum ",err);
        }else{
             res.status(201).json({
                message:{
                    e:{
                        name:name,
                        email:email
                    }
                }
            })
        }
    });
})


app.get("/prezenty",(req,res) =>{
    const WasTheUserGood = req.query.WasTheUserGood
    db.all(`SELECT  * FROM Prezenty WHERE IsItAGoodGift=${WasTheUserGood} ORDER BY RANDOM() LIMIT 1;`,(err,rows) =>{
        if(err){
            console.log(`idfk also the error's: ${err}`)
        }else{
            return res.json(rows)   
        }
    })
})

/*app.post("/prezenty",(req,res) =>{
    const {NameOfGift,SourceOfGift,IsItAGoodGift} = req.body
    const sql = "INSERT INTO Prezenty (NAMEOFGIFT,SOURCEOFGIFT,ISITAGOODGIFT) VALUES(?,?,?)"
    db.run(sql,[NameOfGift,SourceOfGift,IsItAGoodGift],err=>{
        if(err){
            console.log(`An error has occured: ${err}`)
        }else{
            res.status(201).json({
                message:{
                    gift:{
                        NameOfGift:NameOfGift,
                        SourceOfGift:SourceOfGift,
                        IsItAGoodGift:IsItAGoodGift,
                        Info:"added gift to db lolz"
                    }
                }
            })
        }
    })
})*/

app.post("/prezenty",(req,res) =>{
    const {NameOfGift,SourceOfGift,IsItAGoodGift} = req.body
    if(SourceOfGift == "" || SourceOfGift == null || NameOfGift == "" || NameOfGift == null || IsItAGoodGift == "" || IsItAGoodGift == null)
    {
        res.status(400).json({
            info:'DO NOT GIVE ME AN EMPTY THING YA BUNCHHEAD '
        })
    }
    const sql = `SELECT * FROM Prezenty WHERE NameOfGift='${NameOfGift}' LIMIT 1;`
       db.all(sql,(err,rows) =>{
        if(err){
        }else{
            if(rows.length === 0){
                const sql2 = `INSERT INTO Prezenty (NAMEOFGIFT,SOURCEOFGIFT,ISITAGOODGIFT) VALUES(?,?,?)`
                db.run(sql2,[NameOfGift,SourceOfGift,IsItAGoodGift],err2=>{
                    if(err2){
                    }else{
                        res.status(201).json({
                            message:{
                                gift:{
                                    NameOfGift:NameOfGift,
                                    SourceOfGift:SourceOfGift,
                                    IsItAGoodGift:IsItAGoodGift,
                                    Info:"Unsuccessfully failed to fail successfully idk if its spelled right even idk aaaaaaaa."
                                }
                            }
                        })
                    }
                })
            }else{
                return res.json(rows)  
            }
            return "sucessfuly failed(?) idk maybe it exist IDK DUDE"
        }
    })
})

const port = 3000;
app.listen(port,()=>{
    console.log("yupiii start server idfk cos");
});
// cute cat hehe