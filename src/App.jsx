import { useState } from "react";
import ResumeUpload from "./components/ResumeUpload";
import ResumeAnalysis from "./components/ResumeAnalysis";
import "./App.css";

function App() {
const [result, setResult] = useState(null);

const analyzeResume = (
name,
email,
resumeText = "",
fileName = ""
) => {
const text = String(resumeText || "").toLowerCase();

const skillsList = [
  "java",
  "spring boot",
  "spring",
  "mysql",
  "sql",
  "react",
  "javascript",
  "html",
  "css",
  "mongodb",
  "python",
  "aws",
  "docker",
  "git",
  "github",
  "rest api",
  "node.js",
  "express",
  "typescript",
  "hibernate",
  "jpa",
  "postman",
  "tailwind",
  "next.js",
  "linux",
  "oop",
  "data structures",
  "algorithms"
];

const foundSkills = skillsList.filter((skill) =>
  text.includes(skill)
);

const missingSkills = skillsList.filter(
  (skill) => !foundSkills.includes(skill)
);

const structureScore =
  text.includes("education") &&
  text.includes("skills")
    ? 85
    : 65;

const keywordMatch = Math.round(
  (foundSkills.length / skillsList.length) * 100
);

const experienceScore =
  text.includes("project") ||
  text.includes("projects") ||
  text.includes("internship")
    ? 80
    : 55;

const completenessScore = Math.min(
  (
    foundSkills.length +
    (text.includes("project") ? 3 : 0) +
    (text.includes("github") ? 2 : 0) +
    (text.includes("linkedin") ? 2 : 0) +
    (
      text.includes("certificate") ||
      text.includes("certification")
        ? 2
        : 0
    )
  ) * 5,
  100
);

const score = Math.min(
  Math.round(
    (
      structureScore +
      keywordMatch +
      experienceScore +
      completenessScore
    ) / 4
  ),
  100
);

let rating = "Needs Improvement";

if (score >= 85) {
  rating = "Excellent";
} else if (score >= 70) {
  rating = "Good";
} else if (score >= 55) {
  rating = "Average";
}

const formattingScore = structureScore;

const suggestions = [];

if (!text.includes("github")) {
  suggestions.push("Add GitHub Profile");
}

if (!text.includes("linkedin")) {
  suggestions.push("Add LinkedIn Profile");
}

if (
  !text.includes("project") &&
  !text.includes("projects")
) {
  suggestions.push("Add More Projects");
}

if (
  !text.includes("certificate") &&
  !text.includes("certification")
) {
  suggestions.push("Add Certifications");
}

if (
  !text.includes("education") &&
  !text.includes("b.tech") &&
  !text.includes("btech")
) {
  suggestions.push("Add Education Details");
}

const interviewQuestions = [];

if (foundSkills.includes("java")) {
  interviewQuestions.push(
    "Explain OOPs concepts in Java."
  );
}

if (foundSkills.includes("spring boot")) {
  interviewQuestions.push(
    "What is Dependency Injection in Spring Boot?"
  );
}

if (foundSkills.includes("mysql")) {
  interviewQuestions.push(
    "Difference between JOIN and UNION?"
  );
}

if (foundSkills.includes("react")) {
  interviewQuestions.push(
    "What are React Hooks?"
  );
}

if (foundSkills.includes("javascript")) {
  interviewQuestions.push(
    "Explain Closures in JavaScript."
  );
}

interviewQuestions.push(
  "Tell me about yourself."
);

setResult({
  name,
  email,
  fileName,
  score,
  rating,
  structureScore,
  experienceScore,
  completenessScore,
  skills: foundSkills,
  missingSkills,
  keywordMatch,
  formattingScore,
  suggestions,
  interviewQuestions,
});
  };

  return (
    <div className="container">
      <ResumeUpload onAnalyze={analyzeResume} />

      {result && (
        <ResumeAnalysis result={result} />
      )}

      <footer className="footer">
  <div className="footer-content">
    <h3>AI Resume Analyzer</h3>

    <p className="footer-tagline">
      Developed by <span>Chinthamanu Aravind Kumar</span>
    </p>

    <div className="footer-links">
      <a
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Digital Heroes
      </a>

      <a href="mailto:chithamanuaravind@gmail.com">
        Contact Me
      </a>
    </div>

    <p className="footer-copy">
      © 2026 AI Resume Analyzer. All Rights Reserved.
    </p>
  </div>
</footer>
    </div>
  );
}

export default App;
