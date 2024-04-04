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

TEST_REPORT="test_report.txt"

# Extraction des informations pertinentes du fichier de rapport de tests
TEST_SUITES=$(grep -o "Test Suites: [0-9]\+ passed, [0-9]\+ total" $TEST_REPORT | grep -o "[0-9]\+ passed, [0-9]\+ total")
TESTS=$(grep -o "Tests: [0-9]\+ passed, [0-9]\+ total" $TEST_REPORT | grep -o "[0-9]\+ passed, [0-9]\+ total")
SNAPSHOTS=$(grep -o "Snapshots: [0-9]\+ total" $TEST_REPORT | grep -o "[0-9]\+ total")

# Extraction des valeurs numériques
TEST_SUITES_PASSED=$(echo $TEST_SUITES | grep -o "[0-9]\+" | head -n 1)
TEST_SUITES_TOTAL=$(echo $TEST_SUITES | grep -o "[0-9]\+$" | head -n 1)
TESTS_PASSED=$(echo $TESTS | grep -o "[0-9]\+" | head -n 1)
TESTS_TOTAL=$(echo $TESTS | grep -o "[0-9]\+$" | head -n 1)
SNAPSHOTS_TOTAL=$(echo $SNAPSHOTS | grep -o "[0-9]\+$" | head -n 1)

# Détermination de la couleur du badge en fonction des résultats des tests
color="green"
if [[ $TEST_SUITES_PASSED -lt $TEST_SUITES_TOTAL || $TESTS_PASSED -lt $TESTS_TOTAL || $SNAPSHOTS_TOTAL -gt 0 ]]; then
  color="red"
fi

# Génération du badge SVG
anybadge -o -l "Test Backend" -v "$TESTS_PASSED / $TESTS_TOTAL" -c "$color" -f "test.svg"