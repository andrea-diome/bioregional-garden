# Quick Reference: Rewrite Organization Notes

## The Command

```bash
rewrite-org "3 🌼 Flowers/Organizations/[Organization Name].md"
```

## Examples

```bash
# Full path
rewrite-org "3 🌼 Flowers/Organizations/Salmon Nation.md"

# Works from anywhere in the project
rewrite-org "Acción Serrana.md"  # (automatically finds in Organizations folder)
```

## Then What?

1. **Copy the source files list** from the output
2. **In a new AI chat**, use this prompt:

```
I want to rewrite the organization note for [Org Name].

The script found these source files:
- [File 1.md]
- [File 2.md]

Please rewrite with better flow, factual content, and convert [[references]] to markdown links.
```

## That's It!

The AI will read everything and rewrite it for you.

