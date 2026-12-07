주제: 글을 올리는 사이트

입력 : 글 - write
-> tool, package
출력 : 글(정돈된 글) - frame+art+thema
git : ignore 

필요한 폴더

내가 작성한 글  md - write
글을 배치 할 틀 html - frame
글을 보여줄 꾸밈 css - art
이걸 돌려줄 도구 js - tool
+ json package - package
무시할 것들 .ignore - ignore
다크모드, 페이지의 테마를 바꾸는 용도 theme.js - thema

build.js가 하는 일

1. 내 폴더를 읽어온다. 
2. 내 폴더 내에 있는 파일을 읽어온다.
3. 지정한 폴더와 파일 내에 있는 자료를 정리한다.
4. 정리한 자료를 바탕으로 새로운 폴더에 새로운 파일을 생성한다.
5. 결론적으로 내가 작성한 글(write)을 frame에 적용하도록 build가 도와준다. 내가 직접 파일을 생성하고, 틀에 맞춰서 작성하지 않도록 build가 내가 글을 쓰는 것 만으로 알아서 틀에 맞춰서 새로운 글이 들어간 파일을 만들어준다.

페이지마다 root 값

art가 root로 들어가야 생성된 파일들이 어디에 있든 동일하게 적용된다.

필요 폴더

1. write.md (여러 개) - 내가 작성한 글들
2. frame.html (여러 개) - 각 페이지에 알맞은 틀 만들기
3. style.css - 페이지의 태그가 어떻게 보일지 설정
4. jsonPackage.json - 확장 파일
5. .gitignore - github에 올리지 않을 폴더, 파일
6.  build.js - 내가 쓴 글이 동적으로 틀에 맞춰서 보이도록 설정해줌
7. theme.js - toggle을 달아서 다크모드같은 설정을 만들어줌

my-first-road                                              ----- 일단 필요한 파일들을 만들고 난 후 비슷한 파일끼리 묶어서 폴더에 넣기 -----
|- posts(폴더) - write.md - 글 내용에 따라 다른 이름 존재
|- templates - frame.html - 각 페이지에 맞는 다른 이름 존재
|-style.css - 전체 기본 틀
|- package.json - 패키지이기에 밖에 존재
|- .gitignore - 무시해야 될 폴더를 알려주기에 밖에 존재
|-build.js - 동작을 알려줘야하기에 밖에 존재
|- theme.js - dist 파일에 복사 되는 위치

출력
1. 내가 지정한 이름의 새로운 폴더가 생성됨. - dist
2. 새로운 write 이름이 슬러그가 되고 html 파일이 생성되어 폴더에 들어감. dist/posts/<new-name>/index.html
3. style 파일과 theme 파일이 복사되어 폴더 안에 들어감.

 gitignore에 새롭게 생성한 폴더의 이름을 넣음. dist, node_modules

글의 주소 모양은 `dist`/posts/<슬러그>/index.html

결과물 - dist
|- index.html
|- style.css
|- posts - new-name - index.html
|- theme.js

홈 - dist/index.html       ""
글 - dist/posts/<슬러그>/index.html    ../../


{
    title: front matter의 title (그대로)
    date: front matter의 date -> "YYYY-MM-DD" 문자열로
    slug: file name에서 .md를 뺀 것
    body: 본문(content) -> markedfh html
}

1~3 글 폴더를 읽고 정리한다 -> loadPosts()
4. 글 페이지를 만든다 -> writePosts()
5. 홈 목록을 만든다 -> writeIndex()
6. CSS, JSS를 복사한다 -> copyAssets()
