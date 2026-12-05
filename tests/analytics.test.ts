import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

function checkTag(environment: Record<string, string | undefined>, assertions: string) {
  const result = spawnSync(process.execPath, ["--import", "tsx", "-e", `
    const assert = require('node:assert/strict');
    const { GoogleAnalytics } = require('./src/components/shared/google-analytics.tsx');
    const tag = GoogleAnalytics();
    ${assertions}
  `], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      NODE_ENV: "production",
      VERCEL_ENV: "production",
      SITE_URL: "https://www.stratumcorporate.com",
      NEXT_PUBLIC_GOOGLE_TAG_ID: "",
      ...environment,
    },
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
}

test("production installs the supplied Analytics destination once with async loading", () => {
  checkTag({}, `
    const scripts = tag.props.children;
    const loaders = scripts.filter(script => script.props.src);
    assert.equal(loaders.length, 1);
    assert.equal(loaders[0].props.src, 'https://www.googletagmanager.com/gtag/js?id=G-DSQ24BH3N1');
    assert.equal(loaders[0].props.async, true);
    assert.ok(scripts.every(script => script.type === 'script'));
    const config = scripts.find(script => script.props.id === 'google-analytics-config');
    const sandbox = { window: {} };
    sandbox.window = sandbox;
    require('node:vm').runInNewContext(config.props.dangerouslySetInnerHTML.__html, sandbox);
    const commands = sandbox.dataLayer.map(command => Array.from(command));
    assert.equal(commands[0][0], 'set');
    assert.equal(commands[0][1].allow_google_signals, false);
    assert.equal(commands[0][1].allow_ad_personalization_signals, false);
    assert.equal(commands[1][0], 'js');
    const destinations = commands.filter(command => command[0] === 'config');
    assert.equal(destinations.length, 1);
    assert.equal(destinations[0][1], 'G-DSQ24BH3N1');
  `);
});

test("an explicit container override uses one container loader without configuring a second destination", () => {
  checkTag({ NEXT_PUBLIC_GOOGLE_TAG_ID: "GTM-5RPSPVG8" }, `
    const scripts = tag.props.children;
    const loaders = scripts.filter(script => script.props.src);
    assert.equal(loaders.length, 1);
    assert.equal(loaders[0].props.src, 'https://www.googletagmanager.com/gtm.js?id=GTM-5RPSPVG8');
    const sandbox = { window: {} };
    sandbox.window = sandbox;
    require('node:vm').runInNewContext(scripts[0].props.dangerouslySetInnerHTML.__html, sandbox);
    const config = sandbox.dataLayer.find(command => command[0] === 'config');
    assert.equal(config, undefined);
  `);
});

test("previews, local development, and invalid IDs do not install Analytics", () => {
  for (const environment of [
    { VERCEL_ENV: "preview" },
    { VERCEL_ENV: "development", NODE_ENV: "development" },
    { SITE_URL: "http://localhost:3000" },
    { NEXT_PUBLIC_GOOGLE_TAG_ID: "invalid-tag" },
  ]) {
    checkTag(environment, "assert.equal(tag, null);");
  }
});
