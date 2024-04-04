#!/bin/bash

# Génère un badge pour le rapport de lint HTML/CSS
html_css_lint_status=$(grep -cE '\berror\b' linthtml_report.txt)
if [[ $html_css_lint_status -eq 0 ]]; then
  html_css_lint_color="green"
else
  html_css_lint_color="red"
fi
anybadge -l HTML/CSS -v $html_css_lint_status -f linthtml_report.svg --label-bg $html_css_lint_color

# Génère un badge pour le rapport de lint JavaScript
js_lint_status=$(grep -cE '\berror\b' lintes_report.txt)
if [[ $js_lint_status -eq 0 ]]; then
  js_lint_color="green"
else
  js_lint_color="red"
fi
anybadge -l JavaScript -v $js_lint_status -f lintes_report.svg --label-bg $js_lint_color

# Génère un badge pour le déploiement des pages
pages_deploy_status=$(ls -1 public | wc -l)
if [[ $pages_deploy_status -gt 0 ]]; then
  pages_deploy_color="green"
else
  pages_deploy_color="red"
fi
anybadge -l Pages -v $pages_deploy_status -f pages_deploy.svg --label-bg $pages_deploy_color