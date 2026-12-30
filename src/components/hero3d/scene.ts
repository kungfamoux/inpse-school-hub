import {
  AmbientLight,
  BoxGeometry,
  BufferAttribute,
  CanvasTexture,
  CircleGeometry,
  ConeGeometry,
  CubicBezierCurve,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  TorusGeometry,
  Vector2,
  WebGLRenderer,
  type Texture,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export interface HeroPalette {
  navy: string;
  sky: string;
  skyDeep: string;
  accent: string;
  paper: string;
  wood: string;
  metal: string;
}

export interface HeroSceneOptions {
  canvas: HTMLCanvasElement;
  palette: HeroPalette;
  /** Equirectangular world map used on the globe. */
  globeMapUrl: string;
  /** Font family for the block letters; must already be loaded. */
  letterFont: string;
  /** Called once when the device cannot keep up, so the page can go back to pictures. */
  onSlow?: () => void;
}

const FOV = 30;
const CAMERA_Z = 10;
/** Half the visible height, in scene units, on the plane of the photo. */
const HALF_VIEW = Math.tan(MathUtils.degToRad(FOV / 2)) * CAMERA_Z;
/** Diameter of the photo badge as a share of the canvas. Must match the badge in HeroVisual. */
export const BADGE_SHARE = 0.62;

const PIXEL_RATIO_MAX = 1.75;
const BOB_HEIGHT = 0.07;
const LOOK_AROUND = 0.38;
const PARALLAX = 0.16;
const PUSH_RADIUS = 1.15;
const PUSH_DISTANCE = 0.3;
const FOLLOW_SPEED = 4;
const WARM_UP_FRAMES = 20;
const SAMPLE_FRAMES = 50;
const SLOW_FRAME_MS = 45;

interface Placement {
  position: [number, number, number];
  rotation: [number, number, number];
  phase: number;
}

/** Objects with a negative depth pass behind the photo badge. */
export const PLACEMENTS = {
  pencilNavy: { position: [-0.62, 1.82, -0.6], rotation: [0.1, 0.3, 0.62], phase: 0.4 },
  blockB: { position: [-1.78, 1.12, -0.55], rotation: [0.35, 0.5, 0.18], phase: 1.7 },
  pencilAccent: { position: [1.38, 1.5, -0.6], rotation: [0.15, -0.3, -0.58], phase: 2.6 },
  blockA: { position: [-1.95, -0.22, 0.55], rotation: [0.28, 0.52, -0.12], phase: 3.1 },
  blockC: { position: [1.95, 0.3, 0.55], rotation: [0.32, -0.55, 0.14], phase: 0.9 },
  books: { position: [0.3, -1.8, 0.6], rotation: [0.38, -0.42, 0.04], phase: 4.2 },
  openBook: { position: [-1.34, -1.62, 0.95], rotation: [0.86, 0.3, 0.12], phase: 5.1 },
  globe: { position: [1.66, -1.3, 0.95], rotation: [0.12, -0.12, 0], phase: 2.1 },
} satisfies Record<string, Placement>;

export type HeroObjectKey = keyof typeof PLACEMENTS;

function canvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const solid = (color: string, roughness = 0.42) => new MeshStandardMaterial({ color, roughness });

function buildBlock(letters: [string, string, string], p: HeroPalette, font: string) {
  const size = 0.68;
  const block = new Group();
  block.add(new Mesh(new RoundedBoxGeometry(size, size, size, 4, 0.075), solid(p.paper, 0.5)));

  // Each letter keeps its own colour on every block.
  const colors: Record<string, { fill: string; ink: string }> = {
    A: { fill: p.accent, ink: p.navy },
    B: { fill: p.skyDeep, ink: p.paper },
    C: { fill: p.navy, ink: p.paper },
  };
  const faces = letters.map((letter) => {
    const { fill, ink } = colors[letter] ?? { fill: p.navy, ink: p.paper };
    const map = canvasTexture(256, 256, (ctx) => {
      ctx.fillStyle = p.paper;
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.roundRect(6, 6, 244, 244, 34);
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.font = `190px "${font}"`;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(letter, 128, 194);
    });
    return new MeshStandardMaterial({
      map,
      roughness: 0.5,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
  });

  const plane = new PlaneGeometry(size * 0.78, size * 0.78);
  const h = size / 2 + 0.001;
  const sides: Array<[number, [number, number, number], [number, number, number]]> = [
    [0, [0, 0, h], [0, 0, 0]],
    [1, [h, 0, 0], [0, Math.PI / 2, 0]],
    [1, [-h, 0, 0], [0, -Math.PI / 2, 0]],
    [2, [0, h, 0], [-Math.PI / 2, 0, 0]],
    [2, [0, -h, 0], [Math.PI / 2, 0, 0]],
    [0, [0, 0, -h], [0, Math.PI, 0]],
  ];
  for (const [face, position, rotation] of sides) {
    const mesh = new Mesh(plane, faces[face]);
    mesh.position.set(...position);
    mesh.rotation.set(...rotation);
    block.add(mesh);
  }
  return block;
}

function buildPencil(color: string, p: HeroPalette) {
  const pencil = new Group();
  const part = (
    geometry: CylinderGeometry | ConeGeometry,
    material: MeshStandardMaterial,
    y: number,
  ) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.y = y;
    pencil.add(mesh);
  };
  const faceted = (c: string) =>
    new MeshStandardMaterial({ color: c, roughness: 0.38, flatShading: true });
  part(new CylinderGeometry(0.135, 0.135, 1.3, 6), faceted(color), 0);
  part(new CylinderGeometry(0.05, 0.135, 0.3, 6), faceted(p.wood), 0.8);
  part(new ConeGeometry(0.05, 0.12, 12), solid(color, 0.4), 1.01);
  part(
    new CylinderGeometry(0.14, 0.14, 0.16, 24),
    new MeshStandardMaterial({ color: p.metal, roughness: 0.25, metalness: 0.6 }),
    -0.73,
  );
  part(new CylinderGeometry(0.128, 0.115, 0.17, 24), solid(p.sky, 0.6), -0.89);
  return pencil;
}

function buildClosedBook(
  width: number,
  thickness: number,
  depth: number,
  color: string,
  p: HeroPalette,
) {
  const book = new Group();
  const cover = solid(color);
  const board = new RoundedBoxGeometry(width, 0.035, depth, 2, 0.015);
  const top = new Mesh(board, cover);
  top.position.y = thickness / 2;
  const bottom = new Mesh(board, cover);
  bottom.position.y = -thickness / 2;
  const spine = new Mesh(
    new CylinderGeometry(
      thickness / 2 + 0.0175,
      thickness / 2 + 0.0175,
      depth,
      20,
      1,
      false,
      0,
      Math.PI,
    ),
    cover,
  );
  spine.rotation.set(Math.PI / 2, 0, 0);
  spine.rotation.y = Math.PI;
  spine.scale.x = 0.4;
  spine.position.x = -width / 2 + 0.005;
  const pages = new Mesh(
    new BoxGeometry(width - 0.05, thickness - 0.02, depth - 0.07),
    solid(p.paper, 0.85),
  );
  pages.position.x = -0.01;
  book.add(top, bottom, spine, pages);
  return book;
}

function buildBooks(p: HeroPalette) {
  const stack = new Group();
  const lower = buildClosedBook(1.12, 0.2, 0.82, p.navy, p);
  lower.position.y = -0.24;
  const middle = buildClosedBook(1.0, 0.16, 0.76, p.accent, p);
  middle.position.y = -0.02;
  middle.rotation.y = 0.22;
  const upper = buildClosedBook(0.9, 0.14, 0.68, p.skyDeep, p);
  upper.position.y = 0.17;
  upper.rotation.y = -0.16;
  stack.add(lower, middle, upper);
  stack.scale.setScalar(0.88);
  return stack;
}

function buildOpenBook(p: HeroPalette, font: string) {
  const book = new Group();
  const pageWidth = 0.78;
  const pageDepth = 1.02;
  const curve = new CubicBezierCurve(
    new Vector2(0, 0.03),
    new Vector2(0.12, 0.26),
    new Vector2(0.45, 0.17),
    new Vector2(pageWidth, 0.1),
  );

  const cover = new Mesh(new RoundedBoxGeometry(1.68, 0.045, 1.12, 2, 0.02), solid(p.accent));
  book.add(cover);

  const block = new Shape();
  block.moveTo(0, 0.02);
  for (const point of curve.getPoints(20)) block.lineTo(point.x, point.y);
  block.lineTo(pageWidth, 0.02);
  const blockGeometry = new ExtrudeGeometry(block, { depth: pageDepth, bevelEnabled: false });
  blockGeometry.translate(0, 0, -pageDepth / 2);
  const paper = solid(p.paper, 0.85);
  const right = new Mesh(blockGeometry, paper);
  const left = new Mesh(blockGeometry, paper);
  left.rotation.y = Math.PI;
  book.add(right, left);

  const printed = (draw: (ctx: CanvasRenderingContext2D) => void, mirrored: boolean) => {
    const geometry = new PlaneGeometry(1, pageDepth, 20, 1);
    geometry.rotateX(-Math.PI / 2);
    const position = geometry.getAttribute("position") as BufferAttribute;
    for (let i = 0; i < position.count; i++) {
      const u = position.getX(i) + 0.5;
      const point = curve.getPoint(mirrored ? 1 - u : u);
      position.setXYZ(i, mirrored ? -point.x : point.x, point.y + 0.004, position.getZ(i));
    }
    geometry.computeVertexNormals();
    return new Mesh(
      geometry,
      new MeshStandardMaterial({ map: canvasTexture(384, 512, draw), roughness: 0.85 }),
    );
  };
  const lines = (ctx: CanvasRenderingContext2D, from: number, count: number) => {
    ctx.fillStyle = p.sky;
    for (let i = 0; i < count; i++) {
      ctx.fillRect(48, from + i * 44, i === count - 1 ? 170 : 288, 14);
    }
  };
  book.add(
    printed((ctx) => {
      ctx.fillStyle = p.paper;
      ctx.fillRect(0, 0, 384, 512);
      ctx.fillStyle = p.navy;
      ctx.font = `210px "${font}"`;
      ctx.textAlign = "center";
      ctx.fillText("Aa", 192, 250);
      lines(ctx, 320, 4);
    }, true),
    printed((ctx) => {
      ctx.fillStyle = p.paper;
      ctx.fillRect(0, 0, 384, 512);
      ctx.fillStyle = p.skyDeep;
      ctx.beginPath();
      ctx.roundRect(48, 52, 288, 180, 22);
      ctx.fill();
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.arc(258, 118, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.navy;
      ctx.beginPath();
      ctx.moveTo(62, 218);
      ctx.lineTo(150, 110);
      ctx.lineTo(238, 218);
      ctx.fill();
      lines(ctx, 276, 5);
    }, false),
  );
  return book;
}

function buildGlobe(p: HeroPalette, map: Texture) {
  const globe = new Group();
  const ball = new Mesh(
    new SphereGeometry(0.6, 48, 32),
    new MeshStandardMaterial({ map, roughness: 0.4 }),
  );
  ball.name = "ball";
  ball.rotation.y = -Math.PI / 2 - 0.14;

  const tilt = new Group();
  tilt.rotation.z = -0.36;
  const metal = solid(p.navy, 0.35);
  const arm = new Mesh(new TorusGeometry(0.69, 0.034, 12, 48, Math.PI), metal);
  arm.rotation.z = Math.PI / 2;
  tilt.add(ball, arm);
  for (const y of [0.67, -0.67]) {
    const pin = new Mesh(new CylinderGeometry(0.045, 0.045, 0.13, 16), solid(p.accent));
    pin.position.y = y;
    tilt.add(pin);
  }
  const post = new Mesh(new CylinderGeometry(0.04, 0.05, 0.2, 16), metal);
  post.position.set(-0.17, -0.76, 0);
  const base = new Mesh(new CylinderGeometry(0.27, 0.36, 0.09, 40), metal);
  base.position.set(-0.17, -0.88, 0);
  globe.add(tilt, post, base);
  globe.scale.setScalar(0.86);
  return globe;
}

export function createHeroScene(options: HeroSceneOptions) {
  const { canvas, palette: p, globeMapUrl, letterFont, onSlow } = options;

  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  });
  renderer.toneMapping = NeutralToneMapping;
  renderer.setClearAlpha(0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 4, 20);
  camera.position.z = CAMERA_Z;

  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.62;
  room.dispose();
  pmrem.dispose();

  const key = new DirectionalLight(p.paper, 1.9);
  key.position.set(-3, 5, 6);
  scene.add(key, new AmbientLight(p.sky, 0.25));

  // Writes depth but no colour: the page's own photo shows through, and hides what is behind it.
  const badge = new Mesh(
    new CircleGeometry(HALF_VIEW * BADGE_SHARE, 96),
    new MeshBasicMaterial({ colorWrite: false }),
  );
  badge.renderOrder = -1;
  scene.add(badge);

  let globeReady: () => void = () => undefined;
  let globeFailed: (error: unknown) => void = () => undefined;
  const ready = new Promise<void>((resolve, reject) => {
    globeReady = resolve;
    globeFailed = reject;
  });
  const globeMap = new TextureLoader().load(
    globeMapUrl,
    () => globeReady(),
    undefined,
    (error) => globeFailed(error),
  );
  globeMap.colorSpace = SRGBColorSpace;
  globeMap.anisotropy = 4;

  const objects: Record<HeroObjectKey, Group> = {
    pencilNavy: buildPencil(p.navy, p),
    blockB: buildBlock(["B", "C", "A"], p, letterFont),
    pencilAccent: buildPencil(p.accent, p),
    blockA: buildBlock(["A", "B", "C"], p, letterFont),
    blockC: buildBlock(["C", "A", "B"], p, letterFont),
    books: buildBooks(p),
    openBook: buildOpenBook(p, letterFont),
    globe: buildGlobe(p, globeMap),
  };
  const keys = Object.keys(PLACEMENTS) as HeroObjectKey[];
  const state = keys.map((name) => {
    const object = objects[name];
    const { position, rotation, phase } = PLACEMENTS[name];
    object.position.set(...position);
    object.rotation.set(...rotation);
    scene.add(object);
    return { object, position, rotation, phase, push: 0 };
  });
  const ball = objects.globe.getObjectByName("ball");
  const ballStart = ball?.rotation.y ?? 0;

  const pointer = { x: 0, y: 0, inside: false };
  const look = { x: 0, y: 0 };
  let elapsed = 0;

  const step = (delta: number) => {
    elapsed += delta;
    const settleIn = Math.min(elapsed / 2, 1);
    const follow = 1 - Math.exp(-FOLLOW_SPEED * delta);
    look.x += (MathUtils.clamp(pointer.x, -1.4, 1.4) - look.x) * follow;
    look.y += (MathUtils.clamp(pointer.y, -1.4, 1.4) - look.y) * follow;

    for (const item of state) {
      const [x, y, z] = item.position;
      const [rx, ry, rz] = item.rotation;
      const wave = Math.sin(elapsed * 0.9 + item.phase) - Math.sin(item.phase) * (1 - settleIn);
      const dx = x - pointer.x * HALF_VIEW;
      const dy = y - pointer.y * HALF_VIEW;
      const distance = Math.hypot(dx, dy) || 1;
      const near = pointer.inside ? Math.max(0, 1 - distance / PUSH_RADIUS) : 0;
      item.push += (near - item.push) * follow;
      const depth = z > 0 ? 1 : -0.7;
      item.object.position.set(
        x + look.x * PARALLAX * depth + (dx / distance) * item.push * PUSH_DISTANCE,
        y +
          look.y * PARALLAX * depth +
          wave * BOB_HEIGHT * settleIn +
          (dy / distance) * item.push * PUSH_DISTANCE,
        z,
      );
      item.object.rotation.set(
        rx - look.y * LOOK_AROUND * 0.6,
        ry + look.x * LOOK_AROUND + item.push * 0.9,
        rz + wave * 0.05 * settleIn,
      );
    }
    if (ball) ball.rotation.y = ballStart + Math.sin(elapsed * 0.25) * 0.55;
  };

  const render = () => renderer.render(scene, camera);

  let frame = 0;
  let last = 0;
  let counted = 0;
  let slowTotal = 0;
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const ms = last ? now - last : 16;
    last = now;
    step(Math.min(ms / 1000, 0.05));
    render();
    counted += 1;
    if (counted > WARM_UP_FRAMES && counted <= WARM_UP_FRAMES + SAMPLE_FRAMES) {
      slowTotal += ms;
      if (counted === WARM_UP_FRAMES + SAMPLE_FRAMES && slowTotal / SAMPLE_FRAMES > SLOW_FRAME_MS) {
        onSlow?.();
      }
    }
  };

  return {
    ready,
    render,
    resize(size: number, pixelRatio = window.devicePixelRatio) {
      renderer.setPixelRatio(Math.min(pixelRatio, PIXEL_RATIO_MAX));
      renderer.setSize(size, size, false);
    },
    /** Pointer position in canvas units: -1 to 1 across the canvas, y up. */
    setPointer(x: number, y: number, inside: boolean) {
      pointer.x = x;
      pointer.y = y;
      pointer.inside = inside;
    },
    start() {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(loop);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
    /** Leaves one object in view, uncut by the badge. Used to make the still pictures. */
    isolate(name: HeroObjectKey) {
      badge.visible = false;
      for (const k of keys) objects[k].visible = k === name;
    },
    dispose() {
      cancelAnimationFrame(frame);
      frame = 0;
      scene.traverse((node) => {
        if (!(node instanceof Mesh)) return;
        node.geometry.dispose();
        const material = node.material as MeshStandardMaterial | MeshBasicMaterial;
        material.map?.dispose();
        material.dispose();
      });
      environment.dispose();
      renderer.dispose();
    },
  };
}

export type HeroScene = ReturnType<typeof createHeroScene>;
