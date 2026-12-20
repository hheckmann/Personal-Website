"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import balletImage from "../Ballet.jpg";
import boatingImage from "../Boating.jpg";
import breadImage from "../Bread.jpg";
import cdImage from "../CD.png";
import curtainsImage from "../Curtains.jpg";
import fishingImage from "../Fishing.jpg";
import kittyImage from "../Kitty.jpg";
import photogImage from "../Photog.jpg";
import runningImage from "../Running.jpg";
import skiImage from "../Ski.jpg";
import tinyBumbusImage from "../Tiny Bumbus.jpg";

type Project = {
  category: string;
  label: string;
  title: string;
  image?: string;
  imageAlt?: string;
  description: string;
  technologies: string[];
  links: { label: string; href: string; download?: boolean }[];
  showDetailsLink?: boolean;
};

type InterestPreview = {
  src: string | typeof fishingImage;
  alt: string;
};

const interestPreviews: Record<string, InterestPreview> = {
  "Volunteer work": { src: kittyImage, alt: "A black kitten" },
  Running: { src: runningImage, alt: "Hailey running" },
  Ballet: { src: balletImage, alt: "Ballet dancer practicing in a studio" },
  Skiing: { src: skiImage, alt: "Hailey trying on ski gear" },
  Boating: { src: boatingImage, alt: "Hailey on a boat at sunset" },
  Travel: { src: "/hailey-travel.jpg", alt: "Hailey traveling in London" },
  Baking: { src: breadImage, alt: "Homemade bread on a cutting board" },
  Animals: { src: tinyBumbusImage, alt: "A puppy being held" },
  Fishing: { src: fishingImage, alt: "Hailey holding a fish while fishing" },
  Photography: { src: photogImage, alt: "Hailey taking a photograph" },
};

const projects: Project[] = [
  {
    category: "systems",
    label: "Systems",
    title: "MPPT Solar Charging Circuit",
    image: "/mppt-circuit.png",
    imageAlt: "MPPT solar charging circuit schematic",
    description: [
      "This circuit is a Maximum Point Power Tracking circuit. The main function of this circuit is to charge the 4 Samsung 35e 18650 batteries that are in a 2S-2P configuration(2 in series, 2 in parallel) with the 4 XTE-SF solar cells, which are all in series, without blowing them up. However, the reason for using an MPPT circuit over the alternatives is that it is much more efficient than other options.",
      "The fundamental reason why this is true is that the MPPT circuit tracks the output of the solar panels, compares it to the battery voltage and decides what the best output is for charging the battery. It then converts the DC charge from the original solar panel output to AC and then back to DC to get the voltage necessary for the battery. By continuously finding the best result for the battery, this circuit eliminates a lot of wasted energy.",
      "For this project I chose Texas Intruments' BQ24650RVAR because this IC has built in functionality specifically for MPPT circuits(which saves me a ton of time) and can handle the range of voltages that the solar panels have. I want to point out that I know I used 2 different types of ground. This is because the data sheet specified them as different. Moving on, the negative coefficient thermistor I used is the 103AT-2 because it was recommended in the data sheet of the IC. The thermistor is an important part of the circuit because the resistance of it is translated into temperature by the IC to make sure the circuit doesn't overheat(as the temperature increases, the resistance decreases).",
      "The LEDS connected to the STAT1 and STAT2 pins light up when charging is in progress and charging is complete, respectively. The capacitors around the circuit are used to help stabilize the voltage/reduce noise, and the resistors are either used for sensing or to lower the voltage for the other components. The MPPSET pin is used to set the max power point voltage for the solar panels. The IC compares the solar input voltage to this pin to make sure the solar cells are operating at max power. Wire 1 of the transistor connected to the MPPSET is connected to the chip enable function and is 'true' when the CE is off as indicated by the data sheet.",
      "Speaking of the transistors, the MOSFET transistors I chose are the N-channel MOSFET IRLZ44NPbF because of their gate drive which the IC has to control directly. Plus, they can handle the stress of the circuit(max of 40V). The inductor value I chose was recommended on the data sheet as 10µH so that's what I went with as a start for 1ish Amps. I would have put in the schematic that my choice of inductor was the Würth Elektronik 744311010, but I couldn't find it on Altium and the inductor really just needed to be rated for roughly 2 Amps, so I used the generic one.",
      "Finally, it's important to acknowledge that the EP or exposed pad under the IC, also known as the thermal pad, should always be soldered to the PCB board and have the vias on the thermal pad plane star-connecting to GND and ground plane for high-current power converter as recommended in the data sheet.",
    ].join(" "),
    technologies: ["Solar MPPT", "BQ24650RVAR", "Altium"],
    links: [
      {
        label: "Download schematic (.SchDoc)",
        href: "/mppt-circuit.SchDoc",
        download: true,
      },
    ],
  },
  {
    category: "systems",
    label: "Systems",
    title: "Azure MCP Server for Coca-Cola Bottlers",
    image: "/CONA.jpg",
    imageAlt: "Coca-Cola bottler Azure MCP project",
    description:
      "Deployed Model Context Protocol (MCP) server for Coca-Cola bottlers on Azure with 80+ tools enabling Capgemini produced natural-language models to execute the 80+ critical system tests every morning. Ensured strict security standards and access verification.",
    technologies: ["Azure", "MCP", "AI", "Automated Testing"],
    links: [],
  },
  {
    category: "systems",
    label: "Systems",
    title: "Biometric Measuring Device",
    image: "/biometric-measuring-device.jpg",
    imageAlt: "Handcuffs arranged on a table beside an open equipment case",
    description:
      "Managed 7 employees to develop the V2 of a biometric measurement device for a client. Integrated onboard processing, and bluetooth conection with custom application made in Flutter. Designing modular mechanical housing for 9 industry-standard devices under government and legally filed patent level requirements specifications. Required custom PCB design and materials sourcing.",
    technologies: ["Management", "PCB", "Flutter", "Prototyping"],
    showDetailsLink: false,
    links: [
      {
        label: "View Project",
        href: "https://www.prevailtactical.com/pages/oath",
      },
    ],
  },
  {
    category: "systems",
    label: "Systems",
    title: "Enterprise Agentic AI Framework Research",
    image: "/capgemini-image.jpg",
    imageAlt: "Capgemini agentic AI framework research",
    description:
      "Researched Capgemini’s internally produced agentic AI Framework vs. open-source AI Frameworks to identify key recommendations and market gaps for Enterprise Architect team to incorporate for future updates. Presented findings to 100 industry professionals and provided documentation on results.",
    technologies: ["Agentic AI", "Framework Research", "Enterprise Architecture"],
    links: [],
  },
  {
    category: "systems",
    label: "Systems",
    title: "2U CubeSat Solar Power System",
    image: "/bad-solder.jpg",
    imageAlt: "Damaged circuit board salvaged through soldering and desoldering",
    description:
      "Tested and assembled a solar power system on a 2U CubeSat, saving $13,000+ by expertly soldering and desoldering damaged PCBs (shown to the left) to salvage custom hardware. Analyzed component performance data to maximize satellite power efficiency within given mission constraints.",
    technologies: ["CubeSat", "Solar Power", "PCB Rework", "Power Efficiency"],
    links: [],
  },
  {
    category: "systems",
    label: "Web Development",
    title: "CREATE Labs Website",
    description:
      "Designed CREATE Labs website using Ghost templates. Hosted on research lab server. Code injection customization on every page in HTML, CSS, and JavaScript. A big challenge was the rigidity of Ghost. Very limited by the template so I had to learn Handlebars language to rework it. Lead the website team during my remaining time with the research lab.",
    technologies: ["Ghost", "Handlebars", "HTML", "CSS", "JavaScript"],
    links: [{ label: "View website", href: "https://create.uga.edu/" }],
  },
];

