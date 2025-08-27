import { useState } from 'react';

function QuizPage(props) {
    const [index, setIndex] = useState(0);


    const timer = () => {
        let timeLeft = 30;
        if (props.timerInterval.current) {
            clearInterval(props.timerInterval.current);
        }
        props.timerInterval.current = setInterval(() => {
            if (timeLeft <= 0) {
                clearInterval(props.timerInterval.current);
                document.querySelectorAll(".option-btn").forEach((item) => {
                    item.disabled = true;
                });
                props.setSkippedQs(prevVal => [...prevVal, index])
                props.setIsSkipEnabled(false)
                document.querySelector("#skip-btn").classList.add("opacity-50");
                props.setIsNextEnabled(true)
                document.querySelector("#next-btn").classList.remove("opacity-50");
                document.getElementById(props.quizData[index]["answerIndex"]).classList.add("bg-white/30");
                
            } else {
                timeLeft--;
                document.querySelector("#timer").innerText = timeLeft;
                document.querySelector("#timer").style.color = timeLeft <= 5 ? "red" : "white";
            }
        }, 1000);
    }

    const showResults = () => {
        props.onNext();
    }
    const nextHandler = () => {
        if (index < props.quizData.length - 1) {
            if (index === props.quizData.length - 2) {
                document.querySelector("#next-btn").innerText = "Finish";
            }
            setIndex(index + 1);
            props.setIsSkipEnabled(true)
            document.querySelector("#skip-btn").classList.remove("opacity-50");
            props.setIsNextEnabled(false);
            document.querySelector("#next-btn").classList.add("opacity-50");

            resetOptions();
            timer();
        } else {
            showResults();
        }
    }
    const skipHandler = () => {
        if (index < props.quizData.length - 1) {
            setIndex(index + 1);
            timer();
        } else {
            showResults();
        }
        props.setSkippedQs(prevVal => [...prevVal, index])
    }

    const checkAnswer = (i) => {
        if (i != props.quizData[index]["answerIndex"]) {
            document.getElementById(i).classList.add("bg-red-500/30");
            props.setIncorrectQs(prevVal => [...prevVal, index]);
        } else {
            props.setCorrectQs(prevVal => [...prevVal, index])
        }
        document.getElementById(props.quizData[index]["answerIndex"]).classList.add("bg-green-500/30");
        document.querySelectorAll(".option-btn").forEach((item) => {
            item.disabled = true;
        });
        clearInterval(props.timerInterval.current);
        props.setIsSkipEnabled(false)
        document.querySelector("#skip-btn").classList.add("opacity-50");
        props.setIsNextEnabled(true)
        document.querySelector("#next-btn").classList.remove("opacity-50");
    }

    const resetOptions = () => {
        document.querySelectorAll(".option-btn").forEach((item) => {
            item.classList.remove("bg-red-500/30", "bg-green-500/30", "bg-white/30");
            item.disabled = false;
        });
    }

    return (
        <section id="quiz-page" className="flex h-screen w-screen justify-center overflow-x-hidden overflow-y-auto">
            <div id="quiz-container" className="flex flex-col w-full max-w-2xl p-5">
                <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden shrink-0">
                    <div className="h-full bg-white transition-all duration-300" style={{ "width": `${(index + 1) / props.quizData.length * 100}%` }}></div>
                </div>
                <div id="timer" className="text-center font-semibold my-5 h-10"></div>
                <div className="font-bold text-lg">{index + 1}. {props.quizData[index]["text"]}</div>
                <div>
                    {props.quizData[index]["options"].map((item, index) => (
                        <button id={index} key={index} disabled={false} className="option-btn block w-full text-left p-3 mt-5 border border-white/20 rounded-lg hover:border-white/50 transition-all cursor-pointer" onClick={() => checkAnswer(index)}>
                            {index + 1 + ". " + item}
                        </button>
                    ))}
                </div>
                <div className="w-full flex justify-between">
                    <button onClick={skipHandler} id="skip-btn" className="mt-5 border text-white font-semibold px-3 py-2 rounded-md hover:bg-white/10 active:bg-white/5 transition-all cursor-pointer" disabled={!(props.isSkipEnabled)}>Skip</button>
                    <button onClick={nextHandler} id="next-btn" className="mt-5 bg-white text-black font-semibold px-3 py-2 rounded-md hover:bg-white/90 active:bg-white/80 transition-all cursor-pointer opacity-50" disabled={!(props.isNextEnabled)}>Next</button>
                </div>
            </div>
        </section>
    )
}

export default QuizPage;