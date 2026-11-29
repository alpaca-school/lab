#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
for file in getto-distillation/{lab-core,model,game}.js; do node --check "$file"; done
node --test getto-distillation/model.test.cjs
npx --no-install playwright test getto-distillation/qa.spec.mjs --workers=2
