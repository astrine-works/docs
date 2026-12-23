#!/bin/sh
# Pull each project's docs/ from GitHub, then build the site.
set -e
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

for p in dynamo abhi; do
	git clone -q --depth 1 "https://github.com/astrine-works/$p" "$tmp/$p"
	rm -rf "$p"
	cp -r "$tmp/$p/docs" "$p"
done

rm -rf dynamo/superpowers # internal plans, not user docs
mv dynamo/README.md dynamo/index.md
cp pages/abhi.md abhi/index.md # abhi has no docs index of its own

# links that leave docs/ have to point at GitHub
sed -i 's#](\.\./examples/#](https://github.com/astrine-works/abhi/tree/master/examples/#g' abhi/*.md

npx vitepress build
