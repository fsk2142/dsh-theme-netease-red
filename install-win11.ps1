param(
    [string]$Profile = "web",
    [switch]$Uninstall
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

try {
    $ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
    $PkgName = "dsh-theme-netease-red"
    $TgzFile = Get-ChildItem -Path $ScriptDir -Filter "dsh-theme-netease-red-*.tgz" | Select-Object -First 1

    if (Get-Command "dsh" -ErrorAction SilentlyContinue) {
        $DshCmd = @("dsh")
    } elseif (Get-Command "npx" -ErrorAction SilentlyContinue) {
        $DshCmd = @("npx", "@deepseek-ai/dsh")
    } else {
        throw "未检测到 dsh 或 npx 命令，请先安装 Node.js (>= 24.9.0) 与 @deepseek-ai/dsh。"
    }

    if ($Uninstall) {
        Write-Host "[网易云红主题] 正在从 profile '$Profile' 卸载 $PkgName ..." -ForegroundColor Yellow
        if ($DshCmd.Length -eq 1) {
            & $DshCmd[0] plugin --profile $Profile remove $PkgName
        } else {
            & $DshCmd[0] $DshCmd[1] plugin --profile $Profile remove $PkgName
        }
        Write-Host "[完成] 已卸载，请重启 dsh $Profile 或刷新浏览器。" -ForegroundColor Green
    } else {
        $InstallTarget = if ($TgzFile) { $TgzFile.FullName } else { $ScriptDir }
        Write-Host "[网易云红主题] 正在安装到 profile '$Profile'：$InstallTarget" -ForegroundColor Cyan
        if ($DshCmd.Length -eq 1) {
            & $DshCmd[0] plugin --profile $Profile add $InstallTarget
        } else {
            & $DshCmd[0] $DshCmd[1] plugin --profile $Profile add $InstallTarget
        }
        Write-Host ""
        Write-Host "[安装成功] 重启 dsh web 并按 Ctrl+Shift+R 刷新浏览器即可生效。" -ForegroundColor Green
    }
}
catch {
    Write-Host ""
    Write-Host "[执行失败] $($_.Exception.Message)" -ForegroundColor Red
}
finally {
    Read-Host "按回车键退出"
}
