const express = require('express');
const app = express();
require('dotenv').config();


app.get('/',(req,res)=>{
    res.send('<h1>this is first deploy</h1>');
});

app.listen(process.env.PORT);