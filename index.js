require('dotenv').config()
require('./dbConnection/dbConnection')
const express = require('express')
const cors = require('cors')
const router = require('./Routes/router')

const backend = express()
backend.use(cors())
backend.use(express.json({limit:"50mb"}))
backend.use(router)



PORT = process.env.PORT || 3000

backend.listen(PORT, () => {
    console.log(`Server Connected Succesfully at PORT ${PORT}`);

})

backend.get('/', (req, res) => {
    res.status(200).send("Server Running Successfully")

})
