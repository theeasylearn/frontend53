const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Configure Pug template engine and views directory
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Serve static files from public directory (css, js, images)
app.use(express.static(path.join(__dirname, "public")));

// Route definitions for all pages
app.get(["/", "/index", "/index.html"], (req, res) => {
  res.render("index", {
    pageTitle: "Home | Saffron & Hearth",
    pageKey: "home"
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
