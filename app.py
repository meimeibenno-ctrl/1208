import os

from flask import Flask, jsonify, render_template

app = Flask(__name__)

# Learning and songwriting examples. Romanization is illustrative; have a
# fluent speaker verify dialect, spelling, and tones before public teaching use.
PHRASES = [
    {"hakka":"天光","roman":"四縣：tienˊ gongˊ","mandarin":"天亮","note":"tienˊ 表示天；gongˊ 有明亮之意。","category":"自然","tags":["清晨","光"],"meaning":"天色漸亮，適合描寫新的開始。"},
    {"hakka":"星仔","roman":"四縣：senˊ eˋ","mandarin":"星星","note":"仔（eˋ）常作親切的小稱。","category":"自然","tags":["夜晚","星空"],"meaning":"夜空裡細小而安靜的光。"},
    {"hakka":"山風","roman":"四縣：sanˊ fungˊ","mandarin":"山風","note":"sanˊ 為山，fungˊ 為風。","category":"自然","tags":["山","風"],"meaning":"穿過山林、帶著草木氣息的風。"},
    {"hakka":"落水","roman":"四縣：logˋ suiˋ","mandarin":"下雨","note":"也可描寫雨落下的動態。","category":"自然","tags":["雨","天氣"],"meaning":"雨聲落在屋簷與路面的景象。"},
    {"hakka":"花開","roman":"四縣：faˊ koiˊ","mandarin":"花開","note":"適合搭配春天、相逢等意象。","category":"自然","tags":["花","春天"],"meaning":"季節轉暖、希望慢慢展開。"},
    {"hakka":"溪水","roman":"四縣：kaiˊ suiˋ","mandarin":"溪水","note":"以水流聲營造流動感。","category":"自然","tags":["水","山林"],"meaning":"清澈流動，可比喻記憶或思念。"},
    {"hakka":"日頭","roman":"四縣：ngitˋ teuˇ","mandarin":"太陽","note":"日常常見的太陽說法。","category":"自然","tags":["陽光","白天"],"meaning":"溫暖的光，也可象徵陪伴。"},
    {"hakka":"月光光","roman":"四縣：ngietˋ gongˊ gongˊ","mandarin":"月亮明亮","note":"重疊形式帶有歌謠節奏感。","category":"自然","tags":["月亮","夜晚"],"meaning":"適合寫夜色、歸途與遠方的人。"},
    {"hakka":"想你","roman":"四縣：xiongˋ ngiˇ","mandarin":"想念你","note":"xiongˋ 表示想；ngiˇ 是你。","category":"情感","tags":["思念","牽掛"],"meaning":"直接而真摯地表達思念。"},
    {"hakka":"心肝","roman":"四縣：ximˊ gonˊ","mandarin":"心、心肝","note":"可作親暱稱呼，也指內心。","category":"情感","tags":["愛","內心"],"meaning":"把珍惜的人放在心裡。"},
    {"hakka":"毋使愁","roman":"四縣：mˇ siiˋ seuˇ","mandarin":"不用煩惱","note":"毋（mˇ）是否定詞。","category":"情感","tags":["安慰","希望"],"meaning":"像朋友一樣溫柔地給予安慰。"},
    {"hakka":"歡喜","roman":"四縣：fonˊ hiˋ","mandarin":"開心","note":"可描寫相聚或日常的小確幸。","category":"情感","tags":["快樂","相聚"],"meaning":"明亮、輕快的愉悅心情。"},
    {"hakka":"惜別","roman":"四縣：siaˋ pietˋ","mandarin":"珍惜離別","note":"適合描寫離開前的珍重。","category":"情感","tags":["離別","珍惜"],"meaning":"帶著不捨，也帶著祝福。"},
    {"hakka":"屋下","roman":"四縣：vugˋ haˊ","mandarin":"家裡","note":"屋下常指家中、家裡。","category":"生活","tags":["家","歸屬"],"meaning":"熟悉的屋簷與安心的所在。"},
    {"hakka":"食飯","roman":"四縣：siidˋ fanˋ","mandarin":"吃飯","note":"可延伸到家人圍桌的場景。","category":"生活","tags":["吃飯","日常"],"meaning":"平凡的一餐，藏著家人的關心。"},
    {"hakka":"行路","roman":"四縣：hangˇ luˋ","mandarin":"走路","note":"可寫回家的路或人生旅程。","category":"生活","tags":["路","旅行"],"meaning":"一步一步往想去的地方前進。"},
    {"hakka":"煮茶","roman":"四縣：zuˋ caˇ","mandarin":"煮茶","note":"茶香可作記憶與款待的象徵。","category":"生活","tags":["茶","相聚"],"meaning":"慢下來分享一段安靜時光。"},
    {"hakka":"老屋","roman":"四縣：loˊ vugˋ","mandarin":"老房子","note":"可搭配木窗、灶下等細節。","category":"生活","tags":["記憶","故鄉"],"meaning":"承載家族記憶與歲月的所在。"},
    {"hakka":"山歌","roman":"四縣：sanˊ goˊ","mandarin":"山歌","note":"以歌聲回應山谷的想像。","category":"音樂","tags":["歌唱","山林"],"meaning":"在山野間唱出生活與情感。"},
    {"hakka":"弦仔聲","roman":"四縣：hienˇ eˋ shangˊ","mandarin":"弦樂聲","note":"可想像月琴或弦樂的音色。","category":"音樂","tags":["弦樂","旋律"],"meaning":"細緻悠長的聲音，牽引故事前進。"},
]


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/api/phrases")
def phrases():
    return jsonify(PHRASES)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
