import { Sprite, World } from "@waldrumpus/orb";
import { Position, Unit, Wander } from "./components";

export function createOrk(world: World, x: number, y: number) {
  return world.create(
    new Sprite("assets/Ork.png", 2),
    new Position(x, y),
    new Unit(),
    new Wander(),
  );
}
