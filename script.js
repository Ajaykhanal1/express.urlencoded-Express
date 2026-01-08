const express = require('express');
const app = express();
const Port = 3000;

app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
    res.send(`
            <h2>Login Form</h2>
            <form action="/login" method="POST">
                <label>Username:</label><br>
                <input type="text" name="username" required/><br>
                <label>Password:</label><br>
                <input type="password" name="password" required /><br>
                <button type="submit">Login</button>
            </form>        
        `);
});

app.post('/login',(req,res)=>{
    const {username,password}= req.body;
    res.send(`
            <h3>Login Successful</h3>
            <p>Welcome ${username}</p>
            <p>Password received: ${password}</p>
        `);
});

app.listen(Port,()=>{
    console.log(`Server running at http://localhost:${Port}`);
});