const express = require("express");
const app = express();

app.use(express.json());

let users= [
    {id:1,name : "Ali",age:25},
    {id:2,name : "Sara",age:22}
];

//POST

app.post("/users",(req,res) =>{
    const newUser = {
        id: users.length + 1,
        name :req.body.name,
        age: req.body.age };
 
        users.push(newUser);
        res.send(newUser);
});

// GET

app.get("/users",(req,res) => {
    res.send(users);
});

app.get("/users/:id", (req,res) =>{
    const user = users.find(u => u.id == req.params.id);

    if(!user) return res.status(404).send("User not Found");

    res.send(user);
});

//UPDATE
//put

app.put("/users/:id",(req,res) => {
    const user =users.find(u => u.id == req.params.id);

    if(!user) return res.status(404).send("User not Found");

    user.name = req.body.name;
    user.age = req.body.age ;

    res.send(user);
});

//DELETE

app.delete("/users/:id",(req,res) => {
    users = users.filter(u => u.id != req.params.id);
    res.send("User Deleted");
});

app.listen(3000,() => {
    console.log("Server running on port 3000")
});

//440