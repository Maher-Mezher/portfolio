// Puts the CSS and JavaScript inside index.html when the website is built,
// so one small file is enough to show the page and the browser never waits for a second one.
export function inlineCode() {
  return {
    name: 'inline-code',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        // takes a file out of the build, to put its content in the page
        const take = (file) => {
          const item = bundle?.[file]
          if (item) delete bundle[file]
          return item && String(item.code ?? item.source)
        }

        return html
          .replace(/<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/g, (tag, file) => {
            const css = take(file)
            return css ? `<style>${css}</style>` : tag
          })
          .replace(/<script type="module"[^>]*src="\/([^"]+\.js)"[^>]*><\/script>/g, (tag, file) => {
            const code = take(file)
            // text inside the code must not look like the end of the script to the browser
            return code ? `<script type="module">${code.replace(/<\/script|<!--/gi, (text) => `\\x3c${text.slice(1)}`)}</script>` : tag
          })
      },
    },
  }
}
