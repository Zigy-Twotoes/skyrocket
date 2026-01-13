const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();

const methodOverride = require("method-override");
const morgan = require("morgan");
const port = process.env.PORT ? process.env.PORT : "3000";
const authController = require('./controllers/auth.js')
const session = require('express-session');
const MongoStore = require("connect-mongo");




// Middleware 
require('./db/connection')
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(morgan('dev'));
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: true,
        store: MongoStore.create({
            mongoUrl: process.env.MONGODB_URI,
        }),
    })
);





// Routes
app.get('/', (req, res) => {
    res.render('index.ejs', {
        user: req.session.user,
    });
});
app.use('/auth', authController)
app.get("/vip-lounge", (req, res) => {
  if (req.session.user) {
    res.send(`Welcome to the party ${req.session.user.username}.`);
  } else {
    res.send("Sorry, no guests allowed.");
  };
});





app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`);
});