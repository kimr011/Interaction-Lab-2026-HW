
var defaultBg = "#f4f3f1";


var defaultText = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
  "Praesent blandit laoreet nibh. Fusce convallis metus id felis luctus adipiscing. Pellentesque egestas, neque sit amet convallis pulvinar, justo nulla eleifend augue, ac auctor orci leo non est."
];


var defaultWork = {
  title: "Untitled",
  year: "2024",
  medium: "Chromogenic print, metal",
  size: "188 × 124 × 13 cm",
  credit: "Photo: Photographer Name, Courtesy of the artist and Gallery",
  image: ""
};


var defaultInterviewer = "Interviewer Name";
var defaultQA = [
  { q: "You grew up in Ulan-Ude, in southeastern Siberia, in the 1990s and early 2000s, during the profound social and economic transformations that followed the collapse of the Soviet Union. The world around you seems to have been made up of things that didn't necessarily belong together: Soviet furniture and school rituals alongside new computers and consumer goods; imported anime ano Latin American telenovelas, which became common on Russian television; informal spiritual beliefs alongside a rapidly privatis-ing, increasingly capitalist reality. Rather than one world replacing another, these different times, places and systems seem to have simply occupied the same present. How do you think growing up in that particular context has shaped the way you think about art?",
    a:"It is true that growing up I was confronted with elements that seemed to belong to different worlds. New things from abroad were valued higher and felt more exciting. But at the same time, it did not feel like a complete devaluation was happening of what remained from before. We were still watching, quoting, and making fun of Soviet films, even though everybody was aware that they lost their ideological im-pact. I think there was some ambiguity in how we related to these different, overlapping worlds. We didn't fully identify with either side. I think it made me aware early on that the value of things is not fixed but depends on the system through which they are un-derstood. Perhaps this is connected to my attraction to things that seem somehow misplaced or difficult to value. Sometimes that means embracing the inappropriate and inept. I feel this is central to what | like in art, and I'm drawn to the tension when something is askew.." },
  { q: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia?",
    a: ["Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit.",
        "Praesent blandit laoreet nibh. Fusce convallis metus id felis luctus adipiscing. Pellentesque egestas, neque sit amet convallis pulvinar."] },
  { q: "Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem?",
    a: "Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus." }
];


var svetaText = [   
  "Sveta Mordovskaya (b. 1989), Born in Ulan-Ude, former USSR. Lives and works in Zurich. She has also lived in Vienna and Paris.",
  "She uses different media, lately working mostly with her own photographs as found objects. Sveta Mordovskaya works with photographs she took as a high school student, before receiving any formal education in fine arts or photography, and other photographs from a personal, non-art-related archive.",
  "The images are enlarged, distorted, or combined with objects, thereby shedding their archival function. Rather than nostalgic reminiscence, Mordovskaya is interested in transformation: how private snapshots are reactivated in the present and unfold new meanings. Her work engages with the instability of subjectivity and oscillates between photography, object, and sculpture."
];

// 인터뷰: q = 질문, a = 답변 (답이 길어서 문단을 나누고 싶으면 a: ["첫 문단", "둘째 문단"] 처럼 대괄호로)
// 아래 lorem 부분을 지우고 직접 붙여넣으세요. 항목 하나 = { q: "...", a: "..." },  (쉼표 잊지 말기!)
var svetaQA = [
  { q: "You grew up in Ulan-Ude, in southeastern Siberia, in the 1990s and early 2000s, during the profound social and economic transformations that followed the collapse of the Soviet Union. The world around you seems to have been made up of things that didn't necessarily belong together: Soviet furniture and school rituals alongside new computers and consumer goods; imported anime ano Latin American telenovelas, which became common on Russian television; informal spiritual beliefs alongside a rapidly privatis-ing, increasingly capitalist reality. Rather than one world replacing another, these different times, places and systems seem to have simply occupied the same present. How do you think growing up in that particular context has shaped the way you think about art?",
    a:"It is true that growing up I was confronted with elements that seemed to belong to different worlds. New things from abroad were valued higher and felt more exciting. But at the same time, it did not feel like a complete devaluation was happening of what remained from before. We were still watching, quoting, and making fun of Soviet films, even though everybody was aware that they lost their ideological im-pact. I think there was some ambiguity in how we related to these different, overlapping worlds. We didn't fully identify with either side. I think it made me aware early on that the value of things is not fixed but depends on the system through which they are un-derstood. Perhaps this is connected to my attraction to things that seem somehow misplaced or difficult to value. Sometimes that means embracing the inappropriate and inept. I feel this is central to what | like in art, and I'm drawn to the tension when something is askew.." },
 { q: "Excepteur sint occaecat cupidatat non proident?",
    a: ["Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.", "Praesent blandit laoreet nibh. Fusce convallis metus id felis luctus adipiscing."] }
];

