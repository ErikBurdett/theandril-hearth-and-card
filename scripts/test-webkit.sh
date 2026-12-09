#!/usr/bin/env bash
# Run the browser scenarios in Playwright's WebKit build (Safari's engine).
# WebKit's Linux build needs Ubuntu 24.04 libraries (libicu74, libxml2) that
# the Arch build host lacks, so it runs inside Playwright's Ubuntu image with
# this checkout and the host's browser cache mounted read-only; the image is
# used only for its system libraries, the browser is the project's own
# Playwright build (npx playwright install webkit). The container runs in the
# foreground and is removed on exit, failure or interruption.
# Usage: scripts/test-webkit.sh [playwright test arguments...]
set -eu
cd "$(dirname "$0")/.."
image=${PW_IMAGE:-mcr.microsoft.com/playwright:v1.61.1-noble}
name=hc-webkit-$$
trap 'docker rm -f "$name" >/dev/null 2>&1 || true' EXIT INT TERM HUP
docker run --rm --init --name "$name" --user "$(id -u):$(id -g)" \
  -e HOME=/tmp/home -e PLAYWRIGHT_BROWSERS_PATH=/ms-playwright \
  -e PW_BROWSER=webkit -e PW_WORKERS="${PW_WORKERS:-2}" \
  -v "$HOME/.cache/ms-playwright:/ms-playwright:ro" \
  -v "$PWD:$PWD" -w "$PWD" "$image" npx playwright test "$@"
