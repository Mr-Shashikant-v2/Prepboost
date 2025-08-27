import { doc, setDoc } from "firebase/firestore";
import { db } from "./firebase"; 

export async function uploadQuestions(chapterName, questionsArray) {
  try {
    const batchUploads = questionsArray.map(async (q) => {
      const qRef = doc(db, "chapters", chapterName, "questions", q.id.toString());
      await setDoc(qRef, q);  // push the whole object as-is
    });

    await Promise.all(batchUploads);
    console.log("✅ Questions uploaded successfully!");
  } catch (err) {
    console.error("❌ Error uploading questions:", err);
  }
}
