import test from "node:test";
import assert from "node:assert/strict";
import { SERVICE_PRESETS, calculateRouteEconomics } from "./calc.mjs";

test("grease trap route yields strong positive EBITDA and clear payback", () => {
  const res = calculateRouteEconomics(SERVICE_PRESETS.grease_trap);
  assert.equal(res.monthlyStops, 132);
  assert.equal(res.monthlyRevenue, 42900);
  assert.ok(res.ebitdaMarginPct > 40);
  assert.ok(res.paybackMonths > 0 && res.paybackMonths < 6);
});

test("returns null payback when truck runs at a loss", () => {
  const res = calculateRouteEconomics({ stopsPerDay: 1, revenuePerStop: 50, fuelDisposalPerStop: 60, startupCapex: 50000 });
  assert.equal(res.paybackMonths, null);
});
