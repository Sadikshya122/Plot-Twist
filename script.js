// ---------- Book data ----------
var books = [
  { id: 1, title: "The Midnight Library", author: "Matt Haig", category: "Fiction", price: 16.99, rating: 4.6, reviews: 284,
    image: "images/midnight-library.svg",
    description: "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
    publisher: "Penguin Books", date: "Sept 2020", pages: 304, format: "Paperback", isbn: "978-0525559474" },
  { id: 2, title: "The Night Circus", author: "Erin Morgenstern", category: "Fantasy", price: 18.99, rating: 4.5, reviews: 412,
    image: "images/night-circus.svg",
    description: "A mysterious circus appears without warning and opens only at night. Inside, two young magicians are bound in a competition they did not choose.",
    publisher: "Anchor Books", date: "July 2012", pages: 528, format: "Paperback", isbn: "978-0307744432" },
  { id: 3, title: "A Thousand Splendid Suns", author: "Khaled Hosseini", category: "Fiction", price: 17.99, rating: 4.7, reviews: 530,
    image: "images/thousand-splendid-suns.svg",
    description: "The story of two women in Afghanistan whose lives become linked, and who find strength and friendship through years of hardship.",
    publisher: "Riverhead Books", date: "May 2007", pages: 372, format: "Paperback", isbn: "978-1594483851" },
  { id: 4, title: "Project Hail Mary", author: "Andy Weir", category: "Science Fiction", price: 18.49, rating: 4.8, reviews: 610,
    image: "images/project-hail-mary.svg",
    description: "A lone astronaut wakes up on a spaceship with no memory. He must piece together his mission to save the Earth.",
    publisher: "Ballantine Books", date: "May 2021", pages: 496, format: "Hardcover", isbn: "978-0593135204" },
  { id: 5, title: "Educated", author: "Tara Westover", category: "Biography", price: 17.49, rating: 4.7, reviews: 480,
    image: "images/educated.svg",
    description: "A memoir about a young woman who grows up in a strict family in the mountains and eventually teaches herself enough to go to university.",
    publisher: "Random House", date: "Feb 2018", pages: 352, format: "Hardcover", isbn: "978-0399590504" },
  { id: 6, title: "Circe", author: "Madeline Miller", category: "Fantasy", price: 17.99, rating: 4.6, reviews: 390,
    image: "images/circe.svg",
    description: "The story of the goddess Circe, who is sent to a lonely island and discovers her own power along with her own voice.",
    publisher: "Little, Brown", date: "April 2018", pages: 400, format: "Hardcover", isbn: "978-0316556347" },
  { id: 7, title: "The Silent Patient", author: "Alex Michaelides", category: "Mystery & Thriller", price: 16.49, rating: 4.5, reviews: 350,
    image: "images/silent-patient.svg",
    description: "A famous painter shoots her husband and then never speaks again. A therapist is determined to find out why.",
    publisher: "Celadon Books", date: "Feb 2019", pages: 336, format: "Hardcover", isbn: "978-1250301697" },
  { id: 8, title: "Beach Read", author: "Emily Henry", category: "Romance", price: 15.99, rating: 4.4, reviews: 300,
    image: "images/beach-read.svg",
    description: "Two writers who are rivals swap genres for the summer, and end up learning a lot more about each other than they planned.",
    publisher: "Berkley", date: "May 2020", pages: 384, format: "Paperback", isbn: "978-1984806734" }
];

// ---------- Helper functions ----------
function findBook(id) {
  for (var i = 0; i < books.length; i++) {
    if (books[i].id == id) {
      return books[i];
    }
  }
  return null;
}

function showMessage(text) {
  var box = document.getElementById("message-box");
  box.innerText = text;
  box.style.display = "block";
  setTimeout(function () {
    box.style.display = "none";
  }, 2000);
}

// Reads one value from the page address, like ?id=3
function getFromUrl(name) {
  var params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// ---------- Cart (saved in the browser so it works on every page) ----------
function getCart() {
  var saved = localStorage.getItem("cart");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  var cart = getCart();
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].qty;
  }
  document.getElementById("cart-count").innerText = total;
}

function addToCart(id, qty) {
  var cart = getCart();
  var found = false;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + qty;
      found = true;
    }
  }
  if (!found) {
    cart.push({ id: id, qty: qty });
  }
  saveCart(cart);
  showMessage("Added to cart");
}

