import { useState } from 'react';
import {triviaQuestions} from '../js/questBnk.js'
import Results from './Results.jsx';

function Quiz() {
  const initialAnswers = Array(3).fill(null);
  const questBnk = triviaQuestions;
  const [userAnswers, setUserAnswers] = useState(initialAnswers);
  const [currentQuest, setCurrentQuest] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const selAns = userAnswers[currentQuest];

  function handleBtn(option) {
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuest] = option;
    setUserAnswers(newUserAnswers);    
  }
  
  function nextQuest() {
    
    if(currentQuest == questBnk.length - 1) {
      setIsQuizFinished(true);
    } else{
      setCurrentQuest(currentQuest + 1);
    }
    
  }

  function restartQuiz() {
    setUserAnswers(initialAnswers);
    setCurrentQuest(0);
    setIsQuizFinished(false);
  }

  function prevQuest() {
    if(currentQuest > 0) {
      setCurrentQuest(currentQuest - 1);
    }
  }

  if(isQuizFinished) {
    return <Results 
    userAnswers={userAnswers} 
    questBnk={questBnk}
    restartQuiz={restartQuiz} 
    />;
  }

  return (
    <>
      <h3>Quiz Section</h3>

      <div>       
        <h2>Question {currentQuest + 1}</h2>
        <p className="question">
          {questBnk[currentQuest].question}
        </p>

        {questBnk[currentQuest].options.map((option, optIndex) => (
          <button key={optIndex} className={"option" + (selAns == option ? " selected" : "")}
          onClick={() => handleBtn(option)}
          >
            {option}
          </button>
        ))}

        <div className="nav-buttons"> 
          <button 
          onClick={prevQuest}
          disabled={currentQuest == 0}
          >
            Previous
          </button>
          <button 
          onClick={nextQuest}
          disabled={!selAns}
          >
            {currentQuest == questBnk.length - 1 ? "Finish Quiz" : "Next"}
          </button>

        </div>
  
      </div>
    </>
  );
  
}

export default Quiz