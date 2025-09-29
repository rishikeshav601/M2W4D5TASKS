const express = require("express") ;

const routes = express.Router() ;

const { getWelcome, postProfile, getProfile, getAllProfiles, putProfile, deleteProfile, getBooks, postBook, putBook, deleteBook } = require("../controllers/controller");

routes.get('/welcome-json' , getWelcome);

routes.post('/profile' , postProfile);

routes.get('/profile/:name' ,getProfile);

routes.get('/profiles' , getAllProfiles);

routes.put('/profile/:name' , putProfile) ;

routes.delete('/profile/:name' , deleteProfile);

routes.get('/books' , getBooks) ;

routes.post('/books' , postBook);

routes.put('/books/:id' , putBook);

routes.delete('/books/:id' , deleteBook);



module.exports = routes ;