import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import morgan from 'morgan'
import routes from './routes/index.js'

dotenv.config();

const app = express();
app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(morgan('dev'));

mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log("DB connected ");
}).catch((err) => {
    console.log("failed to connect with DB", err)
});
app.use(express.json());
const PORT = process.env.PORT || 5000

app.use('/api-v1', routes)

app.get('/', async (req, res) => {
    res.status(200).json({
        message: "welcome to taskhub api"
    })
})


//error
app.use((err, req, res, next) => {
    console.log(err.stack);
    res.status(500).json({
        message: "Internal server error"
    })
})
//not found middleware
app.use((req, res) => {
    res.status(404).json({
        menubar: "Not found"
    })
})

app.listen(PORT, () => {
    console.log(`Server runnig on port ${PORT}`);
});