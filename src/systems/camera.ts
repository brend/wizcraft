import { World } from "@waldrumpus/orb";
import { Position, Camera } from "../components";

export function updateCamera(world: World) {
  world.each([Position, Camera], (_, p, c) => {
    c.x = p.x;
    c.y = p.y;
  });
}
