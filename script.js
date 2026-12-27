
const features = [
    ["🤖", "AI Chat"],
    ["🧠", "AI Knowledge"],
    ["🎓", "BCA Subject Wise"],
    ["📄", "Question Papers"],
    ["📚", "Syllabus"],
    ["⭐", "Important Questions"],
    ["📝", "Study Notes"],
    ["💻", "Coding Programs"],
    ["❓", "MCQ Practice"],
    ["🏛️", "Government Jobs"],
    ["🗣️", "English Speaking"],
    ["💼", "Private Jobs"],
    ["📋", "Test Practice"],
    ["🌍", "University & College Study"],
    ["🎤", "AI Communication & Interview"]
];

const subjects = [
    "C", "C++", "Python", "DBMS",
    "Operating System", "Web Designing",
    "Mathematics", "English"
];

const knowledge = {
    "AI":
    "Artificial Intelligence helps computers perform intelligent tasks.",

    "HTML":
    "HTML is used to create the structure of a web page.",

    "CSS":
    "CSS is used to design a web page.",

    "JavaScript":
    "JavaScript makes websites interactive.",

    "BCA":
    "BCA stands for Bachelor of Computer Applications.",

    "DBMS":
    "DBMS is software used to manage databases.",

    "OS":
    "Operating System manages computer hardware and software."
};

const grid = document.getElementById("features");
const panel = document.getElementById("panel");
const content = document.getElementById("content");

function showFeatures(search = "") {

    grid.innerHTML = "";

    features.forEach((feature, index) => {

        if (!feature[1].toLowerCase()
            .includes(search.toLowerCase())) {
            return;
        }

        const card = document.createElement("button");

        card.className = "card";

        card.innerHTML = `
            <span class="emoji">${feature[0]}</span>
            <h3>${index + 1}. ${feature[1]}</h3>
        `;

        card.onclick = () => openFeature(index);

        grid.appendChild(card);
    });
}

function openFeature(index) {

    grid.hidden = true;
    panel.hidden = false;

    document.getElementById("search").hidden = true;

    document.getElementById("panelTitle").textContent =
        features[index][0] + " " + features[index][1];

    content.innerHTML = "";

    if (index === 0 || index === 14) {
        openChat(index);
    }

    else if (index === 1) {

        Object.entries(knowledge).forEach(([key, value]) => {

            const box = document.createElement("div");
            box.className = "message";
            box.textContent = key + " : " + value;
            content.appendChild(box);
        });
    }

    else if ([2, 3, 4, 5, 6, 7].includes(index)) {
        subjectSection(index);
    }

    else if (index === 8 || index === 12) {
        startQuiz();
    }

    else if (index === 9) {

        content.innerHTML = `
            <h3>Government Job Preparation</h3>
            <p>1. Technical Assistant</p>
            <p>2. Computer Assistant</p>
            <p>3. Clerk</p>
            <p>4. Computer Operator</p>
            <p>5. Government IT Jobs</p>

            <p>Official recruitment:</p>

            <a href="https://ojas.gujarat.gov.in/"
            target="_blank">Gujarat OJAS</a>

            <p>Check official notification for eligibility.</p>
        `;
    }

    else if (index === 10) {

        content.innerHTML = `
            <h3>English Speaking Practice</h3>

            <div class="message">
            My name is Vivek.
            </div>

            <div class="message">
            I am from Barwala.
            </div>

            <div class="message">
            I am a BCA student.
            </div>

            <div class="message">
            My aim is to become a successful professional.
            </div>

            <p>Practice speaking these sentences.</p>
        `;
    }

    else if (index === 11) {

        content.innerHTML = `
            <h3>Private Job Preparation</h3>

            <div class="message">
            1. Web Developer
            </div>

            <div class="message">
            2. Software Developer
            </div>

            <div class="message">
            3. Computer Operator
            </div>

            <div class="message">
            4. IT Support
            </div>

            <div class="message">
            5. Junior Programmer
            </div>

            <p>Prepare your resume and coding skills.</p>
        `;
    }

    else if (index === 13) {

        content.innerHTML = `
            <h3>University & College Study</h3>

            <div class="message">
            BCA – Bachelor of Computer Applications
            </div>

            <div class="message">
            Semester 1 to Semester 6
            </div>

            <div class="message">
            Study subjects, practicals and projects.
            </div>

            <p>For official syllabus and papers,
            check your university website.</p>

            <a href="https://www.mkbhavuni.edu.in/"
            target="_blank">MKBU University</a>
        `;
    }
}

