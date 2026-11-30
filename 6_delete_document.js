var {dbPromise} = require('./db_connection');

dbPromise.then((database) => {
    let condition = {'name':"Machine Learning"}
    // deleteMany delete all document as per condition
    database.collection('data').deleteMany(condition,function(error,response){
        if(error!=null)
            console.log(error.message);
        else 
            console.log('Document(s) Deleted');
    });
}).catch((error) => {
    console.log(error)
});