# tree.ps1
param([string]$Path = ".")

$items = Get-ChildItem -Path $Path -Recurse -Directory | 
Where-Object { $_.FullName -notlike "*\node_modules\*" }

foreach ($item in $items) {
    $depth = ($item.FullName -split '\\').Count - ($Path -split '\\').Count
    "|" + ("--" * $depth) + " " + $item.Name
}
