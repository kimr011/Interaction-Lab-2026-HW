// ─────────────────────────────────────────
// 1. 작가 정보 (여기만 고치면 사이트 전체가 바뀜)
//    color = 이름 hover 색 + 인터뷰 페이지 글씨색
//    bg    = 인터뷰 페이지 배경색
// ─────────────────────────────────────────
var defaultBg = "#f4f3f1";

// ═════════════════════════════════════════════════════════
//  작가 정보 (여기만 고치면 사이트 전체가 바뀜)
//  ※ 따옴표 " " 와 쉼표 , 를 지우지 않게 조심!
// ═════════════════════════════════════════════════════════

// 아래 작가 블록에서 bio / qa 를 따로 안 쓰면 이 임시 글(lorem)이 나옴
var placeholderBio = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
];

var placeholderQA = [
  { q: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt?",
    a: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
  { q: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia?",
    a: ["Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit.",
        "Praesent blandit laoreet nibh. Fusce convallis metus id felis luctus adipiscing. Pellentesque egestas, neque sit amet convallis pulvinar."] },
  { q: "Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem?",
    a: "Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus." }
];

// ───────────────── 작가 블록 사용법 ─────────────────
//  name        : 이름
//  page        : 페이지 번호 ("" 로 두면 안 보임)
//  color       : 시그니처 색 (이름 hover 색 / 인터뷰 페이지 글씨색)
//  bg          : 인터뷰 페이지 배경색
//  type        : "article" → Article 목록 / "interview" → Interviews 목록 / "" → 둘 다 안 나옴
//  image       : 작품 사진 (images 폴더 안 파일 이름)
//  title       : 작품 제목 → 이탤릭 세리프로 나옴 (뒤에 쉼표를 넣고 싶으면 title 안에 직접 쓰기)
//  info        : 제목 뒤에 이어지는 작품 설명 (연도, 재료, 크기, 사진가 등)
//  bio         : 작가 소개. 문단 하나 = 따옴표 한 덩어리  ["첫 문단", "둘째 문단"]
//  interviewer : "Interview by ○○" 에 들어갈 이름
//  qa          : 인터뷰.  [ { q: "질문", a: "답변" }, { q: "다음 질문", a: ["답 첫 문단", "답 둘째 문단"] } ]
// ──────────────────────────────────────────────────
var defaultBg = "#f4f3f1";

var artists = [
  // ═════════ 1. Gill Tal ═════════
  {
    name: "Gill Tal", page: "08", color: "#C6D9AD", bg: defaultBg, type: "interview",
    image: "images/gill-tal.png",     // 작품 사진
    title: "Fridge,",     // 작품 제목 (이탤릭 세리프)
    info: "2015. 7 x Schweppes Tonic Water, 1l, 3 x Relentless, 500ml, 1 x Relentless Zero, 500ml, 1 x Coke Zero, 1 x Peroni 330ml. Courtesy Galerie Buchholz.",     // 작품 설명
    bio: placeholderBio,     // 작가 소개 (placeholderBio 대신 직접 쓰기)
    interviewer: "Interviewer Name",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  },

  // ═════════ 2. Carsten Höller ═════════
  {
    name: "Carsten Höller", page: "37", color: "#b637d9", bg: defaultBg, type: "article",
    image: "images/carsten-holler.png",     // 작품 사진
    title: "Installation View of Carsten Höller: Two,",     // 작품 제목 (이탤릭 세리프)
    info: "UCCA, Center for Contemporary Art, 2026.",     // 작품 설명
    bio: placeholderBio,     // 작가 소개 (placeholderBio 대신 직접 쓰기)
    interviewer: "Interviewer Name",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  },

  // ═════════ 3. Moyra Davey ═════════
  {
    name: "Moyra Davey", page: "41", color: "#DE392A", bg: defaultBg, type: "interview",
    image: "images/moyra-davey.png",     // 작품 사진
    title: "Jane,",     // 작품 제목 (이탤릭 세리프)
    info: "1984 Silver gelatin print 20 x 16 inches",     // 작품 설명
    bio: placeholderBio,     // 작가 소개 (placeholderBio 대신 직접 쓰기)
    interviewer: "Interviewer Name",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  },

  // ═════════ 4. Thomas Ruff ═════════
  {
    name: "Thomas Ruff", page: "64", color: "#BBDAF0", bg: defaultBg, type: "article",
    image: "images/thomas-ruff.png",     // 작품 사진
    title: "jpeg ny02,",     // 작품 제목 (이탤릭 세리프)
    info: "2004, Thomas Ruff/Artists Rights Society (ARS), New York/VG Bild-Kunst, Germany Courtesy the artist and David Zwirner.",     // 작품 설명
    bio: placeholderBio,     // 작가 소개 (placeholderBio 대신 직접 쓰기)
    interviewer: "Interviewer Name",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  },

  // ═════════ 5. Sveta Mordovskaya ═════════
  {
    name: "Sveta Mordovskaya", page: "96", color: "#dc39a5", bg: "#ededf1", type: "interview",
    image: "images/sveta-mordovskaya.png",     // 작품 사진
    title: "Group Portrait,",     // 작품 제목 (이탤릭 세리프)
    info: "2024, Chromogenic print, metal, 188 × 124 × 13 cm Photo: Cedric Mussano, Courtesy of the artist and King’s Leap",     // 작품 설명
    bio: [
      "Sveta Mordovskaya (b. 1989), Born in Ulan-Ude, former USSR. Lives and works in Zurich. She has also lived in Vienna and Paris.",
      "She uses different media, lately working mostly with her own photographs as found objects. Sveta Mordovskaya works with photographs she took as a high school student, before receiving any formal education in fine arts or photography, and other photographs from a personal, non-art-related archive.",
      "The images are enlarged, distorted, or combined with objects, thereby shedding their archival function. Rather than nostalgic reminiscence, Mordovskaya is interested in transformation: how private snapshots are reactivated in the present and unfold new meanings. Her work engages with the instability of subjectivity and oscillates between photography, object, and sculpture."
    ],     // 작가 소개
    interviewer: "Maya Tounta",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  },

  // ═════════ 6. Vanessa Beecroft ═════════
  {
    name: "Vanessa Beecroft", page: "", color: "#51A9DB", bg: defaultBg, type: "",
    image: "images/vanessa-beecroft.png",     // 작품 사진
    title: "VB96 (Partenope),",     // 작품 제목 (이탤릭 세리프)
    info: "Vanessaa Beecroft, Teatro San Carto",     // 작품 설명
    bio: placeholderBio,     // 작가 소개 (placeholderBio 대신 직접 쓰기)
    interviewer: "Interviewer Name",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  },

  // ═════════ 7. Steve Bishop ═════════
  {
    name: "Steve Bishop", page: "150", color: "#2D4996", bg: "#C0C7ED", type: "article",
    image: "images/steve-bishop.png",     // 작품 사진
    title: "Deliquescing,",     // 작품 제목 (이탤릭 세리프)
    info: "2018, Installation view, KW Institute of Contemporary Art, Berlin",     // 작품 설명
    bio: placeholderBio,     // 작가 소개 (placeholderBio 대신 직접 쓰기)
    interviewer: "Interviewer Name",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  },

  // ═════════ 8. Ben Schumacher ═════════
  {
    name: "Ben Schumacher", page: "176", color: "#DB6012", bg: "#e6df64", type: "",
    image: "images/ben-schumacher.png",     // 작품 사진
    title: "The person I love most is an artist,",     // 작품 제목 (이탤릭 세리프)
    info: "2016, Chicago, Piano sonata After a Conversation With Jonathan Gean With Lauren Burns-Coady and Ben Schumacher, 2016, New York.",     // 작품 설명
    bio: placeholderBio,     // 작가 소개 (placeholderBio 대신 직접 쓰기)
    interviewer: "Interviewer Name",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  },

  // ═════════ 9. Julia Wachtel ═════════
  {
    name: "Julia Wachtel", page: "192", color: "#11334A", bg: "#009DC4", type: "interview",
    image: "images/julia-wachtel.png",     // 작품 사진
    title: "Julia Watchel's Studio",     // 작품 제목 (이탤릭 세리프)
    info: "Photography by Gemmarosa Ryan.",     // 작품 설명
    bio: placeholderBio,     // 작가 소개 (placeholderBio 대신 직접 쓰기)
    interviewer: "Interviewer Name",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  },

  // ═════════ 10. Myles Starr ═════════
  {
    name: "Myles Starr", page: "218", color: "#3c6239", bg: "#869f78", type: "",
    image: "images/myles-starr.png",     // 작품 사진
    title: "Starr's Studio",     // 작품 제목 (이탤릭 세리프)
    info: "Photography by émergent studio.",     // 작품 설명
    bio: placeholderBio,     // 작가 소개 (placeholderBio 대신 직접 쓰기)
    interviewer: "Interviewer Name",     // Interview by ...
    qa: placeholderQA     // 인터뷰 (placeholderQA 대신 직접 쓰기)
  }
];


function makeLink(i, showPage) {
  var a = artists[i];
  var pageText = "";
  if (showPage && a.page != "") {
    pageText = ' <span class="pg">' + a.page + '</span>';
  }
  return '<a href="#" style="--c:' + a.color + '" onclick="showArtist(' + i + '); return false;">' + a.name + pageText + '</a>';
}

var contentsHTML = "";
var articleHTML = "";
var interviewHTML = "";
var smallHTML = "";

for (var i = 0; i < artists.length; i++) {
  contentsHTML += "<li>" + makeLink(i, true) + "</li>";

  var rightPage = '<span class="pg">' + artists[i].page + '</span>';
  if (artists[i].type == "article") {
    articleHTML += "<li>" + makeLink(i, false) + rightPage + "</li>";
  }
  if (artists[i].type == "interview") {
    interviewHTML += "<li>" + makeLink(i, false) + rightPage + "</li>";
  }
  if (i < 3) {
    smallHTML += "<li>" + makeLink(i, true) + "</li>";
  }
}

document.getElementById("contents").innerHTML = contentsHTML;
document.getElementById("articleList").innerHTML = articleHTML;
document.getElementById("interviewList").innerHTML = interviewHTML;
document.getElementById("issueContents").innerHTML = smallHTML;


function showArtist(i) {
  var a = artists[i];

  document.getElementById("artistName").innerHTML = a.name;
  document.getElementById("artistPage").innerHTML = a.page;

  // 작품 사진
  var img = document.getElementById("artistImg");
  if (a.image == "") {
    img.style.display = "none";
  } else {
    img.style.display = "block";
    img.src = a.image;
  }

  // 작품 설명
  document.getElementById("artistCaption").innerHTML =
    "<em>" + a.title + "</em> " + a.info;

  // 인터뷰 본문
  var textHTML = "";
  for (var n = 0; n < a.bio.length; n++) {
    textHTML += "<p>" + a.bio[n] + "</p>";
  }
  document.getElementById("artistText").innerHTML = textHTML;

  // "Interview by 이름" (단어마다 span으로 감싸서 오른쪽으로 퍼지게)
  var words = ("Interview by " + a.interviewer).split(" ");
  var byHTML = "";
  for (var w = 0; w < words.length; w++) {
    byHTML += "<span>" + words[w] + "</span>";
  }
  document.getElementById("artistBy").innerHTML = byHTML;

  // 인터뷰 질문 / 답변
  var qaHTML = "";
  for (var k = 0; k < a.qa.length; k++) {
    var answers = a.qa[k].a;
    if (typeof answers == "string") {   // 문자열 하나면 문단 1개짜리로 취급
      answers = [answers];
    }
    var answerHTML = "";
    for (var m = 0; m < answers.length; m++) {
      answerHTML += "<p>" + answers[m] + "</p>";
    }
    qaHTML += '<div class="qa-item"><p class="q">' + a.qa[k].q + '</p><div class="a">' + answerHTML + '</div></div>';
  }
  document.getElementById("artistQA").innerHTML = qaHTML;

  // 이 사람의 색으로 바꾸기
  document.body.style.setProperty("--bg", a.bg);
  document.body.style.setProperty("--accent", a.color);

  document.getElementById("home").style.display = "none";
  document.getElementById("artist").style.display = "block";
  window.scrollTo(0, 0);
}

function showHome() {
  document.body.style.removeProperty("--bg");
  document.body.style.removeProperty("--accent");
  document.getElementById("artist").style.display = "none";
  document.getElementById("home").style.display = "block";
}


function toggleInfo() {
  var box = document.getElementById("about");
  if (box.hidden == true) {
    box.hidden = false;
  } else {
    box.hidden = true;
  }
}

// ─────────────────────────────────────────
// 6. 메인 제목 색 바꾸기: 검정에서 시작 → 5초마다 작가들의 시그니처 색으로 하나씩 바뀜
// ─────────────────────────────────────────
var titleColors = ["#000000"];                 // 첫 번째 색은 검정
for (var c = 0; c < artists.length; c++) {
  titleColors.push(artists[c].color);          // 그 뒤로 작가 색들을 순서대로 추가
}

var colorIndex = 0;                            // 지금 몇 번째 색인지

function changeTitleColor() {
  colorIndex = colorIndex + 1;
  if (colorIndex >= titleColors.length) {      // 마지막 색 다음엔 다시 검정으로
    colorIndex = 0;
  }
  document.querySelector(".title").style.color = titleColors[colorIndex];
}

setInterval(changeTitleColor, 3000);           // 5000 = 5초 (1000이 1초)
