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

function render(template, values){
    let result = template;
    for(const [key, value] of Object.entries(values)){
        result = result.replaceAll(`{{${key}}}`,value);
    }
    return result;
}

function styleCopy() {
    fs.copyFileSync(`style.css`,`dist/style.css`);
    fs.copyFileSync(`theme.js`,`dist/theme.js`);
}

function writePosts(posts) {
    const template = fs.readFileSync(`templates/post.html`,`utf8`);
    for (const post of posts) {
        const html = render(template, {
            root: `../../`,
            title: post.title,
            date: post.date,
            body: post.body
        });
        
        fs.mkdirSync(`dist/posts/${post.slug}`,{recursive: true});
        fs.writeFileSync(`dist/posts/${post.slug}/index.html`,html);
    }
    
}

function writeIndex(posts) {
    const template = fs.readFileSync(`templates/index.html`,`utf8`);
    
    const list = [...posts].sort((a,b)=>b.date.localeCompare(a.date))
        .map(post =>
`<li><a href = "posts/${post.slug}/index.html">${post.title}</a><time datetime="${post.date}">${post.date}</time></li>`)
        .join("\n");

    const html = render(template, {
        root: ``,
        list: list
    });

    fs.writeFileSync(`dist/index.html`,html);
}

const posts = loadPosts();

fs.rmSync("dist",{recursive: true, force: true});
fs.mkdirSync("dist",{recursive: true});


styleCopy();
writePosts(posts);
writeIndex(posts);