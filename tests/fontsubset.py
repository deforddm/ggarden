"""v1.198.1: the game's two fonts, Fredoka and Nunito, carry only the
letters and signs the game itself writes, so the one-file copy and the site
load less. The full fonts (Google Fonts' "latin" files) stay in
fonts/source/; this writes fonts/fredoka-latin.woff2 and
fonts/nunito-latin.woff2 from them. Every glyph kept is the same as in the
full font (outlines, widths, kerning, the weight axis); a letter the game
never writes, such as most letters with accents, is left out, and a browser
draws one of those, if ever typed, from another font.

Kept: every plain letter, digit, space and sign on a keyboard (U+0020 to
U+007E), every other character written anywhere in the game's own files
(index.html, css/style.css and src/), and a few common signs besides.
Needs fontTools and brotli (python3 -m pip install fonttools brotli).
Run from the repository: python3 tests/fontsubset.py [--check]"""
import glob, os, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
FONTS = ['fredoka-latin.woff2', 'nunito-latin.woff2']
EXTRA = '\u2018\u2019\u201c\u201d\u2013\u2014\u2026\u2022\u00b0\u00d7\u2212\u00b7\u00a0'


def game_chars():
    """every character written in the game's own files, escapes read as the
    characters they stand for"""
    out = set()
    files = sorted(glob.glob(os.path.join(ROOT, 'src', '**', '*.js'), recursive=True))
    files += [os.path.join(ROOT, 'index.html'), os.path.join(ROOT, 'css', 'style.css')]
    for f in files:
        s = open(f, encoding='utf8').read()
        s = re.sub(r'\\u\{([0-9a-fA-F]+)\}', lambda m: chr(int(m.group(1), 16)), s)
        s = re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m.group(1), 16)), s)
        s = re.sub(r'\\x([0-9a-fA-F]{2})', lambda m: chr(int(m.group(1), 16)), s)
        s = re.sub(r'&#(\d+);', lambda m: chr(int(m.group(1))), s)
        s = re.sub(r'&#x([0-9a-fA-F]+);', lambda m: chr(int(m.group(1), 16)), s)
        if f.endswith('.css'):
            s = re.sub(r'\\([0-9a-fA-F]{2,6}) ?', lambda m: chr(int(m.group(1), 16)), s)
        out |= set(c for c in s if not 0xd800 <= ord(c) <= 0xdfff)
    return out


def keep_set():
    k = set(range(0x20, 0x7f))
    k |= set(ord(c) for c in game_chars() if ord(c) > 0x7e)
    k |= set(ord(c) for c in EXTRA)
    return k


def make(name, keep):
    t = TTFont(os.path.join(ROOT, 'fonts', 'source', name), recalcTimestamp=False)
    cmap = t.getBestCmap()
    uni = sorted(u for u in cmap if u in keep)
    o = subset.Options()
    o.flavor = 'woff2'
    o.layout_features = ['*']
    o.name_IDs = ['*']
    o.name_languages = ['*']
    o.notdef_outline = True
    o.glyph_names = True
    o.legacy_kern = True
    o.hinting = True
    s = subset.Subsetter(o)
    s.populate(unicodes=uni)
    s.subset(t)
    t.flavor = 'woff2'
    path = os.path.join(ROOT, 'fonts', name)
    t.save(path)
    return uni, len(cmap)


if __name__ == '__main__':
    keep = keep_set()
    for n in FONTS:
        uni, was = make(n, keep)
        print('%s: %d of %d characters, %d -> %d bytes' % (n, len(uni), was,
              os.path.getsize(os.path.join(ROOT, 'fonts', 'source', n)), os.path.getsize(os.path.join(ROOT, 'fonts', n))))
