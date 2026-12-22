/** How much one step changes the value, or a function that tells it for the value and the way it goes. */
export type NumberFieldStep = number | ((value: number, direction: 1 | -1) => number);
