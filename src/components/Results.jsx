function Results({userAnswers, questBnk, restartQuiz}) {
  function getScore() {
    let finalScore = 0;
    userAnswers.forEach((answer, index) => {
      if(answer === questBnk[index].answer) {
        finalScore ++;
      }
    });

    return finalScore;
  }

  const  score = getScore();

  
  return (
    <div>
      <h2>Quiz Completed</h2>
      <p>Score: {score}/{questBnk.length}</p>
      <button 
      className="restart-button"
      onClick={restartQuiz}>
        Restart Quiz
      </button>
    </div>
    );
}

export default Results