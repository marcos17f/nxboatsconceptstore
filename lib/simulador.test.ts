import test from "node:test";
import assert from "node:assert/strict";
import { simular } from "./simulador.ts";

test("juros zero divide igualmente", () => {
  const r = simular(100000, 40000, 12, 0)!;
  assert.equal(r.parcela, 5000);
  assert.equal(r.juros, 0);
});

test("Price: 233.940 em 48x a 1,29% a.m.", () => {
  const r = simular(389900, 155960, 48, 0.0129)!;
  assert.ok(Math.abs(r.parcela - 6567) < 2, String(r.parcela));
});

test("entrada de 100% não financia nada", () => {
  const r = simular(100000, 100000, 12, 0.01)!;
  assert.equal(r.parcela, 0);
});

test("entradas inválidas retornam null", () => {
  assert.equal(simular(100000, 200000, 12, 0.01), null);
  assert.equal(simular(100000, 0, 0, 0.01), null);
  assert.equal(simular(NaN, 0, 12, 0.01), null);
});
