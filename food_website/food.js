const express = require("express");
const path = require("path");
const connection  = require('./connection.js');
const app = express();
const PORT = process.env.PORT || 3000;

// Configure Pug template engine and views directory
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Serve static files from public directory (css, js, images)
app.use(express.static(path.join(__dirname, "public")));

// Route definitions for all pages
app.get(["/", "/index", "/index.html"], (req, res) => {
  var sql = `SELECT item_id, courseid, name, course_name,
        description, price, diet_type, badge
    FROM (
    SELECT m.item_id,
            c.course_id AS courseid,
            m.name AS name,
            c.name AS course_name,
            m.description,
            m.price,
            m.diet_type,
            m.badge,
            ROW_NUMBER() OVER (
                PARTITION BY m.course_id
                ORDER BY m.item_id
            ) AS row_num
    FROM menu_items m, courses c
    WHERE m.course_id = c.course_id
    ) AS result
    WHERE row_num <= 2
    ORDER BY courseid, row_num
    LIMIT 0, 6;`
  connection.con.query(sql, function (error, result) {
    if (error) {
      console.log("Error in fetching menu items: " + error.message);
    }
    else {
      res.render("index", {
        pageTitle: "Home | Saffron & Hearth",
        pageKey: "home",
        table: result
      });
    }
  });

});

app.get(["/menu", "/menu.html"], (req, res) => {
  res.render("menu", {
    pageTitle: "Menu | Saffron & Hearth",
    pageKey: "menu"
  });
});

app.get(["/book-table", "/book-table.html"], (req, res) => {
  res.render("book-table", {
    pageTitle: "Book Table | Saffron & Hearth",
    pageKey: "book-table"
  });
});

app.get(["/gallery", "/gallery.html"], (req, res) => {
  res.render("gallery", {
    pageTitle: "Gallery | Saffron & Hearth",
    pageKey: "gallery"
  });
});

app.get(["/testimonials", "/testimonials.html"], (req, res) => {
  res.render("testimonials", {
    pageTitle: "Testimonials | Saffron & Hearth",
    pageKey: "testimonials"
  });
});

app.get(["/contact", "/contact.html"], (req, res) => {
  res.render("contact", {
    pageTitle: "Contact Us | Saffron & Hearth",
    pageKey: "contact"
  });
});

// Handle 404 for unknown routes
app.use((req, res) => {
  res.status(404).send("Page not found");
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Saffron & Hearth server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
