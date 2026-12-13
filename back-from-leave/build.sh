#!/bin/sh
# Concatenate the source parts into one self-contained page.
cd "$(dirname "$0")"
{ cat src/1-head.html; echo '<script>'; cat src/2-data.js src/3-app.js src/4-camp.js; echo '</script>'; echo '</body></html>'; } > index.html
echo "built index.html ($(wc -c < index.html) bytes)"
