require("dotenv").config();

const console = require("console");
const express = require("express");
const https = require("https");
const ejs = require("ejs");
const addPost = require(__dirname + "/addPost.js")

const app = express();

app.set('view engine', 'ejs');
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.LOCALHOST_PORT;
const homeStartingContent = process.env.HOME_CONTENT;
const aboutContent = process.env.ABOUT_CONTENT;
const contactContent = process.env.CONTACT_CONTENT;

const listOfPosts = [
    {"نزهة الصباح": "استيقظت باكراً اليوم وقررت أن أمشي على شاطئ البحر قبل أن يستيقظ الحي. الهواء كان بارداً ومنعشاً، وسمعت صوت النوارس فقط. عدت إلى البيت بفنجان قهوة وشعور غريب بالسكينة رافقني طوال النهار."},
    {"Yağmurlu Bir Öğleden Sonra:": "Bugün öğleden sonra beklenmedik bir yağmur başladı. Pencerenin kenarına oturup sıcak bir çay yaptım ve eski bir kitabı yeniden okumaya başladım. Yağmurun sesi ve sayfaların hışırtısı bana çocukluğumu hatırlattı."},
    {"A Quiet Evening Walk": "I left work a bit earlier than usual and decided to walk home instead of taking the bus. The streets were unusually calm, and the golden light made even the ordinary buildings look beautiful. It reminded me how much I miss slowing down."}
];

app.get("/", (req, res) => {
    res.render('home', {
        homeStartingContent: homeStartingContent,
        listOfPosts: listOfPosts
    });
});

app.get("/about", (req, res) => {
    res.render('about', {
        aboutContent: aboutContent
    });
});

app.get("/contact", (req, res) => {
    res.render('contact', {
        contactContent: contactContent
    });
});

app.get("/post", (req, res) => {
    res.render("post");
});

app.get("/compose", (req, res) => {
    res.render("compose");
});

app.post("/compose", (req, res) => {
    addPost.addPostToListOfPosts(req, listOfPosts)
    res.redirect("/");
});


app.listen(PORT, () => {
    console.log(`Server is Runung on Port: ${PORT}`);
});