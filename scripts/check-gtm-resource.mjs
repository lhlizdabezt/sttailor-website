import test from "node:test";
import assert from "node:assert/strict";
import { metaEventIdFailures, parseGtmResource } from "./gtm-resource.mjs";

const pixelId = "2294442874726399";
function resource(eventMacro, extra = []) {
  return {
    macros: [{ function: "__c", vtp_value: pixelId }, eventMacro, ...extra],
    tags: [{ function: "__cvt_meta", vtp_pixelId: ["macro", 0], vtp_eventId: ["macro", 1] }]
  };
}

test("GTM JSON inspection handles quoted braces and does not execute runtime code", () => {
  const expected = resource({ function: "__v", vtp_name: 'gtm.start}\\"{' });
  const script = `var data = {"resource":${JSON.stringify(expected)},"runtime":[]}; throw new Error("must not run");`;
  assert.deepEqual(parseGtmResource(script), expected);
  assert.throws(() => parseGtmResource('var data = {"resource":{"macros":[]'), /incomplete/);
});

test("Meta event IDs reject indirect CSP-blocked variables while unrelated custom JavaScript is allowed", () => {
  const native = resource({ function: "__c", vtp_value: ["template", ["macro", 2], ".", ["macro", 3]] }, [
    { function: "__v", vtp_name: "gtm.start" },
    { function: "__v", vtp_name: "gtm.uniqueEventId" },
    { function: "__jsm", vtp_javascript: "unrelated" }
  ]);
  assert.deepEqual(metaEventIdFailures(native, pixelId), []);
  const blocked = resource({ function: "__c", vtp_value: ["template", "prefix_", ["macro", 2]] }, [{ function: "__jsm", vtp_javascript: "blocked" }]);
  assert.match(metaEventIdFailures(blocked, pixelId).join(" "), /Custom JavaScript/);
});

test("Meta event-ID inspection reports missing variables and safely handles dependency cycles", () => {
  const missing = resource({ function: "__c", vtp_value: ["macro", 99] });
  assert.match(metaEventIdFailures(missing, pixelId).join(" "), /unavailable/);
  const circular = resource({ function: "__c", vtp_value: ["macro", 1] });
  assert.match(metaEventIdFailures(circular, pixelId).join(" "), /native GTM/);
  assert.match(metaEventIdFailures(resource({ function: "__c", vtp_value: "same-on-every-page" }), pixelId).join(" "), /constant ID/);
});
