"use client";

import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags } from "@lezer/highlight";
import { useTheme } from "@/contexts/ThemeContext";

// The default fallback highlight style basicSetup wires in is intentionally
// muted. This mirrors a typical native Python editor's palette (VS Code
// Light+-ish) so keywords, strings, etc. actually stand out. Not marked as a
// fallback, so it takes priority over the default one for every tag it covers.
const pythonHighlightStyle = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.operatorKeyword, tags.definitionKeyword, tags.moduleKeyword], color: "#af00db", fontWeight: "600" },
  { tag: tags.string, color: "#a31515" },
  { tag: tags.comment, color: "#008000", fontStyle: "italic" },
  { tag: tags.number, color: "#098658" },
  { tag: [tags.bool, tags.null], color: "#0000ff" },
  { tag: [tags.function(tags.variableName), tags.function(tags.definition(tags.variableName))], color: "#795e26" },
  { tag: tags.definition(tags.variableName), color: "#001080" },
  { tag: [tags.className, tags.typeName], color: "#267f99" },
  { tag: tags.operator, color: "#000000" },
]);

const transparentBackground = EditorView.theme({
  "&": { backgroundColor: "transparent !important" },
});

export interface PythonEditorInnerProps {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  minHeight?: string;
  /** No border, line numbers or background, for use inside another box. */
  plain?: boolean;
}

export default function PythonEditorInner({
  value,
  onChange,
  readOnly = false,
  minHeight = "12rem",
  plain = false,
}: PythonEditorInnerProps) {
  // CodeMirror has no awareness of the site's own theme, so it's sourced
  // from the same context the nav toggle writes to. The custom light-tuned
  // highlight style (e.g. black operators) is only layered on in light mode
  // — on CodeMirror's bundled dark theme those colors would be unreadable.
  const { theme } = useTheme();

  return (
    <div
      className={
        plain ? undefined : "overflow-hidden rounded-md border border-border"
      }
    >
      <CodeMirror
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        editable={!readOnly}
        minHeight={minHeight}
        theme={theme}
        basicSetup={{
          // Autocompletion is off on purpose — don't let the editor write the
          // answer for a student who is learning.
          lineNumbers: !plain,
          foldGutter: false,
          autocompletion: false,
          highlightActiveLine: !readOnly && !plain,
        }}
        extensions={[
          python(),
          EditorView.lineWrapping,
          ...(theme === "light" ? [syntaxHighlighting(pythonHighlightStyle)] : []),
          ...(plain ? [transparentBackground] : []),
        ]}
        className="text-sm"
      />
    </div>
  );
}
