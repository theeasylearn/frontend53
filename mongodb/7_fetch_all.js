var { dbPromise } = require('./db_connection');

dbPromise.then((database) => {

    database.collection('data').find({}).toArray(function (error, documents) {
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