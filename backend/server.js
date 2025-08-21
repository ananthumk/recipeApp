const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const { default: router } = require('./routes/recipeRoutes')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 5000

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log('MongoDb connected'))
.catch((err) => console.log('Error While connection mongodb', err)
)

app.use('/api/recipes', router)

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`))