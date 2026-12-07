# Circular Dependencies in CommonJS

When Node begins loading a CommonJS module, JavaScript execution starts from
the module wrapper. Immediately after module resolution starts, Node puts a
partially initialized `module.exports` object in the cache.

If module A requires B and B requires A, B receives A's cached, not-yet-finished
interface object. If B only uses A after A has finished loading, this can work;
if B reads a binding that A has not assigned yet, it may observe `undefined`.

Example:

```text
main
  -> A: cache A = partially initialized
  -> B: cache B = partially initialized
  -> A: return cached partial interface for A
  <- B finishes
  <- A finishes
```

The cache entry is added before a module's body finishes executing. Returning
that cached interface breaks the loading cycle, avoiding repeated loading and
unbounded recursion.
