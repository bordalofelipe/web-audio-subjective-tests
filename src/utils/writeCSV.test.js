import writeCSV from './writeCSV';

const downloadedCSV = (answers) => {
  const click = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  writeCSV([{ questionId: 1, answers }]);
  click.mockRestore();
  const link = document.querySelector('a[download="answers.csv"]');
  const csv = decodeURI(link.getAttribute('href'));
  link.remove();
  return csv.split('\n')[1];
};

test('keeps ratings of 0 for anchors and references', () => {
  expect(downloadedCSV(Object.assign([50], { anchor0: 0, anchor1: 20, reference0: 0 }))).toBe('1;50;0,20;0');
});

test('writes null when anchors and references are not rated', () => {
  expect(downloadedCSV(Object.assign([50], { anchor0: '', reference0: undefined }))).toBe('1;50;null;null');
});
