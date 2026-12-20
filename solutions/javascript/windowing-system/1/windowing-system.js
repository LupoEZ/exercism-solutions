// @ts-check

/**
 * Implement the classes etc. that are needed to solve the
 * exercise in this file. Do not forget to export the entities
 * you defined so they are available for the tests.
 */

export function Size(width = 80, height = 60) {
  this.width = width;
  this.height = height;
}

Size.prototype.resize = function(newWidth, newHeight) {
  this.width = newWidth;
  this.height = newHeight;
};



export function Position(x = 0, y = 0) {
  this.x = x;
  this.y = y;
}

Position.prototype.move = function(newX, newY) {
  this.x = newX;
  this.y = newY;
}

const VALUE_REASSIGNMENT_MINIMA = {
  resize: 1,
  move: 0,
};

function clampValue(screenDimension, offset, requestedValue, minimumAllowed) {
  const maximumAllowed = screenDimension - offset;
  if (requestedValue < minimumAllowed) {
    return minimumAllowed;
  } 
  if (requestedValue > maximumAllowed) {
    return maximumAllowed;
  }
  return requestedValue;
}

export class ProgramWindow {
  constructor() {
    this.screenSize = new Size(800, 600);
    this.size = new Size();
    this.position = new Position();
  }

  resize(size) {
    this.size.width = clampValue(this.screenSize.width, this.position.x, size.width, VALUE_REASSIGNMENT_MINIMA.resize);
    this.size.height = clampValue(this.screenSize.height, this.position.y, size.height, VALUE_REASSIGNMENT_MINIMA.resize);
  }

  move(position) {
    this.position.x = clampValue(this.screenSize.width, this.size.width, position.x, VALUE_REASSIGNMENT_MINIMA.move);
    this.position.y = clampValue(this.screenSize.height, this.size.height, position.y, VALUE_REASSIGNMENT_MINIMA.move);
  }
}

export function changeWindow(programWindow) {
  programWindow.resize(new Size(400,300));
  programWindow.move(new Position(100,150));
  return programWindow;
} 
