# Christopher Templeton

[Portfolio and blog](https://christophertempleton.github.io/) about eDiscovery data engineering and technology policy.

## Run the example

The small Python project explores what happens when an analyst changes the counting rule for a collection of emails and attachments. It uses only synthetic data, with short content labels in place of hashes. No installation beyond Python 3.9+ is needed.

    python3 audit.py
    python3 -m unittest -v

Expect six records, five distinct contents, two parent emails and one unmatched attachment. The interactive illustration on the site mirrors this fixed dataset. If you change the dataset, update the illustration and tests too. This AI-assisted teaching example assumes one level of attachments.

## Edit the site

- Edit index.html to change the introduction, project or methods note.
- Edit style.css to change the layout. The typewriter illustration is typewriter.svg.
- GitHub Pages uses Jekyll to build the site from the main branch. No ChatGPT account or external API is required.

## Publish a blog post

In GitHub, select Add file, then Create new file. Name the file using the publication date, for example `_posts/2026-01-10-reading-a-report.md`. The slash creates the folder. Use the actual publication date for your post. Paste the following, then replace the title and body.

```markdown
---
title: "Reading a report"
---
Write your first paragraph here.

## A closer look

Add a second paragraph here.
```

Choose Commit changes and describe what you added. GitHub Pages rebuilds the blog automatically. Entries appear on the homepage, newest first. Link to an entry by adding its filename slug to the URL, e.g. /#reading-a-report.

This repository and its history are public. Keep unpublished drafts, confidential documents and credentials outside it.
