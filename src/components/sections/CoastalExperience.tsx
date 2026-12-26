"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { NavbarThemeSection } from "./NavbarThemeSection";
import styles from "./CoastalExperience.module.css";

const ASSET_ROOT =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";
const GRID = {
  A: `${ASSET_ROOT}hf_20261118_061436_77e1a13d-60a0-4746-bf7b-53b2365609f5.png`,
  B: `${ASSET_ROOT}hf_20261118_061435_8a1828bc-a149-44ea-80fd-c4c33eef7407.png`,
  C: `${ASSET_ROOT}hf_20261118_061433_df51e37b-d8b8-40b1-9830-01ea6c20c83d.png`,
};
const SKY_IMAGE = `${ASSET_ROOT}hf_20261118_061434_a222c9d2-715b-44b7-873f-0548d1624211.png`;
const CAMERA_IMAGE = `${ASSET_ROOT}hf_20261118_061547_10365665-40d3-4390-944f-7bcb10dc6d4a.png`;
const STICKER_IMAGE = `${ASSET_ROOT}hf_20261118_061547_979f8673-f904-4102-90a0-6458bce33bc8.png`;
const SKY_VIDEO = `${ASSET_ROOT}hf_20261118_065029_a6ae2ebb-cd79-41fd-ae60-6b66fdda04ee.mp4`;
const IMAGE_PROXY = "https://images.higgs.ai/?default=1&output=webp&url=";
const HERO_TEXT = "HorseBees Travels";
const ICON_COLORS: Record<string, string> = {
  k: "#1F2430",
  b: "#7DA3BB",
  w: "#FFFFFF",
  p: "#DDAD95",
};
const PIXEL_ICONS = [
  ["........k", "......kkb", "....kkwkb", "..kkwwkb.", "kkwwwkbb.", "..kkkbb..", "....kb...", "....k....", "........."],
  ["...kkk...", "..kbwbk..", ".kbwbwbk.", "kbwbwbwbk", "kwbwbwbwk", ".kbwbwbk.", "..kbbbk..", "...kkk...", "........."],
  ["....k....", "....kb...", "....kbb..", "...wkbbb.", "..wwkbbb.", "....k....", "kkkkkkkkk", ".kpppppk.", "..kkkkk.."],
  ["...kkk...", "..kbbbk..", "...kwk...", "...kbk...", "...kwk...", "...kbk...", "..kwwwk..", "..kbbbk..", ".kkkkkkk."],
  [".........", "...kkk..k", "..kbbbkkk", ".kbwbbbbk", "kbbbbbkkk", ".kbbbbk.k", "..kkkk...", ".........", "........."],
  [".........", "...kkk...", "..kbbbk..", ".kbwwbbk.", "kbw..kbbk", "kb....kbk", "bbbbbbbbb", "kkkkkkkkk", "........."],
  ["....p....", ".p..k..p.", "...kpk...", "..kpppk..", "pkpppppkp", "..kpppk..", "...kpk...", ".p..k..p.", "....p...."],
] as const;
const CARD_ART: readonly (readonly [keyof typeof GRID, number])[] = [
  ["B", 3],
  ["A", 1],
  ["A", 2],
  ["A", 3],
  ["B", 0],
  ["B", 1],
  ["C", 1],
  ["C", 0],
  ["B", 2],
  ["A", 0],
  ["C", 2],
  ["C", 3],
];
const SPRITE_BOXES = {
  plane: [0.594, 0.613, 0.891, 0.816],
  shell: [0.109, 0.121, 0.43, 0.422],
  pearl: [0.625, 0.152, 0.863, 0.395],
  capsule: [0.094, 0.656, 0.418, 0.793],
  camera: [0.148, 0.141, 0.879, 0.809],
} as const;
const PLANE_PATH: readonly (readonly [number, number | null, number | null])[] = [
  [0.33, -3, 73],
  [0.45, 4, 71],
  [0.6, 13, 65],
  [0.7, 22, 55],
  [0.8, 31, 44],
  [0.87, 32.5, 47.5],
  [0.93, 26, 48],
  [1, 21.5, 45],
  [1.07, 22.5, 51.5],
  [1.15, 27, 52],
  [1.27, null, null],
];
const CARD_START = [0.53, 0.6, 0.63, 0.7, 0.8, 0.86] as const;
const CARD_ORDER = [5, 2, 0, 1, 3, 4] as const;
const SCATTER = [
  [0.08, 0.46, -20],
  [0.2, 0.86, -12],
  [0.8, 0.84, 14],
  [0.38, 1.04, -8],
  [0.92, 0.42, 16],
  [0.62, 1.04, 9],
  [0.97, 0.15, 24],
  [0.03, 0.12, -28],
  [0.85, 0.86, 12],
  [0.2, 1.1, -8],
  [0.5, 1.15, 4],
  [0.8, 1.15, 10],
] as const;
const MOBILE_SCATTER = [
  [0.06, 0.6, -20],
  [0.45, 0.66, 12],
  [0.94, 0.6, 16],
  [0.22, 0.93, -14],
  [0.72, 0.96, 9],
  [0.5, 1.3, 0],
] as const;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
const inverse = (from: number, to: number, value: number) =>
  clamp((value - from) / (to - from), 0, 1);
const easeOut = (value: number) => 1 - (1 - value) ** 3;
const easeInOut = (value: number) =>
  value < 0.5 ? 4 * value ** 3 : 1 - ((-2 * value + 2) ** 3) / 2;
const easeBack = (value: number) => {
  const c = 1.15;
  return 1 + (c + 1) * (value - 1) ** 3 + c * (value - 1) ** 2;
};
const easeGlide = (value: number) => {
  let low = 0;
  let high = 1;
  let progress = value;

  for (let index = 0; index < 18; index += 1) {
    progress = (low + high) / 2;
    const x =
      3 * (1 - progress) ** 2 * progress * 0.25 +
      3 * (1 - progress) * progress ** 2 * 0.2 +
      progress ** 3;
    if (x < value) low = progress;
    else high = progress;
  }

  return (
    3 * (1 - progress) ** 2 * progress * 0.75 +
    3 * (1 - progress) * progress ** 2 +
    progress ** 3
  );
};
const imageUrl = (source: string, width: number) =>
  `${IMAGE_PROXY}${encodeURIComponent(source)}&w=${width}&q=85`;

