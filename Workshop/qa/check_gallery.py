"""Check embedded captures and exercise the local gallery controller using Node without a display."""
from argparse import ArgumentParser
from base64 import b64decode
from collections import Counter
from html.parser import HTMLParser
from io import BytesIO
import json
from pathlib import Path
import subprocess

from PIL import Image


class Captures(HTMLParser):
    def __init__(self):
        super().__init__()
        self.articles = []
        self.article = None

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == 'article':
            self.article = dict(group=data['data-group'], sizes=[], images=0, text=[])
            self.articles.append(self.article)
        if tag == 'figure':
            self.article['sizes'].append(data['data-size'])
        if tag == 'img':
            prefix, encoded = data['src'].split(',', 1)
            if prefix != 'data:image/png;base64':
                raise ValueError('Expected an embedded PNG')
            with Image.open(BytesIO(b64decode(encoded, validate=True)), formats=['PNG']) as image:
                image.verify()
            self.article['images'] += 1

    def handle_data(self, data):
        if self.article:
            self.article['text'].append(data)

    def handle_endtag(self, tag):
        if tag == 'article':
            sizes = self.article['sizes']
            expected = ['stock', '64x', '128x']
            if self.article['group'] == 'Interfaces':
                expected = expected[1:]
            elif self.article['group'] == 'Inventory' and sizes == ['Inventory']:
                expected = sizes
            if sizes != expected or len(expected) != self.article['images']:
                raise ValueError('Incomplete comparison ' + str(self.article['text'][:2]))
            self.article = None


def verify(path):
    checker = Captures()
    html = path.read_text(encoding='utf8')
    before, after = html.split('<script>')
    if after.partition('</script>')[0] != Path(__file__).with_name('gallery.template').read_text(
            encoding='utf8').split('<script>')[1].partition('</script>')[0]:
        raise ValueError('Unknown gallery script')
    for line in before.splitlines():
        checker.feed(line + '\n')
    checker.close()
    if checker.article or not checker.articles:
        raise ValueError('Incomplete gallery')
    command = ['node', str(Path(__file__).with_name('test_controls.cjs'))]
    subprocess.run(command, input=json.dumps(checker.articles), text=True, check=True)
    print(dict(Counter(article['group'] for article in checker.articles)),
          sum(article['images'] for article in checker.articles), 'verified captures')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('html', type=Path)
    verify(parser.parse_args().html)
