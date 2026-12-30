# rue-des-lilas

丁香街 Rue des Lilas：种菜、做法餐、坐火车游法国，边过日子边学法语的网页小游戏。

纯静态网页，没有构建步骤。用任意静态服务器打开 `index.html` 即可，例如 `python3 -m http.server`。

- `story.js` 剧情和对话，`words.js` 单词表，`scenes.js` 场景，`art.js` 插画，`game.js` 游戏逻辑
- `life.js` 商店、花园、动物、烹饪、地图
- `b1.js` B1 难度的听力、语法填空和第 9 到 12 章剧情
- `musee.js` 蒙马特、奥赛美术馆、塞纳河岸，名画讲解和画室
- `vie.js` 恋爱、结婚、孩子的成长
- `notes.js` 长按收藏的问题本和语法讲解，`gloss.js` 词典
- `render.js` 把场景画成蜡笔风
- `sw.js` 负责离线缓存
- 字体 Jost 和 Patrick Hand 的许可证见 `jost-LICENSE.txt`、`hand-LICENSE.txt`
- 动词变位数据来自 Lefff 词典（npm 包 french-verbs-lefff），许可证见 `lefff-LICENSE.txt`
