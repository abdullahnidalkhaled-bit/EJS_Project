exports.addPostToListOfPosts = (req, listOfPosts) => {
    const keyItem = req.body.title;
    const valueItem = req.body.post;
    const newObject = {
            [keyItem]: valueItem
        };
    listOfPosts.push(newObject);
}