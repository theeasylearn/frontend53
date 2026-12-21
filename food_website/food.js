const express = require("express");
const path = require("path");
const connection = require('./connection.js');
const app = express();
const PORT = process.env.PORT || 3000;

// Configure Pug template engine and views directory
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Serve static files from public directory (css, js, images)
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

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
  var sqlCourses = "select * from courses order by course_id";
  var sqlMenuItems = "select * from menu_items order by item_id";

  connection.con.query(sqlCourses, function (error, coursesResult) {
    if (error) {
      console.log("Error in fetching courses: " + error.message);
      return res.status(500).send("Error fetching menu data");
    }

    connection.con.query(sqlMenuItems, function (error, menuItemsResult) {
      if (error) {
        console.log("Error in fetching menu items: " + error.message);
        return res.status(500).send("Error fetching menu data");
      }

      res.render("menu", {
        pageTitle: "Menu | Saffron & Hearth",
        pageKey: "menu",
        courses: coursesResult,
        menu_items: menuItemsResult
      });
    });
  });
});

app.get(["/book-table", "/book-table.html"], (req, res) => {
  res.render("book-table", {
    pageTitle: "Book Table | Saffron & Hearth",
    pageKey: "book-table"
  });
});

app.get(["/gallery", "/gallery.html"], (req, res) => {
  var sql = "select * from gallery_items order by display_order, gallery_id";
  connection.con.query(sql, function (error, result) {
    if (error) {
      console.log("Error in fetching gallery items: " + error.message);
      return res.status(500).send("Error fetching gallery data");
    }

    res.render("gallery", {
      pageTitle: "Gallery | Saffron & Hearth",
      pageKey: "gallery",
      gallery_items: result
    });
  });
});

app.get(["/testimonials", "/testimonials.html"], (req, res) => {
  var sql = "select * from testimonials where is_approved = 1 order by testimonial_id";
  connection.con.query(sql, function (error, result) {
    if (error) {
      console.log("Error in fetching testimonials: " + error.message);
      return res.status(500).send("Error fetching testimonials data");
    }

    res.render("testimonials", {
      pageTitle: "Testimonials | Saffron & Hearth",
      pageKey: "testimonials",
      testimonials: result
    });
  });
});

app.get(["/contact", "/contact.html"], (req, res) => {
  res.render("contact", {
    pageTitle: "Contact Us | Saffron & Hearth",
    pageKey: "contact"
  });
});

app.post(["/contact", "/contact.html"], (req, res) => {
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim();
  const subject = (req.body.subject || "").trim();
  const message = (req.body.message || "").trim();

  if (!name || !email || !subject || !message) {
    return res.status(400).render("contact", {
      pageTitle: "Contact Us | Saffron & Hearth",
      pageKey: "contact",
      alertType: "danger",
      alertMessage: "Please complete all required fields before sending.",
      formData: { name, email, subject, message }
    });
  }

  var sql = "insert into contact_inquiry (full_name, email, subject, message) values (?, ?, ?, ?)";
  connection.con.query(sql, [name, email, subject, message], function (error) {
    if (error) {
      console.log("Error saving contact inquiry: " + error.message);
      return res.status(500).render("contact", {
        pageTitle: "Contact Us | Saffron & Hearth",
        pageKey: "contact",
        alertType: "danger",
        alertMessage: "Something went wrong while saving your inquiry. Please try again.",
        formData: { name, email, subject, message }
      });
    }

    res.render("contact", {
      pageTitle: "Contact Us | Saffron & Hearth",
      pageKey: "contact",
      alertType: "success",
      alertMessage: `Thanks, ${name}! Your inquiry about "${subject}" has been saved.`
    });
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
