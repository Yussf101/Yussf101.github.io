import assert from "node:assert/strict";
import test from "node:test";
import {
  buildGmailComposeHref,
  buildJourneyRoadPath,
  buildMailtoHref,
  clamp,
  computePortraitFrame,
  computeScrambleText,
  computeSectionProgress,
  damp,
  smoothstep,
} from "./motionMath.ts";
import { CANDIDATE, PROJECTS, SKILL_GROUPS, TIMELINE_STOPS } from "../data/portfolio.ts";
import { createGitOpsFooterRenderer } from "./footerScenes.ts";
import { splitBrandSegments } from "./brandHighlight.ts";
import { normalizeBasePath, withBasePath } from "./basePath.ts";

test("clamp bounds values cleanly", () => {
  assert.equal(clamp(-2, 0, 1), 0);
  assert.equal(clamp(0.42, 0, 1), 0.42);
  assert.equal(clamp(4, 0, 1), 1);
});

test("smoothstep matches Hermite boundaries and midpoint", () => {
  assert.equal(smoothstep(-1), 0);
  assert.equal(smoothstep(0), 0);
  assert.equal(smoothstep(0.5), 0.5);
  assert.equal(smoothstep(1), 1);
  assert.equal(smoothstep(2), 1);
});

test("damp converges monotonically without overshooting", () => {
  const next = damp(0, 1, 65, 65);
  assert.ok(next > 0.6 && next < 0.65);
  assert.equal(damp(0.5, 1, 16, 0), 1);
});

test("computePortraitFrame reproduces start, midpoint, and end 3D flip", () => {
  const start = computePortraitFrame({
    progress: 0,
    dx: -100,
    dy: -400,
    startScaleX: 0.77,
    startScaleY: 0.77,
  });
  assert.match(start.transform, /rotateY\(0\.00deg\)/);
  assert.equal(start.borderRadius, "9.00px");
  assert.equal(start.willChange, "auto");

  const mid = computePortraitFrame({
    progress: 0.5,
    dx: -100,
    dy: -400,
    startScaleX: 0.77,
    startScaleY: 0.77,
  });
  assert.match(mid.transform, /rotateY\(90\.00deg\)/);
  assert.equal(mid.willChange, "transform");

  const end = computePortraitFrame({
    progress: 1,
    dx: -100,
    dy: -400,
    startScaleX: 0.77,
    startScaleY: 0.77,
  });
  assert.match(end.transform, /translate\(0\.00px, 0\.00px\)/);
  assert.match(end.transform, /scale\(1\.0000, 1\.0000\)/);
  assert.match(end.transform, /rotateY\(180\.00deg\)/);
  assert.equal(end.borderRadius, "16.00px");
  assert.equal(end.willChange, "auto");
});

test("computeSectionProgress normalizes viewport scroll progress", () => {
  assert.equal(computeSectionProgress(900, 900, 600), 0);
  assert.equal(computeSectionProgress(900, -600, 600), 1);
  const half = computeSectionProgress(900, 150, 600);
  assert.equal(half, 0.5);
});

test("buildMailtoHref composes safe mailto link in EN and FR", () => {
  const hrefEn = buildMailtoHref({
    to: CANDIDATE.email,
    name: "Nadia",
    email: "nadia@orange.com",
    message: "PFE interview",
    lang: "en",
  });
  assert.ok(hrefEn.startsWith("mailto:youssef.ftaymi%40gmail.com?"));
  assert.ok(hrefEn.includes("Portfolio%20Inquiry"));
  assert.ok(hrefEn.includes("nadia%40orange.com"));

  const hrefFr = buildMailtoHref({
    to: CANDIDATE.email,
    name: "Karim",
    email: "karim@orange.com",
    message: "Stage PFE",
    lang: "fr",
  });
  assert.ok(hrefFr.includes("Contact%20Portfolio"));
});

test("buildGmailComposeHref composes pre-filled Gmail URL in EN and FR", () => {
  const enUrl = buildGmailComposeHref({
    to: CANDIDATE.email,
    name: "Nadia",
    email: "nadia@orange.com",
    message: "PFE interview",
    lang: "en",
  });
  assert.ok(enUrl.startsWith("https://mail.google.com/mail/?view=cm&fs=1&to=youssef.ftaymi%40gmail.com"));
  assert.ok(enUrl.includes("su=Portfolio%20Inquiry"));
  assert.ok(enUrl.includes("body=Hi%20Youssef"));

  const frUrl = buildGmailComposeHref({
    to: CANDIDATE.email,
    name: "Karim",
    email: "karim@orange.com",
    message: "Stage PFE",
    lang: "fr",
  });
  assert.ok(frUrl.includes("su=Contact%20Portfolio"));
  assert.ok(frUrl.includes("body=Bonjour%20Youssef"));
});

