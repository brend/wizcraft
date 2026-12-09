import { World, Sprite } from "@waldrumpus/orb";
import { MovementTarget } from "../components";

export function updateAnimations(world: World, dt: number): void {
  world.each([Sprite, MovementTarget], (_, s) => {
    s.update(dt);
  });
}
