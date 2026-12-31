import Question, { PRONOUNS } from './Question';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const CONJUGATION: Record<string, string> = {
  infinitive: 'caber',
  form_1p: 'cabemos',
  form_2p: 'cabéis',
  form_3s: 'cabe',
  form_2s: 'cabes',
};

const mockNextQuestion = vi.fn();
const mockQuitQuestion = vi.fn();

const questionProps = {
  questionNumber: 1,
  nextQuestion: mockNextQuestion,
  quit: mockQuitQuestion,
  conjugation: CONJUGATION,
  score: 0,
  errorText: '',
};

describe('Question', () => {
  beforeEach(() => {
    mockNextQuestion.mockClear();
    mockQuitQuestion.mockClear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should display the appropriate question number in the card header', async () => {
    //arrange
    let randNumber = Math.floor(Math.random() * 8);

    // act
    render(<Question {...questionProps} questionNumber={randNumber} />);

    // assert
    expect(screen.getByText(`Question ${randNumber}`)).toBeInTheDocument();
  });

  it('should display the infinitive of the subject verb above the input groups', () => {
    // arrange
    vi.spyOn(global.Math, 'random').mockReturnValue(0);
    const forms = Object.keys(CONJUGATION).filter(
      (form) => form !== 'infinitive',
    );

    // act
    render(<Question {...questionProps} />);

    // assert
    expect(
      screen.getByText(`${PRONOUNS[forms[0]]} [${CONJUGATION.infinitive}]`),
    ).toBeInTheDocument();
  });

  it('should display 4 conjugations of infinitive verb, one for each input group', () => {
    //arrange

    // act
    render(<Question {...questionProps} />);

    // assert
    expect(screen.getByLabelText(`${CONJUGATION.form_1p}`)).toBeInTheDocument();
    expect(screen.getByLabelText(`${CONJUGATION.form_2p}`)).toBeInTheDocument();
    expect(screen.getByLabelText(`${CONJUGATION.form_2s}`)).toBeInTheDocument();
    expect(screen.getByLabelText(`${CONJUGATION.form_3s}`)).toBeInTheDocument();
  });

  it('should displays the score it receives', () => {
    //arrange
    let score = {
      score: 13,
    };

    // act
    render(<Question {...questionProps} {...score} />);

    // assert
    expect(screen.getByText(/Your score is 13/)).toBeInTheDocument();
  });

  it('should invoke the `nextQuestion` callback when the "Next" button is clicked', async () => {
    // arrange

    // act
    const user = userEvent.setup();

    render(<Question {...questionProps} />);
    // select answer
    await user.click(screen.getByLabelText(`${CONJUGATION.form_1p}`));
    //submit answer
    await user.click(screen.getByText('Next'));

    // assert
    // expect that score will be 1
    expect(mockNextQuestion).toHaveBeenCalled();
  });

  it('should call `quit(false)` when the "Quit" button is clicked', async () => {
    // arrange
    // act
    const user = userEvent.setup();

    render(<Question {...questionProps} />);

    await user.click(screen.getByText('Quit'));

    // assert
    expect(mockQuitQuestion).toHaveBeenCalledWith(false);
  });

  it('should report a correct answer when the correct form is submitted and Next is clicked', async () => {
    // arrange
    // ensure `correctForm` is always set to `forms[0]`
    // this needs to run before the rendered component mounts
    vi.spyOn(Math, 'random').mockReturnValue(0);

    // act
    const user = userEvent.setup();

    render(<Question {...questionProps} />);
    // select answer
    await user.click(screen.getByLabelText(`${CONJUGATION.form_1p}`));
    //submit answer
    await user.click(screen.getByText('Next'));

    // assert
    // expect that score will be 1
    expect(mockNextQuestion).toHaveBeenCalledWith(1);
  });
});
