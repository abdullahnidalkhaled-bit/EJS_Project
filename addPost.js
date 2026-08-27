const _ = require("lodash");
exports.addPostToListOfPosts = (req, listOfPosts) => {
    const title = req.body.title;
    const content = req.body.post;
    const newObject = {
            title: title,
            content: content
        };
    listOfPosts.push(newObject);
}