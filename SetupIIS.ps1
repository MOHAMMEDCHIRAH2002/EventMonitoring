[CmdletBinding()]
param (
    [string]$AppPoolName = "EventMonPool",
    [string]$AppName = "EventMon",
    [string]$SitePath,
    [string]$HostName,
    [string]$PIServerName,
    [string]$AFDatabaseName,
	[string]$UserName,
	[string]$Password
)

# --- Start logging ---
$logPath = Join-Path $SitePath "install_log.txt"
Start-Transcript -Path $logPath -Append

Write-Host "Starting Setup: $AppName"
Write-Host "UserName: $UserName"


Import-Module WebAdministration

# 1. Create Application Pool
if (-not (Test-Path "IIS:\AppPools\$AppPoolName")) {
    New-WebAppPool -Name $AppPoolName
    Set-ItemProperty IIS:\AppPools\$appPoolName -Name processModel.identityType -Value SpecificUser
	Set-ItemProperty "IIS:\AppPools\$AppPoolName" -Name processModel.userName -Value $UserName
    Set-ItemProperty "IIS:\AppPools\$AppPoolName" -Name processModel.password -Value $password
    
    Write-Host "App Pool created: $AppPoolName"
}

# 2. Ensure app is mapped under Default Web Site
try {
    $app = Get-WebApplication -Site "Default Web Site" | Where-Object { $_.Path -eq "/$AppName" }
} catch {
    Write-Warning "Failed to get web application for $AppName"
    $app = $null
}

if ($null -eq $app) {
    New-WebApplication -Site "Default Web Site" -Name $AppName -PhysicalPath $SitePath -ApplicationPool $AppPoolName
}


# 4. Update Web.config using XML parsing
$configPath = Join-Path $SitePath "Web.config"
Write-Host "Updating Web.config at $configPath"

[xml]$xml = Get-Content $configPath

$corsNode = $xml.SelectSingleNode("//configuration/system.webServer/cors/add")
$corsNode.Attributes["origin"].Value = $HostName
Write-Host "CORS origin updated to: $HostName"

$settings = $xml.configuration.appSettings.add
foreach ($add in $settings) {
    switch ($add.key) {
        "PIServerName"   { $add.value = $PIServerName; break }
        "AFDatabaseName" { $add.value = $AFDatabaseName; break }
    }
}

$xml.Save($configPath)
Write-Host "Web.config values updated."

# 5. Update .js URLs (corrected escaping)
$jsFiles = Get-ChildItem -Path $SitePath -Recurse -Include *.js -ErrorAction SilentlyContinue
foreach ($file in $jsFiles) {
    $content = Get-Content $file.FullName -Raw

    $content = $content `
        -replace '<AppHostName>', "$HostName" `
        -replace '<AppHostName>', "$HostName"

    $content | Set-Content -Encoding UTF8 $file.FullName
}
Write-Host "JS URLs updated."


# 6. Set authentication override
$ahPath = "$env:windir\System32\inetsrv\config\applicationHost.config"
$backupPath = "$ahPath.bak_$(Get-Date -Format 'yyyyMMdd_HHmmss')"
Copy-Item $ahPath $backupPath -Force
Write-Host "Backup saved to $backupPath"

[xml]$xml = Get-Content $ahPath

# Unlock anonymousAuthentication
$anonNode = $xml.SelectSingleNode("//configuration/configSections/sectionGroup[@name='system.webServer']/sectionGroup[@name='security']/sectionGroup[@name='authentication']/section[@name='anonymousAuthentication']")
if ($anonNode -and $anonNode.overrideModeDefault -ne "Allow") {
    $anonNode.overrideModeDefault = "Allow"
}

# Unlock windowsAuthentication
$winNode = $xml.SelectSingleNode("//configuration/configSections/sectionGroup[@name='system.webServer']/sectionGroup[@name='security']/sectionGroup[@name='authentication']/section[@name='windowsAuthentication']")
if ($winNode -and $winNode.overrideModeDefault -ne "Allow") {
    $winNode.overrideModeDefault = "Allow"
}

$xml.Save($ahPath)
Write-Host "Sections unlocked globally. Please restart IIS."


Stop-Transcript