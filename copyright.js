'use strict';

const MAX_LINES = 20;
const MARKER = /copyright|\(c\)/i;

// A year (2xxx) or a year range (2xxx-2yyy, spaces around the dash allowed).
// The lookarounds skip numbers that are part of something else: identifiers,
// versions, dates (2024-01-05) and open ranges (2020-present).
const YEARS =
    /(?<![\w./]|\d\s*[-–])(2\d{3})(?:(\s*[-–]\s*)(2\d{3}))?(?![\w/]|\.\d|\s*[-–]\s*(?:\d|present\b|now\b))/gi;

/** Returns the updated line, or the same line if there is nothing to change. */
function updateLine(line, currentYear) {
    if (!MARKER.test(line)) {
        return line;
    }
    // Only the last match counts, so that "2018, 2020" becomes "2018, 2020-2026".
    const match = [...line.matchAll(YEARS)].pop();
    if (!match) {
        return line;
    }
    const [text, first, separator, second] = match;
    // Never move a year backwards (also protects against a wrong system clock).
    if (Number(second ?? first) >= currentYear) {
        return line;
    }
    const years = `${first}${separator ?? '-'}${currentYear}`;
    return line.slice(0, match.index) + years + line.slice(match.index + text.length);
}

module.exports = { MAX_LINES, updateLine };
