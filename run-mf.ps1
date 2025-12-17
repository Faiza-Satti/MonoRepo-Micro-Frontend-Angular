Write-Host "Starting Angular Microfrontend Apps..." -ForegroundColor Cyan

Start-Process powershell -ArgumentList "npx ng serve host-app --port 4200"
Start-Process powershell -ArgumentList "npx ng serve tracking-app --port 4400"

# Optional: add more remotes later
# Start-Process powershell -ArgumentList "npx ng serve orders-app --port 4500"
# Start-Process powershell -ArgumentList "npx ng serve delivery-app --port 4600"
