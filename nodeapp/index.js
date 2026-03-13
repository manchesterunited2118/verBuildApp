const http = require('http');
const fs = require('fs');
const path = require('path');
const express= require('express');
const app= express();
require('dotenv').config();
const mongoose = require('mongoose');
const authRoutes = require('./auth.routes')
// const User = require('./schema/user.model')
const PORT= 8000;

// const direpath= path.join(__dirname,'files')
// for(let i=0; i<5;i++){
//     fs.writeFileSync(`${direpath}/hello ${i}.txt`, 'A simple demo file')
// }
// for(let i=0; i<5;i++){
//     fs.unlinkSync(`${direpath} hello ${i}.txt`, 'A simple demo file')
// }
// const dirpublic= path.join(__dirname,'public')

// app.get('/',(req,res)=>{
//     res.sendFile(`${dirpublic}/index.html`)
// })

app.use(express.json());
app.use('/api/auth', authRoutes)

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB connected"))
.catch(err=> console.log(err))

// http.createServer().listen(PORT,()=>{
//     console.log(`server is running on ${PORT}`)
// })
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});