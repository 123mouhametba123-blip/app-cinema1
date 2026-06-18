
if [ -z "$1" ]; then
    echo "Mode d'emploi : ./script.sh nomPage"
    exit 1
fi

nomPage="$1"

mkdir -p "$nomPage" 

cat > "$nomPage/$nomPage.js" <<'EOF'
const newpage = () => {
  injectStyles('style-commun', cssCommun);
  injectStyles('style-auth', cssAuth);

  return `
   
    <h1>bonjour</h1>

  `;
};
EOF

echo "Dossier '$nomPage' créé."
echo "Fichier '$nomPage/$nomPage.js' créé."
