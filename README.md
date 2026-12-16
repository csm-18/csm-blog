# csm-blog
This is my personal blog built with Astro. The site uses a dark-blue theme and stores posts as Markdown files in `src/content/blog/`.

## Get started

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

Astro prints the local URL (usually `http://localhost:4321`). Changes to pages and posts appear as you edit them.

To create and preview the production build:

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the site whenever changes are pushed to `main` (or when manually started from the Actions tab). It publishes the generated `dist/` folder to a `gh-pages` branch, creating that branch on the first successful deployment.

To enable it in GitHub, open **Settings → Pages**, choose **Deploy from a branch**, then select `gh-pages` and `/(root)`. The site URL is `https://csm-18.github.io/csm-blog/`. The deployment build uses `/csm-blog` as Astro's base path; local development keeps `/` as its base.

## Write a blog post

1. Add a Markdown file in `src/content/blog/`, such as `my-new-post.md`.
2. Add frontmatter at the top with a `title` and `description`; `tags` is optional:

   ```md
   ---
   title: "My new post"
   description: "A short summary shown in the blog list and page metadata."
   tags:
     - systems
   ---

   Write the post here using Markdown.
   ```

3. Save the file. The next time you run `npm run dev` or `npm run build`, the date script adds today's local date as `pubDate` if the post does not have one yet. The date is saved in the Markdown file and existing dates are never overwritten.
4. If the dev server is already running when you add a post, run `npm run dates` to add its date immediately (or restart the dev server).

You can set or change `pubDate` yourself using `YYYY-MM-DD`. This is the date shown on the site; it does not schedule a future deployment.

Posts are sorted by publication date on `/blogs/` and receive a page at `/blogs/<filename-without-extension>/`. For example, `src/content/blog/my-new-post.md` becomes `/blogs/my-new-post/` after a build.

## Markdown notes

Use `##` and `###` headings to structure a post, `**bold**` for emphasis, and backticks for inline code. Use fenced blocks with a language name for code examples:

````md
## A Rust example

```rust
fn main() {
    println!("Hello from the blog!");
}
```
````

Supported examples include `rust`, `python`, `ts`, `js`, `go`, and `bash`. Keep the frontmatter fields spelled exactly as shown: `title`, `description`, `pubDate`, and `tags`.

## Project structure

```text
src/
  content/
    blog/            Markdown blog posts
  pages/
    index.astro      Home page
    blogs/
      index.astro    Blog post list
      [slug].astro   Individual post page
  layouts/
    Layout.astro     Shared layout and site theme
  content.config.ts  Blog frontmatter schema
scripts/
  ensure-pub-dates.js  Adds pubDate to posts that don't have one
```
