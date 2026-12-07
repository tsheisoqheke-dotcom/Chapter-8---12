# Real Promises Answers

Starting all file reads with `Promise.all` usually finishes sooner than
sequential `await` calls because they run together instead of waiting for each
file one at a time.

If a filename is misspelled, `readText(filename)` rejects. `Promise.all`
receives that rejection immediately and rejects its returned promise with the
same reason. The rejection propagates through `activityTable` without a custom
catch handler.
