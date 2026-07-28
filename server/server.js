require('dotenv').config()
const express = require('express')
const connectDb = require('./utils/db')
const authRoute = require('./router/auth-router')
const contactRoute = require('./router/contact-router')
const adminRoute = require('./router/admin-router')
const errorMiddleware = require('./middlewares/error-middleware')
const cors = require('cors');

const app = express()

const corseOptions = {
  origin: 'http://localhost:3000',
  credentials: true,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  // preflightContinue: false,
  // optionsSuccessStatus: 204
}

app.use(cors(corseOptions));
app.use(express.json())


app.use('/auth', authRoute)
app.use('/form', contactRoute)
app.use('/admin', adminRoute)

app.use(errorMiddleware)

const PORT = 5000

connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`);
  });
});
