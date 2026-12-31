// Puts the CSS inside index.html when the website is built,
// so the browser does not have to wait for a separate CSS file before it shows the page.
export function inlineCss() {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        return html.replace(/<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/g, (tag, file) => {
          const css = bundle?.[file]
          if (!css) return tag
          delete bundle[file]
          return `<style>${css.source}</style>`
        })
      },
    },
  }
}
