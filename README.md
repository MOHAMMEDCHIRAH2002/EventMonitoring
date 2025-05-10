# EventMon Installation
Make sure the following IIS modules are installed:
  - IIS CORS Module
  - URL Rewrite

Unzip Application folder and copy to App location (Default location : C:\inetpub\wwwroot)

## IIS Configuration

Create Application Pool "EventMonPool"
Change identity to a User with appropriate priveleges

Create Application "EventMon" Indicationg the App folder in Physical Path
Edit application permission to User with appropriate priveleges

In 'Advanced Settings' change Application Pool to "EventMonPool"

Edit Application Hosting File at : "C:\Windows\System32\inetsrv\config\applicationHost.config"

Line 77:
```bash

<section name="anonymousAuthentication" overrideModeDefault="Allow" />

```
Line 82:
```bash

<section name="windowsAuthentication" overrideModeDefault="Allow" />

```

## App Configuration
Edit config file at : ".\Web.config" Line 144 :

```bash

<add origin="app_hostname">

```

Edit JS file at : ".\ui\chunk-BQ3KHTWE.js" Line 12 :

```bash

{this.apiUrl="https://app_hostname/api"}

```

Edit JS file at : ".\eventmonapp\ui\chunk-7FO2LCVO.js" Line 767 :

```bash

this.piwebapiurl="https://app_hostname"

```
