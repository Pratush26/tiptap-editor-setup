# Tiptap Editor Setup

A rich text editor setup for Next.js projects using Tiptap.

## Installation

```
npm install @pratush26/tiptap-rte
```
1. In the root layout.tsx import this over the global.css import line
```
import "@pratush26/tiptap-rte/styles.css"
```
2. Where you want to use the editor, import like this
```
import { SimpleEditor } from "@pratush26/tiptap-rte"
```
3. Where you want to preview the editor data, import like this
```
import { SimpleEditorPreview } from "@pratush26/tiptap-rte/preview"
```
   Use the `/preview` entry on pages that only display content. It does not load tiptap or ProseMirror
   (about 5 KB instead of the whole editor). It has no `"use client"`, so it also works in Server Components.
   Importing from the package root (`@pratush26/tiptap-rte`) still works, but it adds the full editor to the page's JS.

   On display-only sites you can load just the preview styles instead of the full stylesheet:
```
import "@pratush26/tiptap-rte/preview.css"
```
4. If you want to use image uploader, then setup a api route /api/upload
## Package Details

[View Package on npm](https://www.npmjs.com/package/@pratush26/tiptap-rte)
