/**
 * Simplified Chinese (zh) locale — structural guarantees.
 *
 * The zh table is a full translation of `en.json`, so it can drift from the
 * English source in the two ways that actually break the UI:
 *
 *   - a missing/extra key (falls back to the raw key text on screen), and
 *   - a mistranslated interpolation site (`{name}` dropped, renamed, or turned
 *     into `{{name}}`), which renders a literal placeholder to the user.
 *
 * Both are cheap to pin here: the key set must equal en's exactly, and every
 * key's placeholder multiset must match its en counterpart. SillyTavern macros
 * (`{{char}}` / `{{user}}`) are compared as macros too — they are literal text
 * on screen, so they must survive translation unchanged.
 *
 * Runner: bun:test.
 */
import { describe, it, expect } from "bun:test";
import en from "./locales/en.json";
import zh from "./locales/zh.json";
import i18next from "i18next";

/** Single-brace interpolation tokens, ignoring literal `{{macro}}` pairs. */
function placeholders(value: string): string[] {
	return (value.replace(/\{\{[^{}]*\}\}/g, "").match(/\{[^{}]+\}/g) ?? []).sort();
}

/** Literal `{{...}}` macro tokens (shown to the user as text, never interpolated). */
function macros(value: string): string[] {
	return (value.match(/\{\{[^{}]*\}\}/g) ?? []).sort();
}

const enEntries = Object.entries(en as Record<string, string>);
const zhTable = zh as Record<string, string>;

/**
 * `experience_report_pending_events_{one,other}` hold a self-referential key
 * name in en.json (upstream artifact: the call site passes `n`, not `count`, so
 * the plural variants never resolve). zh supplies a usable `{n}` form instead.
 */
const PLACEHOLDER_EXCEPTIONS = new Set([
	"experience_report_pending_events_one",
	"experience_report_pending_events_other",
]);

describe("zh locale — key coverage", () => {
	it("covers exactly the en key set (no missing, no stale keys)", () => {
		const missing = Object.keys(en).filter((k) => !(k in zhTable));
		const extra = Object.keys(zhTable).filter((k) => !(k in (en as Record<string, string>)));
		expect(missing, "keys present in en.json but missing from zh.json").toEqual([]);
		expect(extra, "keys in zh.json that no longer exist in en.json").toEqual([]);
	});

	it("no value is empty and none leaks a raw key as its text", () => {
		const offenders = Object.entries(zhTable).filter(([key, value]) => !value.trim() || value === key);
		expect(offenders).toEqual([]);
	});

	it("no value contains Cyrillic (the ru table must not have been copied in)", () => {
		const offenders = Object.entries(zhTable).filter(([, v]) => /[\u0400-\u04FF]/.test(v));
		expect(offenders.map(([k]) => k)).toEqual([]);
	});
});

describe("zh locale — interpolation safety", () => {
	it("every key keeps its en placeholder multiset", () => {
		const offenders: string[] = [];
		for (const [key, enValue] of enEntries) {
			if (PLACEHOLDER_EXCEPTIONS.has(key)) continue;
			const zhValue = zhTable[key] ?? "";
			if (placeholders(enValue).join(",") !== placeholders(zhValue).join(",")) {
				offenders.push(`${key}: en[${placeholders(enValue)}] zh[${placeholders(zhValue)}]`);
			}
		}
		expect(offenders).toEqual([]);
	});

	it("SillyTavern macros survive verbatim as literals", () => {
		const offenders: string[] = [];
		for (const [key, enValue] of enEntries) {
			const enMacros = macros(enValue).join(",");
			const zhMacros = macros(zhTable[key] ?? "").join(",");
			if (enMacros !== zhMacros) offenders.push(`${key}: en[${enMacros}] zh[${zhMacros}]`);
		}
		expect(offenders).toEqual([]);
	});
});

describe("zh locale — renders through i18next", () => {
	async function makeZh() {
		const inst = i18next.createInstance();
		await inst.init({
			lng: "zh",
			resources: { en: { translation: en }, zh: { translation: zh } },
			interpolation: { prefix: "{", suffix: "}" },
		});
		return inst;
	}

	it("resolves translated strings and interpolates {name}", async () => {
		const inst = await makeZh();
		expect(String(inst.t("topbar_regex_active_one", { name: "雷克斯" }))).toBe("正则已启用：雷克斯");
		expect(String(inst.t("prompt_attachment_view", { name: "卡片" }))).toBe("查看已包含的提示词：卡片");
	});

	it("brand names are intentionally left untranslated", async () => {
		const inst = await makeZh();
		expect(String(inst.t("app_name"))).toBe("Vibe Tavern");
	});

	it("plural families collapse to the single Chinese form", async () => {
		const inst = await makeZh();
		expect(String(inst.t("branch_count", { count: 1 }))).toBe("1 个分支");
		expect(String(inst.t("branch_count", { count: 5 }))).toBe("5 个分支");
		expect(String(inst.t("agent_settings_skills_builtin", { n: 1, count: 1 }))).toBe("1 个内置");
		expect(String(inst.t("agent_settings_skills_builtin", { n: 3, count: 3 }))).toBe("3 个内置");
	});

	it("Chinese has no plural category of its own — `_other` is what renders", async () => {
		const inst = await makeZh();
		// i18next's zh rule set is ["other"] only; pinning that keeps the
		// duplicated _one/_other values honest (both exist, both agree).
		const zhRules = new Intl.PluralRules("zh");
		expect(zhRules.select(1)).toBe("other");
		expect(zhRules.select(5)).toBe("other");
		expect(zhTable.branch_count_one).toBe(zhTable.branch_count_other);
	});
});
