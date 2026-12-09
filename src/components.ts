export class Unit { }

export class Position {
  constructor(public x = 0, public y = 0) { }
}

export class MovementTarget {
  constructor(public x: number, public y: number) { }
}

export class Wander {
  heading = Math.random() * Math.PI * 2;
  turnRate = 0;       // radians per second
  decisionIn = 0;     // seconds until the next decision
  speed = 16;         // pixels per second
}

export class Camera {
  constructor(public x = 0, public y = 0) { }
}

export class Construction {
  completion = 0;
}
