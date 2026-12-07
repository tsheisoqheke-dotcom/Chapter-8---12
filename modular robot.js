/*
Chapter 10 — Modular Robot Design

Suggested modules:

1. graph.js
   - buildGraph(edges)
   - Dependency: none

2. roads.js
   - roads
   - roadGraph
   - Dependencies: graph.js

3. village.js
   - VillageState
   - randomPick
   - Dependencies: roads.js

4. robots.js
   - randomRobot
   - mailRoute
   - routeRobot
   - findRoute
   - goalOrientedRobot
   - Dependencies: roads.js, village.js

5. runner.js
   - runRobot
   - Dependencies: village.js, robots.js

Diagram:

runner.js -> robots.js -> village.js -> roads.js -> graph.js
                    \          /
                     \-> roads.js

findRoute and graph search are also reusable, so they could be installed from an
existing package such as a general graph library. It is better to keep the
small Chapter 7 graph implementation in this exercise because its API is tiny,
and a package would add dependencies and abstraction not needed by the project.
For random selection, Math.random itself is sufficient; no package is needed.
*/