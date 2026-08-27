require("dotenv").config();

const console = require("console");
const fs = require("fs");
const path = require("path");
const express = require("express");
const https = require("https");
const ejs = require("ejs");
const _ = require("lodash");
const addPost = require(__dirname + "/addPost.js")

const app = express();

app.set('view engine', 'ejs');
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.LOCALHOST_PORT;
const homeStartingContent = process.env.HOME_CONTENT;
const aboutContent = process.env.ABOUT_CONTENT;
const contactContent = process.env.CONTACT_CONTENT;

const postsFilePath = path.join(__dirname, "posts.json");

const defaultPosts = [
    {   title: "نزهة الصباح",
        content: "استيقظت باكراً اليوم وقررت أن أمشي على شاطئ البحر قبل أن يستيقظ الحي. الهواء كان بارداً ومنعشاً، وسمعت صوت النوارس فقط. عدت إلى البيت بفنجان قهوة وشعور غريب بالسكينة رافقني طوال النهار."
    },
    {   title: "Yağmurlu Bir Öğleden Sonra",
        content: "Bugün öğleden sonra beklenmedik bir yağmur başladı. Pencerenin kenarına oturup sıcak bir çay yaptım ve eski bir kitabı yeniden okumaya başladım. Yağmurun sesi ve sayfaların hışırtısı bana çocukluğumu hatırlattı."
    },
    {   title: "A Quiet Evening Walk",
        content: "I left work a bit earlier than usual and decided to walk home instead of taking the bus. The streets were unusually calm, and the golden light made even the ordinary buildings look beautiful. It reminded me how much I miss slowing down."
    }
];

// بيقرأ المنشورات من الملف. لو الملف مش موجود بعد (أول تشغيل)، بيرجع القيم الافتراضية.
function loadPosts(){
    if (fs.existsSync(postsFilePath)){
        const rawData = fs.readFileSync(postsFilePath, "utf-8");
        return JSON.parse(rawData);
    }
    return defaultPosts;
}

// بيكتب المصفوفة الحالية بالكامل للملف — منادى عليها بعد أي تعديل (إضافة بوست جديد)
function savePosts(){
    fs.writeFileSync(postsFilePath, JSON.stringify(listOfPosts, null, 2));
}

let listOfPosts = loadPosts();

// لو أول تشغيل (ملف posts.json مش موجود أصلاً)، اكتب الملف فوراً بالقيم الافتراضية
if (!fs.existsSync(postsFilePath)) {
    savePosts();
}

// ---------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------

app.get("/", (req, res) => {
    res.render('home', {
        homeStartingContent: homeStartingContent,
        listOfPosts: listOfPosts,
        _: _ 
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

app.get("/posts/:postName", (req, res) => {
    const postName = _.lowerCase(req.params.postName);

    // find() بيرجع أول تطابق ويوقف — وبيرجع undefined لو ما في تطابق
    const matchedPost = listOfPosts.find((post) => {
        return _.lowerCase(post.title) === postName;
    });

    if (matchedPost) {
        res.render("post", {
            storedTitle: matchedPost.title,
            storedContent: matchedPost.content,
            PostIsExist: true
        });
    } else {
        res.render("post", {
            storedTitle: null,
            storedContent: null,
            PostIsExist: false
        });
    }
});

app.get("/post", (req, res) => {
    res.render("post", {
        storedTitle: null,
        storedContent: null,
        PostIsExist: false
    });
});

app.get("/compose", (req, res) => {
    res.render("compose");
});

app.post("/compose", (req, res) => {
    addPost.addPostToListOfPosts(req, listOfPosts);
    savePosts();
    res.redirect("/");
});


app.listen(PORT, () => {
    console.log(`Server is Runing on Port: ${PORT}`);
});