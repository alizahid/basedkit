// remark plugin: markdown links render as the library's Link. mapping `a` in
// mdx-components would turn every <a> written as JSX into a Link too, like a
// Card's render={<a />}, which then gets Link's color, underline and ring
export default function links() {
  const walk = (node) => {
    if (node.type === 'link') {
      node.data = { ...node.data, hName: 'Link' }
    }

    node.children?.forEach(walk)
  }

  return walk
}
