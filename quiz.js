const quiz = [
{ q:"What is the primary goal of Atal Tinkering Labs?", o:["Increase exam scores","Promote rote learning","Foster innovation and problem-solving mindset","Train students only for engineering"], a:2 },
{ q:"Which approach best represents ATL learning?", o:["Lecture-based learning","Trial-and-error memorization","Experiential and hands-on learning","Textbook-driven learning"], a:2 },
{ q:"Why is Design Thinking emphasized in ATL?", o:["To complete projects quickly","To copy existing models","To focus on user-centered problem solving","To reduce lab costs"], a:2 },
{ q:"ATL promotes which type of innovation most strongly?", o:["Theoretical innovation","Replicative innovation","Incremental and frugal innovation","Corporate innovation"], a:2 },
{ q:"Which skill is NOT directly developed through ATL activities?", o:["Critical thinking","Creativity","Collaboration","Passive memorization"], a:3 },
{ q:"Arduino is mainly used in ATL for:", o:["Graphic design","Word processing","Prototyping embedded systems","Video editing"], a:2 },
{ q:"ESP32 is preferred over Arduino when a project requires:", o:["Only LED blinking","Internet connectivity","Simple logic gates","Mechanical motion only"], a:1 },
{ q:"Sensors in ATL projects are mainly used to:", o:["Display output","Control power supply","Collect real-world data","Store programs"], a:2 },
{ q:"What is rapid prototyping?", o:["Final product manufacturing","Building models quickly to test ideas","Writing reports faster","Marketing the project"], a:1 },
{ q:"Why is failure accepted in ATL culture?", o:["To reduce effort","To avoid assessment","To learn and improve through iteration","To waste resources"], a:2 },
{ q:"Which of the following best represents an ATL project?", o:["Copying a YouTube circuit","Writing theory notes","Solving a real-life problem using technology","Memorizing components"], a:2 },
{ q:"User empathy in ATL projects helps to:", o:["Increase marks","Reduce cost","Understand real user needs","Avoid teamwork"], a:2 },
{ q:"Which domain integration best aligns with ATL philosophy?", o:["Physics only","Coding only","STEM + Design + Society","History only"], a:2 },
{ q:"ATL encourages interdisciplinary learning because:", o:["Real-world problems are multi-dimensional","Exams require it","Tools are expensive","Teachers demand it"], a:0 },
{ q:"Which project best supports Sustainable Development Goals (SDGs)?", o:["Gaming console","Smart water-saving system","Decorative lights","Music player"], a:1 },
{ q:"Documentation in ATL projects is important because:", o:["It increases file size","It helps in marks allocation","It records learning, errors, and improvements","It replaces the prototype"], a:2 },
{ q:"What does iteration mean in ATL projects?", o:["Copying others","Repeating without changes","Improving the prototype multiple times","Stopping after first failure"], a:2 },
{ q:"ATL labs differ from traditional labs mainly because they:", o:["Use expensive equipment","Focus on marks","Encourage exploration and innovation","Follow fixed experiments"], a:2 },
{ q:"Which role does a teacher play in ATL?", o:["Examiner","Dictator","Mentor and facilitator","Supervisor only"], a:2 },
{ q:"ATL projects help students become:", o:["Job seekers only","Problem solvers and innovators","Theory experts","Exam toppers only"], a:1 },
{ q:"A replicative project means:", o:["Creating something new","Improving an existing idea","Copying without modification","Solving a new problem"], a:2 },
{ q:"Which factor most improves creativity in ATL?", o:["Unlimited resources","Strict instructions","Constraints and challenges","Competition only"], a:2 },
{ q:"How can ATL projects impact rural development?", o:["By entertainment","By solving local issues using low-cost tech","By online gaming","By luxury products"], a:1 },
{ q:"What makes an ATL project innovative?", o:["High cost","Complexity","Novel solution to a real problem","Fancy appearance"], a:2 },
{ q:"Hackathons in ATL mainly test:", o:["Speed of writing","Memory","Teamwork, creativity, and problem-solving","Theoretical knowledge"], a:2 },
{ q:"Safety in ATL labs is important because:", o:["Tools are decorative","Innovation has no risks","Equipment and students must be protected","Rules are optional"], a:2 },
{ q:"ATL supports Atmanirbhar Bharat by:", o:["Importing technology","Encouraging local innovation","Discouraging startups","Avoiding research"], a:1 },
{ q:"Ethical innovation in ATL means:", o:["Ignoring impact","Focusing only on profit","Considering social and environmental effects","Copying ideas"], a:2 },
{ q:"Which assessment is best for ATL learning?", o:["Written exams only","Practical, project-based evaluation","Oral tests only","Memorization tests"], a:1 },
{ q:"ATL projects can become startups when they:", o:["Are expensive","Solve scalable real-world problems","Are complex","Are copied"], a:1 },
{ q:"Collaboration in ATL improves projects by:", o:["Creating conflicts","Sharing diverse ideas","Reducing learning","Slowing progress"], a:1 },
{ q:"Which technology is MOST future-ready for ATL?", o:["Typewriters","AI, IoT, Robotics","Chalkboards","Fax machines"], a:1 },
{ q:"ATL encourages which mindset?", o:["Fixed mindset","Fear of failure","Growth mindset","Dependent mindset"], a:2 },
{ q:"What is frugal innovation?", o:["High-cost innovation","Luxury innovation","Low-cost, high-impact solutions","Imported solutions"], a:2 },
{ q:"Which problem is best suited for ATL solutions?", o:["Theoretical math proofs","Local community issues","Historical analysis","Language grammar"], a:1 },
{ q:"ATL learning mainly prepares students for:", o:["Exams only","Future jobs that don’t exist yet","Memorization","Only engineering colleges"], a:1 },
{ q:"What is the biggest limitation of ATL if misused?", o:["Tools","Funding","Treating it like a regular lab","Innovation"], a:2 },
{ q:"Why should ATL projects be scalable?", o:["For decoration","To benefit more people","To increase marks","To reduce effort"], a:1 },
{ q:"Which is NOT an ATL core value?", o:["Curiosity","Creativity","Compliance without questioning","Collaboration"], a:2 },
{ q:"ATL labs help students identify careers by:", o:["Forcing choices","Offering exposure to multiple technologies","Limiting options","Avoiding experimentation"], a:1 },
{ q:"ATL projects differ from science exhibitions because they:", o:["Are decorative","Focus on innovation and iteration","Are theoretical","Are temporary"], a:1 },
{ q:"Why is local problem-solving important in ATL?", o:["It is easy","It has real impact","It avoids thinking","It is compulsory"], a:1 },
{ q:"What is the role of mentorship in ATL?", o:["Giving answers","Guiding thinking and exploration","Writing code for students","Evaluating marks only"], a:1 },
{ q:"Which outcome best measures ATL success?", o:["Number of tools","Student curiosity and innovation","Marks","Lab size"], a:1 },
{ q:"ATL helps build which 21st-century skill MOST?", o:["Handwriting","Problem-solving","Memorization","Dictation"], a:1 },
{ q:"ATL labs promote inclusion by:", o:["Selecting only toppers","Giving equal access to all students","Limiting participation","Excluding beginners"], a:1 },
{ q:"What is the first step in any ATL project?", o:["Coding","Buying components","Identifying a problem","Making PPT"], a:2 },
{ q:"Why is teamwork critical in ATL?", o:["To reduce responsibility","To combine diverse skills","To copy others","To avoid learning"], a:1 },
{ q:"ATL projects should ideally be:", o:["Perfect at first try","Iterative and evolving","One-time work","Exam-oriented"], a:1 },
{ q:"The ultimate impact of ATL is to:", o:["Create engineers only","Create innovators and change-makers","Increase homework","Replace teachers"], a:1 }
];

let current = 0;
let score = 0;

const qno = document.getElementById("qno");
const question = document.getElementById("question");
const scoreEl = document.getElementById("score");
const sound = document.getElementById("correctSound");

function loadQuestion() {
    qno.innerText = "Question " + (current + 1);
    question.innerText = quiz[current].q;

    for (let i = 0; i < 4; i++) {
        document.getElementById("opt" + i).innerText = quiz[current].o[i];
    }
}

function checkAnswer(selected) {
    if (selected === quiz[current].a) {
        score += 2; // 50 questions × 2 = 100
        sound.play();
    }

    current++;

    if (current < quiz.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }

    scoreEl.innerText = "Score: " + score + " / 100";
}

function finishQuiz() {
    const key = localStorage.getItem("currentStudentKey");

    // Lock this student
    localStorage.setItem(key, "yes");
    localStorage.setItem("score", score);

    if (score === 100) {
        window.location.href = "certificate.html";
    } else {
        alert("Exam finished. Score: " + score);
        window.location.href = "index.html";
    }
}

loadQuestion();
