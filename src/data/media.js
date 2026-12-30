// Static deployments request files normally. The optional portable build
// resolves the same paths from its bundled media table.
export function media(path) {
  return import.meta.env.MODE === 'standalone' ? window.portfolioMedia[path] : path
}
