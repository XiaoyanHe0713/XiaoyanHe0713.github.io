# Xiaoyan He

[Personal homepage](https://xiaoyanhe0713.github.io/) with research projects and interactive study companions. GitHub Pages serves the static files at the root of `main`.

## Languages

[English](https://xiaoyanhe0713.github.io/?lang=en) · [简体中文](https://xiaoyanhe0713.github.io/zh/) · [日本語](https://xiaoyanhe0713.github.io/ja/)

Each language has a complete HTML page. The globe menu switches languages in place and saves the choice in the browser for later visits to the root URL. The study companions and research papers retain their original languages.

Edit `tools/home.tpl` and `home/copy.js`, then run `node tools/build-home.cjs` and commit the three generated pages. The generator requires no packages. The shared assets in `home/` include illustrations, diagrams, styles, browser code and locally served fonts. Newsreader, DM Sans and the Chinese and Japanese subsets of Noto Sans and Noto Serif are distributed under the SIL Open Font License. See `home/fonts/` for the licenses.

## The Orbal Mathematician

Xiaoyan’s illustrated counterpart in Liberl is an original fan character inspired by *Trails in the Sky*. The portrait opens three short conversations. Each leads to one of the homepage sections, [Research Quests](https://xiaoyanhe0713.github.io/#research), [Bracer Notebook](https://xiaoyanhe0713.github.io/#notes) or [Guild Profile](https://xiaoyanhe0713.github.io/#about). The Zeiss story is fictional. The academic profile and project links describe Xiaoyan’s own work.

## Background gallery

Click or tap the banner artwork to advance through eight images. The arrow buttons move in either direction. The expand button shows each full illustration without cropping. The left and right arrow keys work while the artwork or gallery controls have focus. Escape closes the full view.

The supplied WebP illustrations in `home/wallpapers/` are © Nihon Falcom Corporation. They are displayed as supplied, with responsive framing in CSS. The initial sunset scene is in `tools/home.tpl` and the display order is in `home/site.js`. Changing languages keeps the selected image. Reloading starts at the sunset again.

## Study companions

- [Complex Analysis](https://xiaoyanhe0713.github.io/stein-complex-analysis/) follows Stein and Shakarchi, chapters 1, 2, 3 and 8.
- [Abstract Algebra](https://xiaoyanhe0713.github.io/dummit-abstract-algebra/) follows Dummit and Foote, chapters 1–5, 7, 8, 13 and 14.
- [Numerical Optimization](https://xiaoyanhe0713.github.io/numerical-optimization/) follows Xiangxiong Zhang’s MA 574 lecture notes with 16 interactive chapter experiments, worked examples, proofs and three appendices.
- [Ubiquitous Laplacian](https://xiaoyanhe0713.github.io/ubiquitous-laplacian/) is a separate graduate notebook. Its own unlock page handles the password.
- [Calculus Atlas](https://xiaoyanhe0713.github.io/calculus-atlas/) covers 35 MA 16200 Calculus II lessons.
- [Positivity-preserving DG](https://xiaoyanhe0713.github.io/dg-limiters/) explores gas dynamics, DG limiters and optimization with interactive examples and Python.
- [What a Price Can Tell Us](https://xiaoyanhe0713.github.io/what-a-price-can-tell-us/) accompanies Todd G. Buchholz’s *New Ideas from Dead Economists*.

These study materials are unofficial and independent of the books’ authors and publishers. The generated mathematics companions have a private notes vault as their source. Make changes to those companions in the source vault.

## Music and opening movie

The site loads third-party players only after a visitor requests them. The opening for *Trails in the Sky 2nd Chapter* follows the page language and uses the official uploads by [GungHo](https://www.youtube.com/watch?v=PrIMKm-7ink), [Clouded Leopard Entertainment](https://www.youtube.com/watch?v=n0sVP5aKjNQ) or [Nihon Falcom](https://www.youtube.com/watch?v=6NiqCCKaed4). The Spotify albums are Falcom Sound Team jdk’s [original SC soundtrack](https://www.falcom.co.jp/music-data/sora-sc-ost) and [SC Evolution](https://www.falcom.co.jp/music-data/mu-0086). Both appear as options in [the remake’s sound menu](https://www.falcom.co.jp/manual/sora2/page/02/02.html).

Falcom [announced January 27, 2027](https://www.falcom.co.jp/ir-data/20261030) for the new recordings. To add that edition once available, add a button to the `.editions` group in `tools/home.tpl` with its verified Spotify album ID in `data-album` and `aria-pressed="false"`, then regenerate the pages. The player reads the button list automatically. The site hosts no game footage or music files.

For a local preview, run `python -m http.server 8000 --bind 127.0.0.1` from this folder and visit [localhost](http://127.0.0.1:8000/).
