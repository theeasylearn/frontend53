var { dbPromise } = require('./db_connection');

dbPromise.then((database) => {
    //fetch only 10 documents
    database.collection('data').find({}).sort({fees:-1}).toArray(function (error, documents) {
        if (error) {
            console.log(error.message);
        }
        else {
            console.log(documents);
        }
    });
}).catch((error) => {
    console.log(error)
});