# Local Markdown Viewer

## Overview
Local Markdown Viewer is a Chrome extension that automatically renders local and online Markdown (`.md`) files as clean, formatted HTML directly in your browser. It leverages `marked.js` for fast Markdown parsing and `mermaid.js` for rendering diagrams.

## Features
- **Automatic Rendering**: Seamlessly converts Markdown to HTML whenever you open a `.md` file.
- **Local & Online Support**: Works with local files (`file:///*`) as well as web URLs (`http://*/*.md`, `https://*/*.md`).
- **Diagram Support**: Built-in support for rendering Mermaid diagrams.
- **Custom Styling**: Applies clean, readable typography and styling out of the box.

## Installation

### For Users
1. Download or clone this repository.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** using the toggle switch in the top right corner.
4. Click the **Load unpacked** button.
5. Select the `chrome` directory containing this extension.

### Requirements for Local Files
To allow the extension to read local files:
1. Go to `chrome://extensions/`.
2. Find the "Local Markdown Viewer" extension.
3. Click on **Details**.
4. Scroll down and enable **Allow access to file URLs**.

## Included Libraries
- [marked.js](https://marked.js.org/) - A low-level markdown compiler.
- [mermaid.js](https://mermaid.js.org/) - Generation of diagram and flowchart from text in a similar manner as markdown.

## Files
- `manifest.json`: The Chrome extension configuration.
- `content.js`: Main logic that handles reading the Markdown text and replacing it with formatted HTML.
- `styles.css`: CSS styles applied to the rendered HTML.
- `marked.min.js`: The Marked library.
- `mermaid.min.js`: The Mermaid library.
