# Xiaoyan He

[Personal homepage](https://xiaoyanhe0713.github.io/) with research projects and interactive study companions. GitHub Pages serves the root of `main`. No build step is required.

The homepage lives in `index.html` and `home/`. The latter holds the styles, browser code, original landscape illustration, mathematical diagrams and locally served fonts. Newsreader and DM Sans are distributed under the SIL Open Font License, included in `home/fonts/`.

## The Orbal Mathematician

Xiaoyan’s illustrated counterpart in Liberl is an original fan character inspired by *Trails in the Sky*. The portrait opens three short conversations. Each leads to one of the homepage sections, [Research Quests](https://xiaoyanhe0713.github.io/#research), [Bracer Notebook](https://xiaoyanhe0713.github.io/#notes) or [Guild Profile](https://xiaoyanhe0713.github.io/#about). The Zeiss story is fictional. The academic profile and project links describe Xiaoyan’s own work.

## Study companions

- [Complex Analysis](https://xiaoyanhe0713.github.io/stein-complex-analysis/) follows Stein and Shakarchi, chapters 1, 2, 3 and 8.
- [Abstract Algebra](https://xiaoyanhe0713.github.io/dummit-abstract-algebra/) follows Dummit and Foote, chapters 1–5, 7, 8, 13 and 14.
- [Calculus Atlas](https://xiaoyanhe0713.github.io/calculus-atlas/) covers 35 MA 16200 Calculus II lessons.
- [What a Price Can Tell Us](https://xiaoyanhe0713.github.io/what-a-price-can-tell-us/) accompanies Todd G. Buchholz’s *New Ideas from Dead Economists*.

These study materials are unofficial and independent of the books’ authors and publishers. The generated mathematics companions have a private notes vault as their source. Make changes to those companions in the source vault.

## Music and opening movie

The site loads third-party players only after a visitor requests them. The opening is [GungHo’s official movie](https://www.youtube.com/watch?v=PrIMKm-7ink) for *Trails in the Sky 2nd Chapter*. The Spotify albums are Falcom Sound Team jdk’s [original SC soundtrack](https://www.falcom.co.jp/music-data/sora-sc-ost) and [SC Evolution](https://www.falcom.co.jp/music-data/mu-0086). Both appear as options in [the remake’s sound menu](https://www.falcom.co.jp/manual/sora2/page/02/02.html).

Falcom [announced January 27, 2027](https://www.falcom.co.jp/ir-data/20261030) for the new recordings. To add that edition once available, add a button to the `.editions` group in `index.html` with its verified Spotify album ID in `data-album` and `aria-pressed="false"`. The player reads the button list automatically. The site hosts no game footage or music files.

For a local preview, run `python -m http.server 8000 --bind 127.0.0.1` from this folder and visit [localhost](http://127.0.0.1:8000/).
