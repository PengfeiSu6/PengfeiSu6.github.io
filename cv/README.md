# Academic CV

English CV for Pengfei Su. The layout follows the public CV of Ruike Lyu
([ruikelyu/ruikelyu.github.io](https://github.com/ruikelyu/ruikelyu.github.io),
`files/CV_Ruike_Lyu.pdf`). That repository’s website theme is under the MIT
License, copyright 2016 Michael Rose. `Pengfei_Su_CV.tex` is an original LaTeX
file: it does not copy the theme’s code or Lyu’s text.

The website links to `Pengfei_Su_CV.pdf` (English) and `Pengfei_Su_CV_zh.pdf` (Chinese).
The Chinese pages’ CV button opens the Chinese PDF and also offers the English file.
The English pages stay on the English PDF.

## Why this is not generated from `data/profile.js`

`data/profile.js` is a ledger, and parts of it are older than the HTML pages
(for example the Ph.D. start month and some volume numbers). The English HTML
pages are the source of truth. A generator would either repeat those stale
fields or scrape HTML. A short LaTeX file is easier to correct in VS Code.

When a fact changes, update the website and both CV files in the same change.
Comments at the top of each `.tex` file list facts that are **not** on the
website, so they are left out of the PDF. Chinese wording comes from the
Chinese pages. Paper titles and journal names stay in English in both files.

## What to edit

Open `Pengfei_Su_CV.tex` or `Pengfei_Su_CV_zh.tex`.

- Header, appointments, education, projects, service, and awards are normal paragraphs.
- Papers and patents use `\pub{J.3}{...}`. The label is the number in brackets.
- Put new journal articles above `[J.3]` and raise the numbers, or add `[J.4]` at the top.
- Bold his name (`\textbf{P. Su}` in an English citation, `\textbf{苏鹏飞}` in a Chinese patent line).
- Mark a corresponding author with `*`, the same way the Research page does (`Y. Zhou*`).
- Link a paper title with `\href{https://doi.org/...}{title}` when the site has a DOI.

The Chinese file uses XeLaTeX and `ctex` with `fontset=fandol`. Fandol ships
with TeX Live and MiKTeX, so the build does not depend on a Windows system font.

Do not put TODO text in the PDF. Keep missing-data notes in the TeX comments.

## Rebuild on Windows (PowerShell)

Install TeX Live or MiKTeX, and make sure `pdflatex` and `xelatex` are on `PATH`.
The first compile may prompt MiKTeX to install `lmodern`, `microtype`, `ctex`, and Fandol.

```powershell
cd cv
pdflatex -interaction=nonstopmode -halt-on-error Pengfei_Su_CV.tex
pdflatex -interaction=nonstopmode -halt-on-error Pengfei_Su_CV.tex
xelatex -interaction=nonstopmode -halt-on-error Pengfei_Su_CV_zh.tex
xelatex -interaction=nonstopmode -halt-on-error Pengfei_Su_CV_zh.tex
```

Or run `.\build.ps1` from this folder. Each engine runs twice.

In VS Code, the LaTeX Workshop extension can build the English file with its
default pdfLaTeX recipe. For the Chinese file, set the recipe to XeLaTeX
(`% !TEX program = xelatex` is already the engine you should select for
`Pengfei_Su_CV_zh.tex`).

Commit the updated PDFs with the `.tex` files. The site links to the committed
PDFs. A GitHub Action compiles both on pull requests and on pushes to `main`,
and uploads the PDFs as a build artifact.

## Check

Each PDF should be two letter-size pages. Header: name, homepage, email, and
the research line from the site. There is no city, because the site does not
publish one. The Chinese PDF uses Fandol, which is embedded in the file.
