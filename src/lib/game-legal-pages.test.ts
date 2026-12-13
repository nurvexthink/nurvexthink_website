import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";

describe("game files Google Play and AdMob rely on", () => {
  it("app-ads.txt authorises our AdMob account", () => {
    expect(readFileSync("public/app-ads.txt", "utf8").trim().split("\n")).toContain(
      "google.com, pub-8874742308360748, DIRECT, f08c47fec0942fa0",
    );
  });

  it.each([
    ["madderfield", "com.madderfield.game", "privacy"],
    ["madderfield", "com.madderfield.game", "terms"],
    ["nimbus-valley", "com.nimbusvalley.game", "privacy"],
    ["nimbus-valley", "com.nimbusvalley.game", "terms"],
  ])("serves /%s (%s) %s page without .html", async (game, packageName, page) => {
    expect(await nextConfig.rewrites?.()).toContainEqual({
      source: `/${game}/${page}`,
      destination: `/${game}/${page}.html`,
    });
    const html = readFileSync(`public/${game}/${page}.html`, "utf8");
    expect(html).toContain("NurvexThink");
    expect(html).toContain(packageName);
    expect(html).toContain("mailto:nurvexthink@gmail.com");
  });
});
