export const getNextId = (dataArray) => {
  if (dataArray.length === 0) return 1;
  return Math.max(...dataArray.map((item) => item.id)) + 1;
};
