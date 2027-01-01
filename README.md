# 🏆 JavaScript Test Platform

A small browser quiz built with plain HTML, CSS and JavaScript. It loads multiple-choice questions from a JSON file, gives you 15 seconds per question and three lives, and shows feedback with SweetAlert2 popups. The bundled question set has 20 questions about HTML tags and attributes.

![Desktop: a question with the status bar](./screenshots/desktop-question.webp)

## ✨ Features

- **Questions from JSON**: `src/json/data.json` is fetched at start-up; add or edit questions without touching the code.
- **Shuffled answers**: the four options are shuffled for every question.
- **15-second timer**: when it runs out the question is skipped (no score, no life lost) and the next one loads.
- **Three lives**: every wrong answer costs a heart; the third mistake offers a restart.
- **Score**: +10 per correct answer; after the last question a popup shows the total and a **Play again** button.
- **Status bar**: time left, question number (`3/20`), score and hearts.
- **Responsive**: one centred card that fits phones and desktops.

## 🖼 Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Desktop question](./screenshots/desktop-question.webp) | ![Mobile question](./screenshots/mobile-question.webp) |
| ![Desktop correct answer popup](./screenshots/desktop-correct.webp) | ![Mobile correct answer popup](./screenshots/mobile-correct.webp) |

## 🎯 How it works

1. The page fetches `src/json/data.json` and shows the first question.
2. Pick one of the four answers before the timer reaches 0:00.
3. Correct: +10 points and the next question. Wrong: you lose a heart and can try again while time remains.
4. Three wrong answers end the run and restart from question 1.
5. After the last question you see your total score.

`option-1` is always the correct answer in the JSON; the game shuffles the options before showing them.

```json
{
  "question": "Which HTML tag is used for the largest heading?",
  "option-1": "<h1>",
  "option-2": "<h6>",
  "option-3": "<heading>",
  "option-4": "<head>"
}
```

## 🚀 Getting started

The questions are loaded with `fetch()`, which browsers block for `file://` pages, so serve the folder over HTTP:

```bash
git clone https://github.com/Iqbolshoh/javascript-test-platform.git
cd javascript-test-platform
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Any static server works (VS Code Live Server, `npx serve`, nginx, GitHub Pages). SweetAlert2 is loaded from the jsDelivr CDN, so the page needs internet access for the popups.

## 📂 Project structure

```
javascript-test-platform/
├── index.html           # Page markup: the quiz card
├── src/
│   ├── css/test.css     # Styles and animations
│   ├── js/test.js       # Game logic: loading, timer, lives, score
│   └── json/data.json   # Question bank (20 HTML questions)
├── screenshots/         # README images
├── LICENSE
└── README.md
```

## 🖥 Technologies

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)
![SweetAlert2](https://img.shields.io/badge/SweetAlert2-7066E0?style=for-the-badge)

No build step, no framework, no dependencies to install.

## 📜 License

Released under the [MIT License](./LICENSE).

## 🤝 Contributing

Issues and pull requests are welcome, for example new question sets for CSS or JavaScript.

## 📬 Connect with Me

<div align="center">
  <a href="mailto:iilhomjonov777@gmail.com"><img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
  <a href="tel:+998997799333"><img src="https://img.shields.io/badge/Phone-25D366?style=for-the-badge&logo=phone&logoColor=white" alt="Phone" /></a>
  <a href="https://github.com/iqbolshoh"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://linkedin.com/in/iqbolshoh"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://t.me/+998997799333"><img src="https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" /></a>
  <a href="https://wa.me/998997799333"><img src="https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" /></a>
  <a href="https://instagram.com/iqbolshoh.dev"><img src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" /></a>
  <a href="https://x.com/iqbolshoh_dev"><img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white" alt="X (Twitter)" /></a>
  <a href="https://www.youtube.com/@iqbolshoh_dev"><img src="https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube" /></a>
</div>
