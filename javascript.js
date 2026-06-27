const correctAnswers = {
  1: "D",
  2: "A",
  3: "B",
  4: "D",
  5: "D",
  6: "C",
  7: "C",
  8: "B",
  9: "C",
  10: "C"
};

let userAnswers = {};

function selectAnswer(question, answer) {
  userAnswers[question] = answer;

  const buttons = document.querySelectorAll(".choices")[question - 1].querySelectorAll("button");

  buttons.forEach(btn => {
    btn.classList.remove("active");
    btn.style.backgroundColor = "";
    btn.style.color = "";
  });

  const targetIndex = "ABCD".indexOf(answer);
  if (buttons[targetIndex]) {
    buttons[targetIndex].classList.add("active");
  }
}

function submitAnswers() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) {
    alert("Please enter your name and email.");
    return;
  }

  if (Object.keys(userAnswers).length < 10) {
    alert("Please answer all questions before submitting.");
    return;
  }

  let score = 0;
  let answerSummary = "";

  const questions = [
    "What is -(8-4) equal?",
    "Speed of car on opposite side?",
    "Find the value of x?",
    "Probability of green apple?",
    "Square footage of room?",
    "How long to reach 20m/h?",
    "10 Euros in Dollars?",
    "3³ - 5?",
    "6 meters in kilometers?",
    "Train travel time?"
  ];

  const letters = ["A", "B", "C", "D"];

  for (let q = 1; q <= 10; q++) {
    const buttons = document.querySelectorAll(".choices")[q - 1].querySelectorAll("button");

    const correctIndex = letters.indexOf(correctAnswers[q]);
    const userIndex = letters.indexOf(userAnswers[q]);

    if (buttons[correctIndex]) {
      buttons[correctIndex].style.backgroundColor = "#4CAF50";
      buttons[correctIndex].style.color = "white";
    }

    if (userAnswers[q] !== correctAnswers[q]) {
      if (buttons[userIndex]) {
        buttons[userIndex].style.backgroundColor = "#f44336";
        buttons[userIndex].style.color = "white";
      }
    }

    if (userAnswers[q] === correctAnswers[q]) {
      score++;
    }

    answerSummary += `Question ${q}: ${questions[q - 1]} | Your Answer: ${userAnswers[q]} | Correct Answer: ${correctAnswers[q]}\n`;
  }

  const percent = (score / 10) * 100;
  const passed = percent >= 80 ? "PASSED" : "FAILED";

  // Show results on screen immediately
  const resultsDiv = document.getElementById("results");
  if (resultsDiv) {
    resultsDiv.innerHTML = `<h2>${score}/10 (${percent}%)</h2><p>${percent >= 80 ? "✅ PASSED" : "❌ FAILED"}</p>`;
  }

  // Send via fetch so the page does NOT redirect and email is reliably delivered
  fetch("https://formspree.io/f/xpqgraqa", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({
      name: name,
      email: email,
      result: `${score}/10 (${percent}%) - ${passed}`,
      answers: answerSummary
    })
  })
  .then(response => response.json())
  .then(data => {
    if (data.ok) {
      console.log("Submitted successfully to Formspree.");
    } else {
      console.error("Formspree error:", data);
      alert("There was a problem submitting. Please try again.");
    }
  })
  .catch(error => {
    console.error("Network error:", error);
    alert("Network error. Please check your connection and try again.");
  });
}