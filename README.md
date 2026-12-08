# 客語拼音對照與歌曲創作靈感

以 Flask、原生 JavaScript 與 CSS 製作的客語學習及歌曲發想小工具，詞條含英、日、韓對照與近似讀音，並附客語 IPA、漢語拼音與注音參考。詞彙資料是創作示範；拼音標示四縣腔，羅馬字調號是閱讀輔助，正式教學或公開發佈前請由熟悉客語者校訂字音、詞義與腔調。

## 目錄結構

```text
.
├── app.py
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── app.js
```

## 本機啟動

需要 Python 3.10 或更新版本。在專案資料夾執行：

```bash
python -m venv .venv
# Windows PowerShell
.venv\Scripts\Activate.ps1
# macOS / Linux：source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

瀏覽 `http://127.0.0.1:5000`。

## 推上 GitHub

先在 GitHub 建立空白 repository，再於專案資料夾執行，並以 repository 網址取代佔位文字：

```bash
git init
git add .
git commit -m "Build Hakka songwriting inspiration app"
git branch -M main
git remote add origin <你的 GitHub repository URL>
git push -u origin main
```

## 部署至 Render

1. 在 Render 選 **New + → Web Service**，連結 GitHub 並選取 repository。
2. Runtime 選 **Python 3**。
3. 設定 **Build Command**：`pip install -r requirements.txt`
4. 設定 **Start Command**：`gunicorn app:app`
5. 選擇方案並建立 Web Service。Render 會提供 `PORT` 環境變數；本機執行使用預設 `5000`。

本專案不需外部 API 金鑰；音樂提示詞在瀏覽器端組合。
