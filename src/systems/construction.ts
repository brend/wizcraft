import { World, Sprite } from "@waldrumpus/orb";
import { Construction } from "../components";

export function updateConstruction(world: World, dt: number) {
  world.each([Sprite, Construction], (_, s, c) => {
    const previousFrame = Math.floor(c.completion * (s.frameCount - 1));
    c.completion = Math.min(1, c.completion + 0.005);
    const nextFrame = Math.floor(c.completion * (s.frameCount - 1));
    // Construction sprites run at one frame per second of animation time.
    s.update(nextFrame - previousFrame);
  });
}
