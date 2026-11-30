var {dbPromise} = require('./db_connection');

dbPromise.then((database) => {
    //create object
    let updatedSubject = {$set:{'name':'Data Science','credit':16,'fees':45000}}
    let condition = {'name':"Python Django"}
    // updateMany update only all document as per condition
    database.collection('data').updateMany(condition,updatedSubject,function(error,response){
        if(error!=null)
            console.log(error.message);
        else 
            console.log('Document updated');
    });
}).catch((error) => {
    console.log(error)
});