// ---------- Book card (used on home, shop and product pages) ----------
function makeBookCard(book) {
  return '<div class="book-card">' +
    '<a href="product.html?id=' + book.id + '"><img src="' + book.image + '" alt="' + book.title + '"></a>' +
    '<div class="book-info">' +
      '<p class="book-category">' + book.category + '</p>' +
      '<p class="book-title"><a href="product.html?id=' + book.id + '">' + book.title + '</a></p>' +
      '<p class="book-author">' + book.author + '</p>' +
      '<div class="book-bottom">' +
        '<span class="book-price">$' + book.price.toFixed(2) + '</span>' +
        '<button class="btn btn-small" onclick="addToCart(' + book.id + ', 1)">Add to Cart</button>' +
      '</div>' +
    '</div>' +
  '</div>';
}

// ---------- Home page: featured books ----------
function showFeatured() {
  var box = document.getElementById("featured-books");
  if (!box) { return; }
  var html = "";
  for (var i = 0; i < 3; i++) {
    html = html + makeBookCard(books[i]);
  }
  box.innerHTML = html;
}

// ---------- Shop page: filtering ----------
var selectedCategory = "All";
var searchWord = "";

function chooseCategory(button) {
  selectedCategory = button.dataset.category;
  setActiveButton();
  showBooks();
}

function setActiveButton() {
  var buttons = document.getElementsByClassName("category-btn");
  for (var i = 0; i < buttons.length; i++) {
    if (buttons[i].dataset.category == selectedCategory) {
      buttons[i].classList.add("active");
    } else {
      buttons[i].classList.remove("active");
    }
  }
}

function showBooks() {
  var grid = document.getElementById("book-grid");
  if (!grid) { return; }

  var maxPrice = Number(document.getElementById("price-range").value);
  document.getElementById("price-label").innerText = maxPrice;

  // Keep only the books that match the filters
  var list = [];
  for (var i = 0; i < books.length; i++) {
    var book = books[i];
    var categoryOk = (selectedCategory == "All" || book.category == selectedCategory);
    var priceOk = (book.price <= maxPrice);
    var text = (book.title + " " + book.author).toLowerCase();
    var searchOk = (text.indexOf(searchWord.toLowerCase()) != -1);
    if (categoryOk && priceOk && searchOk) {
      list.push(book);
    }
  }

  // Sort the list
  var sortType = document.getElementById("sort-select").value;
  if (sortType == "low") {
    list.sort(function (a, b) { return a.price - b.price; });
  } else if (sortType == "high") {
    list.sort(function (a, b) { return b.price - a.price; });
  }

  // Show the books
  var html = "";
  for (var j = 0; j < list.length; j++) {
    html = html + makeBookCard(list[j]);
  }
  if (list.length == 0) {
    html = '<p class="empty-message">No books found. Try a different category or price.</p>';
  }
  grid.innerHTML = html;
  document.getElementById("book-count").innerText = "Showing " + list.length + " of " + books.length + " books";
}

function setupShop() {
  if (!document.getElementById("book-grid")) { return; }
  var category = getFromUrl("category");
  var search = getFromUrl("search");
  if (category) { selectedCategory = category; }
  if (search) { searchWord = search; }
  setActiveButton();
  showBooks();
}

// ---------- Product page ----------
var productQty = 1;
var currentBook = null;

function showProduct() {
  if (!document.getElementById("product-title")) { return; }

  currentBook = findBook(getFromUrl("id"));
  if (!currentBook) { currentBook = books[0]; }
  var b = currentBook;

  document.title = b.title + " - Plot Twist";
  document.getElementById("product-crumb").innerText = b.title;
  document.getElementById("product-image").src = b.image;
  document.getElementById("product-image").alt = b.title;
  document.getElementById("product-category").innerText = b.category;
  document.getElementById("product-title").innerText = b.title;
  document.getElementById("product-author").innerText = "by " + b.author;
  document.getElementById("product-rating").innerText = b.rating + " (" + b.reviews + " reviews)";
  document.getElementById("product-price").innerText = "$" + b.price.toFixed(2);
  document.getElementById("product-description").innerText = b.description;
  document.getElementById("product-publisher").innerText = b.publisher;
  document.getElementById("product-date").innerText = b.date;
  document.getElementById("product-pages").innerText = b.pages;
  document.getElementById("product-format").innerText = b.format;
  document.getElementById("product-isbn").innerText = b.isbn;

  // Customers Also Viewed: show 4 other books
  var html = "";
  var count = 0;
  for (var i = 0; i < books.length; i++) {
    if (books[i].id != b.id && count < 4) {
      html = html + makeBookCard(books[i]);
      count++;
    }
  }
  document.getElementById("related-books").innerHTML = html;
}

