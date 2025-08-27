import { query, collection, where, documentId, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useState } from "react";

function DataPage(props) {

    const [loading, setLoading] = useState(false);

    const startTimer = () => {
        let timeLeft = 30;
        if (props.timerInterval.current) {
            clearInterval(props.timerInterval.current);
        }
        props.timerInterval.current = setInterval(() => {
            if (timeLeft <= 0) {
                clearInterval(props.timerInterval);
                document.querySelectorAll(".option-btn").forEach((item) => {
                    item.disabled = true;
                });
                props.setIsSkipEnabled(false)
                document.querySelector("#skip-btn").classList.add("opacity-50");
                props.setIsNextEnabled(true)
                document.querySelector("#next-btn").classList.remove("opacity-50");
            } else {
                timeLeft--;
                document.querySelector("#timer").innerText = timeLeft;
                document.querySelector("#timer").style.color = timeLeft <= 5 ? "red" : "white";
            }
        }, 1000);
    }

    function nextHandler() {
        props.onNext();
        startTimer();
    }

    function selectionEnabler() {
        //Making selector boxes to get a white border when selected
        document.querySelectorAll(".selector-box input").forEach((el) => {
            el.addEventListener("change", () => {
                const label = el.closest(".selector-box")
                label.style.border = el.checked ? "1px solid #ffffff88" : "1px solid #ffffff33"
            })
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        const data = new FormData(e.target);
        const selectedChapters = data.getAll("chapter");

        let chWiseQues = assignQuestionToChapter(selectedChapters);
        assignQsToQuizData(chWiseQues);
    }

    const assignQuestionToChapter = (selectedChapters) => {
        let randomArr = getRandomNumbersArray();
        const distributedQuestions = distributeQuestions(randomArr, selectedChapters);
        return distributedQuestions;
    }

    const getRandomNumbersArray = () => {
        let randomArray = [];
        while (randomArray.length < 10) {
            let randomNum = String(Math.floor(Math.random() * 200));
            if (!(randomArray.includes(randomNum))) {
                randomArray.push(randomNum);
            }
        }
        return randomArray
    }

    const distributeQuestions = (randomArr, selectedChapters) => {
        const distribution = {};

        //Initialize each chapter with empty array
        selectedChapters.forEach(ch => {
            distribution[ch] = [];
        })

        const quotient = Math.floor(randomArr.length / selectedChapters.length);
        const remainder = randomArr.length % selectedChapters.length;

        let index = 0;

        //Give quotient numbers to each chapter
        selectedChapters.forEach(ch => {
            for (let i = 0; i < quotient; i++) {
                distribution[ch].push(randomArr[index]);
                index++;
            }
        });

        //Distribute remainders in order
        for (let i = 0; i < remainder; i++) {
            distribution[selectedChapters[i]].push(randomArr[index])
            index++;
        }

        return distribution;
    }

    const assignQsToQuizData = async (chObject) => {
        for (const chapter in chObject) {
            const quesRef = collection(db, "chapters", chapter, "questions");
            const q = query(quesRef, where(documentId(), "in", chObject[chapter]))
            const querySnapshot = await getDocs(q);
            querySnapshot.forEach((doc) => {
                props.setQuizData((prevVal) => [...prevVal, doc.data()]);
            })
        }
        setLoading(false)
        nextHandler()
    }

    const topics = {
        "ICT": ["Information & Communication Technology (9)", "Computer and It's Parts (9)", "[NA] e-Mail (9)", "ICT Skills (10)"],
        // "ITeS": ["ITeS (9)"],
        "Learn Keyboard Skills": ["Keyboard Skills (9)"],
        // "Digital Documentation": ["Digital Documentation (9)", "Formatting in Word Processor (9)", "Mail Merge (9)", "More on Digital Documentation (10)"],
        // "Digital Presentation": ["Digital Presentation (9)", "Digital Slides (9)"],
        // "Electronic Spreadsheet": ["Electronic Spreadsheet (9)", "Formatting Cells in Spreadsheet (9)", "Features of Spreadsheet (10)", "More about Spreadsheet (10)"],
        // "Database Management System": ["Database Management (10)", "Database and Relationships (10)", "More on Database (10)"],
        "Employability and Personality Development Skills": ["[NA] Communication Skills (9)", "[NA] Effective Communication (10)", "[NA] Self Management (9)", "[NA] Self Management-II (10)", "[NA] Entrepreneuship (9)", "[NA] Entrepreneuship and Career (10)", "Green Skills (9)", "Green Economy (10)"],
        "Quality Measures, Health and Safety": ["[NA] Web Application: Network & Accessibility (10)", "[NA] Web Application: Communication (10)", "Web Security (10)"]
    }

    return (
        <section id="chapter-selection-section" className="h-screen w-screen flex flex-col items-center gap-4 py-5 overflow-x-hidden">
            <h1 className="text-4xl font-bold text-white">Let's get started</h1>
            <h2 className="italic text-white/80">Choose chapters you want</h2>
            <form onSubmit={handleSubmit} className="w-screen px-5 max-w-3xl">

                {Object.entries(topics).map(([topic, chapters]) => (

                    <details key={topic} className="selector-details">
                        <summary className="selector-summary">{topic}</summary>

                        {chapters.map((chapter, index) => (
                            <label className="selector-box" key={index}>
                                <input type="checkbox" name="chapter" value={topic + index} />
                                {chapter}
                            </label>
                        ))}

                    </details>

                ))}

                <button type="submit" className={`mt-3 ${loading ? "bg-white/70 cursor-not-allowed" : "bg-white cursor-pointer"} text-black font-semibold px-3 py-2 rounded-md hover:bg-white/90 active:bg-white/80 transition-all`}>{loading ? "Please wait..." : "Continue"}</button>
            </form>
            {selectionEnabler()}
        </section>
    )
}




export default DataPage;