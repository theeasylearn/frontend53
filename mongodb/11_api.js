var express = require('express');
var bodyParser = require('body-parser');
var { dbPromise } = require('./db_connection');

var app = express();

//below lines are required to access input submitted with post/put/delete method
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

var route = "/contact/";
//get method used to fetch documents from collection
app.get(route, function (request, response) {
    dbPromise.then((database) => {

        database.collection('contact').find({}).toArray(function (error, documents) {
            if (error) {
                console.log(error.message);
                response.json([{ 'error': 'oops something went wrong' }])
            }
            else {
                console.log(documents);
                documents.unshift({ 'error': 'no' });
                response.json(documents)
            }
        });
    }).catch((error) => {
        console.log(error)
    });
});

//post method is used to insert data(document) into collection
app.post(route, function (request, response) {
    var data = request.body
    dbPromise.then((database) => {
        //create object
        database.collection('contact').insertOne(data);
        response.json([{ 'error': 'no' }, { 'success': 'yes' }, { 'message': 'Contact inserted' }])
    }).catch((error) => {
        console.log(error);
        response.json([{ 'error': 'oops something went wrong' }])
    });

});


//put method is used to update data(document) into collection
app.put(route, function (request, response) {
    var data = { $set: request.body }
    dbPromise.then((database) => {
        //create object
        var condition = { 'name': data['name'] }
        database.collection('contact').updateOne(condition, data);
        response.json([{ 'error': 'no' }, { 'success': 'yes' }, { 'message': 'Contact updated' }])
    }).catch((error) => {
        console.log(error);
        response.json([{ 'error': 'oops something went wrong' }])
    });
});

//delete method is used to delete(document) from collection
app.delete(route, function (request, response) {
    var data = request.body
    dbPromise.then((database) => {
        //create object
        var condition = { 'name': data['name'] }
        database.collection('contact').deleteOne(condition);
        response.json([{ 'error': 'no' }, { 'success': 'yes' }, { 'message': 'Contact deleted' }])
    }).catch((error) => {
        console.log(error);
        response.json([{ 'error': 'oops something went wrong' }])
    });
});

app.listen(5000);
console.log("server has been started.....");
