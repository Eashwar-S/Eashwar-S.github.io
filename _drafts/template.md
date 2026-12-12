---
title: "Your post title"
description: "One sentence. It shows under the title, in the Writing list, and in link previews."

# ---- Everything below is optional. Delete the lines you don't need. ----
kind: "Research note"
image: /assets/img/posts/example/diagram.svg   # picture used when the link is shared
key_points:
  - "First takeaway, in one sentence."
  - "Second takeaway."
resources:
  - label: "Paper (PDF)"
    url: "https://example.com/paper.pdf"
  - label: "Code"
    url: "https://github.com/Eashwar-S"
cite: "E. Sathyamurthy. Your post title. Venue, 2027."
---

Write normal text here. **Bold**, *italic* and [links](https://example.com) work the usual way.
Leave a blank line between paragraphs.

## A section heading

### Equations

Put LaTeX between double dollar signs. Inside a sentence it stays inline, like $$ J(\theta) $$ here.
On its own paragraph it becomes a centered equation:

$$
J(\theta) = \mathbb{E}_{\tau \sim \pi_\theta} \left[ \sum_{t=0}^{T} \gamma^t r_t \right]
$$

### Images

Upload the image to `assets/img/posts/` first, then point to it:

![Three robots sharing bids for two tasks](/assets/img/posts/example/diagram.svg)

To add a caption, use this line instead:

{% include figure.html src="/assets/img/posts/example/diagram.svg" caption="Figure 1. Robots exchange bids before tasks are assigned." %}

### Code

```python
def bid(robot, task):
    """Lower cost means a better bid."""
    return distance(robot.position, task.position)
```

### Tables

| Method   | Bits per utility | Welfare lost |
|----------|------------------|--------------|
| Method A | 3                | 0.4%         |
| Method B | 3                | 1.6%         |

### Lists and quotes

- First point
- Second point

1. Step one
2. Step two

> A quote or a side note.

Videos are covered in the README cheat sheet.
