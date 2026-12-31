import quizReducer, { QuizActionKind } from './quiz-reducer';

const testReducerState = {
  isActive: true,
  currentQuestion: 1,
  totalQuestions: 0,
  selectedTenses: [],
  score: 0,
  prevQuizLength: 0,
};

describe(`quiz-reducer`, () => {
  it('should set the length of the quiz.', () => {
    // arrange
    const setLengthAction = {
      type: QuizActionKind.SET_QUIZ_LENGTH,
      payload: 1,
    } as const;

    const quizLength = quizReducer(testReducerState, setLengthAction);

    // act

    // assert
    expect(quizLength.totalQuestions).toBe(testReducerState.totalQuestions + 1);
  });

  it('should set as active the tenses that are received in the payload', () => {
    // arrange
    const selectTensesAction = {
      type: QuizActionKind.SELECT_TENSES,
      payload: {
        checked: true,
        id: 'Presente',
      },
    } as const;

    const quizTenses = quizReducer(testReducerState, selectTensesAction);

    // act

    // assert
    expect(quizTenses.selectedTenses).toContain('Presente');
  });

  it('should remove an active tense from selection if unchecked', () => {
    // arrange
    const selectedTensesReducerState = {
      isActive: true,
      currentQuestion: 1,
      totalQuestions: 0,
      selectedTenses: ['Pretérito', 'Pluscuamperfecto', 'Futuro perfecto'],
      score: 0,
      prevQuizLength: 0,
    };

    const unselectTensesAction = {
      type: QuizActionKind.SELECT_TENSES,
      payload: {
        checked: false,
        id: 'Pluscuamperfecto',
      },
    } as const;

    const quizTenses = quizReducer(
      selectedTensesReducerState,
      unselectTensesAction,
    );

    // act

    // assert
    expect(quizTenses.selectedTenses).toEqual(['Pretérito', 'Futuro perfecto']);
  });

  it('should set the test to active and restart the test all state when started', () => {
    // arrange
    const resetTestState = {
      isActive: true,
      currentQuestion: 1,
      totalQuestions: 0,
      selectedTenses: [],
      score: 0,
      prevQuizLength: 0,
    };
    const oldTestState = {
      ...resetTestState,
      isActive: false,
      currentQuestion: 6,
      score: 5,
    };
    const startTestAction = {
      type: QuizActionKind.START_TEST,
    } as const;

    const startNewQuiz = quizReducer(oldTestState, startTestAction);

    // act

    // assert
    expect(startNewQuiz).toEqual(resetTestState);
  });

  it('should update the score with the action payload', () => {
    const updateScoreAction = {
      type: QuizActionKind.UPDATE_SCORE,
      payload: 10,
    } as const;

    const quiz = quizReducer(testReducerState, updateScoreAction);

    expect(quiz.score).toBe(testReducerState.score + updateScoreAction.payload);
  });

  it('should add payload value of 0 to the score, leaving it unchanged', () => {
    const unfinishedQuizResults = {
      isActive: true,
      currentQuestion: 6,
      totalQuestions: 10,
      selectedTenses: ['Pretérito', 'Pluscuamperfecto', 'Futuro perfecto'],
      score: 7,
      prevQuizLength: 0,
    };

    const updateScoreAction = {
      type: QuizActionKind.UPDATE_SCORE,
      payload: 0,
    } as const;

    const quiz = quizReducer(unfinishedQuizResults, updateScoreAction);

    expect(quiz.score).toBe(unfinishedQuizResults.score);
  });

  it('should progress the quiz to the next question', () => {
    const nextQuestionAction = {
      type: QuizActionKind.NEXT_QUESTION,
    } as const;

    const quiz = quizReducer(testReducerState, nextQuestionAction);

    expect(quiz.currentQuestion).toBe(2);
  });

  it('should stop the test when the action is dispatched.', () => {
    const finishedQuizResults = {
      isActive: true,
      currentQuestion: 10,
      totalQuestions: 10,
      selectedTenses: ['Pretérito', 'Pluscuamperfecto', 'Futuro perfecto'],
      score: 7,
      prevQuizLength: 0,
    };

    const stopQuizAction = {
      type: QuizActionKind.STOP_TEST,
    } as const;

    const expectedResults = {
      isActive: false,
      currentQuestion: 10,
      totalQuestions: 10,
      selectedTenses: [],
      score: 7,
      prevQuizLength: 10,
    };

    const quiz = quizReducer(finishedQuizResults, stopQuizAction);

    expect(quiz).toEqual(expectedResults);
  });

  it('should reset the score if quiz is stopped before completing all questions.', () => {
    const unfinishedQuizResults = {
      isActive: true,
      currentQuestion: 6,
      totalQuestions: 10,
      selectedTenses: ['Pretérito', 'Pluscuamperfecto', 'Futuro perfecto'],
      score: 7,
      prevQuizLength: 0,
    };

    const stopQuizAction = {
      type: QuizActionKind.STOP_TEST,
    } as const;

    const expectedResults = {
      isActive: false,
      currentQuestion: 6,
      totalQuestions: 10,
      selectedTenses: [],
      score: 0,
      prevQuizLength: 10,
    };

    const quiz = quizReducer(unfinishedQuizResults, stopQuizAction);

    expect(quiz).toEqual(expectedResults);
  });
});
