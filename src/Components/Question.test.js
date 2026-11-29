import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Question from './Question';

const makeQuestion = (signalCount, overrides = {}) => ({
  name: 'Q',
  description: 'd',
  id: 1,
  anchors: null,
  references: null,
  testSignals: Array(signalCount).fill('test_signals/test.wav'),
  prompts: Object.fromEntries(Array.from({ length: signalCount }, (_, i) => [String(i), `prompt ${i}`])),
  scale: { type: 'discrete', labels: ['Bad', 'Fair', 'Good'], values: [0, 1, 2] },
  shuffleTestSignals: true,
  referenceEvaluated: false,
  anchorEvaluated: false,
  submitButtonText: 'Submit',
  ...overrides,
});

const renderQuestion = (question) =>
  render(<Question question={question} questionIndex={0} testResults={[]} setTestResults={() => {}} />);

describe('submit button with shuffled test signals', () => {
  test('is disabled until every signal is rated', async () => {
    renderQuestion(makeQuestion(2));

    const submit = await screen.findByRole('button', { name: 'Submit' });
    expect(submit).toBeDisabled();

    const user = userEvent.setup();
    const radios = screen.getAllByRole('radio');
    // Radios are grouped by signal (3 labels each): rate only the first signal
    await user.click(radios[0]);
    expect(submit).toBeDisabled();

    await user.click(radios[3]);
    expect(submit).toBeEnabled();
  });

  test('stays disabled on the next question, whatever the previous shuffle was', async () => {
    // The shuffle used to be derived from the previous question, so this depended on chance
    for (let attempt = 0; attempt < 30; attempt++) {
      const { rerender, unmount } = renderQuestion(makeQuestion(4));
      await screen.findByRole('button', { name: 'Submit' });

      rerender(
        <Question question={makeQuestion(2)} questionIndex={1} testResults={[]} setTestResults={() => {}} />
      );
      expect(await screen.findByRole('button', { name: 'Submit' })).toBeDisabled();
      unmount();
    }
  });
});
