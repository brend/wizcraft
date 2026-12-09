import { Entity, World } from "@waldrumpus/orb";
import { MovementTarget, Position } from "../components";

const movementSpeed = 16;

export function updateTargetMovement(world: World, dt: number) {
  const arrivedUnits: { e: Entity, t: MovementTarget }[] = [];

  world.each([Position, MovementTarget], moveUnitTowardsTarget);
  removeTargetFromArrivedUnits();

  function moveUnitTowardsTarget(e: Entity, p: Position, t: MovementTarget) {
    const dx = t.x - p.x;
    const dy = t.y - p.y;
    const length = Math.hypot(dx, dy);
    const movementDistance = movementSpeed * dt;

    if (length <= movementDistance) {
      p.x = t.x;
      p.y = t.y;
      arrivedUnits.push({ e, t });
      return;
    }

    const vx = movementDistance * dx / length;
    const vy = movementDistance * dy / length;
    p.x += vx;
    p.y += vy;
  }

  function removeTargetFromArrivedUnits() {
    for (const u of arrivedUnits) {
      world.remove(u.e, u.t);
    }
  }
}
