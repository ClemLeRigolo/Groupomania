#!/bin/bash
LAST_LINE=$(tail -n 2 lintes_report.txt | head -n 1)

# Utilisation de grep avec des expressions régulières pour extraire le nombre d'erreurs et de warnings
if echo "$LAST_LINE" | grep -E -q "([0-9]+) errors, ([0-9]+) warnings"; then
  NBERR=$(echo "$LAST_LINE" | grep -E -o "([0-9]+) errors, ([0-9]+) warnings" | cut -d " " -f 1)
  NBWARN=$(echo "$LAST_LINE" | grep -E -o "([0-9]+) errors, ([0-9]+) warnings" | cut -d " " -f 3)
else
  NBERR=0
  NBWARN=0
fi

color="green"
if [[ $NBERR -gt 0 ]]; then
  color="red"
elif [[ $NBWARN -gt 0 ]]; then
  color="orange"
fi
anybadge -o -l "LINT" -v "$NBERR erreurs $NBWARN warnings" -c "$color" -f "lint.svg"