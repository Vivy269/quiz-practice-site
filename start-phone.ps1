<#
  题库练习 · 手机局域网访问启动器（无需 Python / Node，Windows 自带 PowerShell 即可）

  用法：
    powershell -ExecutionPolicy Bypass -File .\start-phone.ps1
    powershell -ExecutionPolicy Bypass -File .\start-phone.ps1 -Port 8080

  启动后窗口会显示手机应访问的地址，保持窗口不要关闭。
  按 Ctrl+C 停止服务。
#>

param(
  [int]$Port = 8000,
  [string]$Root = $PSScriptRoot
)

$ErrorActionPreference = 'Stop'

if (-not $Root) { $Root = (Get-Location).Path }
$Root = (Resolve-Path -LiteralPath $Root).Path

$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.htm'  = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'text/javascript; charset=utf-8'
  '.mjs'  = 'text/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.webmanifest' = 'application/manifest+json; charset=utf-8'
  '.txt'  = 'text/plain; charset=utf-8'
  '.md'   = 'text/plain; charset=utf-8'
  '.csv'  = 'text/csv; charset=utf-8'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.gif'  = 'image/gif'
  '.svg'  = 'image/svg+xml'
  '.ico'  = 'image/x-icon'
  '.wasm' = 'application/wasm'
  '.woff' = 'font/woff'
  '.woff2'= 'font/woff2'
  '.ttf'  = 'font/ttf'
  '.gz'   = 'application/gzip'
  '.map'  = 'application/json; charset=utf-8'
}

function Get-LanAddresses {
  $result = @()
  try {
    $result = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction Stop |
      Where-Object {
        $_.IPAddress -notlike '127.*' -and
        $_.IPAddress -notlike '169.254.*' -and
        $_.PrefixOrigin -ne 'WellKnown'
      } |
      Where-Object {
        # 排除 VMware / VirtualBox / Hyper-V / Meta 等虚拟网卡，手机无法访问
        $_.InterfaceAlias -notmatch 'VMware|VirtualBox|Hyper-V|Loopback|Meta|vEthernet|Tailscale|ZeroTier'
      } |
      Sort-Object -Property @{ Expression = { if ($_.InterfaceAlias -match 'WLAN|Wi-Fi|Wireless|无线|以太网|Ethernet') { 0 } else { 1 } } } |
      Select-Object -ExpandProperty IPAddress
  } catch {
    $result = @()
  }
  return @($result | Select-Object -Unique)
}

function Write-Response {
  param(
    [System.Net.Sockets.NetworkStream]$Stream,
    [int]$Status,
    [string]$Reason,
    [byte[]]$Body,
    [string]$ContentType,
    [bool]$HeadOnly
  )

  if ($null -eq $Body) { $Body = [byte[]]::new(0) }
  $header = "HTTP/1.1 $Status $Reason`r`n" +
            "Content-Type: $ContentType`r`n" +
            "Content-Length: $($Body.Length)`r`n" +
            "Cache-Control: no-cache`r`n" +
            "Connection: close`r`n" +
            "`r`n"
  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
  $Stream.Write($headerBytes, 0, $headerBytes.Length)
  if (-not $HeadOnly -and $Body.Length -gt 0) {
    $Stream.Write($Body, 0, $Body.Length)
  }
  $Stream.Flush()
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $Port)
try {
  $listener.Start()
} catch {
  Write-Host ""
  Write-Host "端口 $Port 启动失败：$($_.Exception.Message)" -ForegroundColor Red
  Write-Host "可能已被占用，换一个端口重试，例如：" -ForegroundColor Yellow
  Write-Host "  powershell -ExecutionPolicy Bypass -File .\start-phone.ps1 -Port 8080"
  exit 1
}

$lan = Get-LanAddresses

Write-Host ""
Write-Host "题库练习 已启动（静态服务，无后端）" -ForegroundColor Green
Write-Host "目录：$Root"
Write-Host ""
Write-Host "本机访问：" -ForegroundColor Cyan
Write-Host "  http://localhost:$Port/"
if ($lan.Count -gt 0) {
  Write-Host ""
  Write-Host "手机访问（需与电脑连同一个 Wi-Fi）：" -ForegroundColor Cyan
  foreach ($ip in $lan) {
    Write-Host "  http://${ip}:$Port/" -ForegroundColor Yellow
  }
} else {
  Write-Host "未检测到局域网 IPv4 地址，请确认电脑已连接 Wi-Fi 或网线。" -ForegroundColor Yellow
}
Write-Host ""
Write-Host "首次启动如弹出 Windows 防火墙提示，请勾选「专用网络」并允许访问。" -ForegroundColor DarkGray
Write-Host "保持此窗口开启；按 Ctrl+C 停止服务。" -ForegroundColor DarkGray
Write-Host ""

$rootFull = [System.IO.Path]::GetFullPath($Root + [System.IO.Path]::DirectorySeparatorChar)

while ($true) {
  $client = $null
  try {
    $client = $listener.AcceptTcpClient()
    $client.ReceiveTimeout = 5000
    $client.SendTimeout = 10000
    $stream = $client.GetStream()

    $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII, $false, 8192, $true)
    $requestLine = $reader.ReadLine()
    if ([string]::IsNullOrWhiteSpace($requestLine)) { $client.Close(); continue }

    $parts = $requestLine -split ' '
    $method = $parts[0]
    $rawTarget = if ($parts.Length -ge 2) { $parts[1] } else { '/' }

    # 读完请求头，避免客户端等待
    while ($true) {
      $line = $reader.ReadLine()
      if ($null -eq $line -or $line -eq '') { break }
    }

    $headOnly = ($method -eq 'HEAD')
    if ($method -ne 'GET' -and $method -ne 'HEAD') {
      Write-Response -Stream $stream -Status 405 -Reason 'Method Not Allowed' -Body ([System.Text.Encoding]::UTF8.GetBytes('Method Not Allowed')) -ContentType 'text/plain; charset=utf-8' -HeadOnly $false
      $client.Close(); continue
    }

    $path = $rawTarget
    $queryIndex = $path.IndexOf('?')
    if ($queryIndex -ge 0) { $path = $path.Substring(0, $queryIndex) }
    $hashIndex = $path.IndexOf('#')
    if ($hashIndex -ge 0) { $path = $path.Substring(0, $hashIndex) }

    $path = [System.Uri]::UnescapeDataString($path)
    if ($path -eq '/' -or $path -eq '') { $path = '/index.html' }

    $relative = $path.TrimStart('/') -replace '/', [System.IO.Path]::DirectorySeparatorChar
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $relative))

    # 阻止目录穿越
    if (-not $fullPath.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
      Write-Response -Stream $stream -Status 403 -Reason 'Forbidden' -Body ([System.Text.Encoding]::UTF8.GetBytes('Forbidden')) -ContentType 'text/plain; charset=utf-8' -HeadOnly $headOnly
      $client.Close(); continue
    }

    if (Test-Path -LiteralPath $fullPath -PathType Container) {
      $fullPath = Join-Path $fullPath 'index.html'
    }

    if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
      $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $path")
      Write-Response -Stream $stream -Status 404 -Reason 'Not Found' -Body $notFound -ContentType 'text/plain; charset=utf-8' -HeadOnly $headOnly
      $client.Close(); continue
    }

    $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
    $contentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }

    $bytes = [System.IO.File]::ReadAllBytes($fullPath)
    Write-Response -Stream $stream -Status 200 -Reason 'OK' -Body $bytes -ContentType $contentType -HeadOnly $headOnly
    $client.Close()
  } catch {
    if ($client) { try { $client.Close() } catch {} }
  }
}