function spriteStyle(
  source: string,
  width: number,
  box: readonly [number, number, number, number],
): CSSProperties {
  const dx = box[2] - box[0];
  const dy = box[3] - box[1];
  return {
    backgroundImage: `url("${imageUrl(source, width)}")`,
    backgroundSize: `${100 / dx}% ${100 / dy}%`,
    backgroundPosition: `${(dx < 1 ? (box[0] / (1 - dx)) * 100 : 0)}% ${
      (dy < 1 ? (box[1] / (1 - dy)) * 100 : 0)
    }%`,
  };
}

function PixelIcon({ rows }: { rows: readonly string[] }) {
  return (
    <svg aria-hidden="true" shapeRendering="crispEdges" viewBox="0 0 9 9">
      {rows.flatMap((row, y) =>
        Array.from(row).flatMap((color, x) =>
          ICON_COLORS[color]
            ? [
                <rect
                  fill={ICON_COLORS[color]}
                  height="1.02"
                  key={`${x}-${y}`}
                  width="1.02"
                  x={x}
                  y={y}
                />,
              ]
            : [],
        ),
      )}
    </svg>
  );
}

function ManifestoWord({
  muted = false,
  text,
}: {
  muted?: boolean;
  text: string;
}) {
  return (
    <span
      className={`${styles.manifestoWord}${muted ? ` ${styles.manifestoWordMuted}` : ""}`}
      data-manifesto-item="word"
    >
      {Array.from(text).map((character, index) => (
        <span className={styles.manifestoCharacter} key={`${character}-${index}`}>
          {character}
        </span>
      ))}
    </span>
  );
}

function ManifestoSticker({
  color,
  placement,
  rotation,
  small = false,
  text,
}: {
  color: string;
  placement?: "top-left" | "top-middle" | "bottom-left";
  rotation: number;
  small?: boolean;
  text: string;
}) {
  return (
    <span
      className={`${styles.sticker}${small ? ` ${styles.stickerSmall}` : ""}`}
      data-manifesto-item="sticker"
      data-placement={placement}
      data-rotation={rotation}
      style={{ backgroundColor: color }}
    >
      {text}
      {!small && <i aria-hidden="true" className={styles.stickerDot} />}
    </span>
  );
}

function ManifestoObject({
  box,
  rotation,
  size,
}: {
  box: keyof typeof SPRITE_BOXES;
  rotation: number;
  size: number;
}) {
  const crop = SPRITE_BOXES[box];
  const aspectRatio = (crop[3] - crop[1]) / (crop[2] - crop[0]);
  return (
    <span
      aria-hidden="true"
      className={styles.manifestoObject}
      data-manifesto-item="object"
      data-rotation={rotation}
      style={{
        ...spriteStyle(STICKER_IMAGE, 700, crop),
        height: `${size * aspectRatio}em`,
        width: `${size}em`,
      }}
    />
  );
}