const projectTags = Array.from(
  new Set(projects.flatMap((project) => project.technologies)),
);

type Theme = "dark" | "light";

type WelcomePhase =
  | "waiting"
  | "greeting"
  | "mission"
  | "about-summary"
  | "interest-tips"
  | "experience-choice"
  | "project-thanks"
  | "resume-intro"
  | "resume-choice"
  | "visit-thanks"
  | "contact-info"
  | "farewell";

type NameIntro = {
  heroOriginX: number;
  heroOriginY: number;
  heroOffsetX: number;
  heroOffsetY: number;
  offsetX: number;
  offsetY: number;
  scale: number;
  fontSize: string;
  lineHeight: string;
  fontFamily: string;
  fontWeight: string;
  letterSpacing: string;
  fontWidthScales: number[];
  fontAlignOffsets: number[];
  fontVariants: IntroFontVariant[];
};

type IntroFontVariant = "normal" | "italic-title" | "uppercase";

const introFontFamilies = [
  "Syne",
  "Instrument Serif",
  "Unbounded",
  "Bodoni Moda",
  "Space Grotesk",
  "Cormorant Garamond",
  "Bricolage Grotesque",
  "JetBrains Mono",
  "Cinzel",
  "Archivo Black",
  "Fraunces",
  "Major Mono Display",
  "Oswald",
  "DM Serif Display",
  "Plus Jakarta Sans",
  "Playfair Display",
];

const contactItems = [
  { label: "Name", value: "Hailey Heckmann" },
  { label: "Phone", value: "(678) 709-5654", href: "tel:+16787095654" },
  {
    label: "Email",
    value: "haileyjheckmann@gmail.com",
    href: "mailto:haileyjheckmann@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "hailey-heckmann",
    href: "https://www.linkedin.com/in/hailey-heckmann/",
  },
  {
    label: "GitHub",
    value: "hheckmann",
    href: "https://github.com/hheckmann",
  },
  {
    label: "LeetCode",
    value: "haileyheckmann",
    href: "https://leetcode.com/u/haileyheckmann/",
  },
] as const;

const recoilTag = (
  event: ReactPointerEvent<HTMLLIElement>,
  recoilDistance = 5,
) => {
  if (event.pointerType === "touch") {
    return;
  }

  const bounds = event.currentTarget.getBoundingClientRect();
  let x = bounds.left + bounds.width / 2 - event.clientX;
  let y = bounds.top + bounds.height / 2 - event.clientY;
  const distance = Math.hypot(x, y) || 1;

  if (Math.hypot(x, y) === 0) {
    x = 0;
    y = -1;
  }

  event.currentTarget.style.setProperty(
    "--tag-recoil-x",
    `${(x / distance) * recoilDistance}px`,
  );
  event.currentTarget.style.setProperty(
    "--tag-recoil-y",
    `${(y / distance) * recoilDistance}px`,
  );
  event.currentTarget.style.setProperty(
    "--tag-recoil-back-x",
    `${(x / distance) * -1}px`,
  );
  event.currentTarget.style.setProperty(
    "--tag-recoil-back-y",
    `${(y / distance) * -1}px`,
  );
  event.currentTarget.style.setProperty(
    "--tag-recoil-settle-x",
    `${(x / distance) * 0.5}px`,
  );
  event.currentTarget.style.setProperty(
    "--tag-recoil-settle-y",
    `${(y / distance) * 0.5}px`,
  );
  event.currentTarget.classList.remove("tag-recoiling");
  void event.currentTarget.offsetWidth;
  event.currentTarget.classList.add("tag-recoiling");
};

const tiltCd = (event: ReactPointerEvent<HTMLButtonElement>) => {
  if (event.pointerType === "touch") {
    return;
  }

  const bounds = event.currentTarget.getBoundingClientRect();
  const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
  const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
  const tiltLimit = 12;

  event.currentTarget.style.setProperty(
    "--cd-tilt-x",
    `${-vertical * tiltLimit}deg`,
  );
  event.currentTarget.style.setProperty(
    "--cd-tilt-y",
    `${horizontal * tiltLimit}deg`,
  );
};

const resetCdTilt = (event: ReactPointerEvent<HTMLButtonElement>) => {
  event.currentTarget.style.removeProperty("--cd-tilt-x");
  event.currentTarget.style.removeProperty("--cd-tilt-y");
};

const resetTagRecoil = (element: HTMLLIElement) => {
  element.classList.remove("tag-recoiling");
  element.style.removeProperty("--tag-recoil-x");
  element.style.removeProperty("--tag-recoil-y");
  element.style.removeProperty("--tag-recoil-back-x");
  element.style.removeProperty("--tag-recoil-back-y");
  element.style.removeProperty("--tag-recoil-settle-x");
  element.style.removeProperty("--tag-recoil-settle-y");
};

type NameIntroStyle = CSSProperties & {
  "--hero-x": string;
  "--hero-y": string;
  "--intro-site-font": string;
  "--intro-font-width-scale": number;
  "--intro-x": string;
  "--intro-y": string;
  "--intro-scale": number;
  [property: `--intro-width-${number}`]: number;
  [property: `--intro-font-style-${number}`]: "normal" | "italic";
  [property: `--intro-text-transform-${number}`]: "none" | "uppercase";
};

type HeroLayoutStyle = CSSProperties & {
  "--hero-origin-x": string;
  "--hero-origin-y": string;
  "--hero-x": string;
  "--hero-y": string;
  "--intro-scale": number;
  [property: `--hero-align-${number}`]: string;
};

type FilmDiscFlight = {
  discIndex: number;
  offsetX: string;
  offsetY: string;
  scale: string;
  left: string;
  top: string;
};

type PendingFilmDiscFlight = {
  discIndex: number;
  sourceX: number;
  sourceY: number;
  sourceWidth: number;
};

type FilmDiscFlightStyle = CSSProperties & {
  "--cd-flight-x": string;
  "--cd-flight-y": string;
  "--cd-flight-scale": string;
  left: string;
  top: string;
};

