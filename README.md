# Eashwar Sathyamurthy: personal site

Hosted by GitHub Pages. There is nothing to install: save a change in this repo and GitHub rebuilds the site in about a minute.

## Write a new post

1. Open `_drafts/template.md` and copy its contents.
2. In the `_posts` folder choose **Add file → Create new file**.
3. Name it `YYYY-MM-DD-short-title.md`, for example `2027-01-15-swarm-sizing.md`.
   The date is the publish date. The rest becomes the address: `/post/swarm-sizing/`.
4. Paste, change the title and description at the top, and write the post underneath.
5. Click **Commit changes**. The post goes live and shows up first under Writing on the home page.

Tip: press `.` on the repo page to open a full editor in the browser, with a live preview.

### Cheat sheet

| You want | You write |
|---|---|
| Section heading | `## Heading` |
| Bold, italic | `**bold**`, `*italic*` |
| Link | `[text](https://example.com)` |
| Image | `![what it shows](/assets/img/posts/my-post/fig1.png)` |
| Image with caption | `{% include figure.html src="/assets/img/posts/my-post/fig1.png" caption="Figure 1. ..." %}` |
| Equation in a sentence | `$$ a^2 + b^2 = c^2 $$` inside the sentence |
| Equation on its own line | a blank line, `$$ ... $$`, a blank line |
| Code | three backticks, the language name, the code, three backticks |
| Table | `| A | B |` rows with a `|---|---|` line under the header |
| YouTube video | `{% include youtube.html id="VIDEO_ID" %}` |
| Video file | `{% include video.html src="/assets/video/demo.mp4" %}` |

Notes:

- Equations use LaTeX. Always use double dollar signs, also for inline math.
- Upload images before you reference them: open `assets/img/posts`, then **Add file → Upload files**. One folder per post keeps things tidy.

### Optional extras at the top of a post

| Line | What it does |
|---|---|
| `key_points:` | Adds an "In short" box with your takeaways |
| `resources:` | Adds links (paper, code, slides) inside that box |
| `cite:` | Adds a "Cite this" box with a copy button |
| `image:` | The picture shown when the link is shared on LinkedIn or X |
| `kind:` | A small label next to the date, such as "Research note" |

Every post gets share buttons (copy link, X, LinkedIn, email) automatically.

## Posts moved from the old site

The nine posts from the old Wix site are in `_posts` as `.html` files. They are plain HTML so they look exactly as they did. Edit them like any web page.

- Their images are in `assets/img/posts/<post-name>/`, videos in `assets/video/posts/<post-name>/`.
- Papers, slides and the CV are in `assets/files/`.
- The two interactive figures in "Reasoning Should Travel" are small pages in `assets/embeds/`.
- Code blocks sit between `{% highlight python %}` and `{% endhighlight %}`. Equations use `\( ... \)` inline and `\[ ... \]` on their own line.

New posts can be Markdown (`.md`), as described above.

## Edit the home page

Everything on the home page is in `index.html`. Each section starts with a comment that says how to add an item: copy one block and change the text.

- **Photo:** save it as `assets/img/profile.jpg`, then follow the comment in the intro section of `index.html`.
- **CV:** replace `assets/files/Eashwar_Sathyamurthy_CV.pdf` with a new PDF of the same name.
- **Colors:** the first lines of `assets/css/style.css`.

## Preview on your own computer (optional)

```
bundle install
bundle exec jekyll serve --drafts
```

Then open http://localhost:4000. `--drafts` also shows the files in `_drafts`.

## What is where

```
_config.yml          site settings (title, address, CV link)
index.html           home page content
_posts/              published posts, one file each
_drafts/             unpublished posts and the post template
_layouts/            page frame (default) and post page (post)
_includes/           figure, YouTube and video snippets
assets/css/style.css all styling
assets/js/site.js    copy buttons
assets/img/          photo and post images
assets/video/        post videos
assets/files/        CV, papers, slides
assets/embeds/       interactive figures used inside posts
```