function Sparkle() {
  return (
    <span
      aria-hidden="true"
      className={styles.sparkle}
      data-manifesto-item="object"
      data-rotation="0"
    >
      <svg viewBox="0 0 20 20">
        <path
          d="M10 0c.8 5.6 3.6 8.6 10 10-6.4 1.4-9.2 4.4-10 10-.8-5.6-3.6-8.6-10-10 6.4-1.4 9.2-4.4 10-10z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

export function CoastalExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const story = root.querySelector<HTMLElement>("[data-story]");
    const heading = root.querySelector<HTMLElement>("[data-hero-heading]");
    const word = root.querySelector<HTMLElement>("[data-hero-word]");
    const plane = root.querySelector<HTMLElement>("[data-plane]");
    const process = root.querySelector<HTMLElement>("[data-process]");
    const processParagraph = root.querySelector<HTMLElement>("[data-process-copy]");
    const processCta = root.querySelector<HTMLElement>("[data-process-cta]");
    const cardsContainer = root.querySelector<HTMLElement>("[data-cards]");
    const sky = root.querySelector<HTMLElement>("[data-sky]");
    const skyPlate = root.querySelector<HTMLElement>("[data-sky-plate]");
    const skyVideo = root.querySelector<HTMLVideoElement>("[data-sky-video]");
    const camera = root.querySelector<HTMLElement>("[data-camera]");
    const blackout = root.querySelector<HTMLElement>("[data-blackout]");
    const manifesto = root.querySelector<HTMLElement>("[data-manifesto]");
    const track = root.querySelector<HTMLElement>("[data-manifesto-track]");

    if (
      !story ||
      !heading ||
      !word ||
      !plane ||
      !process ||
      !processParagraph ||
      !processCta ||
      !cardsContainer ||
      !sky ||
      !skyPlate ||
      !skyVideo ||
      !camera ||
      !blackout ||
      !manifesto ||
      !track
    ) {
      return;
    }

    const characters = Array.from(word.querySelectorAll<HTMLElement>("[data-hero-char]"));
    const icons = Array.from(root.querySelectorAll<HTMLElement>("[data-pixel-icon]"));
    const cards = Array.from(cardsContainer.querySelectorAll<HTMLElement>("[data-card]"));
    const processWords = Array.from(
      process.querySelectorAll<HTMLElement>("[data-process-word]"),
    );
    const skyWords = Array.from(root.querySelectorAll<HTMLElement>("[data-sky-word]"));
    const manifestoItems = Array.from(
      track.querySelectorAll<HTMLElement>("[data-manifesto-item]"),
    );
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallVideoQuery = window.matchMedia("(max-width: 820px), (pointer: coarse)");
    let reducedMotion = reducedQuery.matches;
    let mobile = false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let cardWidth = 0;
    let iconWidth = 0;
    let iconGap = 0;
    let fullWordWidth = 0;
    let characterBounds: { left: number; right: number }[] = [];
    let lastFrameTime = 16.67;
    let animationFrame = 0;
    let storyVisible = false;
    let processShown = false;
    let processStart = 0;
    let skyShown = false;
    let skyStart = 0;
    let skyProgress = 0;
    let videoLoaded = false;
    let videoAttempted = false;
    let previousFrame = 0;
    const revealTimes = new WeakMap<HTMLElement, number>();

    const clearAnimationStyles = () => {
      heading.style.removeProperty("opacity");
      process.style.removeProperty("opacity");
      process.style.removeProperty("visibility");
      processParagraph.style.removeProperty("opacity");
      processParagraph.style.removeProperty("transform");
      processCta.style.removeProperty("opacity");
      processCta.style.removeProperty("transform");
      plane.style.removeProperty("opacity");
      plane.style.removeProperty("transform");
      sky.style.removeProperty("visibility");
      sky.style.removeProperty("clip-path");
      sky.style.removeProperty("transform");
      skyPlate.style.removeProperty("transform");
      skyVideo.style.removeProperty("transform");
      camera.style.removeProperty("transform");
      blackout.style.removeProperty("opacity");
      track.style.removeProperty("transform");
      characters.forEach((character) => {
        character.style.removeProperty("opacity");
        character.style.removeProperty("clip-path");
        character.style.removeProperty("transform");
      });
      icons.forEach((icon) => {
        icon.style.removeProperty("opacity");
        icon.style.removeProperty("transform");
        icon.style.removeProperty("filter");
      });
      cards.forEach((card) => {
        card.style.removeProperty("opacity");
        card.style.removeProperty("transform");
        delete (card as HTMLElement & { _pose?: number[] })._pose;
      });
      processWords.forEach((processWord) => {
        processWord.style.removeProperty("opacity");
        processWord.style.removeProperty("transform");
        processWord.style.removeProperty("filter");
      });
      skyWords.forEach((skyWord) => {
        skyWord.style.removeProperty("opacity");
        skyWord.style.removeProperty("transform");
        skyWord.style.removeProperty("filter");
      });
      manifestoItems.forEach((item) => {
        item.style.removeProperty("transform");
        item.querySelectorAll<HTMLElement>(`.${styles.manifestoCharacter}`).forEach((character) => {
          character.style.removeProperty("opacity");
          character.style.removeProperty("transform");
        });
      });
    };

    const setSizes = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      mobile = width < 820 && width < height * 1.1;
      const navScale = mobile
        ? Math.min(1, width / 560)
        : Math.max(0.62, Math.min(width / 1440, 1.25));
      const designUnit = Math.min(width / 1440, height / 800);
      const headlineSize = mobile
        ? Math.min(width * 0.12, height * 0.09)
        : Math.min(width * 0.074, height * 0.135);
      const style = root.style;

      style.setProperty("--unit", `${designUnit}px`);
      style.setProperty("--nav-scale", `${navScale}`);
      style.setProperty("--headline-size", `${headlineSize}px`);
      const measuredHeadlineWidth = word.getBoundingClientRect().width;
      const fittedHeadlineSize =
        headlineSize *
        Math.min(1, (width * 0.92) / Math.max(measuredHeadlineWidth, 1));
      style.setProperty("--headline-size", `${fittedHeadlineSize}px`);
      style.setProperty("--icon-size", `${fittedHeadlineSize * 0.62}px`);
      style.setProperty(
        "--process-size",
        `${mobile ? Math.min(width * 0.085, 40) : Math.min(width * 0.0335, height * 0.062)}px`,
      );
      style.setProperty(
        "--sky-size",
        `${mobile ? Math.min(width * 0.09, 44) : Math.min(width * 0.042, height * 0.078)}px`,
      );
      style.setProperty(
        "--manifesto-size",
        `${mobile ? Math.min(width * 0.11, height * 0.075) : Math.min(width * 0.05, height * 0.1)}px`,
      );
      style.setProperty(
        "--camera-width",
        `${mobile ? Math.min(width * 0.62, height * 0.34) : Math.min(width * 0.19, height * 0.36)}px`,
      );
      cardWidth = mobile
        ? Math.min(width * 0.3, height * 0.2)
        : Math.min(width / 1440, height / 780) * 218;
      cardsContainer.style.setProperty("--card-width", `${cardWidth}`);
      iconWidth = fittedHeadlineSize * 0.62;
      iconGap = iconWidth * 0.2;
      characters.forEach((character) => character.style.removeProperty("transform"));
      const wordRect = word.getBoundingClientRect();
      fullWordWidth = wordRect.width;
      characterBounds = characters.map((character) => {
        const bounds = character.getBoundingClientRect();
        return {
          left: bounds.left - wordRect.left,
          right: bounds.right - wordRect.left,
        };
      });
      if (reducedMotion || smallVideoQuery.matches) {
        if (videoLoaded) {
          skyVideo.pause();
          skyVideo.removeAttribute("src");
          skyVideo.load();
          skyVideo.classList.remove(styles.skyVideoPlaying);
          videoLoaded = false;
          videoAttempted = false;
        }
      }
    };

    const iconsLeft = (visibleCharacters: number) => {
      let lettersUsed = 0;
      for (let index = 0; index < visibleCharacters; index += 1) {
        if (HERO_TEXT[index] !== " ") lettersUsed += 1;
      }
      const totalLetters = HERO_TEXT.replaceAll(" ", "").length;
      return Math.ceil((icons.length * (totalLetters - lettersUsed)) / totalLetters);
    };

    const groupLayout = (visibleCharacters: number) => {
      const remainingIcons = iconsLeft(visibleCharacters);
      const lettersWidth = visibleCharacters
        ? characterBounds[visibleCharacters - 1]?.right ?? 0
        : 0;
      const remainingIconsWidth = remainingIcons
        ? remainingIcons * iconWidth + (remainingIcons - 1) * iconGap
        : 0;
      const groupWidth =
        lettersWidth +
        (visibleCharacters && remainingIcons ? iconGap * 1.6 : 0) +
        remainingIconsWidth;
      const start = (width - groupWidth) / 2;
      const iconX = Array.from({ length: remainingIcons }, (_, index) =>
        start +
        lettersWidth +
        (visibleCharacters && remainingIcons ? iconGap * 1.6 : 0) +
        index * (iconWidth + iconGap),
      );

      return {
        shift: start - (width - fullWordWidth) / 2,
        iconX,
        remainingIcons,
      };
    };

    const catmullRom = (p0: number, p1: number, p2: number, p3: number, t: number) => {
      const t2 = t * t;
      const t3 = t2 * t;
      return (
        0.5 *
        (2 * p1 +
          (-p0 + p2) * t +
          (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
          (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
      );
    };

    const planeAt = (time: number, landing: readonly [number, number]) => {
      const points: [number, number, number][] = PLANE_PATH.map(([pointTime, x, y]) =>
        x === null || y === null
          ? [pointTime, landing[0], landing[1]]
          : [pointTime, (x / 100) * width, (y / 100) * height],
      ) as [number, number, number][];
      let segment = 0;
      while (segment < points.length - 2 && time > points[segment + 1][0]) segment += 1;
      const a = points[Math.max(0, segment - 1)];
      const b = points[segment];
      const c = points[segment + 1];
      const d = points[Math.min(points.length - 1, segment + 2)];
      const position = inverse(b[0], c[0], time);
      return [
        catmullRom(a[1], b[1], c[1], d[1], position),
        catmullRom(a[2], b[2], c[2], d[2], position),
      ] as const;
    };

    const cardGapStep = (radius: number) =>
      (2 * Math.asin(Math.min(1, (cardWidth * 1.05) / (2 * radius))) * 180) / Math.PI;
    const fanPose = (index: number) => {
      if (mobile) {
        const radius = width * 1.35;
        const angle = (index - 2.5) * cardGapStep(radius);
        const centerX = width * 0.5;
        const centerY = height * 0.86 + radius;
        const radians = (angle * Math.PI) / 180;
        return [
          centerX + radius * Math.sin(radians),
          centerY - radius * Math.cos(radians) + cardWidth * 0.2,
          angle,
          1,
          1,
        ];
      }
      const radius = (1250 * width) / 1440;
      const angle = ((index - 2.5) * cardGapStep(radius) * Math.PI) / 180;
      const centerX = width * 0.55;
      const centerY = height * 0.86 + radius;
      return [
        centerX + radius * Math.sin(angle) - width * 0.02,
        centerY - radius * Math.cos(angle),
        (angle * 180) / Math.PI,
        1,
        1,
      ];
    };
    const scatterPose = (index: number) => {
      const target = mobile && index < 6 ? MOBILE_SCATTER[index] : SCATTER[index];
      const y = target[1] - (height < 500 && target[1] < 0.1 ? 0.08 : 0);
      return [target[0] * width, y * height, target[2], 1, index < 6 ? 1 : 0];
    };
    const pilePose = (index: number) => [
      width * 0.5 + ((index % 3) - 1) * cardWidth * 0.08,
      height * 0.62 + (((index * 7) % 5) - 2) * cardWidth * 0.04,
      (index % 2 ? 1 : -1) * (4 + index * 1.3),
      1,
      1,
    ];
    const arcPose = (index: number, rotation: number) => {
      const slot = ((index + rotation) % 12 + 12) % 12 - 5.5;
      const radius = mobile ? width * 1.2 : (900 * width) / 1440;
      const centerX = width * 0.5;
      const centerY = height * (mobile ? 0.76 : 0.82) + radius;
      const angle = slot * cardGapStep(radius);
      const radians = (angle * Math.PI) / 180;
      return [
        centerX + radius * Math.sin(radians),
        centerY - radius * Math.cos(radians),
        angle,
        1,
        Math.abs(angle) < 62 ? 1 : 0,
      ];
    };
    const mixPose = (from: number[], to: number[], amount: number) =>
      from.map((value, index) => lerp(value, to[index], amount));

    const resetToStatic = () => {
      clearAnimationStyles();
      heading.style.opacity = "1";
      characters.forEach((character) => {
        character.style.opacity = "1";
        character.style.clipPath = "none";
      });
      process.style.opacity = "1";
      process.style.visibility = "visible";
      processWords.forEach((processWord) => {
        processWord.style.opacity = "1";
        processWord.style.transform = "none";
        processWord.style.filter = "none";
      });
      processParagraph.style.opacity = "1";
      processParagraph.style.transform = "none";
      processCta.style.opacity = "1";
      processCta.style.transform = "none";
      cards.forEach((card) => {
        card.style.opacity = "1";
        card.style.transform = "none";
      });
      sky.style.visibility = "visible";
      sky.style.clipPath = "none";
      sky.style.transform = "none";
      skyWords.forEach((skyWord) => {
        skyWord.style.opacity = "1";
        skyWord.style.transform = "none";
        skyWord.style.filter = "none";
      });
      manifestoItems.forEach((item) => {
        if (item.dataset.manifestoItem === "word") {
          item.querySelectorAll<HTMLElement>(`.${styles.manifestoCharacter}`).forEach((character) => {
            character.style.opacity = "1";
            character.style.transform = "none";
          });
        } else {
          item.style.transform = `rotate(${Number(item.dataset.rotation ?? 0)}deg)`;
        }
      });
    };

    setSizes();
    if (reducedMotion) {
      resetToStatic();
      skyVideo.pause();
      skyVideo.removeAttribute("src");
      skyVideo.load();
    } else {
      clearAnimationStyles();
    }
    const startTime = performance.now();

    const ensureVideo = () => {
      if (!reducedMotion && !smallVideoQuery.matches && !videoLoaded) {
        skyVideo.src = SKY_VIDEO;
        skyVideo.load();
        videoLoaded = true;
      }
      if (!videoLoaded || videoAttempted) return;
      videoAttempted = true;
      void skyVideo.play().catch((error: unknown) => {
        if (
          error instanceof DOMException &&
          (error.name === "NotAllowedError" || error.name === "AbortError")
        ) {
          return;
        }
        console.warn(
          "[travel-story] Sky video unavailable; keeping the static sky artwork visible.",
          error,
        );
      });
    };

    const handleVideoPlaying = () => skyVideo.classList.add(styles.skyVideoPlaying);
    const activeSections = new Set<Element>();
    let lastPlane: readonly [number, number] | null = null;

    const renderFrame = (time: number) => {
      animationFrame = 0;
      if (reducedMotion || !storyVisible || document.hidden) return;

      lastFrameTime = Math.min(1000, time - (previousFrame || time));
      previousFrame = time;
      const elapsed = (time - startTime) / 1000;
      const scrollY = window.scrollY;
      const storyLength = Math.max(1, story.offsetHeight - height);
      const progress = clamp((scrollY - story.offsetTop) / storyLength, 0, 1);
      const scatterProgress = easeInOut(inverse(0.004, 0.085, progress));
      const pileProgress = easeInOut(inverse(0.21, 0.31, progress));
      const arcProgress = easeGlide(inverse(0.31, 0.41, progress));
      const wheelProgress = easeInOut(inverse(0.41, 0.57, progress));
      const skyRawProgress = easeInOut(inverse(0.62, 0.74, progress));
      const cameraProgress = inverse(0.74, 0.88, progress);
      const zoomProgress = inverse(0.88, 0.97, progress) ** 1.6;
      const navScale = mobile
        ? Math.min(1, width / 560)
        : Math.max(0.62, Math.min(width / 1440, 1.25));
      const headlineSize = Number.parseFloat(
        getComputedStyle(root).getPropertyValue("--headline-size"),
      );
      const headlineTop = heading.getBoundingClientRect().top;
      const navHeight = navScale * 86;
      heading.style.opacity = String(
        inverse(navHeight + headlineSize * 0.55, navHeight + headlineSize * 1.9, headlineTop),
      );

      if (progress > 0.078 && !processShown) {
        processShown = true;
        processStart = time;
      }
      if (progress < 0.05 && processShown) processShown = false;
      process.style.opacity = String(inverse(0.05, 0.075, progress));
      const processElapsed = processShown ? (time - processStart) / 1000 : -1;
      processWords.forEach((processWord, index) => {
        const visible = easeOut(inverse(index * 0.11, index * 0.11 + 0.55, processElapsed));
        processWord.style.opacity = String(visible);
        processWord.style.transform = `translateY(${(1 - visible) * 0.35}em)`;
        processWord.style.filter = `blur(${(1 - visible) * 6}px)`;
      });
      const paragraphProgress = easeOut(inverse(0.7, 1.2, processElapsed));
      const ctaProgress = easeOut(inverse(0.85, 1.35, processElapsed));
      processParagraph.style.opacity = String(paragraphProgress);
      processParagraph.style.transform = `translateY(${(1 - paragraphProgress) * 8}px)`;
      processCta.style.opacity = String(ctaProgress);
      processCta.style.transform = `translateY(${(1 - ctaProgress) * 8}px)`;
      process.style.visibility =
        progress < 0.02 && !processShown ? "hidden" : "visible";

      const currentVisibleCharacters =
        elapsed < 1.9
          ? 0
          : Math.min(characters.length, Math.floor((elapsed - 1.9) / 0.22) + 1);
      const targetLayout = groupLayout(currentVisibleCharacters);
      const previousLayout = groupLayout(Math.max(0, currentVisibleCharacters - 1));
      const morphProgress =
        elapsed < 1.9
          ? 0
          : currentVisibleCharacters >= characters.length &&
              elapsed > 1.9 + 0.22 * characters.length
            ? 1
            : ((elapsed - 1.9) % 0.22) / 0.22;
      const morphComplete = elapsed >= 1.9 + 0.22 * characters.length;
      const shiftProgress =
        currentVisibleCharacters === 0 ? 1 : easeGlide(clamp(morphProgress / 0.75, 0, 1));
      const groupShift = lerp(
        previousLayout.shift,
        targetLayout.shift,
        currentVisibleCharacters >= characters.length && morphComplete ? 1 : shiftProgress,
      );

      characters.forEach((character, index) => {
        if (index < currentVisibleCharacters - 1 || elapsed > 1.9 + 0.22 * characters.length + 0.2) {
          character.style.opacity = "1";
          character.style.clipPath = "none";
        } else if (index === currentVisibleCharacters - 1) {
          const progressWithinCharacter = clamp(
            (elapsed - 1.9 - index * 0.22) / 0.22,
            0,
            1,
          );
          const reveal = easeOut(inverse(0.32, 0.9, progressWithinCharacter));
          character.style.opacity = reveal > 0 ? "1" : "0";
          character.style.clipPath = `inset(0 ${(1 - reveal) * 100}% 0 0)`;
        } else {
          character.style.opacity = "0";
        }
        character.style.transform = `translateX(${groupShift}px)`;
      });

      const consumedNow = icons.length - targetLayout.remainingIcons;
      const consumedBefore = icons.length - previousLayout.remainingIcons;
      icons.forEach((icon, index) => {
        const landTime = 1.27 + (index ? 0.03 + index * 0.07 : 0);
        let opacity = 0;
        let transform = "";
        if (elapsed >= landTime && index >= consumedBefore) {
          const previousIndex = index - consumedBefore;
          const sourceX =
            previousLayout.iconX[previousIndex] ??
            previousLayout.iconX[previousLayout.iconX.length - 1] ??
            0;
          if (index < consumedNow && currentVisibleCharacters > 0) {
            const morph = clamp(morphProgress / 0.62, 0, 1);
            const scaleY = lerp(1, 0.16, easeOut(clamp(morph / 0.45, 0, 1)));
            const scaleX = lerp(1, 1.25, easeOut(clamp(morph / 0.45, 0, 1)));
            const rotation =
              lerp(0, -28, easeOut(clamp(morph / 0.45, 0, 1))) +
              lerp(0, -62, easeInOut(clamp((morph - 0.45) / 0.55, 0, 1)));
            opacity = 1 - easeOut(clamp((morph - 0.55) / 0.45, 0, 1));
            transform = `translate(${sourceX}px,0) rotate(${rotation}deg) scale(${scaleX},${scaleY})`;
            icon.style.filter = `brightness(${1 - easeOut(clamp(morph / 0.4, 0, 1))})`;
          } else {
            const targetX = targetLayout.iconX[index - consumedNow] ?? sourceX;
            const iconScale = index === 0 ? 1 : easeBack(clamp((elapsed - landTime) / 0.32, 0, 1));
            opacity = index === 0 ? 1 : clamp((elapsed - landTime) / 0.12, 0, 1);
            transform = `translate(${lerp(sourceX, targetX, shiftProgress)}px,0) scale(${iconScale})`;
            icon.style.removeProperty("filter");
          }
        }
        if (elapsed > 1.9 + 0.22 * characters.length + 0.3) opacity = 0;
        icon.style.opacity = String(opacity);
        icon.style.transform = transform;
      });

      if (elapsed >= 0.33 && elapsed < 1.33) {
        const firstIconX = groupLayout(0).iconX[0] + iconWidth / 2;
        const [x, y] = planeAt(Math.min(elapsed, 1.27), [firstIconX, heading.offsetTop]);
        const angle = lastPlane
          ? (Math.atan2(y - lastPlane[1], x - lastPlane[0]) * 180) / Math.PI
          : 0;
        lastPlane = [x, y];
        const scale = elapsed < 1.27 ? 1 : lerp(1, 0.6, inverse(1.27, 1.33, elapsed));
        plane.style.opacity = String(
          elapsed < 1.27 ? 1 : 1 - inverse(1.27, 1.33, elapsed),
        );
        plane.style.transform = `translate(${x}px,${y}px) rotate(${angle + 18}deg) scale(${scale})`;
      } else {
        plane.style.opacity = "0";
      }

      const wheelRotation = -wheelProgress * 3;
      let cardLag = 0;
      cards.forEach((card, index) => {
        let pose = index < 6 ? fanPose(index) : [width * 0.5, height * 1.4, 0, 1, 0];
        if (index < 6) {
          const order = CARD_ORDER.findIndex((cardIndex) => cardIndex === index);
          const rise = clamp((elapsed - CARD_START[order]) / 0.7, 0, 1);
          const easedRise = easeBack(rise);
          pose = [
            pose[0],
            lerp(height + cardWidth * 1.2, pose[1], easedRise),
            pose[2] + (1 - easedRise) * 8,
            1,
            rise > 0 ? 1 : 0,
          ];
        }
        pose = mixPose(pose, scatterPose(index), scatterProgress);
        if (pileProgress > 0) pose = mixPose(pose, pilePose(index), pileProgress);
        if (arcProgress > 0) {
          const target = arcPose(index, wheelRotation);
          pose = mixPose(pose, target, arcProgress);
          pose[4] =
            arcProgress >= 1 ? target[4] : lerp(pose[4], 1, arcProgress);
        }
        if (pileProgress > 0 && index >= 8) pose[4] = Math.max(pose[4], pileProgress);

        const cardWithPose = card as HTMLElement & { _pose?: number[] };
        if (cardWithPose._pose) {
          cardLag = Math.max(
            cardLag,
            Math.hypot(cardWithPose._pose[0] - pose[0], cardWithPose._pose[1] - pose[1]),
            Math.abs(cardWithPose._pose[2] - pose[2]) * 3,
          );
        }
        if (!cardWithPose._pose || progress < 0.0005) {
          cardWithPose._pose = pose.slice();
        } else {
          const weight = 0.055 + (index % 4) * 0.008;
          const amount = 1 - (1 - weight) ** (lastFrameTime / 16.67);
          cardWithPose._pose = cardWithPose._pose.map((value, axis) =>
            value + (pose[axis] - value) * amount,
          );
        }
        const currentPose = cardWithPose._pose;
        card.style.opacity = String(currentPose[4]);
        card.style.transform = `translate(${currentPose[0]}px,${currentPose[1]}px) rotate(${currentPose[2]}deg) scale(${currentPose[3]})`;
      });

      const arcSettled = wheelProgress >= 1 && cardLag < 3;
      const skyTarget = arcSettled ? skyRawProgress : 0;
      skyProgress +=
        Math.abs(skyTarget - skyProgress) < 0.002
          ? skyTarget - skyProgress
          : (skyTarget - skyProgress) * (1 - (1 - 0.09) ** (lastFrameTime / 16.67));
      if (skyProgress > 0) {
        sky.style.visibility = "visible";
        const initialWidth = mobile ? 0.42 : 0.17;
        const initialHeight = mobile ? 0.16 : 0.2;
        const initialOffsetY = mobile ? -0.06 : -0.12;
        const panelWidth = lerp(initialWidth, 1, skyProgress);
        const panelHeight = lerp(initialHeight, 1, skyProgress);
        const offsetY = lerp(initialOffsetY, 0, skyProgress);
        const insetX = ((1 - panelWidth) / 2) * 100;
        const insetTop = ((1 - panelHeight) / 2 + offsetY) * 100;
        const insetBottom = ((1 - panelHeight) / 2 - offsetY) * 100;
        sky.style.clipPath = `inset(${insetTop}% ${insetX}% ${insetBottom}% ${insetX}% round ${lerp(14, 0, skyProgress)}px)`;
        sky.style.transform = "translate(-50%,-50%)";
        const plateScale = `scale(${lerp(1.18, 1, skyProgress)})`;
        skyPlate.style.transform = plateScale;
        skyVideo.style.transform = plateScale;
        if (!reducedMotion && !smallVideoQuery.matches) ensureVideo();
      } else {
        sky.style.visibility = "hidden";
        if (!skyVideo.paused) skyVideo.pause();
        videoAttempted = false;
      }

      if (skyProgress >= 1 && !skyShown) {
        skyShown = true;
        skyStart = time;
      }
      const skyElapsed = skyShown ? (time - skyStart) / 1000 : -1;
      skyWords.forEach((skyWord, index) => {
        const delay = index < 3 ? index * 0.12 : 0.45 + (index - 3) * 0.12;
        const reveal = easeOut(inverse(delay, delay + 0.6, skyElapsed));
        skyWord.style.opacity = String(reveal);
        skyWord.style.transform = `translateY(${(1 - reveal) * 0.3}em)`;
        skyWord.style.filter = `blur(${(1 - reveal) * 6}px)`;
      });

      const bob = Math.sin((time / 1000) * 1.6) * 6 * navScale;
      const zoom = zoomProgress * inverse(0.9, 1, skyProgress);
      const cameraScale = 1 + zoom * zoom * 28;
      const yaw = lerp(-10, 10, easeInOut(cameraProgress));
      camera.style.transformOrigin = "54% 31%";
      camera.style.transform = `translate(-50%,-50%) translateY(${bob * (1 - zoom)}px) perspective(900px) rotateY(${yaw}deg) scale(${cameraScale * lerp(0.5, 1, skyProgress)})`;
      blackout.style.opacity = String(inverse(0.45, 0.85, zoom));

      const manifestoLength = Math.max(1, manifesto.offsetHeight - height);
      const manifestoProgress = clamp(
        (scrollY - manifesto.offsetTop) / manifestoLength,
        0,
        1,
      );
      const trackWidth = track.scrollWidth;
      const trackStart = mobile ? width * 0.08 : width * 0.06;
      const trackEnd = -Math.max(0, trackWidth - width * 0.9);
      track.style.transform = `translate(${lerp(trackStart, trackEnd, manifestoProgress)}px,-50%)`;
      const manifestoEntered = scrollY > manifesto.offsetTop - height * 0.2;
      manifestoItems.forEach((item) => {
        const visible = manifestoEntered && item.getBoundingClientRect().left < width * (mobile ? 0.92 : 0.86);
        const isWord = item.dataset.manifestoItem === "word";
        const start = revealTimes.get(item);
        if (visible && start === undefined) {
          revealTimes.set(item, time + (isWord ? 0 : 120));
        }
        const revealStart = revealTimes.get(item);
        const revealTime = revealStart === undefined ? -1 : (time - revealStart) / 1000;
        if (isWord) {
          Array.from(item.children).forEach((character, index) => {
            const char = character as HTMLElement;
            const reveal = easeOut(inverse(index * 0.035, index * 0.035 + 0.5, revealTime));
            char.style.opacity = String(reveal);
            char.style.transform = `translateY(${(1 - reveal) * 0.55}em) rotate(${(1 - reveal) * 14}deg)`;
          });
        } else {
          const reveal = revealTime < 0 ? 0 : easeBack(clamp(revealTime / 0.5, 0, 1));
          const rotation = Number(item.dataset.rotation ?? 0);
          item.style.transform = `scale(${reveal}) rotate(${rotation * reveal + (1 - reveal) * -14}deg)`;
        }
      });

      scheduleFrame();
    };

    const scheduleFrame = () => {
      if (!reducedMotion && !animationFrame && storyVisible && !document.hidden) {
        animationFrame = window.requestAnimationFrame(renderFrame);
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activeSections.add(entry.target);
          else activeSections.delete(entry.target);
        });
        storyVisible = activeSections.size > 0;
        scheduleFrame();
      },
      { rootMargin: "100% 0px" },
    );
    if (!reducedMotion) {
      observer.observe(story);
      observer.observe(manifesto);
    }

    const handleResize = () => {
      setSizes();
      scheduleFrame();
    };
    const handleVisibility = () => {
      if (document.hidden && animationFrame) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      } else {
        scheduleFrame();
      }
    };
    const handleMotionPreference = () => {
      reducedMotion = reducedQuery.matches;
      setSizes();
      if (reducedMotion) {
        if (animationFrame) window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        observer.disconnect();
        activeSections.clear();
        storyVisible = false;
        resetToStatic();
        skyVideo.pause();
        skyVideo.removeAttribute("src");
        skyVideo.load();
        videoLoaded = false;
        videoAttempted = false;
      } else {
        clearAnimationStyles();
        skyProgress = 0;
        processShown = false;
        skyShown = false;
        observer.observe(story);
        observer.observe(manifesto);
        scheduleFrame();
      }
    };

    const fontReady = document.fonts?.ready.then(() => {
      setSizes();
      scheduleFrame();
    });
    skyVideo.addEventListener("playing", handleVideoPlaying);
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    reducedQuery.addEventListener("change", handleMotionPreference);
    window.addEventListener("scroll", scheduleFrame, { passive: true });
    if (!reducedMotion) scheduleFrame();

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      skyVideo.removeEventListener("playing", handleVideoPlaying);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", scheduleFrame);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedQuery.removeEventListener("change", handleMotionPreference);
      void fontReady;
      skyVideo.pause();
      skyVideo.removeAttribute("src");
      skyVideo.load();
    };
  }, []);

  return (
    <div className={styles.experience} ref={rootRef}>
      <section
        aria-label="HorseBees travel story"
        className={styles.story}
        data-story=""
        id="story"
      >
        <div aria-hidden="true" className={styles.navThemeStart} data-navbar-theme="dark" />
        <div aria-hidden="true" className={styles.navThemeEnd} data-navbar-theme="light" />
        <header className={styles.hero}>
          <h1
            aria-label={HERO_TEXT}
            className={styles.heroHeading}
            data-hero-heading
            id="hero-heading"
          >
            <span aria-hidden="true" className={styles.heroWord} data-hero-word="">
              {Array.from(HERO_TEXT).map((character, index) => (
                <span className={styles.heroCharacter} data-hero-char="" key={`${character}-${index}`}>
                  {character === " " ? "\u00a0" : character}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className={styles.pixelIcons}>
              {PIXEL_ICONS.map((rows, index) => (
                <span className={styles.pixelIcon} data-pixel-icon="" key={index}>
                  <PixelIcon rows={rows} />
                </span>
              ))}
            </span>
          </h1>
          <div
            aria-hidden="true"
            className={styles.paperPlane}
            data-plane
            style={spriteStyle(STICKER_IMAGE, 1200, SPRITE_BOXES.plane)}
          />
        </header>

        <div className={styles.stage} data-stage="">
          <div className={styles.process} data-process="" id="process">
            <h2 className={styles.processHeading}>
              <span className={`${styles.processWord} ${styles.muted}`} data-process-word="">
                From
              </span>{" "}
              <span className={styles.processWord} data-process-word="">
                first idea
              </span>{" "}
              <span className={styles.processWord} data-process-word="">
                <span
                  aria-label="a sailboat at sea"
                  className={styles.processChip}
                  role="img"
                  style={{
                    backgroundImage: `url("${imageUrl(GRID.C, 300)}")`,
                    backgroundPosition: "100% 0%",
                  }}
                />
              </span>{" "}
              <span className={`${styles.processWord} ${styles.muted}`} data-process-word="">
                to
              </span>{" "}
              <span className={styles.processWord} data-process-word="">
                arrival,
              </span>
              <br />
              <span className={styles.processWord} data-process-word="">
                every journey
              </span>{" "}
              <span className={`${styles.processWord} ${styles.muted}`} data-process-word="">
                shaped around you
              </span>
            </h2>
            <p className={styles.processCopy} data-process-copy="">
              Thoughtful holidays, flights, stays, and group travel.
            </p>
            <Link
              className={styles.processCta}
              data-process-cta=""
              href="/services"
            >
              Explore travel services
              <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>

          <div aria-hidden="true" className={styles.cards} data-cards="">
            {CARD_ART.map(([grid, cell], index) => (
              <div
                className={styles.card}
                data-card=""
                key={`${grid}-${cell}-${index}`}
                style={{
                  backgroundImage: `url("${imageUrl(GRID[grid], 900)}")`,
                  backgroundPosition: `${cell % 2 ? 100 : 0}% ${cell > 1 ? 100 : 0}%`,
                }}
              />
            ))}
          </div>

          <div aria-label="From the familiar to the faraway" className={styles.sky} data-sky="">
            <div
              aria-hidden="true"
              className={styles.skyPlate}
              data-sky-plate=""
              style={{ backgroundImage: `url("${imageUrl(SKY_IMAGE, 2400)}")` }}
            />
            <video
              aria-hidden="true"
              className={styles.skyVideo}
              data-sky-video=""
              loop
              muted
              playsInline
              preload="none"
            />
            <div
              aria-label="A cream retro camera"
              className={styles.camera}
              data-camera=""
              role="img"
              style={spriteStyle(CAMERA_IMAGE, 1400, SPRITE_BOXES.camera)}
            />
            <p className={`${styles.skyText} ${styles.skyTop}`}>
              <span className={`${styles.skyWord} ${styles.muted}`} data-sky-word="">
                From
              </span>{" "}
              <span className={`${styles.skyWord} ${styles.muted}`} data-sky-word="">
                the
              </span>{" "}
              <span className={styles.skyWord} data-sky-word="">
                familiar
              </span>
            </p>
            <p className={`${styles.skyText} ${styles.skyBottom}`}>
              <span className={`${styles.skyWord} ${styles.muted}`} data-sky-word="">
                to
              </span>{" "}
              <span className={`${styles.skyWord} ${styles.muted}`} data-sky-word="">
                the
              </span>{" "}
              <span className={styles.skyWord} data-sky-word="">
                faraway.
              </span>
            </p>
          </div>
          <div aria-hidden="true" className={styles.blackout} data-blackout="" />
        </div>
      </section>

      <NavbarThemeSection
        aria-label="HorseBees travel manifesto"
        className={styles.manifesto}
        data-manifesto=""
        id="manifesto"
        theme="light"
      >
        <div className={styles.manifestoStage}>
          <div className={styles.manifestoTrack} data-manifesto-track="">
            <div className={styles.manifestoIntro}>
              <div className={styles.manifestoRow}>
                <ManifestoWord muted text="Thoughtful" />
                <ManifestoWord text="travel" />
              </div>
              <div className={styles.manifestoRow}>
                <ManifestoWord text="made" />
                <ManifestoWord muted text="personal." />
              </div>
              <ManifestoSticker
                color="#EFCEBE"
                placement="top-left"
                rotation={-6}
                small
                text="India and beyond"
              />
              <ManifestoSticker
                color="#EBC9AE"
                placement="top-middle"
                rotation={-4}
                small
                text="thoughtful planning"
              />
              <ManifestoSticker
                color="#BAD9E6"
                placement="bottom-left"
                rotation={4}
                small
                text="holidays, flights, stays, groups"
              />
            </div>
            <ManifestoObject box="shell" rotation={-12} size={1.25} />
            <ManifestoWord muted text="The" />
            <ManifestoWord text="best" />
            <ManifestoWord text="journeys" />
            <ManifestoWord text="start" />
            <ManifestoWord muted text="with" />
            <ManifestoWord text="curiosity." />
            <div className={styles.manifestoStack}>
              <ManifestoSticker color="#DDAD95" rotation={-8} text="holidays" />
              <ManifestoSticker color="#B0AEC6" rotation={6} small text="flights, stays, and groups" />
            </div>
            <ManifestoWord text="Thoughtfully" />
            <ManifestoWord muted text="planned" />
            <ManifestoWord text="around" />
            <ManifestoWord text="you." />
            <Sparkle />
            <ManifestoObject box="pearl" rotation={0} size={0.8} />
            <ManifestoWord muted text="From" />
            <ManifestoWord text="the" />
            <ManifestoWord text="familiar" />
            <ManifestoWord muted text="to" />
            <ManifestoWord text="the" />
            <ManifestoWord text="faraway," />
            <ManifestoSticker color="#EFCEBE" rotation={-8} text="thoughtful holidays" />
            <ManifestoObject box="shell" rotation={10} size={1.05} />
            <ManifestoObject box="pearl" rotation={0} size={0.5} />
            <Sparkle />
            <ManifestoSticker color="#B0AEC6" rotation={3} text="journeys shaped around you" />
            <ManifestoWord muted text="with" />
            <ManifestoWord text="care" />
            <ManifestoWord text="in" />
            <ManifestoWord text="every" />
            <ManifestoWord text="detail." />
            <ManifestoObject box="capsule" rotation={-8} size={1.05} />
            <ManifestoWord text="A" />
            <ManifestoWord text="journey" />
            <ManifestoWord muted text="that" />
            <ManifestoWord text="feels" />
            <ManifestoWord text="entirely" />
            <ManifestoWord muted text="your" />
            <ManifestoWord text="own." />
            <span aria-hidden="true" className={styles.manifestoEndPad} />
          </div>
        </div>
      </NavbarThemeSection>
    </div>
  );
}
