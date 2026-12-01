param(
    [string]$RemoteUrl = "https://github.com/fsk2142/dsh-theme-netease-red.git",
    [string]$Tag = "v0.1.11",
    [switch]$SkipTag
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

try {
    $ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
    Set-Location $ScriptDir

    if (-not (Get-Command "git" -ErrorAction SilentlyContinue)) {
        throw "未检测到 git 命令，请先安装 Git for Windows：https://git-scm.com/download/win"
    }

    # 检查 Git 用户名与邮箱，避免首次 commit 报错退出
    $gitName = (git config --get user.name 2>$null)
    $gitEmail = (git config --get user.email 2>$null)
    if (-not $gitName) {
        $inputName = Read-Host "检测到本机未配置 Git user.name，请输入你的 GitHub 用户名 (默认 fsk2142)"
        if (-not $inputName) { $inputName = "fsk2142" }
        git config user.name $inputName
    }
    if (-not $gitEmail) {
        $inputEmail = Read-Host "检测到本机未配置 Git user.email，请输入你的 GitHub 邮箱"
        if (-not $inputEmail) { throw "必须配置 user.email 才能提交 commit。" }
        git config user.email $inputEmail
    }

    if (-not (Test-Path ".git")) {
        Write-Host "[1/4] 初始化 Git 仓库 (branch: main)..." -ForegroundColor Cyan
        git init -b main
    }

    $remotes = @(git remote 2>$null)
    if ($remotes -contains "origin") {
        git remote set-url origin $RemoteUrl
    } else {
        git remote add origin $RemoteUrl
    }

    Write-Host "[2/4] 添加全部文件并提交..." -ForegroundColor Cyan
    git add -A
    $status = git status --porcelain
    if ($status) {
        git commit -m "feat: initial release $Tag (NetEase Red theme + token stats for DSH 0.2.2-rc.1+)"
    } else {
        Write-Host "工作区无新增变更，跳过 commit。" -ForegroundColor Yellow
    }

    Write-Host "[3/4] 推送 main 分支到 $RemoteUrl ..." -ForegroundColor Cyan
    git push -u origin main
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "提示：如果远程仓库已自带默认 README 导致被拒，可先同步再推：" -ForegroundColor Yellow
        Write-Host "  git pull --rebase origin main --allow-unrelated-histories" -ForegroundColor White
        Write-Host "  git push -u origin main" -ForegroundColor White
        throw "git push origin main 失败 (ExitCode=$LASTEXITCODE)"
    }

    if (-not $SkipTag) {
        Write-Host "[4/4] 推送标签 $Tag（触发 GitHub Actions 自动生成 Release .tgz）..." -ForegroundColor Cyan
        $hasTag = git tag -l $Tag
        if (-not $hasTag) {
            git tag -a $Tag -m "Release $Tag"
        }
        git push origin $Tag
    }

    Write-Host ""
    Write-Host "[推送成功] 约 1 分钟后即可在 Releases 看到自动打包的 .tgz：" -ForegroundColor Green
    Write-Host "  https://github.com/fsk2142/dsh-theme-netease-red/releases"
    Write-Host "DSH Desktop 安装直链：" -ForegroundColor Green
    Write-Host "  https://github.com/fsk2142/dsh-theme-netease-red/releases/latest/download/dsh-theme-netease-red.tgz"
}
catch {
    Write-Host ""
    Write-Host "[执行失败] $($_.Exception.Message)" -ForegroundColor Red
}
