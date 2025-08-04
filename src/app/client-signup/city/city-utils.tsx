export function getItemDimensions(screenWidth: number) {
  const horizontalPadding = 32; // px-4 = 16px * 2
  const availableWidth = screenWidth - horizontalPadding;

  let numColumns = 3;
  let minItemWidth = 100;

  if (screenWidth < 350) {
    numColumns = 2;
    minItemWidth = 120;
  } else if (screenWidth > 600) {
    numColumns = 4;
    minItemWidth = 120;
  }

  const margin = Math.max(8, screenWidth * 0.02);
  const itemWidth = Math.max(
    minItemWidth,
    (availableWidth - margin * (numColumns - 1)) / numColumns
  );

  return { itemWidth, margin, numColumns };
}
