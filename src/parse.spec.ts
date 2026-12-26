import { describe, expect, it } from "vitest";
import { invalid, valid } from "./__fixtures__/rules.js";
import { parse } from "./parse.js";

describe("parse", () => {
    it("parse invalid", () => {
        for (const formula of invalid) {
            expect(() => parse(formula)).toThrowError(Error);
        }
    });

    it("parse long whitespace runs in linear time", () => {
        /*
         * Regression test: trimming must not backtrack quadratically on a
         * long interior whitespace run.
         */
        expect(parse(`2n${" ".repeat(100_000)}+1`)).toStrictEqual([2, 1]);
        expect(
            parse(`${" ".repeat(100_000)}odd${"\t".repeat(100_000)}`),
        ).toStrictEqual([2, 1]);
    });

    it("parse valid", () => {
        for (const [formula, result] of valid) {
            expect(parse(formula)).toStrictEqual(result);
        }
    });
});
