import { fireEvent, render, screen } from '@testing-library/react';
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

describe('continuous scale', () => {
  const continuous = (labels, values) => ({ type: 'continuous', labels, values, range: [0, 100] });

  test.each([
    ['anchor', { anchors: ['test_signals/anchor.wav'], anchorEvaluated: true }],
    ['reference', { references: ['test_signals/reference.wav'], referenceEvaluated: true }],
  ])('accepts a rating of 0 for the %s', async (role, overrides) => {
    renderQuestion(makeQuestion(1, { scale: continuous([''], [0, 100]), shuffleTestSignals: false, ...overrides }));
    const submit = await screen.findByRole('button', { name: 'Submit' });

    const sliders = screen.getAllByRole('slider');
    fireEvent.change(sliders[0], { target: { value: 0 } });
    expect(submit).toBeDisabled();
    fireEvent.change(screen.getAllByRole('slider')[1], { target: { value: 0 } });
    expect(submit).toBeEnabled();
  });

  const labelMargins = async (labels, values) => {
    renderQuestion(makeQuestion(1, { scale: continuous(labels, values) }));
    return Promise.all(labels.map(async (label) => getComputedStyle(await screen.findByText(label)).marginLeft));
  };

  test('centers each label in its band when the values are band edges', async () => {
    expect(await labelMargins(['Bad', 'Fair', 'Good'], [0, 20, 60, 100])).toEqual(['10%', '20%', '20%']);
  });

  test('keeps each label on its value when there is one per value', async () => {
    const margins = await labelMargins(['low', 'mid', 'high'], [0, 50, 100]);
    margins.forEach((margin) => expect(['', '0', '0px']).toContain(margin));
  });
});
