#!/bin/bash
LAST_LINE=$(tail -n 2 lintes_report_back.txt | head -n 1)

# Utilisation de grep avec des expressions régulières pour extraire le nombre d'erreurs et de warnings
if echo "$LAST_LINE" | grep -E -q "([0-9]+) errors, ([0-9]+) warnings"; then
  NBERR=$(echo "$LAST_LINE" | grep -E -o "([0-9]+) errors, ([0-9]+) warnings" | cut -d " " -f 1)
  NBWARN=$(echo "$LAST_LINE" | grep -E -o "([0-9]+) errors, ([0-9]+) warnings" | cut -d " " -f 3)
else
  NBERR=0
  NBWARN=0
fi

LAST_LINE=$(tail -n 2 lintes_report_front.txt | head -n 1)

# Utilisation de grep avec des expressions régulières pour extraire le nombre d'erreurs et de warnings
if echo "$LAST_LINE" | grep -E -q "([0-9]+) errors, ([0-9]+) warnings"; then
  NBERR2=$(echo "$LAST_LINE" | grep -E -o "([0-9]+) errors, ([0-9]+) warnings" | cut -d " " -f 1)
  NBWARN2=$(echo "$LAST_LINE" | grep -E -o "([0-9]+) errors, ([0-9]+) warnings" | cut -d " " -f 3)
else
  NBERR2=0
  NBWARN2=0
fi

NBERR=$(($NBERR + $NBERR2))
NBWARN=$(($NBWARN + $NBWARN2))

color="green"
if [[ $NBERR -gt 0 ]]; then
  color="red"
elif [[ $NBWARN -gt 0 ]]; then
  color="orange"
fi
anybadge -o -l "LINT" -v "$NBERR erreurs $NBWARN warnings" -c "$color" -f "lint.svg"

TEST_REPORT="test_report.txt"

# Extraction des informations pertinentes à partir de la fin du fichier de rapport de tests
LAST_LINES=$(tail -n 6 $TEST_REPORT)

# Utilisation de grep avec des expressions régulières pour extraire les valeurs
if [[ $LAST_LINES =~ Tests:\ +([0-9]+)\ passed,\ ([0-9]+)\ total ]]; then
  TESTS_PASSED=${BASH_REMATCH[1]}
  TESTS_TOTAL=${BASH_REMATCH[2]}
else
  TESTS_PASSED=0
  TESTS_TOTAL=0
fi

# Détermination de la couleur du badge en fonction des résultats des tests
color="green"
if [[ $TESTS_PASSED -lt $TESTS_TOTAL ]]; then
  color="red"
fi

# Génération du badge SVG
anybadge -o -l "Test Backend" -v "$TESTS_PASSED / $TESTS_TOTAL" -c "$color" -f "test.svg"

COVERAGE_REPORT="test_report.txt"

# Recherche du tableau de couverture de code dans le rapport
COVERAGE_TABLE=$(grep -E -A 100 "File\ +\|\ +% Stmts\ +\|\ +% Branch\ +\|\ +% Funcs\ +\|\ +% Lines\ +\|\ +Uncovered Line #s" $COVERAGE_REPORT)

# Extraction de la couverture de code globale
if [[ $COVERAGE_TABLE =~ All\ files\ *\|\ *([0-9.]+) ]]; then
  CODE_COVERAGE=${BASH_REMATCH[1]}
else
  CODE_COVERAGE=0
fi

# Détermination de la couleur du badge en fonction de la couverture de code
coverage_color="green"
if [[ $(echo "$CODE_COVERAGE < 80" | bc) -eq 1 ]]; then
  coverage_color="red"
elif [[ $(echo "$CODE_COVERAGE < 90" | bc) -eq 1 ]]; then
  coverage_color="orange"
fi

anybadge -o -l "Coverage backend" -v "$CODE_COVERAGE%" -c "$coverage_color" -f "coverage.svg"

# Génération du badge pour le frontend depuis cypress_report.txt
FRONTEND_REPORT="cypress_report.txt"

# Extraction des informations pertinentes à partir de la fin du fichier de rapport de tests
LAST_LINES=$(tail -n 2 $FRONTEND_REPORT)

echo "$LAST_LINES"

# Extraction des tests totaux
TESTS_TOTAL=$(echo "$LAST_LINES" | cut -d ' ' -f 41)

# Extraction des tests passés
TESTS_PASSED=$(echo "$LAST_LINES" | cut -d ' ' -f 49)

# Détermination de la couleur du badge en fonction des résultats des tests
color="green"
if [[ $TESTS_PASSED -lt $TESTS_TOTAL ]]; then
  color="red"
fi

# Génération du badge SVG
anybadge -o -l "Test Frontend" -v "$TESTS_PASSED / $TESTS_TOTAL" -c "$color" -f "cypress.svg"