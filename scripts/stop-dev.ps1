# Arrete tous les serveurs Vite lances pour CE projet (et seulement celui-ci).
# Utilisation : npm run stop
# Pour voir ce qui serait arrete sans rien arreter : npm run stop -- -WhatIf

[CmdletBinding(SupportsShouldProcess)]
param()

# Charge l'outil de recherche de processus (evite des messages parasites avec -WhatIf)
$simulation = $WhatIfPreference
$WhatIfPreference = $false
Import-Module CimCmdlets
$WhatIfPreference = $simulation

# Dossier du projet = dossier parent de "scripts"
$projet = (Split-Path $PSScriptRoot -Parent).ToLower()

# On cherche les programmes "node" dont la ligne de commande
# contient le dossier du projet ET le mot "vite".
$serveurs = Get-CimInstance Win32_Process -Filter "Name='node.exe'" |
    Where-Object {
        $_.CommandLine -and
        $_.CommandLine.ToLower().Contains($projet) -and
        $_.CommandLine.ToLower().Contains('vite')
    }

if (-not $serveurs) {
    Write-Host "Aucun serveur Vite en cours pour ce projet."
    return
}

foreach ($s in $serveurs) {
    if ($PSCmdlet.ShouldProcess("PID $($s.ProcessId)", "Arreter le serveur Vite")) {
        Stop-Process -Id $s.ProcessId -Force
        Write-Host "Serveur Vite arrete (PID $($s.ProcessId))."
    }
}
