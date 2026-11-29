# Academic CV

English CV for Pengfei Su. The layout follows the public CV of Ruike Lyu
([ruikelyu/ruikelyu.github.io](https://github.com/ruikelyu/ruikelyu.github.io),
`files/CV_Ruike_Lyu.pdf`). That repository’s website theme is under the MIT
License, copyright 2016 Michael Rose. `Pengfei_Su_CV.tex` is an original LaTeX
file: it does not copy the theme’s code or Lyu’s text.

The PDF that the website links to is `Pengfei_Su_CV.pdf` in this folder.

## Why this is not generated from `data/profile.js`

`data/profile.js` is a ledger, and parts of it are older than the HTML pages
(for example the Ph.D. start month and some volume numbers). The English HTML
pages are the source of truth. A generator would either repeat those stale
fields or scrape HTML. A short LaTeX file is easier to correct in VS Code.

When a fact changes, update the website and this file in the same change.
Comments at the top of `Pengfei_Su_CV.tex` list facts that are **not** on the
website, so they are left out of the PDF.

## What to edit

Open `Pengfei_Su_CV.tex`.

- Header, appointments, education, projects, service, and awards are normal paragraphs.
- Papers and patents use `\pub{J.3}{...}`. The label is the number in brackets.
- Put new journal articles above `[J.3]` and raise the numbers, or add `[J.4]` at the top.
- Bold Pengfei Su’s name (`\textbf{P. Su}` or `\textbf{Pengfei Su}`).
- Mark a corresponding author with `*`, the same way the Research page does (`Y. Zhou*`).
- Link a paper title with `\href{https://doi.org/...}{title}` when the site has a DOI.

Do not put TODO text in the PDF. Keep missing-data notes in the TeX comments.

## Rebuild on Windows (PowerShell)

Install TeX Live or MiKTeX, and make sure `pdflatex` is on `PATH`.
The first compile may prompt MiKTeX to install `lmodern` and `microtype`.

```powershell
cd cv
pdflatex -interaction=nonstopmode -halt-on-error Pengfei_Su_CV.tex
pdflatex -interaction=nonstopmode -halt-on-error Pengfei_Su_CV.tex
```

Or run `.\build.ps1` from this folder. Run `pdflatex` twice so the PDF
bookmarks settle.

In VS Code, the LaTeX Workshop extension can build the file with its default
pdfLaTeX recipe. Open `Pengfei_Su_CV.tex` and use **Build LaTeX project**.

Commit the updated `Pengfei_Su_CV.pdf` with the `.tex` file. The site links
to the committed PDF. A GitHub Action also compiles `cv/` on pull requests
and on pushes to `main`, and uploads the PDF as a build artifact.

## Check

The PDF should be two letter-size pages. Header: name, homepage, email, and
the research line from the site. There is no city, because the site does not
publish one.
