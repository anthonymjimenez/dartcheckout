const QuizHeader = ({ correct, answered }) => (
  <header className="quiz-header">
    <div>
      <h1 className="quiz-header__title">Checkout quiz</h1>
      <p className="quiz-header__how">
        You get a score to check out. Choose the first dart you should aim at.
      </p>
    </div>
    <p className="quiz-header__tally" aria-live="polite">
      <strong>
        {correct} / {answered}
      </strong>{" "}
      correct
    </p>
  </header>
);

export default QuizHeader;
