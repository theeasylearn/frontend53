var {dbPromise} = require('./db_connection');

dbPromise.then((database) => {
    let condition = {'name':"Machine Learning"}
    // deleteOne delete only one document as per condition
    database.collection('data').deleteOne(condition,function(error,response){
        if(error!=null)
            console.log(error.message);
        else 
            console.log('Document Deleted');
    });
}).catch((error) => {
    console.log(error)
});