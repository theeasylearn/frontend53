var {dbPromise} = require('./db_connection');

dbPromise.then((database) => {
    //create object
    let updatedSubject = {$set:{'name':'Python Django','credit':13,'fees':25000}}
    let condition = {'name':"MERN stack"}
    // updateOne update only 1st document as per condition
    database.collection('data').updateOne(condition,updatedSubject,function(error,response){
        if(error!=null)
            console.log(error.message);
        else 
            console.log('Document updated');
    });
}).catch((error) => {
    console.log(error)
});