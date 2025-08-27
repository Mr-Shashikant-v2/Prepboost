import { useRef, useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import SignInPage from './components/SignIn';
import LandingPage from './components/LandingPage';
import QuizPage from './components/QuizPage';
import DataPage from './components/DataPage';
import ClickSpark from '../reactbits/ClickSpark';
import ResultPage from './components/ResultPage';
import Loader from './components/Loader';
// import AdminPage from './components/AdminPage';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [quizData, setQuizData] = useState([]);

  const timerInterval = useRef(null);
  const [page, setPage] = useState("signIn");
  const [isNextEnabled, setIsNextEnabled] = useState(false);
  const [isSkipEnabled, setIsSkipEnabled] = useState(true);
  const [correctQs, setCorrectQs] = useState([]);
  const [incorrectQs, setIncorrectQs] = useState([]);
  const [skippedQs, setSkippedQs] = useState([]);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (currentUser) {
        setPage("landing");
      } else {
        setPage("signIn");
      }
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <section id='loader' className='h-screen w-screen flex justify-center items-center'>
        <Loader /> <p className='text-lg ml-2'>Loading...</p>
      </section>
    );
  }

  /*const timer = () => {
    let timeLeft = 20;
    if (timerInterval.current) {
      clearInterval(timerInterval.current);
    }
    timerInterval.current = setInterval(() => {
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        document.querySelectorAll(".option-btn").forEach((item) => {
          item.disabled = true;
        });
      } else {
        timeLeft--;
        document.querySelector("#timer").innerText = timeLeft;
        document.querySelector("#timer").style.color = timeLeft <= 5 ? "red" : "white";
      }
    }, 1000);
  }*/

  return (
    <>
      <ClickSpark
        sparkColor='#fff'
        sparkSize={10}
        sparkRadius={15}
        sparkCount={8}
        duration={400}
      >
        {page === "signIn" &&
          <SignInPage
            onNext={() => { setPage("landing") }}
          />}
        {page === "landing" &&
          <LandingPage
            onNext={() => { setPage("dataPage") }}
          />}

        {page === "dataPage" &&
          <DataPage
            timerInterval={timerInterval}
            isNextEnabled={isNextEnabled}
            setIsNextEnabled={setIsNextEnabled}
            isSkipEnabled={isSkipEnabled}
            setIsSkipEnabled={setIsSkipEnabled}
            onNext={() => { setPage("quiz") }}
            setQuizData={setQuizData}
          />}

        {page === "quiz" &&
          <QuizPage
            timerInterval={timerInterval}
            isNextEnabled={isNextEnabled}
            setIsNextEnabled={setIsNextEnabled}
            isSkipEnabled={isSkipEnabled}
            setIsSkipEnabled={setIsSkipEnabled}
            correctQs={correctQs}
            setCorrectQs={setCorrectQs}
            incorrectQs={incorrectQs}
            setIncorrectQs={setIncorrectQs}
            skippedQs={skippedQs}
            setSkippedQs={setSkippedQs}
            onNext={() => { setPage("result") }}
            quizData={quizData}
          />}

        {page === "result" &&
          <ResultPage
            correctQs={correctQs}
            setCorrectQs={setCorrectQs}
            incorrectQs={incorrectQs}
            setIncorrectQs={setIncorrectQs}
            skippedQs={skippedQs}
            setSkippedQs={setSkippedQs}
            quizData={quizData}
          />}

      </ClickSpark>
    </>
  )
}

export default App
