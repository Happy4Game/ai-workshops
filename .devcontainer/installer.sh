#!/usr/bin/env bash
# Préparation de l'environnement en ligne : agent de code, puis vérification du dépôt.

echo "Installation de l'agent Mistral Vibe..."
if curl -LsSf https://mistral.ai/vibe/install.sh | bash; then
  echo "Vibe est installé. Lancez-le avec la commande : vibe"
else
  echo "L'installation de Vibe a échoué. Relancez-la à la main :"
  echo "  curl -LsSf https://mistral.ai/vibe/install.sh | bash"
fi

echo "Vérification du dépôt..."
npm test
