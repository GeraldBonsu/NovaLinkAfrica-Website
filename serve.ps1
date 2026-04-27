# NovaLink Africa – Local Dev Server (no admin required)
$port = 3000
$root = "C:\Users\gappa\OneDrive\Desktop\Website Building"

$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css'
  '.js'   = 'application/javascript'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.gif'  = 'image/gif'
  '.svg'  = 'image/svg+xml'
  '.ico'  = 'image/x-icon'
  '.woff2'= 'font/woff2'
  '.woff' = 'font/woff'
  '.pdf'  = 'application/pdf'
}

$endpoint = New-Object System.Net.IPEndPoint([System.Net.IPAddress]::Loopback, $port)
$server   = New-Object System.Net.Sockets.TcpListener $endpoint
$server.Start()

Write-Host ""
Write-Host "  NovaLink Africa - Local Server" -ForegroundColor Cyan
Write-Host "  ================================" -ForegroundColor DarkGray
Write-Host "  http://localhost:$port" -ForegroundColor Green
Write-Host "  Press Ctrl+C to stop." -ForegroundColor DarkGray
Write-Host ""

Start-Process "http://localhost:$port"

function Send-Response {
  param($stream, $statusCode, $statusText, $contentType, $body)
  $statusLine = "HTTP/1.1 $statusCode $statusText`r`n"
  $headers    = "Content-Type: $contentType`r`nContent-Length: $($body.Length)`r`nConnection: close`r`nAccess-Control-Allow-Origin: *`r`n`r`n"
  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($statusLine + $headers)
  $stream.Write($headerBytes, 0, $headerBytes.Length)
  $stream.Write($body, 0, $body.Length)
}

try {
  while ($true) {
    if (-not $server.Pending()) { Start-Sleep -Milliseconds 50; continue }

    $client = $server.AcceptTcpClient()
    $stream = $client.GetStream()

    # Read request
    $buffer   = New-Object byte[] 4096
    $bytesRead = $stream.Read($buffer, 0, $buffer.Length)
    $request  = [System.Text.Encoding]::ASCII.GetString($buffer, 0, $bytesRead)

    # Parse path from first line  e.g. "GET /index.html HTTP/1.1"
    $firstLine = ($request -split "`n")[0].Trim()
    $parts     = $firstLine -split ' '
    $urlPath   = if ($parts.Count -ge 2) { $parts[1] } else { '/' }

    # Strip query string
    $urlPath = ($urlPath -split '\?')[0]

    # Decode URL
    $urlPath = [System.Uri]::UnescapeDataString($urlPath)

    # Map to file
    $relPath = $urlPath.TrimStart('/').Replace('/', '\')
    if ($relPath -eq '' -or $relPath -eq '\') { $relPath = 'index.html' }
    $filePath = Join-Path $root $relPath

    Write-Host "  $($parts[0]) $urlPath" -ForegroundColor DarkGray

    if (Test-Path $filePath -PathType Leaf) {
      $ext      = [System.IO.Path]::GetExtension($filePath).ToLower()
      $mimeType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
      $bytes    = [System.IO.File]::ReadAllBytes($filePath)
      Send-Response $stream 200 'OK' $mimeType $bytes
    } else {
      $body = [System.Text.Encoding]::UTF8.GetBytes("<h1>404 Not Found</h1><p>$urlPath</p>")
      Send-Response $stream 404 'Not Found' 'text/html' $body
    }

    $stream.Flush()
    $stream.Close()
    $client.Close()
  }
} finally {
  $server.Stop()
  Write-Host "Server stopped." -ForegroundColor Yellow
}
