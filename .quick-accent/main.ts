
import { Plugin } from "obsidian";
import { Prec } from "@codemirror/state";
import {
    EditorView,
    ViewPlugin,
    ViewUpdate,
    keymap
} from "@codemirror/view";

const GREEK: Record<string, string[]> = {
    a: ["\\alpha"],
    b: ["\\beta"],
    g: ["\\gamma"],
    d: ["\\delta"],
    e: ["\\epsilon", "\\varepsilon"],
    z: ["\\zeta"],
    h: ["\\eta"],
    q: ["\\theta", "\\vartheta"],
    i: ["\\iota"],
    k: ["\\kappa"],
    l: ["\\lambda"],
    m: ["\\mu"],
    n: ["\\nu"],
    x: ["\\xi"],
    p: ["\\pi"],
    r: ["\\rho", "\\varrho"],
    s: ["\\sigma", "\\varsigma"],
    t: ["\\tau"],
    u: ["\\upsilon"],
    f: ["\\phi", "\\varphi"],
    c: ["\\chi"],
    y: ["\\psi"],
    w: ["\\omega"],

    G: ["\\Gamma"],
    D: ["\\Delta"],
    Q: ["\\Theta"],
    L: ["\\Lambda"],
    X: ["\\Xi"],
    P: ["\\Pi"],
    S: ["\\Sigma"],
    U: ["\\Upsilon"],
    F: ["\\Phi"],
    Y: ["\\Psi"],
    W: ["\\Omega"]
};

interface LastTyped {
    from: number;
    to: number;
    letter: string;
}

interface Conversion {
    from: number;
    to: number;
    choices: string[];
    index: number;
}

function isInsideMath(doc: string, cursor: number): boolean {
    const lines = doc.slice(0, cursor).split("\n");

    let math = false;
    let display = false;
    let fenceChar = "";
    let fenceLength = 0;

    for (const line of lines) {
        const fence = line.match(/^\s*(`{3,}|~{3,})/);

        if (fence) {
            const marker = fence[1];
            const info = line.slice(fence[0].length).trim().toLowerCase();

            if (!fenceChar) {
                fenceChar = marker[0];
                fenceLength = marker.length;

                if (/^(math|latex)(?:\s|$)/.test(info)) {
                    math = true;
                }
            } else if (
                marker[0] === fenceChar &&
                marker.length >= fenceLength
            ) {
                fenceChar = "";
                fenceLength = 0;
                math = false;
            }
            continue;
        }

        if (fenceChar) continue;

        let inlineCode = false;

        for (let i = 0; i < line.length; i++) {
            const char = line[i];

            if (char === "`") {
                inlineCode = !inlineCode;
                continue;
            }

            if (inlineCode || char !== "$") continue;

            let slashes = 0;
            for (
                let j = i - 1;
                j >= 0 && line[j] === "\\";
                j--
            ) {
                slashes++;
            }

            if (slashes % 2 !== 0) continue;

            const double = line[i + 1] === "$";

            if (double) {
                if (display) {
                    display = false;
                    math = false;
                } else if (!math) {
                    display = true;
                    math = true;
                }
                i++;
            } else if (!display) {
                math = !math;
            }
        }
    }

    return math;
}

class GreekAccentEditor {
    lastTyped: LastTyped | null = null;
    conversion: Conversion | null = null;

    update(update: ViewUpdate) {
        console.log("Greek Quick Accent: Editor updated", {
            docChanged: update.docChanged,
            selection: update.state.selection.main.head
        });

        if (!update.docChanged) {
            if (update.selectionSet) {
                this.lastTyped = null;
                this.conversion = null;
            }
            return;
        }

        this.lastTyped = null;
        this.conversion = null;

        const changes: {
            from: number;
            to: number;
            text: string;
        }[] = [];

        update.changes.iterChanges(
            (_fromA, _toA, fromB, toB, inserted) => {
                changes.push({
                    from: fromB,
                    to: toB,
                    text: inserted.toString()
                });
            }
        );

        console.log("Greek Quick Accent: Changes", changes);

        if (changes.length !== 1) return;

        const change = changes[0];

        if (!/^[a-zA-Z]$/.test(change.text)) return;

        const selection = update.state.selection.main;

        if (
            !selection.empty ||
            selection.head !== change.to
        ) {
            return;
        }

        const doc = update.state.doc.toString();

        if (!isInsideMath(doc, change.to)) {
            console.log("Greek Quick Accent: Not inside math");
            return;
        }

        this.lastTyped = {
            from: change.from,
            to: change.to,
            letter: change.text
        };

        console.log("Greek Quick Accent: Remembered letter", this.lastTyped);
    }

    handleArrow(view: EditorView): boolean {
        console.log("Greek Quick Accent: Arrow detected");

        const selection = view.state.selection.main;

        if (!selection.empty) return false;

        const cursor = selection.head;
        const conversion = this.conversion;

        if (
            conversion &&
            cursor === conversion.to &&
            conversion.choices.length > 1 &&
            view.state.doc.sliceString(
                conversion.from,
                conversion.to
            ) === conversion.choices[conversion.index]
        ) {
            const nextIndex =
                (conversion.index + 1) % conversion.choices.length;

            const replacement = conversion.choices[nextIndex];

            view.dispatch({
                changes: {
                    from: conversion.from,
                    to: conversion.to,
                    insert: replacement
                },
                selection: {
                    anchor: conversion.from + replacement.length
                }
            });

            this.conversion = {
                from: conversion.from,
                to: conversion.from + replacement.length,
                choices: conversion.choices,
                index: nextIndex
            };

            return true;
        }

        const typed = this.lastTyped;

        console.log("Greek Quick Accent: Last typed", typed);

        if (!typed || cursor !== typed.to) return false;

        const choices = GREEK[typed.letter];

        if (!choices) return false;

        const replacement = choices[0];

        view.dispatch({
            changes: {
                from: typed.from,
                to: typed.to,
                insert: replacement
            },
            selection: {
                anchor: typed.from + replacement.length
            }
        });

        this.lastTyped = null;

        this.conversion = {
            from: typed.from,
            to: typed.from + replacement.length,
            choices,
            index: 0
        };

        console.log("Greek Quick Accent: Converted", replacement);

        return true;
    }
}

const greekAccentPlugin = ViewPlugin.fromClass(GreekAccentEditor);

export default class GreekQuickAccent extends Plugin {
    onload() {
        console.log("Greek Quick Accent: Plugin loaded");

        this.registerEditorExtension([
            greekAccentPlugin,

            Prec.highest(
                keymap.of([
                    {
                        key: "ArrowDown",
                        run: (view) => {
                            console.log("Greek Quick Accent: Arrow detected");

                            const plugin = view.plugin(greekAccentPlugin);

                            return plugin
                                ? plugin.handleArrow(view)
                                : false;
                        }
                    }
                ])
            )
        ]);
    }
}
