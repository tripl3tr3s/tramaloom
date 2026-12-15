import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { EditorView } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";

// Colors are the --syntax-* roles (src/design/semantic.css), so they follow the theme; the token
// test checks each at 4.5:1 on the panels and dialogs that show code. Types are muted: readers can skip them.
const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.definitionKeyword, t.moduleKeyword, t.operatorKeyword], color: "var(--syntax-keyword)" },
  { tag: [t.string, t.special(t.string)], color: "var(--syntax-string)" },
  { tag: [t.number, t.bool, t.null], color: "var(--syntax-number)" },
  { tag: [t.lineComment, t.blockComment], color: "var(--syntax-comment)", fontStyle: "italic" },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "var(--syntax-function)" },
  { tag: [t.typeName, t.namespace], color: "var(--syntax-type)" },
  { tag: [t.propertyName, t.definition(t.propertyName)], color: "var(--syntax-property)" },
  { tag: [t.variableName, t.definition(t.variableName)], color: "var(--syntax-variable)" },
  { tag: [t.operator, t.punctuation, t.bracket, t.separator], color: "var(--syntax-punctuation)" },
]);

const theme = EditorView.theme(
  {
    "&": { height: "100%", fontSize: "12px", backgroundColor: "transparent", color: "var(--fg)" },
    "&.cm-focused": { outline: "none" },
    ".cm-scroller": { fontFamily: "var(--font-code)", lineHeight: "1.6" },
    ".cm-gutters": { backgroundColor: "transparent", color: "var(--fg-subtle)", border: "none" },
    ".cm-content": { caretColor: "var(--accent)" },
    ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--accent)" },
    ".cm-selectionBackground, &.cm-focused .cm-selectionBackground": { backgroundColor: "var(--selection) !important" },
  },
  // No { dark: true }: every color above is a role, so one theme serves light and dark.
);

/** Colors and layout shared by the code viewer and the script editor. */
export const codeLook = [syntaxHighlighting(highlight), theme];
