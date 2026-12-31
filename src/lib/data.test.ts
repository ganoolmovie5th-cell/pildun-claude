import { afterEach, describe, expect, it } from "vitest";
import { GROUPS, computeStandings, formatDateShort, getChampion, getMatchesByGroup, getRecentResults, getTeamByCode, getTopAssists, getTopScorers, matches, players, teams } from "./data";
import { formatTime, kickoffDate } from "./time";

describe("reference data", () => {
  it("every match references known teams and has a valid status", () => {
    for (const m of matches) {
      expect(getTeamByCode(m.home), `${m.id} home ${m.home}`).toBeDefined();
      expect(getTeamByCode(m.away), `${m.id} away ${m.away}`).toBeDefined();
      expect(["scheduled", "live", "finished"]).toContain(m.status);
      expect(m.home).not.toBe(m.away);
    }
  });
  it("match ids are unique and dates/times are well formed", () => {
    expect(new Set(matches.map((m) => m.id)).size).toBe(matches.length);
    for (const m of matches) {
      expect(m.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(m.time).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
    }
  });
  it("finished matches have scores, scheduled ones do not", () => {
    for (const m of matches) {
      if (m.status === "finished") expect(m.homeScore !== null && m.awayScore !== null, m.id).toBe(true);
      if (m.status === "scheduled") expect(m.homeScore === null && m.awayScore === null, m.id).toBe(true);
    }
  });
  it("team codes are unique", () => expect(new Set(teams.map((t) => t.code)).size).toBe(teams.length));
});

describe("computeStandings", () => {
  it.each(GROUPS)("group %s is internally consistent and sorted", (g) => {
    const rows = computeStandings(g);
    for (const r of rows) {
      expect(r.played).toBe(r.won + r.drawn + r.lost);
      expect(r.points).toBe(r.won * 3 + r.drawn);
      expect(r.gd).toBe(r.gf - r.ga);
    }
    expect(rows.reduce((s, r) => s + r.gf, 0)).toBe(rows.reduce((s, r) => s + r.ga, 0));
    for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1], b = rows[i];
      expect(a.points > b.points || (a.points === b.points && (a.gd > b.gd || (a.gd === b.gd && a.gf >= b.gf)))).toBe(true);
    }
  });
  it("counts only matches that have scores", () => {
    const g = GROUPS[0];
    const played = getMatchesByGroup(g).filter((m) => m.homeScore !== null && m.awayScore !== null).length;
    expect(computeStandings(g).reduce((s, r) => s + r.played, 0)).toBe(played * 2);
  });
  it("returns every team of the group", () => {
    expect(computeStandings(GROUPS[0]).map((r) => r.team.code).sort()).toEqual(teams.filter((t) => t.group === GROUPS[0]).map((t) => t.code).sort());
  });
});

describe("getChampion", () => {
  const final = matches.find((m) => m.stage === "final")!;
  const orig = { ...final };
  afterEach(() => Object.assign(final, orig));
  it("returns the winner of a finished final", () => {
    Object.assign(final, { status: "finished", homeScore: 2, awayScore: 1 });
    expect(getChampion()?.code).toBe(final.home);
    Object.assign(final, { homeScore: 0, awayScore: 1 });
    expect(getChampion()?.code).toBe(final.away);
  });
  it("is undefined while the final is live, even with a score", () => {
    Object.assign(final, { status: "live", homeScore: 0, awayScore: 0 });
    expect(getChampion()).toBeUndefined();
    Object.assign(final, { homeScore: 1, awayScore: 0 });
    expect(getChampion()).toBeUndefined();
  });
  it("is undefined for a scheduled final or a drawn finished final (penalties)", () => {
    Object.assign(final, { status: "scheduled", homeScore: null, awayScore: null });
    expect(getChampion()).toBeUndefined();
    Object.assign(final, { status: "finished", homeScore: 1, awayScore: 1 });
    expect(getChampion()).toBeUndefined();
  });
});

describe("leaderboards and recent results", () => {
  it("top scorers are sorted by goals then assists and limited", () => {
    const top = getTopScorers(5);
    expect(top).toHaveLength(Math.min(5, players.length));
    for (let i = 1; i < top.length; i++) expect(top[i - 1].goals >= top[i].goals).toBe(true);
  });
  it("top assists are sorted by assists", () => {
    const top = getTopAssists(5);
    for (let i = 1; i < top.length; i++) expect(top[i - 1].assists >= top[i].assists).toBe(true);
  });
  it("does not mutate the shared players array", () => {
    const before = players.map((p) => p.name).join();
    getTopScorers(3); getTopAssists(3);
    expect(players.map((p) => p.name).join()).toBe(before);
  });
  it("recent results are finished, newest first, limited", () => {
    const r = getRecentResults(4);
    expect(r.length).toBeLessThanOrEqual(4);
    expect(r.every((m) => m.status === "finished")).toBe(true);
    for (let i = 1; i < r.length; i++) expect(`${r[i - 1].date}${r[i - 1].time}` >= `${r[i].date}${r[i].time}`).toBe(true);
  });
});

describe("kickoff time and date zones", () => {
  it("formats the kickoff time in WIB, WITA and WIT", () => {
    expect(formatTime("2026-06-11", "19:00", "WIB")).toMatch(/02[.:]00/);
    expect(formatTime("2026-06-11", "19:00", "WITA")).toMatch(/03[.:]00/);
    expect(formatTime("2026-06-11", "19:00", "WIT")).toMatch(/04[.:]00/);
  });
  it("rolls the date over for WIB when kickoff is 17:00 UTC or later", () => {
    expect(kickoffDate("2026-06-11", "19:00", "WIB")).toBe("2026-06-12");
    expect(kickoffDate("2026-06-11", "16:59", "WIB")).toBe("2026-06-11");
    expect(kickoffDate("2026-06-11", "17:00", "WIB")).toBe("2026-06-12");
  });
  it("rolls earlier for WITA (UTC+8) and WIT (UTC+9)", () => {
    expect(kickoffDate("2026-06-11", "16:00", "WITA")).toBe("2026-06-12");
    expect(kickoffDate("2026-06-11", "15:00", "WIT")).toBe("2026-06-12");
    expect(kickoffDate("2026-06-11", "14:59", "WIT")).toBe("2026-06-11");
  });
  it("LOCAL uses the runtime timezone (UTC in tests)", () => {
    expect(kickoffDate("2026-06-11", "23:00", "LOCAL")).toBe("2026-06-11");
  });
  it("date label is the same calendar day regardless of server timezone", () => {
    expect(formatDateShort("2026-06-12")).toMatch(/12/);
  });
});
