# Update Copyright Year on Save

On save, scans the top 20 lines for lines containing `Copyright` or `(c)`
(case-insensitive) and updates the year (current year shown as 2026):

| Before      | After       |
|-------------|-------------|
| `2024`      | `2024-2026` |
| `2020-2024` | `2020-2026` |

- Only the last year or range on a line is updated.
- Years equal to or later than the current year are left alone.
- Dates (`2024-01-05`) and open ranges (`2020-present`) are ignored.
- Disable with the `updateCopyrightYear.enabled` setting.

## Run

Open this folder in VS Code and press F5.

## Test

    node --test test/*.test.js

## Package

    ./scripts/package.sh

Needs Node 22 or newer with corepack.

Install the result with `code --install-extension update-copyright-year-on-save-0.0.1.vsix`.
