    require('dotenv').config()
    const cors = require('cors')
    const express = require('express')
    const connectedDB = require('./src/config/db')
    const router = require('./src/routes/auth.routes')
    const cookieParser = require('cookie-parser')
    connectedDB()

    const app = express()
    app.use(express.json())
    app.use(cors())
    app.use(cookieParser())
    const port = process.env.PORT || 4500

    app.use("/api/auth", router)

    app.listen(port,()=>{
        console.log(`Server is connected to port ${port}`);
        
    })

