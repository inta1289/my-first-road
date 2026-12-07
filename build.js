const fs=require("fs");
const { marked } = require("marked");
const matter = require("gray-matter");

function loadPosts() {
    return fs.readdirSync(`posts`)
        .filter(file=>file.endsWith(`.md`))
        .map(file => {
            const {data, content} = matter(fs.readFileSync(`posts/${file}`,`utf8`));
            return {
                title: data.title,
                date: data.date.toISOString().slice(0,10),
                slug: file.replace(/\.md$/,""),
                body: marked(content)
            };
        });
}
console.log(loadPosts());