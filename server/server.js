const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
global.Vocab = require('./api/models/vocabModel');
const routes = require('./api/routes/vocabRoutes');

mongoose.Promise = global.Promise;
// mongoose.connect('mongodb://pm76:pm76mongo.cms.gre.ac.uk/pm76');

mongoose.connect('mongodb+srv://userid:userid@fgwweb2.auoa1yg.mongodb.net/?appName=FGWWeb2',
    { useNewUrlParser: true}
);

const port = process.env.PORT || 3000;
const app = express();

app.use(cors()); //cross origin resource sharing, for frontend access
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

routes(app);
app.listen(port);
app.use((req, res) =>{
    res.status(404).send({url: `${req.originalUrl} not found`});
});
console.log(`Server started on port ${port}`);