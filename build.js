const fs=require("fs"); // fs 시스템을 불러와서 fs에 받음
const { marked } = require("marked"); // {marked}를 통해서 node_modules의 marked 기능만 불러옴
const matter = require("gray-matter"); // matter를 통해서 front matter와 body를 나눔

function loadPosts() {
    return fs.readdirSync(`posts`) // posts 폴더를 읽음
        .filter(file=>file.endsWith(`.md`)) // posts 폴더 내부에 있는 .md로 끝나는 파일만 받음
        .map(file => {
            const {data, content} = matter(fs.readFileSync(`posts/${file}`,`utf8`)); // posts/...파일을 읽어와서 front matter와 body를 나눠서 각각 data와 contet에 담기
            return {
                title: data.title, // title은 data에 있는 것
                date: data.date.toISOString().slice(0,10), // date도 data에 있는 것
                slug: file.replace(/\.md$/,""), // slug는 파일의 이름에서 md만 제거한 것
                body: marked(content), // body는 content를 marked를 통해서 마크다운 형식을 html 형식으로 바꿔줌
                draft: data.draft
            };
        }).filter(post=>post.draft!==true); // loadPosts에는 이 정리된 정보가 담겨있음
}

function render(template, values){
    let result = template; // template 기본 값을 받아 다음 반복문에서 이것을 처리함
    for(const [key, value] of Object.entries(values)){ //values안에 있는 모든 요소를 받음 - key와 value 값 둘 다 사용하기에 entries를 사용
        result = result.replaceAll(`{{${key}}}`,value); //values 받은 것에서 key와 value로 나누고 key 값을 찾아 value로 바꿔줌
    }
    return result;
}

function styleCopy() {
    fs.copyFileSync(`style.css`,`dist/style.css`); //원본 파일을 복사해서 dist 폴더안에 만듦
    fs.copyFileSync(`theme.js`,`dist/theme.js`); //이때 주소는 원본 파일의 위치이기에 ../이런거는 없음
}

function writePage(templateName, outPath, values) {
    const template = fs.readFileSync(`templates/${templateName}`,`utf8`);
    const html = render(template,values);
    fs.mkdirSync(outPath.slice(0,outPath.lastIndexOf("/")),{recursive: true});
    fs.writeFileSync(outPath,html);
}


function writePosts(posts) {
    for (const post of posts) {
       writePage("post.html",`dist/posts/${post.slug}/index.html`, {
        root: "../../", title: post.title, date: post.date, body: post.body
       });
    }
}

function writeIndex(posts) {
    const list = [...posts].sort((a,b)=>b.date.localeCompare(a.date)) // list는 posts는 위에서 정리한 md 파일들 이 안에 있는 date를 비교하여 정렬
        .map(post =>
`<li><a href = "posts/${post.slug}/index.html">${post.title}</a><time datetime="${post.date}">${post.date}</time></li>`) // list에 지정한 양식을 새로 만들어냄
        .join("\n");

    writePage("index.html", "dist/index.html", { root: "", list });
}

const posts = loadPosts(); // posts에 loadPosts()를 넣어서 다른 함수에서도 넣어서 사용할 수 있음

fs.rmSync("dist",{recursive: true, force: true}); // dists 이름의 폴더를 recursive -폴더 안에 있는 모든 것을 지우는 것, force 폴더가 없어도 오류 내지말고 넘어가라
fs.mkdirSync("dist",{recursive: true}); // dist 폴더를 만들어라


styleCopy();
writePosts(posts);
writeIndex(posts); // 함수 실행


// 남은 것 md 파일 생성 임시 글 숨기기