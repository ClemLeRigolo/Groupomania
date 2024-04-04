#!/bin/bash
LAST_LINE=$(tail -n 2 lintes_report.txt)

# Utilisation d'une expression régulière pour extraire le nombre d'erreurs et de warnings
if [[ $LAST_LINE =~ ([0-9]+) [[:alnum:]]+ \(([0-9]+) errors, ([0-9]+) warnings\) ]]; then
  NBERR=${BASH_REMATCH[2]}
  NBWARN=${BASH_REMATCH[3]}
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
anybadge -l "LINT" -v "$NBERR erreurs $NBWARN warnings" -c "$color" -f "lint.svg"

PASSED=$(grep -c "passed" test_report.txt)
TOTAL=$(grep -c "test" test_report.txt)

if [[ $PASSED -eq $TOTAL ]]; then
  LABEL="Tests Passed"
  COLOR="brightgreen"
else
  LABEL="Tests Failed"
  COLOR="red"
fi

anybadge -l "$LABEL" -v "$PASSED/$TOTAL" -c "$COLOR" -f "test.svg"