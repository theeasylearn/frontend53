var express = require('express');
var path = require('path');
var app = express();
app.set('view engine', 'pug');
app.set('views', 'views');
app.use(express.static(path.join(__dirname, 'public')));
// route 
app.get("/one", function (request, response) {
    response.render('one');
});

app.get("/two", function (request, response) {
    response.render('two')
});

app.get("/three", function (request, response) {
    response.render('three')
});

app.get("/four", function (request, response) {
    response.render('four');
});

app.get("/contact/ahmedabad", function (request, response) {
    response.render('five', {
        'address': 'Star Palace, Sindhu bhavan road, Near Signal',
        'city': 'Ahmedabad',
        'pincode': 384001
    });
});

app.get("/contact/rajkot", function (request, response) {
    response.render('five', {
        'address': 'Shree Hari Tower, Near Astron Chowk',
        'city': 'Rajkot',
        'pincode': 338025,
        'email': 'rajkot@gmail.com'
    });
});

app.get("/contact/bhavnagar", function (request, response) {
    response.render('five', {
        'address': 'Nilkanth Arcade, Rupani Circle, Narsi mehta chowk',
        'city': 'bhavnagar',
        'pincode': 364001
    });
});

app.get("/countries", function (request, response) {
    var countries = ["Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Republic of the Congo", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"];
    response.render('six', {
        'countries': countries
    });
});

app.get("/states", function (request, response) {
    let states = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"];
    response.render('seven', {
        'states': states
    });
});
app.get("/nodejs", function (request, response) {
    let nodejs = {
        name: "Node.js",
        type: "JavaScript Runtime Environment",
        founder: "Ryan Dahl",
        releaseYear: 2009,
        engine: "Google Chrome V8",
        language: "JavaScript",
        license: "MIT",
        platform: "Cross Platform",
        architecture: "Event Driven",
        threading: "Single Threaded Event Loop",
        execution: "Asynchronous",
        ioModel: "Non-blocking I/O",
        packageManager: "NPM",
        popularFramework: "Express.js",
        templateEngine: "Pug",
        popularDatabase: "MongoDB",
        defaultFileExtension: ".js",
        application: "Server Side Development",
        openSource: true,
        website: "https://nodejs.org"
    };
    response.render('eight', {
        'info': nodejs
    });
});

// create route for home page 
app.get("/home", function (request, response) {
    response.render('home');
});
// create route for about page
app.get("/about", function (request, response) {
    response.render('aboutus');
});
// create route for contact page
app.get("/contact", function (request, response) {
    response.render('contactus');
});

app.listen(5000);
console.log("ready to accept request.")