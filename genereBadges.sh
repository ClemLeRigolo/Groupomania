#!/bin/bash

# Génère un badge pour le rapport de lint JavaScript (ESLint)
js_lint_status=$(grep -cE '\berror\b' lintes_report.txt)
if [[ $js_lint_status -eq 0 ]]; then
  js_lint_color="green"
else
  js_lint_color="red"
fi
anybadge -l JavaScript -v $js_lint_status -f lintes_report.svg --label-bg $js_lint_color
