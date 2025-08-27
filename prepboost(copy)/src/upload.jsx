import { collection, doc, setDoc } from "firebase/firestore";
import { db } from "./firebase"; // your initialized firestore

// Example questions array
const questions = [
  { text: "What is 2+2?", answer: "4" },
  { text: "Who discovered India?", answer: "Vasco da Gama" },
  // ... up to 500 questions
];

async function uploadQuestions(chapterName, questionsArray) {
  try {
    const batchUploads = questionsArray.map(async (q, index) => {
      const qRef = doc(db, "chapters", chapterName, "questions", index.toString());
      await setDoc(qRef, q);
    });

    await Promise.all(batchUploads);
    console.log("✅ Questions uploaded successfully!");
  } catch (err) {
    console.error("❌ Error uploading questions:", err);
  }
}

// Usage:
uploadQuestions("ICT0", questions);
