# Create public/images directory if it doesn't exist
$destDir = "C:\PROJECT\client\public\images"
if (-not (Test-Path $destDir)) {
    New-Item -ItemType Directory -Force -Path $destDir | Out-Null
    Write-Host "Created directory: $destDir"
}

# Copy local image files from Royal Print_files
$srcDir = "C:\PROJECT\Royal Print_files"
if (Test-Path $srcDir) {
    Write-Host "Copying local images from $srcDir..."
    $images = Get-ChildItem -Path $srcDir -File -Include *.png, *.jpg, *.jpeg, *.webp, *.gif, *.svg, *.ico
    foreach ($img in $images) {
        $destPath = Join-Path $destDir $img.Name
        Copy-Item -Path $img.FullName -Destination $destPath -Force
    }
    Write-Host "Copy complete!"
} else {
    Write-Warning "Source directory $srcDir not found!"
}

# Download remote slide images if they are missing
$slides = @(
    @{
        Url = "https://royalprintworld.com/wp-content/uploads/2022/07/4492561.jpg"
        Name = "4492561.jpg"
    },
    @{
        Url = "https://royalprintworld.com/wp-content/uploads/2023/04/288165891_391855889654233_1150823127448048691_n-1-1-1.png"
        Name = "288165891_391855889654233_1150823127448048691_n-1-1-1.png"
    },
    @{
        Url = "https://royalprintworld.com/wp-content/uploads/2022/07/Kent-Street-Studio-online-photo-printing.webp"
        Name = "Kent-Street-Studio-online-photo-printing.webp"
    }
)

# Use basic parsing for Invoke-WebRequest to avoid Internet Explorer engine setup prompts
foreach ($slide in $slides) {
    $targetPath = Join-Path $destDir $slide.Name
    if (-not (Test-Path $targetPath)) {
        Write-Host "Downloading $($slide.Name) from $($slide.Url)..."
        try {
            Invoke-WebRequest -Uri $slide.Url -OutFile $targetPath -UseBasicParsing -TimeoutSec 30
            Write-Host "Download successful!"
        } catch {
            Write-Warning "Failed to download $($slide.Name): $_"
        }
    } else {
        Write-Host "$($slide.Name) already exists."
    }
}
