var express = require('express');
var app = express();
app.set('view engine','pug');
app.set('views','views');
// route 
app.get("/one",function(request,response){
    response.render('one');
});

app.get("/two",function(request,response){
    response.render('two')
});

app.get("/three",function(request,response){
    response.render('three')
});

app.get("/four",function(request,response){
    response.render('four');
});

app.get("/contact/ahmedabad",function(request,response){
    response.render('five',{
        'address':'Star Palace, Sindhu bhavan road, Near Signal',
        'city':'Ahmedabad',
        'pincode':384001
    });
});

app.get("/contact/rajkot",function(request,response){
    response.render('five',{
        'address':'Shree Hari Tower, Near Astron Chowk',
        'city':'Rajkot',
        'pincode':338025,
        'email':'rajkot@gmail.com'
    });
});

app.get("/contact/bhavnagar",function(request,response){
    response.render('five',{
        'address':'Nilkanth Arcade, Rupani Circle, Narsi mehta chowk',
        'city':'bhavnagar',
        'pincode':364001
    });
});

app.listen(5000);
console.log("ready to accept request.")