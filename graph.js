export function buildGraph(edges) {
  const graph = Object.create(null);

  function addEdge(from, to) {
    if (!(from in graph)) graph[from] = [];
    graph[from].push(to);
  }

  for (const [from, to] of edges) {
    addEdge(from, to);
  }

  return graph;
}