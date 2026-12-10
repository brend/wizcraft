import { Entity, Sprite, World, type Scene } from "@waldrumpus/orb";
import { createOrk } from "./entities";
import {
  Camera,
  Construction,
  MovementTarget,
  Position,
  Unit,
} from "./components";
import { updateWander } from "./systems/wander";
import { updateCamera } from "./systems/camera";
import { updateTargetMovement } from "./systems/movement";
import { updateConstruction } from "./systems/construction";
import { updateAnimations } from "./systems/animation";
import { HudIcons } from "./hud";

const unitSize = { width: 16, height: 16 };
const tileSize = 16;

type Command = "move" | "build";

export class GameScene implements Scene {
  private readonly world = new World();
  private readonly dirt = new Sprite("assets/Ground-2.png");
  private readonly grassEdge = new Sprite("assets/Ground-1.png");
  private readonly hudIcons: HudIcons;
  private camera = new Camera();
  private hero: Entity;
  private command: Command = "move";

  constructor(
    private readonly width: number,
    private readonly height: number,
  ) {
    this.world.create(
      new Sprite("assets/Wizard.png", 4),
      new Position(width / 2, height / 2),
    );
    this.world.create(
      new Sprite("assets/Wizard.png", 4),
      new Position(width / 4, height / 2),
    );
    this.world.create(
      new Sprite("assets/Wizard.png", 4),
      new Position(width / 2, height / 4),
    );

    this.hero = createOrk(this.world, width / 2, height / 2);
    this.world.add(this.hero, this.camera);

    this.hudIcons = {
      building: new Sprite("assets/House.png", 4),
    };
    this.hudIcons.building.frame = 3;
  }

  update(dt: number): void {
    updateWander(this.world, dt);
    updateTargetMovement(this.world, dt);
    updateCamera(this.world);
    updateConstruction(this.world, dt);
    updateAnimations(this.world, dt);
  }

  render(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    const { left, top } = this.viewportOrigin();
    ctx.translate(-left, -top);

    this.renderGround(ctx);

    this.world.each([Sprite, Position], (e, s, p) => {
      const t = this.world.get(e, MovementTarget);
      const flipX = t !== undefined && t.x < p.x;
      s.render(ctx, p.x - unitSize.width / 2, p.y - unitSize.height / 2, {
        flipX,
      });
    });

    ctx.restore();

    this.renderHud(ctx);
  }

  private renderHud(ctx: CanvasRenderingContext2D): void {
    this.hudIcons.building.render(ctx, 0, this.height - unitSize.width);
    if (this.command === "build") {
      ctx.strokeStyle = "yellow";
      ctx.strokeRect(0, this.height - unitSize.width, unitSize.width, unitSize.height);
    }
  }

  private renderGround(ctx: CanvasRenderingContext2D): void {
    const { left, top } = this.viewportOrigin();

    for (
      let row = Math.floor(top / tileSize);
      row * tileSize < top + this.height;
      row++
    ) {
      for (
        let col = Math.floor(left / tileSize);
        col * tileSize < left + this.width;
        col++
      ) {
        // Group neighboring grass edges into short strips fixed in world space.
        const strip = Math.floor((col + row) / 3);
        const hash = Math.imul(strip, 73856093) ^ Math.imul(row, 19349663);
        const tile = (hash >>> 0) % 7 === 0 ? this.grassEdge : this.dirt;
        tile.render(ctx, col * tileSize, row * tileSize);
      }
    }
  }

  onPointerDown(x: number, y: number): void {
    const { left, top } = this.viewportOrigin();
    const worldX = left + x;
    const worldY = top + y;

    switch (this.command) {
      case "build":
        this.buildAt(worldX, worldY);
        break;
      case "move":
        this.moveTo(worldX, worldY);
        break;
    }
  }

  private moveTo(x: number, y: number): void {
    const existingMovement = this.world.get(this.hero, MovementTarget);
    if (existingMovement) {
      existingMovement.x = x;
      existingMovement.y = x;
    } else {
      this.world.add(this.hero, new MovementTarget(x, y));
    }
  }

  private buildAt(x: number, y: number): void {
    this.world.create(
      new Sprite("assets/House.png", 4, 1),
      new Position(x, y),
      new Construction(),
    );
  }

  onKeyDown(e: KeyboardEvent): void {
    switch (e.code) {
      case "KeyB":
        this.toggleBuildMode();
        break;
    }
  }

  private toggleBuildMode(): void {
    this.command = this.command === "build" ? "move" : "build";
  }

  private viewportOrigin(): { left: number; top: number } {
    const left = this.camera.x - this.width / 2;
    const top = this.camera.y - this.height / 2;
    return { left, top };
  }
}
