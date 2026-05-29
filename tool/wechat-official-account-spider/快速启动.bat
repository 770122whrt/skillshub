@echo off
chcp 65001 >nul
cd /d "%~dp0scripts"

echo ==============================================
echo          微信公众号爬虫 快速启动
echo ==============================================
echo 1. 扫码登录公众号平台
echo 2. 爬取单个公众号文章（含正文）
echo 3. 仅爬取公众号文章URL（不含正文）
echo 4. 退出
echo ==============================================
set /p choice=请输入选项 (1-4): 

if "%choice%"=="1" (
    python main.py wechat login
    pause
    exit
)

if "%choice%"=="2" (
    set /p name=请输入公众号名称: 
    set /p pages=请输入爬取页数(默认10): 
    if "!pages!"=="" set pages=10
    python main.py wechat single "!name!" -p !pages! -c -o ../output/!name!_文章.csv
    echo 爬取完成！结果已保存到 output/!name!_文章.csv
    pause
    exit
)

if "%choice%"=="3" (
    set /p name=请输入公众号名称: 
    set /p pages=请输入爬取页数(默认10): 
    if "!pages!"=="" set pages=10
    python main.py wechat single "!name!" -p !pages! -o ../output/!name!_URL列表.csv
    echo 爬取完成！结果已保存到 output/!name!_URL列表.csv
    pause
    exit
)

if "%choice%"=="4" (
    exit
)

echo 输入错误，请重新运行
pause
