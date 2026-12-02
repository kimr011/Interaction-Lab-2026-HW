// ─────────────────────────────────────────
// 1. 작가 정보 (여기만 고치면 사이트 전체가 바뀜)
//    color = 이름 hover 색 + 인터뷰 페이지 글씨색
//    bg    = 인터뷰 페이지 배경색
// ─────────────────────────────────────────
var defaultBg = "#f4f3f1";

// 인터뷰 본문 (사람마다 다르게 넣으려면 아래 artists 안에 text: ["...", "..."] 로 쓰기)
var defaultText = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
  "Praesent blandit laoreet nibh. Fusce convallis metus id felis luctus adipiscing. Pellentesque egestas, neque sit amet convallis pulvinar, justo nulla eleifend augue, ac auctor orci leo non est."
];

// 작품 설명 + 작품 사진
var defaultWork = {
  title: "Untitled",
  year: "2024",
  medium: "Chromogenic print, metal",
  size: "188 × 124 × 13 cm",
  credit: "Photo: Photographer Name, Courtesy of the artist and Gallery",
  image: ""
};

var svetaWork = {
  title: "Group Portrait",
  year: "2024",
  medium: "Chromogenic print, metal",
  size: "188 × 124 × 13 cm",
  credit: "Photo: Cedric Mussano, Courtesy of the artist and King’s Leap",
  image: ""
};

var artists = [
  { name: "Gill Tal",          page: "08",  color: "#C6D9AD", bg: defaultBg, type: "interview", work: defaultWork, text: defaultText },
  { name: "Carsten Höller",    page: "37",  color: "#b637d9", bg: defaultBg, type: "article",   work: defaultWork, text: defaultText }, // 색 미정 → 임시 검정
  { name: "Moyra Davey",       page: "41",  color: "#DE392A", bg: defaultBg, type: "interview", work: defaultWork, text: defaultText },
  { name: "Thomas Ruff",       page: "64",  color: "#BBDAF0", bg: defaultBg, type: "article",   work: defaultWork, text: defaultText },
  { name: "Sveta Mordovskaya", page: "96",  color: "#dc39a5", bg: "#ededf1", type: "interview", work: svetaWork,   text: defaultText },
  { name: "Vanessa Beecroft",  page: "",    color: "#51A9DB", bg: defaultBg, type: "",          work: defaultWork, text: defaultText },
  { name: "Steve Bishop",      page: "150", color: "#2D4996", bg: "#C0C7ED", type: "article",   work: defaultWork, text: defaultText },
  { name: "Ben Schumacher",    page: "176", color: "#DB6012", bg: "#e6df64", type: "",          work: defaultWork, text: defaultText },
  { name: "Julia Wachtel",     page: "192", color: "#11334A", bg: "#009DC4", type: "interview", work: defaultWork, text: defaultText },
  { name: "Myles Starr",       page: "218", color: "#3c6239", bg: "#869f78", type: "",          work: defaultWork, text: defaultText }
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
  if (a.work.image == "") {
    img.style.display = "none";
  } else {
    img.style.display = "block";
    img.src = a.work.image;
  }

  // 작품 설명
  document.getElementById("artistCaption").innerHTML =
    "<em>" + a.work.title + ",</em> " + a.work.year + ", " + a.work.medium + ", " + a.work.size + " " + a.work.credit;

  // 인터뷰 본문
  var textHTML = "";
  for (var n = 0; n < a.text.length; n++) {
    textHTML += "<p>" + a.text[n] + "</p>";
  }
  document.getElementById("artistText").innerHTML = textHTML;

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

setInterval(changeTitleColor, 5000);           // 5000 = 5초 (1000이 1초)