function changeProductQty(change) {
  productQty = productQty + change;
  if (productQty < 1) { productQty = 1; }
  document.getElementById("product-qty").innerText = productQty;
}

function addFromProductPage() {
  addToCart(currentBook.id, productQty);
}

function toggleSave() {
  var button = document.getElementById("save-btn");
  if (button.innerText == "Save Item") {
    button.innerText = "Saved";
    showMessage("Item saved");
  } else {
    button.innerText = "Save Item";
  }
}

// ---------- Cart page ----------
function showCart() {
  var box = document.getElementById("cart-items");
  if (!box) { return; }

  var cart = getCart();
  var html = "";
  var subtotal = 0;

  for (var i = 0; i < cart.length; i++) {
    var book = findBook(cart[i].id);
    var itemTotal = book.price * cart[i].qty;
    subtotal = subtotal + itemTotal;

    html = html +
      '<div class="cart-item">' +
        '<img src="' + book.image + '" alt="' + book.title + '">' +
        '<div class="cart-item-info">' +
          '<p class="book-title">' + book.title + '</p>' +
          '<p class="book-author">' + book.author + '</p>' +
          '<div class="qty-box">' +
            '<button class="qty-btn" onclick="changeCartQty(' + book.id + ', -1)">-</button>' +
            '<span>' + cart[i].qty + '</span>' +
            '<button class="qty-btn" onclick="changeCartQty(' + book.id + ', 1)">+</button>' +
          '</div>' +
          '<button class="remove-btn" onclick="removeFromCart(' + book.id + ')">Remove</button>' +
        '</div>' +
        '<b>$' + itemTotal.toFixed(2) + '</b>' +
      '</div>';
  }

  if (cart.length == 0) {
    html = '<p>Your cart is empty. <a href="shop.html"><b>Browse books</b></a></p>';
  }
  box.innerHTML = html;

  // Price calculations
  var shipping = 0;
  if (subtotal > 0 && subtotal < 35) {
    shipping = 5;
  }
  var tax = subtotal * 0.08;
  var total = subtotal + shipping + tax;

  document.getElementById("subtotal").innerText = "$" + subtotal.toFixed(2);
  document.getElementById("shipping").innerText = (shipping == 0) ? "Free" : "$" + shipping.toFixed(2);
  document.getElementById("tax").innerText = "$" + tax.toFixed(2);
  document.getElementById("total").innerText = "$" + total.toFixed(2);
}

function changeCartQty(id, change) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + change;
      if (cart[i].qty < 1) { cart[i].qty = 1; }
    }
  }
  saveCart(cart);
  showCart();
}

function removeFromCart(id) {
  var cart = getCart();
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id != id) {
      newCart.push(cart[i]);
    }
  }
  saveCart(newCart);
  showCart();
}

function checkout() {
  if (getCart().length == 0) {
    showMessage("Your cart is empty");
  } else {
    showMessage("This is a prototype, so checkout is not available yet");
  }
}

// ---------- About page: contact form validation ----------
function setupContactForm() {
  var form = document.getElementById("contact-form");
  if (!form) { return; }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var ok = true;

    document.getElementById("name-error").innerText = "";
    document.getElementById("email-error").innerText = "";
    document.getElementById("message-error").innerText = "";
    document.getElementById("form-success").innerText = "";

    if (name == "") {
      document.getElementById("name-error").innerText = "Please enter your name.";
      ok = false;
    }
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
      document.getElementById("email-error").innerText = "Please enter a valid email address.";
      ok = false;
    }
    if (message.length < 10) {
      document.getElementById("message-error").innerText = "Message must be at least 10 characters.";
      ok = false;
    }

    if (ok) {
      document.getElementById("form-success").innerText = "Thank you, " + name + "! Your message has been sent.";
      form.reset();
    }
  });
}

// ---------- Search box in the header ----------
function setupSearch() {
  document.getElementById("search-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var word = document.getElementById("search-input").value.trim();
    window.location.href = "shop.html?search=" + encodeURIComponent(word);
  });
}

// ---------- Start everything when the page loads ----------
updateCartCount();
setupSearch();
showFeatured();
setupShop();
showProduct();
showCart();
setupContactForm();