test("portfolio content integrity (bilingual completeness, 3 skills, 4 projects, 5 timeline stops)", () => {
  assert.equal(SKILL_GROUPS.length, 3);
  assert.equal(PROJECTS.length, 4);
  assert.equal(TIMELINE_STOPS.length, 5);
  assert.equal(CANDIDATE.cvFiles.en, "/cv/CV_Youssef-FATIMI_INSEA_eng.pdf");
  assert.equal(CANDIDATE.cvFiles.fr, "/cv/CV_Youssef_FATIMI.pdf");

  for (const project of PROJECTS) {
    assert.ok(project.title.en.length > 0 && project.title.fr.length > 0);
    assert.ok(project.shortDescription.en.length > 0 && project.shortDescription.fr.length > 0);
    if (project.repoUrl) {
      assert.ok(project.repoUrl.startsWith("https://github.com/Yussf101/"));
    }
  }

  for (const stop of TIMELINE_STOPS) {
    assert.ok(stop.role.en.length > 0 && stop.role.fr.length > 0);
    assert.ok(stop.description.en.length > 0 && stop.description.fr.length > 0);
  }
});

test("computeScrambleText preserves length, spaces, and final target", () => {
  const target = "< DEVOPS &";
  const start = computeScrambleText(target, 0, 1);
  const mid = computeScrambleText(target, 0.5, 2);
  const end = computeScrambleText(target, 1, 3);

  assert.equal(start.length, target.length);
  assert.equal(start[1], " ");
  assert.equal(start[8], " ");
  assert.equal(mid.slice(0, 5), target.slice(0, 5));
  assert.equal(end, target);
});

test("buildJourneyRoadPath creates horizontal and vertical cubic Bezier curves", () => {
  assert.equal(buildJourneyRoadPath([{ x: 10, y: 10 }]), "");

  const horiz = buildJourneyRoadPath([
    { x: 100, y: 20 },
    { x: 300, y: 120 },
    { x: 500, y: 40 },
  ]);
  assert.equal(horiz, "M 100 20 C 200 20, 200 120, 300 120 C 400 120, 400 40, 500 40");

  const vert = buildJourneyRoadPath([
    { x: 19, y: 19 },
    { x: 19, y: 303 },
    { x: 19, y: 511 },
  ]);
  assert.equal(vert, "M 19 19 C 33 161, 5 161, 19 303 C 33 407, 5 407, 19 511");
});

test("createGitOpsFooterRenderer exposes a valid draw loop", () => {
  const renderer = createGitOpsFooterRenderer();
  assert.equal(typeof renderer.draw, "function");
});

test("splitBrandSegments highlights INSEA in green and Orange Maroc / Orange in orange", () => {
  assert.deepEqual(splitBrandSegments("INSEA"), [{ text: "INSEA", brand: "insea" }]);
  assert.deepEqual(splitBrandSegments("Orange Maroc"), [
    { text: "Orange Maroc", brand: "orange" },
  ]);
  assert.deepEqual(
    splitBrandSegments("Orange Maroc internships & INSEA path"),
    [
      { text: "Orange Maroc", brand: "orange" },
      { text: " internships & ", brand: null },
      { text: "INSEA", brand: "insea" },
      { text: " path", brand: null },
    ]
  );
  assert.deepEqual(
    splitBrandSegments("Applying to Orange Business."),
    [
      { text: "Applying to ", brand: null },
      { text: "Orange", brand: "orange" },
      { text: " Business.", brand: null },
    ]
  );
});

test("normalizeBasePath and withBasePath support root and GitLab subpath exports", () => {
  assert.equal(normalizeBasePath(undefined), "");
  assert.equal(normalizeBasePath(""), "");
  assert.equal(normalizeBasePath("/"), "");
  assert.equal(normalizeBasePath("/portfolio"), "/portfolio");
  assert.equal(normalizeBasePath("portfolio/"), "/portfolio");

  assert.equal(withBasePath("/portrait.jpeg", ""), "/portrait.jpeg");
  assert.equal(withBasePath("/portrait.jpeg", "/portfolio"), "/portfolio/portrait.jpeg");
  assert.equal(
    withBasePath("/cv/CV_Youssef_FATIMI.pdf", "/portfolio/"),
    "/portfolio/cv/CV_Youssef_FATIMI.pdf"
  );
});
