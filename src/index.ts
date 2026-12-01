import { SimpleEditor } from "./components/tiptap-templates/simple/simple-editor"
import { SimpleEditorPreview as PreviewImpl } from "./components/tiptap-templates/simple/simple-editor-preview"

export { SimpleEditor } from "./components/tiptap-templates/simple/simple-editor"
// export type { SimpleEditorProps } from "./components/tiptap-templates/simple/simple-editor"
export type SimpleEditorProps = React.ComponentProps<typeof SimpleEditor>

/**
 * @deprecated Import from "@pratush26/tiptap-rte/preview" instead.
 * Importing from the root pulls the whole tiptap editor into your bundle.
 */
export const SimpleEditorPreview = PreviewImpl
export { stripTrailingEmptyParagraphs } from "./components/tiptap-templates/simple/simple-editor-preview"
export { getCleanHTML, getCleanJSON, cleanEditorJson } from "./utils/clean-html"
export type SimpleEditorPreviewProps = React.ComponentProps<typeof SimpleEditorPreview>
// export { SimpleEditorPreviewProps } from "./components/tiptap-templates/simple/simple-editor-preview"