var svetaWork = {
  title: "Group Portrait",
  year: "2024",
  medium: "Chromogenic print, metal",
  size: "188 × 124 × 13 cm",
  credit: "Photo: Cedric Mussano, Courtesy of the artist and King’s Leap",
  image: "sveta.png"
};

var artists = [
  { name: "Gill Tal",          page: "08",  color: "#C6D9AD", bg: defaultBg, type: "interview", work: defaultWork, text: defaultText, interviewer: defaultInterviewer, qa: defaultQA },
  { name: "Carsten Höller",    page: "37",  color: "#b637d9", bg: defaultBg, type: "article",   work: defaultWork, text: defaultText, interviewer: defaultInterviewer, qa: defaultQA }, // 색 미정 → 임시 검정
  { name: "Moyra Davey",       page: "41",  color: "#DE392A", bg: defaultBg, type: "interview", work: defaultWork, text: defaultText, interviewer: defaultInterviewer, qa: defaultQA },
  { name: "Thomas Ruff",       page: "64",  color: "#BBDAF0", bg: defaultBg, type: "article",   work: defaultWork, text: defaultText, interviewer: defaultInterviewer, qa: defaultQA },
  { name: "Sveta Mordovskaya", page: "96",  color: "#dc39a5", bg: "#ededf1", type: "interview", work: svetaWork,   text: svetaText, interviewer: "Maya Tounta", qa: svetaQA },
  { name: "Vanessa Beecroft",  page: "",    color: "#51A9DB", bg: defaultBg, type: "",          work: defaultWork, text: defaultText, interviewer: defaultInterviewer, qa: defaultQA },
  { name: "Steve Bishop",      page: "150", color: "#2D4996", bg: "#C0C7ED", type: "article",   work: defaultWork, text: defaultText, interviewer: defaultInterviewer, qa: defaultQA },
  { name: "Ben Schumacher",    page: "176", color: "#DB6012", bg: "#e6df64", type: "",          work: defaultWork, text: defaultText, interviewer: defaultInterviewer, qa: defaultQA },
  { name: "Julia Wachtel",     page: "192", color: "#11334A", bg: "#009DC4", type: "interview", work: defaultWork, text: defaultText, interviewer: defaultInterviewer, qa: defaultQA },
  { name: "Myles Starr",       page: "218", color: "#3c6239", bg: "#869f78", type: "",          work: defaultWork, text: defaultText, interviewer: defaultInterviewer, qa: defaultQA }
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


  var img = document.getElementById("artistImg");
  if (a.work.image == "") {
    img.style.display = "none";
  } else {
    img.style.display = "block";
    img.src = a.work.image;
  }


  document.getElementById("artistCaption").innerHTML =
    "<em>" + a.work.title + ",</em> " + a.work.year + ", " + a.work.medium + ", " + a.work.size + " " + a.work.credit;


  var textHTML = "";
  for (var n = 0; n < a.text.length; n++) {
    textHTML += "<p>" + a.text[n] + "</p>";
  }
  document.getElementById("artistText").innerHTML = textHTML;


  var words = ("Interview by " + a.interviewer).split(" ");
  var byHTML = "";
  for (var w = 0; w < words.length; w++) {
    byHTML += "<span>" + words[w] + "</span>";
  }
  document.getElementById("artistBy").innerHTML = byHTML;


  var qaHTML = "";
  for (var k = 0; k < a.qa.length; k++) {
    var answers = a.qa[k].a;
    if (typeof answers == "string") {   
      answers = [answers];
    }
    var answerHTML = "";
    for (var m = 0; m < answers.length; m++) {
      answerHTML += "<p>" + answers[m] + "</p>";
    }
    qaHTML += '<div class="qa-item"><p class="q">' + a.qa[k].q + '</p><div class="a">' + answerHTML + '</div></div>';
  }
  document.getElementById("artistQA").innerHTML = qaHTML;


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

var titleColors = ["#000000"];                 
for (var c = 0; c < artists.length; c++) {
  titleColors.push(artists[c].color);        
}

var colorIndex = 0;                           

function changeTitleColor() {
  colorIndex = colorIndex + 1;
  if (colorIndex >= titleColors.length) {    
    colorIndex = 0;
  }
  document.querySelector(".title").style.color = titleColors[colorIndex];
}

setInterval(changeTitleColor, 3000);         
