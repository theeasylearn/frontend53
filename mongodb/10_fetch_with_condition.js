var { dbPromise } = require('./db_connection');

dbPromise.then((database) => {
    var condition = {'fees':{'$gt':5000}}
    database.collection('data').find(condition).toArray(function (error, documents) {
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