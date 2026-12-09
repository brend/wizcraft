import { World } from "@waldrumpus/orb";
import { Position, Wander } from "../components";

export function updateWander(world: World, dt: number) {
  world.each([Position, Wander], (_entity, pos, wander) => {
    wander.decisionIn -= dt;
    if (wander.decisionIn <= 0) {
      wander.decisionIn += 0.4 + Math.random() * 0.8;
      wander.turnRate = (Math.random() * 2 - 1) * 2.5;
    }

    wander.heading += wander.turnRate * dt;
    pos.x += Math.cos(wander.heading) * wander.speed * dt;
    pos.y += Math.sin(wander.heading) * wander.speed * dt;
  });
}
