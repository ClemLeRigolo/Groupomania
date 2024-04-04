#!/bin/bash
NBERR=$(grep -e "^ERROR" lintes_report.txt | wc -l)
NBWARN=$(grep -e "^WARNING" lintes_report.txt | wc -l)
color="green"
if [[ $NBERR > 0 ]]
then 
  color="red"
  else if [[ $NBWARN > 0 ]]
  then 
    color="orange"
  fi
fi
anybadge -o -l "LINT" -v "$NBERR erreurs $NBWARN warnings" -c "$color" -f "lint.svg"