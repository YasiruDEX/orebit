/*
 * Copyright (c) 2026 Aura Digital Labs
 * SPDX-License-Identifier: MIT
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../www/core.js');

function game() {
  return Core.create(Core.newState());
}

test('newState creates a fresh starter loadout', () => {
  const state = Core.newState();

  assert.deepEqual(state.slots, [{ w: 0, l: 1 }, null, null, null, null, null, null, null]);
  assert.equal(state.planet, 1);
  assert.equal(state.best, 1);
  assert.equal(state.engine, 0);
  assert.equal(state.dark, 0);
  assert.equal(state.warps, 0);
  assert.equal(state.buy, 1);
});

test('load rejects malformed and unsafe progress while retaining valid fields', () => {
  const state = Core.load({
    coins: 125,
    planet: 4.9,
    best: 2,
    engine: 99.8,
    mute: 1,
    slots: [{ w: 1, l: 3.9 }, { w: 99, l: 2 }, { w: 2, l: 0 }],
  });

  assert.equal(state.coins, 125);
  assert.equal(state.planet, 4);
  assert.equal(state.best, 4);
  assert.equal(state.engine, Core.ENGINE_MAX);
  assert.equal(state.mute, true);
  assert.deepEqual(state.slots[0], { w: 1, l: 3 });
  assert.equal(state.slots[1], null);
  assert.equal(state.slots[2], null);
  assert.equal(Core.load('{bad json').planet, 1);
});

test('load rejects values that would overflow economy or upgrade calculations', () => {
  const state = Core.load({
    coins: Number.MAX_VALUE,
    planet: Number.MAX_VALUE,
    best: Number.MAX_VALUE,
    rate: Number.MAX_VALUE,
    buy: 1e100,
    slots: [{ w: 0, l: 1e100 }],
  });

  assert.equal(state.coins, 0);
  assert.equal(state.planet, 1);
  assert.equal(state.best, 1);
  assert.equal(state.rate, 0);
  assert.equal(state.buy, 1);
  assert.deepEqual(state.slots[0], { w: 0, l: 1 });
  assert.ok(Number.isFinite(Core.planetHp(state.planet)));
  assert.ok(Number.isFinite(Core.create(state).dps()));
});

test('economy curves stay finite and boss planets have bonuses', () => {
  for (const n of [1, 10, 300, 3_000, 1_000_000, 1_000_000_000]) {
    assert.ok(Number.isFinite(Core.planetHp(n)));
    assert.ok(Number.isFinite(Core.planetCoins(n)));
    assert.ok(Core.planetHp(n) > 0);
    assert.ok(Core.planetCoins(n) > 0);
  }

  assert.equal(Core.isBoss(10), true);
  assert.equal(Core.isBoss(11), false);
  assert.equal(Core.planetHp(10) / Core.planetHp(9) > 1.8, true);
  assert.equal(Core.planetCoins(10) / Core.planetCoins(9) > 4, true);
  assert.equal(Core.warpGain(Core.WARP_AT - 1), 0);
  assert.ok(Core.warpGain(Core.WARP_AT) > 0);
});

test('planet generation is deterministic and preserves core and ore cells', () => {
  const first = Core.makePlanet(10);
  const second = Core.makePlanet(10);

  assert.equal(first.boss, true);
  assert.equal(first.name, second.name);
  assert.equal(first.N, second.N);
  assert.equal(first.start, second.start);
  assert.ok(first.coreCells.length > 0);
  assert.ok(first.alive.length > 0);
  assert.ok(first.alive.some(cell => cell.ore));
  assert.ok(first.alive.some(cell => cell.ring));
  assert.deepEqual(
    first.alive.slice(0, 10).map(cell => [cell.i, cell.j, cell.layer, cell.ore]),
    second.alive.slice(0, 10).map(cell => [cell.i, cell.j, cell.layer, cell.ore]),
  );
});

test('quotes and purchases unlock slots and upgrade equipped drills', () => {
  const G = game();

  assert.deepEqual(G.quote(1), { n: 1, cost: 45, ok: false });
  assert.equal(G.buy(1), null);

  G.S.coins = 1_000_000;
  assert.deepEqual(G.quote(1), { n: 1, cost: 45, ok: true });
  assert.equal(G.buy(1), 'slot');
  assert.deepEqual(G.S.slots[1], { w: 0, l: 1 });

  G.S.buy = 0;
  const before = G.S.coins;
  assert.ok(['up', 'double'].includes(G.buy(0)));
  assert.ok(G.S.slots[0].l > 1);
  assert.ok(G.S.coins < before);

  G.S.best = 40;
  G.S.coins = 1e12;
  const level = G.S.slots[0].l;
  assert.equal(G.equip(0, 5), true);
  assert.equal(G.S.slots[0].w, 5);
  assert.equal(G.S.slots[0].l, level);
  assert.equal(G.equip(0, 5), false);
});

test('engine upgrades stop at the configured maximum', () => {
  const G = game();
  G.S.coins = 1e20;

  for (let i = 0; i < Core.ENGINE_MAX + 3; i++) assert.equal(G.buyEngine(), i < Core.ENGINE_MAX);

  assert.equal(G.S.engine, Core.ENGINE_MAX);
  assert.equal(G.buyEngine(), false);
});

test('tap damage can finish a core and advance the planet', () => {
  const G = game();
  const core = G.P.coreCells[0];
  G.P.core.hp = 0.1;

  assert.equal(G.tap(core.x, core.y), true);
  assert.equal(G.P.dead > 0, true);
  assert.equal(G.S.planet, 2);
  assert.ok(G.S.coins > 0);
  assert.ok(G.ev.some(event => event.t === 'burst'));
  assert.equal(G.tap(core.x, core.y), false);

  G.step(2);
  assert.equal(G.P.n, 2);
  assert.ok(G.ev.some(event => event.t === 'arrive'));
});

test('offline earnings respect the minimum session and eight-hour cap', () => {
  const G = game();
  G.S.rate = 10;

  assert.equal(G.offline(59), 0);
  assert.equal(G.offline(60), 10 * 0.5 * 60);
  assert.equal(G.offline(1e9), 10 * 0.5 * 8 * 3600);
});

test('warp preserves meta progress and resets run state', () => {
  const G = game();
  G.S.planet = 40;
  G.S.best = 40;
  G.S.coins = 12_345;
  G.S.dark = 3;
  G.S.warps = 2;
  G.S.mute = true;
  G.S.buy = 10;

  const gain = G.warp();

  assert.ok(gain > 0);
  assert.equal(G.S.planet, 1);
  assert.equal(G.S.best, 40);
  assert.equal(G.S.coins, 0);
  assert.equal(G.S.dark, 3 + gain);
  assert.equal(G.S.warps, 3);
  assert.equal(G.S.mute, true);
  assert.equal(G.S.buy, 10);
  assert.equal(G.P.n, 1);
});

test('autopilot leaves a depleted sector for the densest remaining side', () => {
  const G = game();
  for (const cell of G.P.alive) if ([1, 2, 3].includes(cell.sec)) cell.hp = 0;
  G.P.alive = G.P.alive.filter(cell => cell.hp > 0);
  G.P.alive.forEach((cell, index) => { cell.k = index; });
  G.P.start = G.P.alive.length;

  for (let i = 0; i < 150; i++) G.step(1 / 30);

  assert.equal([1, 2, 3].includes(G.sector), false);
});
