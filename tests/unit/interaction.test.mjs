import test from "node:test";
import assert from "node:assert/strict";
import deck from "../../.quality/features/portfolio/home/deck-pose.js";
import theme from "../../.quality/lib/theme.js";
import footer from "../../.quality/components/navigation/footer-geometry.js";

test("each card comes to the front at its story and poses stay finite", () => {
  for (let count = 2; count <= 5; count += 1) {
    for (let active = 0; active < count; active += 1) {
      const front = deck.getDeckPose(active, active, count);
      assert.equal(front.scale, 1);
      assert.equal(front.x, 0);
      for (let i = 0; i < count; i += 1) {
        if (i !== active) assert(front.z > deck.getDeckPose(i, active, count).z);
      }
    }
    for (let progress = 0; progress <= count - 1; progress += 0.125) {
      for (let i = 0; i < count; i += 1) {
        const pose = deck.getDeckPose(i, progress, count);
        assert(Object.values(pose).every(Number.isFinite));
        assert(pose.scale > 0 && pose.scale <= 1);
        assert(pose.opacity > 0 && pose.opacity <= 1);
      }
    }
  }
});

test("theme preference normalizes unsupported or missing values to system", () => {
  for (const value of ["system", "invalid", null, undefined, 0, {}]) assert.equal(theme.normalizeTheme(value), "system");
  assert.equal(theme.normalizeTheme("light"), "light");
  assert.equal(theme.normalizeTheme("dark"), "dark");
  assert.equal(theme.THEME_STORAGE_KEY, "pda-theme");
});

test("footer holds only after half the footer enters and never exceeds the available overlap", () => {
  const input = { viewport: 900, headerHeight: 72, stageHeight: 680, footerHeight: 500, motionAllowed: true };
  assert.deepEqual(footer.getFooterOverlayGeometry(input), { distance: 250, top: -30 });
  const compact = footer.getFooterOverlayGeometry({ ...input, viewport: 700, footerHeight: 900 });
  assert.deepEqual(compact, { distance: 178, top: -430 });
  assert.equal(footer.getFooterOverlayGeometry({ ...input, motionAllowed: false }), null);
  assert.equal(footer.getFooterOverlayGeometry({ ...input, footerHeight: 50 }), null);
  assert.equal(footer.getFooterOverlayGeometry({ ...input, viewport: 300 }), null);
});
