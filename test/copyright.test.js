'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { updateLine } = require('../copyright');

const cases = [
    ['// Copyright (C) 2024 Acme', '// Copyright (C) 2024-2026 Acme'],
    ['// Copyright (C) 2020-2024 Acme', '// Copyright (C) 2020-2026 Acme'],
    ['# COPYRIGHT 2020 - 2024', '# COPYRIGHT 2020 - 2026'],
    [' * (c)2021.', ' * (c)2021-2026.'],
    ['Copyright 2018, 2020 Foo', 'Copyright 2018, 2020-2026 Foo'],
    ['Copyright 2020 - Acme', 'Copyright 2020-2026 - Acme'],
    // unchanged
    ['// Copyright (C) 2024-2026 Acme'],
    ['// Copyright 2026 Acme'],
    ['// Copyright 2027 Acme'],
    ['// Copyright 2020-2030 Acme'],
    ['// Created 2020'],
    ['// Copyright 2020-present'],
    ['// Copyright, updated 2020-01-05'],
    ['x = f(c) + 0x2000;'],
    ['// Copyright 12020'],
];

for (const [input, expected = input] of cases) {
    test(input, () => assert.strictEqual(updateLine(input, 2026), expected));
}
