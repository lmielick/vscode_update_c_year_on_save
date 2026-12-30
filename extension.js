'use strict';

const vscode = require('vscode');
const { MAX_LINES, updateLine } = require('./copyright');

function getEdits(document) {
    const config = vscode.workspace.getConfiguration('updateCopyrightYear', document.uri);
    if (!config.get('enabled')) {
        return [];
    }
    const currentYear = new Date().getFullYear();
    const edits = [];
    for (let i = 0; i < Math.min(MAX_LINES, document.lineCount); i++) {
        const line = document.lineAt(i);
        const updated = updateLine(line.text, currentYear);
        if (updated !== line.text) {
            edits.push(vscode.TextEdit.replace(line.range, updated));
        }
    }
    return edits;
}

function activate(context) {
    // "Will save" lets the edits go into the same save, without saving twice.
    context.subscriptions.push(
        vscode.workspace.onWillSaveTextDocument((event) => {
            event.waitUntil(Promise.resolve(getEdits(event.document)));
        }),
    );
}

module.exports = { activate };
