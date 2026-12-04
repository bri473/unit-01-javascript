"use strict"; 


let EXAM_DATE = new Date(2026, 10, 25);

function checkScreen() {
  let screenMsg = document.getElementById("screenMsg");

  if (window.innerWidth < 600) {
    screenMsg.textContent = "Small screen: turn your device sideways for a bigger card.";
  } else {
    screenMsg.textContent = "Window width: " + window.innerWidth + "px";
  }
}
 //checkpiont#3 
function startApp() {
  checkScreen();
  document.getElementById("nextBtn").addEventListener("click",nextCard);
  document.getElementById("card").addEventListener("mouseover",highlightCard);
  document.getElementById("card").addEventListener("mouseout",highlightCard);
  document.addEventListener("keydown",checkKey);

  showCard(current);
}


// 2 Build the Card constructor, a switch that names each exam domain, and your deck of 10 cards.
  
   function getDomain(objective) {
   switch (objective.charAt(0)) {
    case "1":
      return "Operators, Methods, and Keywords";
    case "2":
      return "Variables, Data Types, and Functions";
    case "3":
      return "Decisions and Loops";
    case "4":
      return "Document Object Model";
    case "5":
      return "HTML Forms";
    default:
      return "Unknown domain";
  }
}

function Card(question, answer, objective) {
  this.question = question;
  this.answer = answer;
  this.objective = objective;
  this.getLabel = function () {
    return "Obj " + this.objective + " | " + getDomain(this.objective);
  };
}

let deck = [
 new Card('"5" +3',"53","1.1"),
  new Card("a++","","1.1"),
  new Card("typeof null", "boolean", "2.1"),
  new Card("typeof NaN", "number", "2.1"),
  new Card('"5" == 5', "true", "3.1"),
  new Card('"5" === 5', "false","3.1"),
  new Card("NaN === NaN","true", "3.1"),
  new Card('parseInt("3.9")',"3" , "2.1"),
  new Card("toFixed type", "string","2.1"),
  new Card("Math.round(-2.5)","-2", "2.4")
];
 console.log(deck.length)
 console.log(deck[0].getLabel())
 console.log(getDomain("4.2"))


 //checkpoint #3
 let current = 0

 function showCard(index){
  if (document.getElementById("cardAnswer").style.display== "none"){
    document.getElementById("cardAnswer").style.display = "block";
  }else {
    document.getElementById("cardAnswer").style.display ="none";
  }
 }

 function nextCard(){
  current++
  if(current % deck.length == 0){
    current =0
  }
  showCard(current);
 }

 function highlightCard(){
  let card = document.getElementById("card");
  card.className = "card highlight";
 }
 
function unhighlightCard(){
  let card = document.getElementById("card")
  card.className = "card"
}

function checkKey(event){
  if (event.key === "ArrowRight"){
    nextCard();
  }
}
//checkpoint 4

let gotIt = 0
let missed=0

function startApp(){
  showCount();
  updateScore();
}

function getRandom(min,max){
  return Math.floor(Math.random()*(max-min+1))+min;
}

function shuffleCard(){
current= getRandom(0,cards.length-1)
  showCard();
}

function updateScore(){
  const total= gotIt + missed;
}
if (total===0){
  scoreMsg.textContent = "No cards scored yet"
}
else {
 const percent = (gotIt / total) * 100;
    let feedback = "";

    if (percent >= 90) {
      feedback = "Exam ready!";
    } else if (percent >= 70) {
      feedback = "Almost there! Keep flipping.";
    } else {
      feedback = "Flip your missed cards again.";
    }

    scoreMsg.textContent = `{gotIt} of {total} correct ({percent.toFixed(1)}%) - {feedback}`;
  }

  function markGot() {
  gotIt += 1;
  updateScore();
  nextCard();
}

function markMissed() {
  missed += 1;
  updateScore();
  nextCard();
}

function resetScore() {
  if (confirm("Reset your score to 0?")) {
    gotIt = 0;
    missed = 0;
    updateScore();
  }
}
function showCountdown() { let today = new Date(); today.setHours(0, 0, 0, 0);
   let examDay = new Date(EXAM_DATE); examDay.setHours(0, 0, 0, 0); 
   let examDateText = examDay.toLocaleDateString("en-US"); 
   let days = Math.ceil((examDay - today) / (1000 * 60 * 60 * 24)); 

   if (days <= 0) { document.getElementById("countdown").textContent = "Exam day is here (" + examDateText + "). You've got this!"; }

    else { document.getElementById("countdown").textContent = days + " days until exam day (" + examDateText + ")"; } }

//checkpoint 5

function renderList() { let list = document.getElementById("cardList"); list.innerHTML = ""; 

  for (let i = 0; i < deck.length; i++) 

  { let item = document.createElement("li"); item.textContent = deck[i].question + " [" + deck[i].objective + "]"; list.appendChild(item); }

   document.getElementById("cardCount").textContent = deck.length; } 

    { let search = document.getElementById("searchBox").value.trim().toLowerCase();

       let list = document.getElementById("cardList"); }

      let items = list.getElementsByTagName("li"); let count = 0; 

      for (let i = 0; i < items.length; i++)

         { let question = deck[i].question.toLowerCase();

           if (search !== "" && question.includes(search)) 

          { items[i].className = "match"; count++; }

           else { items[i].className = ""; } } 

           if (search === "") {
            document.getElementById("searchMsg").textContent = "";
           }
           else { document.getElementById("searchMsg").textContent= 
                  count + ' card(s) match "'+ search + '"'; }

        //checkpoint 6 
        function showHint() {
    document.getElementById("hintMsg").textContent = "Tip: copy the code exactly, quotes and all.";
}
function hideHint() {
    document.getElementById("hintMsg").textContent = "";
}
//5A
function showDomain() {
    const objective = document.getElementById("objectiveSelect").value;
    if (objective === "") {
        document.getElementById("domainMsg").textContent = "";
    } else {
        document.getElementById("domainMsg").textContent = "Domain: " + getDomain(objective);
    }
}
//5A,5B,5C
function addCard() {
    const question = document.forms["addForm"].elements["question"].value.trim();
    const answer = document.getElementById("answerInput").value.trim();
    const objective = document.getElementById("objectiveSelect").value;
    try {
        if (question === "") {
            throw new Error("Type a question first.");
        }
        if (answer === "") {
            throw new Error("Type an answer first.");
        }
        if (objective === "") {
            throw new Error("Pick an exam objective.");
        }
        for (let i = 0; i < deck.length; i++) {
            if (deck[i].question.toLowerCase() === question.toLowerCase()) {
                throw new Error("That card is already in your deck.");
                break;
            }
        }
        deck.push(new Card(question, answer, objective));
        document.getElementById("formError").textContent = "";
        document.forms["addForm"].elements["question"].value = "";
        document.getElementById("answerInput").value = "";
        renderList();
    } catch (err) {
        document.getElementById("formError").textContent = err.message;
    } finally {
        document.getElementById("cardCount").textContent = deck.length;
    }
    return false;
}