export default function Home() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [carouselPosition, setCarouselPosition] = useState(1);
  const [selectedProjectTag, setSelectedProjectTag] = useState<string | null>(
    null,
  );
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [isCarouselTransitioning, setIsCarouselTransitioning] = useState(false);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(
    null,
  );
  const [theme, setTheme] = useState<Theme>("dark");
  const [nameIntro, setNameIntro] = useState<NameIntro | null>(null);
  const [isIntroPending, setIsIntroPending] = useState(true);
  const [welcomePhase, setWelcomePhase] = useState<WelcomePhase>("waiting");
  const [bumbusPlayStep, setBumbusPlayStep] = useState(0);
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null);
  const [isResumeEnlarged, setIsResumeEnlarged] = useState(false);
  const [resumeZoom, setResumeZoom] = useState(1);
  const [hoveredInterestImage, setHoveredInterestImage] =
    useState<InterestPreview | null>(null);
  const [isFilmSceneOpen, setIsFilmSceneOpen] = useState(false);
  const [isFilmPlayerVisible, setIsFilmPlayerVisible] = useState(false);
  const [insertedFilmDisc, setInsertedFilmDisc] = useState<number | null>(null);
  const [pendingFilmDiscFlight, setPendingFilmDiscFlight] =
    useState<PendingFilmDiscFlight | null>(null);
  const [filmDiscFlight, setFilmDiscFlight] = useState<FilmDiscFlight | null>(
    null,
  );
  const [copiedContactItem, setCopiedContactItem] = useState<string | null>(
    null,
  );
  const [contactCopyError, setContactCopyError] = useState<string | null>(null);
  const isGuideFloating =
    welcomePhase !== "waiting" &&
    welcomePhase !== "greeting" &&
    welcomePhase !== "mission";
  const isGuidedTourActive = isGuideFloating && welcomePhase !== "farewell";
  const shouldPauseProjectAutoplay =
    isGuidedTourActive || selectedProjectIndex !== null;
  const resumeDialogRef = useRef<HTMLDialogElement>(null);
  const projectDialogRef = useRef<HTMLDialogElement>(null);
  const filmSceneDialogRef = useRef<HTMLDialogElement>(null);
  const filmDvdSlotRef = useRef<HTMLDivElement>(null);
  const filmSceneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const contactCopyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const nameTitleRef = useRef<HTMLHeadingElement>(null);
  const dragStartRef = useRef<{
    pointerId: number;
    startX: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const carouselTransitionRef = useRef(false);

  const clearFilmSceneTimer = () => {
    if (filmSceneTimerRef.current !== null) {
      clearTimeout(filmSceneTimerRef.current);
      filmSceneTimerRef.current = null;
    }
  };

  const clearContactCopyTimer = () => {
    if (contactCopyTimerRef.current !== null) {
      clearTimeout(contactCopyTimerRef.current);
      contactCopyTimerRef.current = null;
    }
  };

  const selectFilmDisc = (
    event: ReactMouseEvent<HTMLButtonElement>,
    discIndex: number,
  ) => {
    const discBounds = event.currentTarget.getBoundingClientRect();
    setPendingFilmDiscFlight({
      discIndex,
      sourceX: discBounds.left + discBounds.width / 2,
      sourceY: discBounds.top + discBounds.height / 2,
      sourceWidth: discBounds.width,
    });
    setIsFilmPlayerVisible(true);
  };

  const finishFilmDiscFlight = (discIndex: number) => {
    setInsertedFilmDisc(discIndex);
    setFilmDiscFlight(null);
    setPendingFilmDiscFlight(null);
  };

  const ejectFilmDisc = () => {
    setInsertedFilmDisc(null);
    setFilmDiscFlight(null);
    setPendingFilmDiscFlight(null);
    setIsFilmPlayerVisible(false);
  };

  useEffect(
    () => () => {
      clearFilmSceneTimer();
      clearContactCopyTimer();
    },
    [],
  );

  useEffect(() => {
    const dialog = filmSceneDialogRef.current;
    if (!dialog) {
      return;
    }

    if (isFilmSceneOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isFilmSceneOpen && dialog.open) {
      dialog.close();
    }
  }, [isFilmSceneOpen]);

  useEffect(() => {
    if (!isFilmPlayerVisible || pendingFilmDiscFlight === null) {
      return;
    }

    const frame = requestAnimationFrame(() => {
      const slot = filmDvdSlotRef.current;
      if (!slot) {
        console.error("Unable to insert CD: DVD slot is unavailable.");
        setPendingFilmDiscFlight(null);
        setIsFilmPlayerVisible(false);
        return;
      }

      const slotBounds = slot.getBoundingClientRect();
      const slotCenterX = slotBounds.left + slotBounds.width / 2;
      const slotCenterY = slotBounds.top + slotBounds.height / 2;

      setFilmDiscFlight({
        discIndex: pendingFilmDiscFlight.discIndex,
        offsetX: `${pendingFilmDiscFlight.sourceX - slotCenterX}px`,
        offsetY: `${pendingFilmDiscFlight.sourceY - slotCenterY}px`,
        scale: `${pendingFilmDiscFlight.sourceWidth / 48}`,
        left: `${slotCenterX}px`,
        top: `${slotCenterY}px`,
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [isFilmPlayerVisible, pendingFilmDiscFlight]);

  const copyContactItem = async (label: string, value: string) => {
    clearContactCopyTimer();
    setContactCopyError(null);
    setCopiedContactItem(null);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedContactItem(label);
      contactCopyTimerRef.current = setTimeout(() => {
        contactCopyTimerRef.current = null;
        setCopiedContactItem(null);
      }, 2000);
    } catch (error) {
      console.error(`Unable to copy ${label} to clipboard`, error);
      setContactCopyError(`Could not copy ${label}. Please copy it manually.`);
    }
  };

  const finishNameIntro = () => {
    setNameIntro(null);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const title = nameTitleRef.current;
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const restoreScrollRestoration = () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };

    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
    const previousScrollBehavior =
      document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = previousScrollBehavior;

    if (motionPreference.matches || !title) {
      restoreScrollRestoration();
      setIsIntroPending(false);
      return;
    }

    let cancelled = false;
    const initialStyle = window.getComputedStyle(title);
    const specialFontIndices = new Set([2, 8, 11]);
    const fontVariants = introFontFamilies.map<IntroFontVariant>((_, index) =>
      specialFontIndices.has(index)
        ? Math.random() < 0.5
          ? "italic-title"
          : "uppercase"
        : "normal",
    );
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        restoreScrollRestoration();
        setNameIntro(null);
        setIsIntroPending(false);
      }
    };

    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    void Promise.all(
      introFontFamilies.map((family, index) => {
        const variant = fontVariants[index];
        const fontStyle = variant === "italic-title" ? "italic" : "normal";
        const fontText =
          variant === "uppercase"
            ? title.textContent?.toUpperCase() ?? ""
            : title.textContent ?? "";
        return document.fonts.load(
          `${fontStyle} ${initialStyle.fontWeight} ${initialStyle.fontSize} "${family}"`,
          fontText,
        );
      }),
    ).then(async () => {
      if (cancelled) {
        return;
      }
      await new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => resolve());
        });
      });
      if (cancelled) {
        return;
      }
      const previousScrollBehavior =
        document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
      restoreScrollRestoration();
      if (motionPreference.matches || !title.isConnected) {
        setIsIntroPending(false);
        return;
      }

      const bounds = title.getBoundingClientRect();
      const hero = title.closest(".hero");
      if (!hero) {
        setIsIntroPending(false);
        return;
      }
      const heroBounds = hero.getBoundingClientRect();
      const titleTextRange = document.createRange();
      titleTextRange.selectNodeContents(title);
      const titleTextBounds = titleTextRange.getBoundingClientRect();
      const titleStyle = window.getComputedStyle(title);
      const lineHeight =
        Number.parseFloat(titleStyle.lineHeight) || bounds.height;
      const measureTextWidth = (
        fontFamily: string,
        variant: IntroFontVariant,
      ) => {
        const measurement = document.createElement("span");
        measurement.textContent =
          variant === "uppercase"
            ? title.textContent?.toUpperCase() ?? ""
            : title.textContent ?? "";
        Object.assign(measurement.style, {
          position: "fixed",
          top: "-10000px",
          left: "0",
          display: "block",
          width: "max-content",
          margin: "0",
          padding: "0",
          whiteSpace: "nowrap",
          fontFamily,
          fontSize: titleStyle.fontSize,
          fontWeight: titleStyle.fontWeight,
          lineHeight: titleStyle.lineHeight,
          letterSpacing: titleStyle.letterSpacing,
          fontStyle: variant === "italic-title" ? "italic" : "normal",
        });
        document.body.append(measurement);
        const range = document.createRange();
        range.selectNodeContents(measurement);
        const width = range.getBoundingClientRect().width;
        measurement.remove();
        return width;
      };
      const fontWidths = introFontFamilies.map((family, index) =>
        measureTextWidth(`"${family}"`, fontVariants[index]),
      );
      const fontWidthScales = fontWidths.map(
        (width) => titleTextBounds.width / Math.max(width, 1),
      );
      const fontAlignOffsets = fontWidths.map((width, index) =>
        (titleTextBounds.width - width * fontWidthScales[index]) / 2,
      );

      const scale = Math.min(
        (document.documentElement.clientWidth * 0.9) / titleTextBounds.width,
        (document.documentElement.clientHeight * 0.7) / lineHeight,
      );
      const viewportCenterX = document.documentElement.clientWidth / 2;
      const viewportCenterY = document.documentElement.clientHeight / 2;
      const titleCenterX = titleTextBounds.left + titleTextBounds.width / 2;
      const titleCenterY = titleTextBounds.top + titleTextBounds.height / 2;
      setNameIntro({
        heroOriginX: titleCenterX - heroBounds.left,
        heroOriginY: titleCenterY - heroBounds.top,
        heroOffsetX: viewportCenterX - titleCenterX,
        heroOffsetY: viewportCenterY - titleCenterY,
        offsetX: titleCenterX - viewportCenterX,
        offsetY: titleCenterY - viewportCenterY,
        scale,
        fontSize: titleStyle.fontSize,
        lineHeight: titleStyle.lineHeight,
        fontFamily: titleStyle.fontFamily,
        fontWeight: titleStyle.fontWeight,
        letterSpacing: titleStyle.letterSpacing,
        fontWidthScales,
        fontAlignOffsets,
        fontVariants,
      });
      setIsIntroPending(false);
    }).catch((error: unknown) => {
      console.error("Unable to load intro fonts", error);
      restoreScrollRestoration();
      setIsIntroPending(false);
    });

    return () => {
      cancelled = true;
      restoreScrollRestoration();
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
    };
  }, []);

  useEffect(() => {
    if (isIntroPending || nameIntro !== null) {
      return;
    }

    if (welcomePhase !== "waiting") {
      return;
    }

    const timerId = window.setTimeout(() => setWelcomePhase("greeting"), 2200);
    return () => window.clearTimeout(timerId);
  }, [isIntroPending, nameIntro, welcomePhase]);

  useEffect(() => {
    if (bumbusPlayStep === 0) {
      return;
    }

    const timerId = window.setTimeout(
      () => setBumbusPlayStep((step) => (step === 4 ? 0 : step + 1)),
      250,
    );
    return () => window.clearTimeout(timerId);
  }, [bumbusPlayStep]);

  useEffect(() => {
    const dialog = resumeDialogRef.current;
    if (isResumeEnlarged && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!isResumeEnlarged && dialog?.open) {
      dialog.close();
    }
  }, [isResumeEnlarged]);

  const selectedProject =
    selectedProjectIndex === null ? null : projects[selectedProjectIndex];
  const visibleProjectIndices = useMemo(
    () =>
      projects.reduce<number[]>((indices, project, index) => {
        if (
          selectedProjectTag === null ||
          project.technologies.includes(selectedProjectTag)
        ) {
          indices.push(index);
        }
        return indices;
      }, []),
    [selectedProjectTag],
  );
  const visibleProjectSlides =
    visibleProjectIndices.length > 0
      ? [
          visibleProjectIndices[visibleProjectIndices.length - 1],
          ...visibleProjectIndices,
          visibleProjectIndices[0],
        ]
      : [];
  const fontWidthStyle: Record<`--intro-width-${number}`, number> | undefined =
    nameIntro?.fontWidthScales.reduce<
      Record<`--intro-width-${number}`, number>
    >((styles, widthScale, index) => {
      styles[`--intro-width-${index}`] = widthScale;
      return styles;
    }, {});
  const fontVariantStyle:
    | Pick<
        NameIntroStyle,
        | `--intro-font-style-${number}`
        | `--intro-text-transform-${number}`
      >
    | undefined = nameIntro?.fontVariants.reduce<
    Pick<
      NameIntroStyle,
      | `--intro-font-style-${number}`
      | `--intro-text-transform-${number}`
    >
  >((styles, variant, index) => {
    if (variant !== "normal") {
      styles[`--intro-font-style-${index}`] =
        variant === "italic-title" ? "italic" : "normal";
      styles[`--intro-text-transform-${index}`] =
        variant === "uppercase" ? "uppercase" : "none";
    }
    return styles;
  }, {});
  const fontAlignStyle: Record<`--hero-align-${number}`, string> | undefined =
    nameIntro?.fontAlignOffsets.reduce<
      Record<`--hero-align-${number}`, string>
    >((styles, offset, index) => {
      styles[`--hero-align-${index}`] = `${offset}px`;
      return styles;
    }, {});
  const nameIntroStyle: NameIntroStyle | undefined = nameIntro
    ? {
        ...fontWidthStyle,
        ...fontVariantStyle,
        "--hero-x": `${nameIntro.heroOffsetX}px`,
        "--hero-y": `${nameIntro.heroOffsetY}px`,
        "--intro-site-font": nameIntro.fontFamily,
        "--intro-font-width-scale": 1,
        "--intro-x": `${nameIntro.offsetX}px`,
        "--intro-y": `${nameIntro.offsetY}px`,
        "--intro-scale": nameIntro.scale,
        fontSize: nameIntro.fontSize,
        lineHeight: nameIntro.lineHeight,
        fontFamily: nameIntro.fontFamily,
        fontWeight: nameIntro.fontWeight,
        letterSpacing: nameIntro.letterSpacing,
      }
    : undefined;
  const heroLayoutStyle: HeroLayoutStyle | undefined = nameIntro
    ? {
        ...fontAlignStyle,
        "--hero-origin-x": `${nameIntro.heroOriginX}px`,
        "--hero-origin-y": `${nameIntro.heroOriginY}px`,
        "--hero-x": `${nameIntro.heroOffsetX}px`,
        "--hero-y": `${nameIntro.heroOffsetY}px`,
        "--intro-scale": nameIntro.scale,
      }
    : undefined;

  const changeResumeZoom = (amount: number) => {
    setResumeZoom((zoom) => Math.min(3, Math.max(1, zoom + amount)));
  };

  const openProject = (index: number) => {
    setSelectedProjectIndex(index);
    projectDialogRef.current?.showModal();
  };

  const closeProject = () => {
    projectDialogRef.current?.close();
    setSelectedProjectIndex(null);
  };

  const changeProject = useCallback(
    (direction: -1 | 1) => {
      if (carouselTransitionRef.current || visibleProjectIndices.length < 2) {
        return;
      }

      const activeVisibleIndex =
        visibleProjectIndices.indexOf(activeProjectIndex);
      const nextVisibleIndex =
        (activeVisibleIndex + direction + visibleProjectIndices.length) %
        visibleProjectIndices.length;
      carouselTransitionRef.current = true;
      setIsCarouselTransitioning(true);
      setActiveProjectIndex(visibleProjectIndices[nextVisibleIndex]);
      setCarouselPosition((position) => position + direction);
    },
    [activeProjectIndex, visibleProjectIndices],
  );

  const finishCarouselTransition = () => {
    setIsCarouselTransitioning(false);
    carouselTransitionRef.current = false;
    setCarouselPosition((position) => {
      if (position === 0) {
        return visibleProjectIndices.length;
      }
      if (position === visibleProjectIndices.length + 1) {
        return 1;
      }
      return position;
    });
  };

  const startProjectDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      carouselTransitionRef.current ||
      !event.isPrimary ||
      (event.pointerType === "mouse" && event.button !== 0) ||
      (event.target instanceof Element &&
        event.target.closest("a, button:not(.project-preview)"))
    ) {
      return;
    }

    dragStartRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveProjectDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const offset = event.clientX - drag.startX;
    if (Math.abs(offset) > 6) {
      drag.moved = true;
      setIsDragging(true);
      setDragOffset(offset);
    }
  };

  const finishProjectDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const offset = event.clientX - drag.startX;
    const direction =
      drag.moved && Math.abs(offset) > 50
        ? offset < 0
          ? 1
          : -1
        : null;
    suppressClickRef.current = drag.moved;
    dragStartRef.current = null;
    setDragOffset(0);
    setIsDragging(false);
    if (direction !== null) {
      changeProject(direction);
    }
  };

  const cancelProjectDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current?.pointerId !== event.pointerId) {
      return;
    }

    dragStartRef.current = null;
    setDragOffset(0);
    setIsDragging(false);
    setIsCarouselTransitioning(false);
    carouselTransitionRef.current = false;
  };

  useEffect(() => {
    if (
      shouldPauseProjectAutoplay ||
      isPointerDown ||
      isDragging ||
      isCarouselTransitioning
    ) {
      return;
    }

    const timeoutId = window.setTimeout(() => changeProject(1), 5000);
    return () => window.clearTimeout(timeoutId);
  }, [
    activeProjectIndex,
    isPointerDown,
    isDragging,
    isCarouselTransitioning,
    shouldPauseProjectAutoplay,
    selectedProjectTag,
    changeProject,
  ]);

  const closeResumeDialog = () => {
    resumeDialogRef.current?.close();
    setIsResumeEnlarged(false);
  };

  const scrollToTourSection = (
    sectionId: "projects" | "resume" | "contact",
  ) => {
    const section = document.getElementById(sectionId);
    if (!section) {
      console.error(`Unable to find the #${sectionId} section for Scooby's tour.`);
      return;
    }

    section.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  const advanceWelcome = () => {
    switch (welcomePhase) {
      case "greeting":
        setWelcomePhase("mission");
        break;
      case "mission":
        setWelcomePhase("about-summary");
        break;
      case "about-summary":
        setWelcomePhase("interest-tips");
        break;
      case "interest-tips":
        setWelcomePhase("experience-choice");
        scrollToTourSection("projects");
        break;
      case "project-thanks":
        setWelcomePhase("resume-intro");
        scrollToTourSection("resume");
        break;
      case "resume-intro":
        setWelcomePhase("resume-choice");
        break;
      case "visit-thanks":
        setWelcomePhase("contact-info");
        scrollToTourSection("contact");
        break;
      case "contact-info":
        setWelcomePhase("farewell");
        break;
      default:
        break;
    }
  };

  const selectTourTag = (tag: string | null) => {
    const matchingProjectIndex = projects.findIndex(
      (project) => tag === null || project.technologies.includes(tag),
    );
    if (matchingProjectIndex === -1) {
      console.error(`Scooby's tour has no project tagged "${tag}".`);
      return;
    }

    carouselTransitionRef.current = false;
    setIsCarouselTransitioning(false);
    setSelectedProjectTag(tag);
    setActiveProjectIndex(matchingProjectIndex);
    setCarouselPosition(1);
    setDragOffset(0);
    setWelcomePhase("project-thanks");
  };

  const isWelcomeVisible = !isIntroPending && nameIntro === null;
  const dialogueMessages: Partial<Record<WelcomePhase, string>> = {
    greeting: "Hello Traveler! My name is Scooby...",
    mission: "My job is to show you around hehe...",
    "about-summary":
      "This area summarizes Hailey's work focus and hobbies...",
    "interest-tips": "Hover or click on the interests...",
    "experience-choice": "What experience are you looking for...",
    "project-thanks": "Great! I think you will find that here!...",
    "resume-intro": "This is Hailey's Resume...",
    "resume-choice": "Would you like a copy?...",
    "visit-thanks": "Well Traveler... Thank you for coming around...",
    "contact-info":
      "If you want to contact Hailey, here's all her information...",
    farewell: "Stay safe and stay sane Traveler...",
  };
  const dialogueMessage = dialogueMessages[welcomePhase];
  const guideDog = (
    <button
      type="button"
      className="hero-guide-dog"
      aria-label="Make Bumbus play"
      onClick={() =>
        setBumbusPlayStep((step) => (step === 0 ? 1 : step))
      }
    >
      {[
        { src: "bumbus-sit.png", visible: bumbusPlayStep === 0 },
        {
          src: "bumbus-play.png",
          visible: bumbusPlayStep === 1 || bumbusPlayStep === 3,
        },
        {
          src: "bumbus-play-2.png",
          visible: bumbusPlayStep === 2 || bumbusPlayStep === 4,
        },
      ].map(({ src, visible }) => (
        <Image
          key={src}
          src={`/${src}`}
          alt=""
          aria-hidden="true"
          fill
          sizes="220px"
          className={`hero-guide-dog-pose${visible ? " is-visible" : ""}`}
        />
      ))}
    </button>
  );
  const guideDialogue = dialogueMessage ? (
    welcomePhase === "experience-choice" ||
    welcomePhase === "resume-choice" ? (
      <div
        className={`hero-guide-dialogue${welcomePhase === "experience-choice" ? " hero-guide-dialogue--tag-options" : ""}`}
        role="status"
        aria-live="polite"
      >
        <p>{dialogueMessage}</p>
        <div
          className={`hero-guide-options${welcomePhase === "experience-choice" ? " hero-guide-options--tags" : ""}`}
        >
          {welcomePhase === "experience-choice" ? (
            <>
              {[null, ...projectTags].map((tag) => {
                const size =
                  tag === null || tag.length > 14
                    ? "large"
                    : tag.length < 7
                      ? "small"
                      : "medium";
                return (
                  <button
                    type="button"
                    className={`hero-guide-option project-tag-bubble project-tag-bubble--${size}`}
                    key={tag ?? "all"}
                    onClick={() => selectTourTag(tag)}
                  >
                    {tag ?? "All"}
                  </button>
                );
              })}
            </>
          ) : (
            <>
              <a
                className="hero-guide-option"
                href="/Hailey-Heckmann-2026-Resume.pdf"
                download="Hailey-Heckmann-2026-Resume.pdf"
                onClick={() => setWelcomePhase("visit-thanks")}
              >
                Download
              </a>
              <button
                type="button"
                className="hero-guide-option"
                onClick={() => setWelcomePhase("visit-thanks")}
              >
                Not now
              </button>
            </>
          )}
        </div>
      </div>
    ) : welcomePhase === "farewell" ? (
      <div
        className="hero-guide-dialogue"
        role="status"
        aria-live="polite"
      >
        <p>{dialogueMessage}</p>
      </div>
    ) : (
      <button
        type="button"
        className="hero-guide-dialogue"
        aria-label="Continue Scooby's dialogue"
        aria-live="polite"
        onClick={advanceWelcome}
      >
        <p>{dialogueMessage}</p>
        {welcomePhase === "greeting" && (
          <small className="hero-guide-dialogue-hint">Click me</small>
        )}
      </button>
    )
  ) : null;

  return (
    <div
      className={`page-shell${nameIntro ? " intro-active" : isIntroPending ? " intro-pending" : ""}`}
      inert={nameIntro !== null}
    >
      {isWelcomeVisible && isGuideFloating && (
        <aside
          className="tour-guide-overlay"
          aria-label="Scooby's guided tour"
        >
          {guideDog}
          {guideDialogue}
        </aside>
      )}
      <header className="navbar page-reveal page-reveal-bottom page-reveal-delayed">
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section
          id="about"
          className={`hero section${nameIntro ? " hero-layout-reveal" : ""}`}
          style={heroLayoutStyle}
        >
          <div className="hero-content">
            <div className="hero-image hero-image-stack hero-mobile-image">
              <Image
                src="/hailey-image.jpg"
                alt={hoveredInterestImage ? "" : "Hailey at the beach"}
                aria-hidden={Boolean(hoveredInterestImage)}
                width={2160}
                height={3240}
                className={`hero-image-layer${hoveredInterestImage ? "" : " active"}`}
              />
              <Image
                src={hoveredInterestImage?.src ?? "/hailey-travel.jpg"}
                alt={hoveredInterestImage?.alt ?? ""}
                aria-hidden={!hoveredInterestImage}
                width={2160}
                height={2880}
                className={`hero-image-layer${hoveredInterestImage ? " active" : ""}`}
              />
            </div>
            <div className="hero-intro">
              <div className="hero-name">
                <p className="tagline">Hello, I&apos;m</p>
                <div className="hero-name-row">
                  <h1
                    ref={nameTitleRef}
                    className={`hero-title${nameIntro ? " hero-title-hidden" : ""}`}
                  >
                    Hailey
                  </h1>
                </div>
              </div>
              <h2 className="hero-subtitle">a Software Engineer</h2>
            </div>
            <p className="hero-desc">
              Building high-performance software, low-level firmware, AI
              workflows and FPGA design. Focused on clean architecture and
              efficient systems.
            </p>
            <div className="hero-interests">
              <h3 className="interests-title">Interests</h3>
              <ul className="tag-list">
                {[
                  "Volunteer work",
                  "Running",
                  "Ballet",
                  "Tennis",
                  "Skiing",
                  "Boating",
                  "Travel",
                  "Photography",
                  "Film",
                  "Baking",
                  "Animals",
                ].map((interest) => (
                  <li
                    key={interest}
                    className={`interest-tag${selectedInterest === interest ? " is-selected" : ""}`}
                    onPointerEnter={(event) => {
                      recoilTag(event, 6);
                      clearFilmSceneTimer();
                      if (interest === "Film" && event.pointerType !== "touch") {
                        filmSceneTimerRef.current = setTimeout(() => {
                          filmSceneTimerRef.current = null;
                          setHoveredInterestImage(null);
                          setIsFilmSceneOpen(true);
                        }, 5000);
                      }
                      setHoveredInterestImage(
                        event.pointerType === "touch"
                          ? null
                          : interestPreviews[interest] ?? null,
                      );
                    }}
                    onPointerLeave={(event) => {
                      clearFilmSceneTimer();
                      if (event.pointerType !== "touch") {
                        setHoveredInterestImage(
                          selectedInterest
                            ? interestPreviews[selectedInterest] ?? null
                            : null,
                        );
                      }
                    }}
                    onAnimationEnd={(event) =>
                      resetTagRecoil(event.currentTarget)
                    }
                  >
                    <button
                      type="button"
                      className="interest-tag-button"
                      aria-pressed={selectedInterest === interest}
                      onClick={() => {
                        setSelectedInterest(interest);
                        if (interest === "Film") {
                          clearFilmSceneTimer();
                          setHoveredInterestImage(null);
                          setIsFilmSceneOpen(true);
                          return;
                        }
                        setHoveredInterestImage(
                          interestPreviews[interest] ?? null,
                        );
                      }}
                    >
                      {interest}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div
            className={`hero-guide${isWelcomeVisible ? " hero-guide-visible" : ""}`}
          >
            {isWelcomeVisible && !isGuideFloating && (
              <>
                {guideDog}
                {guideDialogue}
              </>
            )}
          </div>
          <div className="hero-image hero-image-stack">
            <Image
              src="/hailey-image.jpg"
              alt={hoveredInterestImage ? "" : "Hailey at the beach"}
              aria-hidden={Boolean(hoveredInterestImage)}
              width={2160}
              height={3240}
              className={`hero-image-layer${hoveredInterestImage ? "" : " active"}`}
            />
            <Image
              src={hoveredInterestImage?.src ?? "/hailey-travel.jpg"}
              alt={hoveredInterestImage?.alt ?? ""}
              aria-hidden={!hoveredInterestImage}
              width={2160}
              height={2880}
              className={`hero-image-layer${hoveredInterestImage ? " active" : ""}`}
            />
          </div>
        </section>

        <section id="projects" className="section page-reveal page-reveal-bottom page-reveal-delayed">
          <div className="section-header">
            <h2 className="section-title">Projects</h2>
          </div>

          <div
            id="project-carousel"
            className={`project-carousel${isDragging ? " dragging" : ""}${isCarouselTransitioning ? " transitioning" : ""}`}
            aria-live="polite"
            onPointerDown={startProjectDrag}
            onPointerMove={moveProjectDrag}
            onPointerUp={finishProjectDrag}
            onPointerCancel={cancelProjectDrag}
            onPointerDownCapture={() => setIsPointerDown(true)}
            onPointerUpCapture={() => setIsPointerDown(false)}
            onPointerCancelCapture={() => setIsPointerDown(false)}
            onClickCapture={(event) => {
              if (suppressClickRef.current) {
                event.preventDefault();
                event.stopPropagation();
                suppressClickRef.current = false;
              }
            }}
          >
            <div
              className="project-track"
              onTransitionEnd={(event) => {
                if (
                  event.target === event.currentTarget &&
                  event.propertyName === "transform" &&
                  isCarouselTransitioning
                ) {
                  finishCarouselTransition();
                }
              }}
              style={{
                transform: `translateX(calc((100% - 88%) / 2 - ${carouselPosition * 88}% - ${carouselPosition}rem + ${dragOffset}px))`,
              }}
            >
              {visibleProjectSlides.map((index, slideIndex) => {
                const project = projects[index];
                const isActive = slideIndex === carouselPosition;

                return (
                  <article
                    className={`project-card${isActive ? " active" : ""}`}
                    key={`${project.title}-${slideIndex}`}
                    aria-hidden={!isActive}
                    inert={!isActive}
                  >
                    <button
                      type="button"
                      className="project-preview"
                      aria-label={`View ${project.title} larger`}
                      onClick={() => openProject(index)}
                    >
                      {project.image && project.imageAlt ? (
                        <Image
                          className="project-image"
                          src={project.image}
                          alt={project.imageAlt}
                          width={1530}
                          height={1213}
                        />
                      ) : (
                        <span className="project-placeholder" aria-hidden="true">
                          <span className="project-badge">{project.label}</span>
                          <span className="project-placeholder-title">
                            {project.title}
                          </span>
                          <span className="project-placeholder-hint">
                            Project image coming soon
                          </span>
                        </span>
                      )}
                    </button>
                    <div className="card-content">
                      <span className="project-badge">{project.label}</span>
                      <h3>{project.title}</h3>
                      <p className="project-description">{project.description}</p>
                      <ul className="tag-list">
                        {project.technologies.map((technology) => (
                          <li
                            key={technology}
                            onPointerEnter={recoilTag}
                            onAnimationEnd={(event) =>
                              resetTagRecoil(event.currentTarget)
                            }
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                      <div className="card-links">
                        {project.links.map((link) => (
                          <a
                            href={link.href}
                            key={link.label}
                            download={"download" in link ? link.download : undefined}
                            target={"download" in link ? undefined : "_blank"}
                            rel={"download" in link ? undefined : "noopener noreferrer"}
                          >
                            {link.label} &rarr;
                          </a>
                        ))}
                        {project.showDetailsLink !== false && (
                          <button
                            type="button"
                            className="project-details-link"
                            onClick={() => openProject(index)}
                          >
                            View project &rarr;
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="project-carousel-controls">
            {visibleProjectIndices.length > 1 && (
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Previous project"
                onClick={() => changeProject(-1)}
              >
                &larr;
              </button>
            )}
            <div className="carousel-dots" aria-label="Choose a project">
              {visibleProjectIndices.map((index, visibleIndex) => {
                const project = projects[index];
                return (
                  <button
                    type="button"
                    key={project.title}
                    className={`carousel-dot${activeProjectIndex === index ? " active" : ""}`}
                    aria-label={`Show ${project.title}`}
                    aria-current={activeProjectIndex === index ? "true" : undefined}
                    onClick={() => {
                      if (
                        carouselTransitionRef.current ||
                        index === activeProjectIndex
                      ) {
                        return;
                      }

                      carouselTransitionRef.current = true;
                      setIsCarouselTransitioning(true);
                      setActiveProjectIndex(index);
                      setCarouselPosition(visibleIndex + 1);
                    }}
                  />
                );
              })}
            </div>
            {visibleProjectIndices.length > 1 && (
              <button
                type="button"
                className="carousel-arrow"
                aria-label="Next project"
                onClick={() => changeProject(1)}
              >
                &rarr;
              </button>
            )}
          </div>

          <dialog
            ref={projectDialogRef}
            className="project-dialog"
            aria-label="Project details"
            onClose={() => setSelectedProjectIndex(null)}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeProject();
              }
            }}
          >
            {selectedProject && (
              <>
                <div className="project-dialog-toolbar">
                <span className="project-badge">{selectedProject.label}</span>
                <button
                  type="button"
                  className="resume-dialog-close"
                  onClick={closeProject}
                >
                  Close
                </button>
                </div>
                <div className="project-dialog-content">
                <h3>{selectedProject.title}</h3>
                {selectedProject.image && selectedProject.imageAlt && (
                  <Image
                    className="project-dialog-image"
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    width={1530}
                    height={1213}
                  />
                )}
                <p>{selectedProject.description}</p>
                <ul className="tag-list">
                  {selectedProject.technologies.map((technology) => (
                    <li
                      key={technology}
                      onPointerEnter={recoilTag}
                      onAnimationEnd={(event) =>
                        resetTagRecoil(event.currentTarget)
                      }
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
                <div className="card-links">
                  {selectedProject.links.map((link) => (
                    <a
                      href={link.href}
                      key={link.label}
                      download={"download" in link ? link.download : undefined}
                      target={"download" in link ? undefined : "_blank"}
                      rel={"download" in link ? undefined : "noopener noreferrer"}
                    >
                      {link.label} &rarr;
                    </a>
                  ))}
                </div>
                </div>
              </>
            )}
          </dialog>
        </section>

        <section id="resume" className="section page-reveal page-reveal-right">
          <div className="section-header">
            <h2 className="section-title">Resume</h2>
          </div>
          <div className="resume-viewer">
            <button
              type="button"
              className="resume-image-button"
              aria-label="Enlarge resume preview"
              aria-haspopup="dialog"
              onClick={() => {
                setResumeZoom(1);
                setIsResumeEnlarged(true);
              }}
            >
              <Image
                src="/resume-page-1.png"
                alt="Hailey Heckmann 2026 Resume"
                width={1224}
                height={1584}
                className="resume-image"
                unoptimized
              />
            </button>
            <div className="resume-actions">
              <a
                href="/Hailey-Heckmann-2026-Resume.pdf"
                className="btn btn-secondary"
                download="Hailey-Heckmann-2026-Resume.pdf"
              >
                Download PDF
              </a>
            </div>
          </div>
          <dialog
            ref={resumeDialogRef}
            className="resume-dialog"
            aria-label="Enlarged resume preview"
            onClose={() => setIsResumeEnlarged(false)}
            onCancel={() => setIsResumeEnlarged(false)}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeResumeDialog();
              }
            }}
          >
            <div className="resume-dialog-toolbar">
              <div className="resume-zoom-controls" aria-label="Resume zoom controls">
                <button
                  type="button"
                  aria-label="Zoom out"
                  disabled={resumeZoom <= 1}
                  onClick={() => changeResumeZoom(-0.25)}
                >
                  −
                </button>
                <span aria-live="polite">
                  {Math.round(resumeZoom * 100)}%
                </span>
                <button
                  type="button"
                  aria-label="Zoom in"
                  disabled={resumeZoom >= 3}
                  onClick={() => changeResumeZoom(0.25)}
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setResumeZoom(1)}
                  disabled={resumeZoom === 1}
                >
                  Reset
                </button>
              </div>
              <button
                type="button"
                className="resume-dialog-close"
                onClick={closeResumeDialog}
              >
                Close
              </button>
            </div>
            <div
              className="resume-dialog-content"
              onWheel={(event) => {
                if (event.ctrlKey || event.metaKey) {
                  event.preventDefault();
                  changeResumeZoom(event.deltaY < 0 ? 0.1 : -0.1);
                }
              }}
            >
              <Image
                src="/resume-page-1.png"
                alt="Hailey Heckmann 2026 Resume"
                width={1224}
                height={1584}
                className="resume-dialog-image"
                style={{ height: `${resumeZoom * 100}%` }}
                unoptimized
              />
            </div>
          </dialog>
        </section>

        <section id="contact" className="section page-reveal page-reveal-left">
          <div className="section-header">
            <h2 className="section-title">Contact</h2>
          </div>
          <div className="contact-box">
            <Image
              src="/hailey-pose.jpg"
              alt="Hailey in London"
              width={2160}
              height={2880}
              className="contact-image"
            />
            <div className="contact-info">
              <ul className="contact-details">
                {contactItems.map((item) => (
                  <li className="contact-detail-item" key={item.label}>
                    <div className="contact-value">
                      <span className="contact-label">{item.label}</span>
                      {"href" in item ? (
                        <a
                          className="contact-value-link"
                          href={item.href}
                          target={
                            item.href.startsWith("https://")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            item.href.startsWith("https://")
                              ? "noreferrer"
                              : undefined
                          }
                        >
                          {item.value}
                        </a>
                      ) : (
                        <strong>{item.value}</strong>
                      )}
                    </div>
                    {"href" in item && (
                      <a
                        className="contact-open-link"
                        href={item.href}
                        target={
                          item.href.startsWith("https://")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          item.href.startsWith("https://")
                            ? "noreferrer"
                            : undefined
                        }
                        aria-label={
                          item.label === "Phone"
                            ? "Call phone number"
                            : item.label === "Email"
                              ? "Compose email"
                              : `Open ${item.label} in a new tab`
                        }
                        title={
                          item.label === "Phone"
                            ? "Call phone number"
                            : item.label === "Email"
                              ? "Compose email"
                              : `Open ${item.label} in a new tab`
                        }
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 4h6v6" />
                          <path d="M20 4 11 13" />
                          <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
                        </svg>
                      </a>
                    )}
                    <button
                      type="button"
                      className="contact-copy-button"
                      aria-label={`Copy ${item.label}`}
                      title={
                        copiedContactItem === item.label
                          ? `${item.label} copied`
                          : `Copy ${item.label}`
                      }
                      onClick={() =>
                        void copyContactItem(item.label, item.value)
                      }
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="8" y="8" width="12" height="12" rx="2" />
                        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                      </svg>
                    </button>
                    {copiedContactItem === item.label && (
                      <span className="contact-copy-feedback">Copied</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="contact-copy-status" aria-live="polite">
                {copiedContactItem
                  ? `${copiedContactItem} copied to clipboard.`
                  : ""}
              </p>
              {contactCopyError && (
                <p className="contact-copy-error" role="alert">
                  {contactCopyError}
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {nameIntro && (
        <div
          className="hero-title-intro"
          aria-hidden="true"
          onAnimationEnd={finishNameIntro}
          style={nameIntroStyle}
        >
          <span className="hero-title-intro-text">
            <span className="hero-title-intro-glyphs">Hailey</span>
          </span>
        </div>
      )}

      <footer className="page-reveal page-reveal-bottom">
        <p>&copy; 2026 Hailey. Built with Next.js.</p>
      </footer>

      <div className="theme-toggle-container page-reveal page-reveal-corner page-reveal-delayed">
        <button
          type="button"
          className="theme-toggle-button"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          aria-pressed={theme === "dark"}
          onClick={() =>
            setTheme((currentTheme) =>
              currentTheme === "dark" ? "light" : "dark",
            )
          }
        >
          <Image
            src="/favicon.ico"
            alt=""
            width={36}
            height={36}
            unoptimized
          />
        </button>
      </div>
      <dialog
        ref={filmSceneDialogRef}
        className="film-scene-dialog"
        aria-label="Film scene"
        onClose={() => {
          setIsFilmSceneOpen(false);
          ejectFilmDisc();
        }}
      >
        {isFilmSceneOpen && (
          <div className="film-scene">
            <Image
              src={curtainsImage}
              alt="Red theater curtains"
              fill
              sizes="100vw"
              className="film-scene-image"
            />
            {isFilmPlayerVisible ? (
              <div className="film-scene-stack">
                <section className="film-crt" aria-label="Vintage television">
                  <div className="film-crt-screen">
                    <Image
                      src={curtainsImage}
                      alt=""
                      fill
                      sizes="60vw"
                      className="film-crt-screen-image"
                    />
                    <div className="film-crt-scanlines" aria-hidden="true" />
                    <div className="film-crt-screen-copy">
                      <span>HAILEY&apos;S FILM CLUB</span>
                      <strong>NOW SHOWING</strong>
                    </div>
                  </div>
                  <div className="film-crt-controls" aria-hidden="true">
                    <div className="film-crt-speaker">
                      {Array.from({ length: 18 }, (_, index) => (
                        <span key={index} />
                      ))}
                    </div>
                    <div className="film-crt-control">
                      <span className="film-crt-power" />
                      <span className="film-crt-knob" />
                      <span className="film-crt-knob" />
                    </div>
                  </div>
                  <span className="film-crt-brand">HAILEY VISION</span>
                </section>
                <section className="film-cd-player" aria-label="DVD player">
                  <div className="film-player-brand">HAILEY AUDIO</div>
                  <div className="film-player-dvd-slot-wrap">
                    <div
                      className={`film-player-dvd-slot${insertedFilmDisc !== null ? " has-disc" : ""}`}
                      ref={filmDvdSlotRef}
                      role="img"
                      aria-label={
                        insertedFilmDisc === null
                          ? "DVD slot"
                          : `CD ${insertedFilmDisc + 1} inserted in the DVD slot`
                      }
                    >
                      {insertedFilmDisc !== null && (
                        <Image
                          src={cdImage}
                          alt=""
                          className="film-player-slot-disc"
                        />
                      )}
                    </div>
                    <button
                      type="button"
                      className="film-player-eject"
                      onClick={ejectFilmDisc}
                    >
                      EJECT
                    </button>
                  </div>
                  <div className="film-player-buttons" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                </section>
              </div>
            ) : (
              <div className="film-disc-selection" aria-label="Choose a CD">
                {Array.from({ length: 4 }, (_, index) => (
                  <button
                    type="button"
                    className="film-disc-choice"
                    key={index}
                    aria-label={`Play CD ${index + 1}`}
                    onPointerMove={tiltCd}
                    onPointerLeave={resetCdTilt}
                    onClick={(event) => selectFilmDisc(event, index)}
                  >
                    <span className="film-disc-choice-float">
                      <Image src={cdImage} alt="" className="film-disc-image" />
                    </span>
                  </button>
                ))}
              </div>
            )}
            {filmDiscFlight && (
              <div
                className="film-disc-flight"
                aria-hidden="true"
                onAnimationEnd={() =>
                  finishFilmDiscFlight(filmDiscFlight.discIndex)
                }
                style={
                  {
                    left: filmDiscFlight.left,
                    top: filmDiscFlight.top,
                    "--cd-flight-x": filmDiscFlight.offsetX,
                    "--cd-flight-y": filmDiscFlight.offsetY,
                    "--cd-flight-scale": filmDiscFlight.scale,
                  } as FilmDiscFlightStyle
                }
              >
                <Image src={cdImage} alt="" />
              </div>
            )}
            <button
              type="button"
              className="film-scene-close"
              aria-label="Close film scene and return to the home page"
              onClick={() => filmSceneDialogRef.current?.close()}
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
