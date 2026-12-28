import { describe, expect, it } from "vitest";

import { invalid, valid } from "./__fixtures__/rules.js";
import { parse } from "./parse.js";

describe("parse", () => {
    it("parse invalid", () => {
        for (const formula of invalid) {
            expect(() => parse(formula)).toThrow(Error);
        }
    });

    it("parse valid", () => {
        for (const [formula, result] of valid) {
            expect(parse(formula)).toStrictEqual(result);
        }
    });

    it("should clamp numbers to 32-bit integers", () => {
        const max = 2 ** 31 - 1;
        const huge = "9".repeat(310);

        expect(parse(`${max}n+${max}`)).toStrictEqual([max, max]);
        expect(parse(`${max + 1}n+${max + 1}`)).toStrictEqual([max, max]);
        expect(parse(huge)).toStrictEqual([0, max]);
        expect(parse(`${huge}n+${huge}`)).toStrictEqual([max, max]);
        expect(parse(`-${huge}n-${huge}`)).toStrictEqual([-max, -max]);
    });
});
