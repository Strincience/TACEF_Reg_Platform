const express = require('express');
const app = express();
const PORT = process.env.PORT || 4000;


app.get("/", (req,res) =>{
    res.render("index")
})

app.set("view engine", "ejs");



app.get("/users/register", (req,res) =>{
    res.render("register");
    
});

app.get("/users/login", (req,res) =>{
    res.render("login");
}); 

app.get("/users/dashboard", (req,res) =>{
    res.render("dashboard", {user: "Demmy"});
});


app.listen(PORT,() => {
    console.log(`Server is running on ${PORT}`);

}) ;