const checkDOMReactContainsPoint = (rect: DOMRect, x: number, y: number) => y >= rect.top &&
  y <= rect.bottom &&
  x >= rect.left &&
  x <= rect.right;

export {
  checkDOMReactContainsPoint,
};
