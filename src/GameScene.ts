import { Sprite, World, type Scene } from "@waldrumpus/orb";
import { createOrk } from "./entities";
import { Camera, Construction, Position, Unit } from "./components";
import { updateWander } from "./systems/wander";
import { updateCamera } from "./systems/camera";

const unitSize = { width: 16, height: 16 };

export class GameScene implements Scene {
  private readonly world = new World();
  private camera = new Camera();

  constructor(
    private readonly width: number,
    private readonly height: number,
  ) {
    this.world.create(new Sprite("assets/Wizard.png", 4), new Position(width / 2, height / 2));
    this.world.create(new Sprite("assets/Wizard.png", 4), new Position(width / 4, height / 2));
    this.world.create(new Sprite("assets/Wizard.png", 4), new Position(width/2, height/4));

    const ork = createOrk(this.world, width / 2, height / 2);
    this.world.add(ork, this.camera);
  }

  update(dt: number): void {
    updateWander(this.world, dt);
    updateCamera(this.world);

    this.world.each([Sprite, Construction], (_, s, c) => {
      const previousFrame = Math.floor(c.completion * (s.frameCount - 1));
      c.completion = Math.min(1, c.completion + 0.005);
      const nextFrame = Math.floor(c.completion * (s.frameCount - 1));
      // Construction sprites run at one frame per second of animation time.
      s.update(nextFrame - previousFrame);
    });
  }

  render(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.translate(
      this.width  / 2 - this.camera.x,
      this.height / 2 - this.camera.y
    );

    this.world.each([Sprite, Position], (_, s, p) => {
      s.render(ctx, p.x - unitSize.width / 2, p.y - unitSize.height / 2);
    });

    ctx.restore();
  }

  onPointerDown(x: number, y: number): void {
    const worldX = x - this.width / 2 + this.camera.x;
    const worldY = y - this.height / 2 + this.camera.y;

    this.world.create(
      new Sprite("assets/House.png", 4, 1),
      new Position(worldX, worldY),
      new Construction(),
    );
  }
}
