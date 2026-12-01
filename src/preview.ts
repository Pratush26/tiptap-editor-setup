// Lightweight entry: renders saved editor content without loading tiptap/ProseMirror.
// Import from "@pratush26/tiptap-rte/preview" on display-only pages.
import { SimpleEditorPreview } from "./components/tiptap-templates/simple/simple-editor-preview"

export {
  SimpleEditorPreview,
  stripTrailingEmptyParagraphs,
} from "./components/tiptap-templates/simple/simple-editor-preview"
export { cleanEditorJson } from "./utils/clean-html"
export type { JSONContent } from "@tiptap/core"
export type SimpleEditorPreviewProps = React.ComponentProps<typeof SimpleEditorPreview>
