#!/bin/bash
NBERR=$(grep -e "^ERROR" lintes_report.txt | wc -l)
NBWARN=$(grep -e "^WARNING" lintes_report.txt | wc -l)

LAST_LINE=$(tail -n 2 lintes_report.txt)

color="green"
if [[ $NBERR > 0 ]]
then 
  color="red"
  else if [[ $NBWARN > 0 ]]
  then 
    color="orange"
  fi
fi
anybadge -o -l "LINT" -v "$LAST_LINE" -c "$color" -f "lint.svg"

#!/bin/bash
LAST_LINE=$(tail -n 1 lintes_report.txt)

# Utilisation d'une expression régulière pour extraire le nombre d'erreurs et de warnings
if [[ $LAST_LINE =~ ([0-9]+) \w+ \(([0-9]+) errors, ([0-9]+) warnings\) ]]; then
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
anybadge -o -l "LINT" -v "$NBERR erreurs $NBWARN warnings" -c "$color" -f "lint.svg"