function openChat(index) {

    content.innerHTML = `
        <p>Offline Demo Chat</p>

        <div id="messages"></div>

        <input id="question"
        placeholder="Type your question...">

        <button id="send">Send ➤</button>
    `;

    const question = document.getElementById("question");
    const messages = document.getElementById("messages");

    function sendMessage() {

        const text = question.value.trim();

        if (!text) return;

        const user = document.createElement("div");
        user.className = "message";
        user.textContent = "You: " + text;
        messages.appendChild(user);

        let reply = "Try asking about AI, HTML, CSS, BCA or DBMS.";

        for (const [key, value] of Object.entries(knowledge)) {

            if (text.toLowerCase().includes(key.toLowerCase())) {
                reply = value;
                break;
            }
        }

        if (index === 14 &&
            text.toLowerCase().includes("introduce")) {

            reply = "My name is Vivek. I am a BCA student. " +
                "I have an interest in coding and technology.";
        }

        const bot = document.createElement("div");
        bot.className = "message";
        bot.textContent = "DVG-AI: " + reply;

        messages.appendChild(bot);

        question.value = "";
    }

    document.getElementById("send").onclick = sendMessage;

    question.onkeydown = event => {
        if (event.key === "Enter") sendMessage();
    };
}

function subjectSection(index) {

    const select = document.createElement("select");

    subjects.forEach(subject => {

        const option = document.createElement("option");
        option.textContent = subject;
        select.appendChild(option);
    });

    content.appendChild(select);

    const output = document.createElement("div");
    output.className = "message";

    const button = document.createElement("button");
    button.textContent = "Show Content";

    button.onclick = () => {

        const subject = select.value;

        output.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = subject;
        output.appendChild(heading);

        const p = document.createElement("p");

        if (index === 2) {

            p.textContent =
                "Subject: " + subject +
                " | BCA Study and Practice";
        }

        if (index === 3) {

            p.textContent =
                "Sample Paper: Explain the basic concepts of " +
                subject + ".";
        }

        if (index === 4) {

            p.textContent =
                "Sample topics: Introduction, Basics, " +
                "Applications and Practical. " +
                "Check official syllabus for exact units.";
        }

        if (index === 5) {

            p.textContent =
                "Important Questions:\n" +
                "1. Define " + subject + ".\n" +
                "2. Explain its advantages.\n" +
                "3. Give examples.";
        }

        if (index === 6) {

            p.textContent =
                knowledge[subject] ||
                subject + " – Study introduction, " +
                "basic concepts and applications.";
        }

        if (index === 7) {

            const code = document.createElement("pre");

            if (subject === "Python") {

                code.textContent = 'print("Hello DVG-AI")';

            } else if (subject === "C") {

                code.textContent =
                '#include <stdio.h>\n' +
                'int main() {\n' +
                '    printf("Hello DVG-AI");\n' +
                '    return 0;\n}';

            } else if (subject === "C++") {

                code.textContent =
                '#include <iostream>\n' +
                'using namespace std;\n' +
                'int main() {\n' +
                '    cout << "Hello DVG-AI";\n' +
                '    return 0;\n}';

            } else if (subject === "Web Designing") {

                code.textContent =
                '<h1>Vivek DVG-AI</h1>';

            } else {

                code.textContent =
                "Select C, C++, Python or Web Designing " +
                "for a sample program.";
            }

            output.appendChild(code);
        }

        output.appendChild(p);
    };

    content.appendChild(button);
    content.appendChild(output);

    button.click();
}

const questions = [

    {
        q: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "None"
        ],
        answer: 0
    },

    {
        q: "CSS is used for?",
        options: [
            "Database",
            "Website Design",
            "Hardware"
        ],
        answer: 1
    },

    {
        q: "BCA stands for?",
        options: [
            "Bachelor of Computer Applications",
            "Basic Computer Application",
            "None"
        ],
        answer: 0
    },

    {
        q: "Which language adds interactivity?",
        options: [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        answer: 2
    },

    {
        q: "DBMS is used to manage?",
        options: [
            "Database",
            "Keyboard",
            "Monitor"
        ],
        answer: 0
    }
];

function startQuiz() {

    let current = 0;
    let score = 0;

    function nextQuestion() {

        content.innerHTML = "";

        if (current >= questions.length) {

            content.innerHTML = `
                <h2>Test Completed! 🎉</h2>
                <p>Score: ${score} / ${questions.length}</p>
            `;

            const retry = document.createElement("button");
            retry.textContent = "Try Again";
            retry.onclick = startQuiz;
            content.appendChild(retry);

            return;
        }

        const item = questions[current];

        const title = document.createElement("h3");

        title.textContent =
            (current + 1) + ". " + item.q;

        content.appendChild(title);

        item.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.textContent = option;

            button.style.display = "block";
            button.style.width = "100%";

            button.onclick = () => {

                if (index === item.answer) score++;

                current++;
                nextQuestion();
            };

            content.appendChild(button);
        });
    }

    nextQuestion();
}

document.getElementById("back").onclick = () => {

    panel.hidden = true;
    grid.hidden = false;

    document.getElementById("search").hidden = false;
};

document.getElementById("search").oninput = event => {

    showFeatures(event.target.value);
};

showFeatures();