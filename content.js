// Check if the current page is a local file or ends with .md/.markdown
if (document.contentType === 'text/plain' || document.contentType === 'text/markdown' || location.href.endsWith('.md') || location.href.endsWith('.markdown')) {

    // Chrome wraps raw text in a <pre> tag
    const pre = document.querySelector('body > pre');

    if (pre) {
        const markdownText = pre.innerText;

        // Convert Markdown to HTML
        const htmlContent = marked.parse(markdownText);

        // Replace body content
        document.body.innerHTML = `
            <div class="markdown-body">
                ${htmlContent}
            </div>
        `;

        // Add class to body for styling
        document.body.classList.add('markdown-mode');

        // Render Mermaid diagrams
        // marked.js renders ```mermaid blocks as <pre><code class="language-mermaid">...</code></pre>
        const mermaidBlocks = document.querySelectorAll('pre > code.language-mermaid');

        if (mermaidBlocks.length > 0) {
            // Initialize mermaid with desired settings
            mermaid.initialize({
                startOnLoad: false,
                theme: 'default',
                securityLevel: 'loose',
            });

            mermaidBlocks.forEach((codeEl) => {
                const diagramSource = codeEl.textContent;
                const container = document.createElement('div');
                container.classList.add('mermaid');
                container.textContent = diagramSource;

                // Replace the <pre> wrapper with the mermaid div
                const preEl = codeEl.parentElement;
                preEl.replaceWith(container);
            });

            // Render all mermaid divs
            mermaid.run();
        }
    }
}
