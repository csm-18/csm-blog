---
title: "A tiny word counter in five languages"
description: "The same small text utility, written in Rust, Python, TypeScript, Go, and Bash."
pubDate: 2026-12-16
tags:
  - programming
  - tools
---

A word counter is a small example of how different languages offer different tools for the
same job. Each version below treats any run of whitespace as a separator.

## Rust

`split_whitespace` handles spaces, tabs, and newlines without needing to trim the input first.

```rust
fn count_words(text: &str) -> usize {
    text.split_whitespace().count()
}

fn main() {
    println!("{}", count_words("small tools, big ideas"));
}
```

## Python

Python's `str.split()` also splits on whitespace when no separator is supplied.

```python
def count_words(text: str) -> int:
    return len(text.split())


print(count_words("small tools, big ideas"))
```

## TypeScript

Here a regular expression matches one or more whitespace characters.

```ts
function countWords(text: string): number {
  const words = text.trim().split(/\s+/);
  return text.trim() === "" ? 0 : words.length;
}

console.log(countWords("small tools, big ideas"));
```

## Go

The standard library's `strings.Fields` splits on whitespace and returns the words.

```go
package main

import (
	"fmt"
	"strings"
)

func countWords(text string) int {
	return len(strings.Fields(text))
}

func main() {
	fmt.Println(countWords("small tools, big ideas"))
}
```

## Bash

For quick shell work, `wc -w` already counts whitespace-separated words.

```bash
text="small tools, big ideas"
printf '%s\n' "$text" | wc -w
```

These are intentionally small examples, not full command-line tools. From here, each one could
grow to read files, handle arguments, and report errors in the style of its language.
