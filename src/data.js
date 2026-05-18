// ------------------------ QUESTIONS --------------------------
// Each question: prompt(目標) + targetRender (the Markdown OUTPUT
// the user must reproduce) + answer + check(input).
const lines = (s) => s.replace(/\r\n/g, "\n").trim();

export const QUESTIONS = [
{
  id: "h1",
  label: "見出し H1",
  prompt: "見出し1の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "h1", text: "はじめに" },
  hint: "行頭に # と半角スペース。",
  answer: "# はじめに",
  check: (s) => /^#\s+はじめに\s*$/.test(s)
},
{
  id: "h2",
  label: "見出し H2",
  prompt: "見出し2の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "h2", text: "目次" },
  hint: "## と半角スペース。",
  answer: "## 目次",
  check: (s) => /^##\s+目次\s*$/.test(s)
},
{
  id: "h3",
  label: "見出し H3",
  prompt: "見出し3の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "h3", text: "概要" },
  hint: "### と半角スペース。",
  answer: "### 概要",
  check: (s) => /^###\s+概要\s*$/.test(s)
},
{
  id: "h4",
  label: "見出し H4",
  prompt: "見出し4の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "h4", text: "詳細" },
  hint: "#### と半角スペース。",
  answer: "#### 詳細",
  check: (s) => /^####\s+詳細\s*$/.test(s)
},
{
  id: "h5",
  label: "見出し H5",
  prompt: "見出し5の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "h5", text: "補足" },
  hint: "##### と半角スペース。",
  answer: "##### 補足",
  check: (s) => /^#####\s+補足\s*$/.test(s)
},
{
  id: "h6",
  label: "見出し H6",
  prompt: "見出し6の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "h6", text: "メモ" },
  hint: "###### と半角スペース。",
  answer: "###### メモ",
  check: (s) => /^######\s+メモ\s*$/.test(s)
},
{
  id: "paragraph",
  label: "段落",
  prompt: "段落の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "paragraph", text: "これは段落です。" },
  hint: "通常の文章をそのまま書くと段落になります。",
  answer: "これは段落です。",
  check: (s) => /^\s*これは段落です。\s*$/.test(s)
},
{
  id: "bold",
  label: "太字",
  prompt: "太字の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "bold", text: "重要" },
  hint: "アスタリスク2つ、またはアンダースコア2つで囲みます。",
  answer: "**重要**",
  check: (s) => /^\s*(\*\*重要\*\*|__重要__)\s*$/.test(s)
},
{
  id: "italic",
  label: "イタリック",
  prompt: "イタリックの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "italic", text: "memo" },
  hint: "アスタリスク1つ、またはアンダースコア1つで囲みます。",
  answer: "*memo*",
  check: (s) => /^\s*(\*memo\*|_memo_)\s*$/.test(s)
},
{
  id: "bold-italic",
  label: "太字イタリック",
  prompt: "太字かつイタリックの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "boldItalic", text: "重要" },
  hint: "アスタリスク3つで囲みます。",
  answer: "***重要***",
  check: (s) => /^\s*(\*\*\*重要\*\*\*|___重要___)\s*$/.test(s)
},
{
  id: "nested-bold-italic",
  label: "太字内イタリック",
  prompt: "太字の中にイタリックを含む表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "nestedBoldItalic", before: "これは", em: "非常に", after: "重要です" },
  hint: "外側を ** **、内側を _ _ で囲みます。",
  answer: "**これは _非常に_ 重要です**",
  check: (s) => /^\s*\*\*これは\s+[_*]非常に[_*]\s+重要です\*\*\s*$/.test(s)
},
{
  id: "strike",
  label: "取り消し線",
  prompt: "取り消し線の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "strike", text: "古い情報" },
  hint: "チルダ2つ ~~ で囲みます。",
  answer: "~~古い情報~~",
  check: (s) => /^\s*(~~古い情報~~|~古い情報~)\s*$/.test(s)
},
{
  id: "underline",
  label: "下線",
  prompt: "下線の表示になるよう、HTMLタグを使って書いてください。",
  targetRender: { tag: "underline", text: "下線" },
  hint: "<u> と </u> で囲みます。",
  answer: "<u>下線</u>",
  check: (s) => /^\s*(<u>下線<\/u>|<ins>下線<\/ins>)\s*$/i.test(s)
},
{
  id: "subscript",
  label: "下付き文字",
  prompt: "下付き文字の表示になるよう、HTMLタグを書いてください。",
  targetRender: { tag: "sub", before: "H", text: "2", after: "O" },
  hint: "<sub> と </sub> で囲みます。",
  answer: "H<sub>2</sub>O",
  check: (s) => /^\s*H<sub>2<\/sub>O\s*$/i.test(s)
},
{
  id: "superscript",
  label: "上付き文字",
  prompt: "上付き文字の表示になるよう、HTMLタグを書いてください。",
  targetRender: { tag: "sup", before: "x", text: "2", after: "" },
  hint: "<sup> と </sup> で囲みます。",
  answer: "x<sup>2</sup>",
  check: (s) => /^\s*x<sup>2<\/sup>\s*$/i.test(s)
},
{
  id: "code",
  label: "インラインコード",
  prompt: "インラインコードの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "code", text: "npm install" },
  hint: "バッククォート ` で囲みます。",
  answer: "`npm install`",
  check: (s) => /^\s*`npm install`\s*$/.test(s)
},
{
  id: "code-color",
  label: "カラーコード",
  prompt: "CSSカラーのコードスパン表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "code", text: "#ffce44" },
  hint: "色コードをバッククォートで囲みます。",
  answer: "`#ffce44`",
  check: (s) => /^\s*`#ffce44`\s*$/.test(s)
},
{
  id: "rgb-color-code",
  label: "RGBカラーコード",
  prompt: "RGBカラーのコードスパン表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "code", text: "rgb(9, 105, 218)" },
  hint: "rgb(...) をバッククォートで囲みます。",
  answer: "`rgb(9, 105, 218)`",
  check: (s) => /^\s*`rgb\(9,\s*105,\s*218\)`\s*$/.test(s)
},
{
  id: "hsl-color-code",
  label: "HSLカラーコード",
  prompt: "HSLカラーのコードスパン表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "code", text: "hsl(212, 92%, 45%)" },
  hint: "hsl(...) をバッククォートで囲みます。",
  answer: "`hsl(212, 92%, 45%)`",
  check: (s) => /^\s*`hsl\(212,\s*92%,\s*45%\)`\s*$/.test(s)
},
{
  id: "code-backtick",
  label: "バッククォート入りコード",
  prompt: "バッククォートを含むコードスパンの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "code", text: "`code`" },
  hint: "中身に ` を含む場合は、外側を2個以上のバッククォートで囲みます。",
  answer: "`` `code` ``",
  check: (s) => /^\s*``\s*`code`\s*``\s*$/.test(s)
},
{
  id: "code-block",
  label: "コードブロック",
  prompt: "複数行コードブロックの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "block", text: "console.log(\"Hello\");", lang: "js" },
  hint: "バッククォート3つで上下を囲みます。言語名も指定できます。",
  answer: "```js\nconsole.log(\"Hello\");\n```",
  check: (s) => /^\s*```(?:js|javascript)?\s*\nconsole\.log\("Hello"\);\s*\n```\s*$/.test(s)
},
{
  id: "code-file",
  label: "ファイル名付きコード",
  prompt: "ファイル名付きコードブロックの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "block", text: "console.log(\"Hi\");", lang: "js", file: "app.js" },
  hint: "言語名の後ろに :ファイル名 を付けます。",
  answer: "```js:app.js\nconsole.log(\"Hi\");\n```",
  check: (s) => /^\s*```(?:js|javascript):app\.js\s*\nconsole\.log\("Hi"\);\s*\n```\s*$/.test(s)
},
{
  id: "diff-code",
  label: "Diffコード",
  prompt: "差分表示のコードブロックになるよう、Markdownを書いてください。",
  targetRender: { tag: "block", text: "- old\n+ new", lang: "diff" },
  hint: "言語名に diff を指定し、削除行は -、追加行は + で始めます。",
  answer: "```diff\n- old\n+ new\n```",
  check: (s) => /^\s*```diff\s*\n-\s*old\s*\n\+\s*new\s*\n```\s*$/.test(s)
},
{
  id: "tilde-block",
  label: "チルダコード",
  prompt: "チルダを使ったコードブロックの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "block", text: "block", lang: "" },
  hint: "チルダ3つでもコードブロックを作れます。",
  answer: "~~~\nblock\n~~~",
  check: (s) => /^\s*~~~\s*\nblock\s*\n~~~\s*$/.test(s)
},
{
  id: "link",
  label: "リンク",
  prompt: "通常リンクの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "link", text: "Anthropic", url: "https://anthropic.com" },
  hint: "[テキスト](URL) の順。",
  answer: "[Anthropic](https://anthropic.com)",
  check: (s) => /^\s*\[Anthropic\]\(https:\/\/anthropic\.com\/?\)\s*$/.test(s)
},
{
  id: "link-title",
  label: "タイトル付きリンク",
  prompt: "タイトル付きリンクの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "link", text: "Qiita", url: "https://qiita.com", title: "Qiita Home" },
  hint: "URL の後ろに半角スペースと引用符付きタイトルを書きます。",
  answer: "[Qiita](https://qiita.com \"Qiita Home\")",
  check: (s) => /^\s*\[Qiita\]\(https:\/\/qiita\.com\/?\s+"Qiita Home"\)\s*$/.test(s)
},
{
  id: "reference-link",
  label: "参照リンク",
  prompt: "参照リンクの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "link", text: "公式", url: "https://example.com" },
  hint: "本文側は [テキスト][id]、別行で [id]: URL を定義します。",
  answer: "[公式][site]\n\n[site]: https://example.com",
  check: (s) => /^\s*\[公式\]\[site\]\s*\n\s*\n?\[site\]:\s*https:\/\/example\.com\/?\s*$/i.test(s)
},
{
  id: "autolink",
  label: "URLリンクカード",
  prompt: "URLだけのリンク表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "linkCard", url: "https://example.com" },
  hint: "URLだけを単独行で書きます。",
  answer: "https://example.com",
  check: (s) => /^\s*https:\/\/example\.com\/?\s*$/.test(s)
},
{
  id: "relative-link",
  label: "相対リンク",
  prompt: "リポジトリ内ファイルへの相対リンク表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "link", text: "ガイド", url: "docs/guide.md" },
  hint: "URL部分に docs/guide.md のような相対パスを書きます。",
  answer: "[ガイド](docs/guide.md)",
  check: (s) => /^\s*\[ガイド\]\(docs\/guide\.md\)\s*$/.test(s)
},
{
  id: "section-link",
  label: "セクションリンク",
  prompt: "見出しアンカーへのリンク表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "link", text: "設定へ", url: "#settings" },
  hint: "URL部分に #settings のようなフラグメントを書きます。",
  answer: "[設定へ](#settings)",
  check: (s) => /^\s*\[設定へ\]\(#settings\)\s*$/.test(s)
},
{
  id: "custom-anchor",
  label: "カスタムアンカー",
  prompt: "カスタムアンカーの表示になるよう、HTMLアンカータグを書いてください。",
  targetRender: { tag: "anchor", name: "my-custom-anchor-point" },
  hint: "<a name=\"...\"></a> を使います。",
  answer: "<a name=\"my-custom-anchor-point\"></a>",
  check: (s) => /^\s*<a\s+name=["']my-custom-anchor-point["']\s*><\/a>\s*$/i.test(s)
},
{
  id: "image",
  label: "画像",
  prompt: "画像の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "image", alt: "ロゴ", url: "logo.png" },
  hint: "リンクの先頭に ! を付けます。",
  answer: "![ロゴ](logo.png)",
  check: (s) => /^\s*!\[ロゴ\]\(logo\.png\)\s*$/.test(s)
},
{
  id: "image-title",
  label: "タイトル付き画像",
  prompt: "タイトル付き画像の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "image", alt: "ロゴ", title: "Logo" },
  hint: "URL の後ろに半角スペースと引用符付きタイトルを書きます。",
  answer: "![ロゴ](logo.png \"Logo\")",
  check: (s) => /^\s*!\[ロゴ\]\(logo\.png\s+"Logo"\)\s*$/.test(s)
},
{
  id: "image-size",
  label: "サイズ指定画像",
  prompt: "サイズ指定画像の表示になるよう、HTMLタグで書いてください。",
  targetRender: { tag: "image", alt: "ロゴ", width: 120 },
  hint: "<img width=\"数値\" alt=\"...\" src=\"...\"> を使います。",
  answer: "<img width=\"120\" alt=\"ロゴ\" src=\"logo.png\">",
  check: (s) => /^\s*<img\s+width=["']120["']\s+alt=["']ロゴ["']\s+src=["']logo\.png["']\s*\/?>\s*$/i.test(s)
},
{
  id: "picture",
  label: "Picture要素",
  prompt: "picture要素による画像表示になるよう、HTMLを書いてください。",
  targetRender: { tag: "picture", alt: "レスポンシブ画像" },
  hint: "<picture> の中に <source> と <img> を書きます。",
  answer: "<picture>\n<source srcset=\"image.webp\" type=\"image/webp\">\n<img src=\"image.png\" alt=\"レスポンシブ画像\">\n</picture>",
  check: (s) => /^\s*<picture>\s*\n<source\s+srcset=["']image\.webp["']\s+type=["']image\/webp["']\s*>\s*\n<img\s+src=["']image\.png["']\s+alt=["']レスポンシブ画像["']\s*>\s*\n<\/picture>\s*$/i.test(s)
},
{
  id: "quote",
  label: "引用",
  prompt: "引用ブロックの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "quote", text: "明日は晴れ" },
  hint: "行頭に > と半角スペース。",
  answer: "> 明日は晴れ",
  check: (s) => /^\s*>\s+明日は晴れ\s*$/.test(s)
},
{
  id: "nested-quote",
  label: "多重引用",
  prompt: "二重引用の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "quote", text: "深い引用", depth: 2 },
  hint: "行頭に > を2つ書きます。",
  answer: ">> 深い引用",
  check: (s) => /^\s*>>\s+深い引用\s*$/.test(s)
},
{
  id: "hr",
  label: "水平線",
  prompt: "水平線（区切り線）の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "hr" },
  hint: "ハイフン、アスタリスク、アンダースコアいずれかを3つ以上。",
  answer: "---",
  check: (s) => /^\s*((-{3,}|\*{3,}|_{3,})|(-\s+-\s+-)|(\*\s+\*\s+\*)|(_\s+_\s+_))\s*$/.test(s)
},
{
  id: "task-open",
  label: "未完了タスク",
  prompt: "未完了タスクの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "task", items: [["買い物", false]] },
  hint: "- [ ] の後に半角スペース。",
  answer: "- [ ] 買い物",
  check: (s) => /^\s*-\s+\[ \]\s+買い物\s*$/.test(s)
},
{
  id: "task-done",
  label: "完了タスク",
  prompt: "完了タスクの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "task", items: [["提出", true]] },
  hint: "- [x] の後に半角スペース。",
  answer: "- [x] 提出",
  check: (s) => /^\s*-\s+\[x\]\s+提出\s*$/i.test(s)
},
{
  id: "ul-item",
  label: "箇条書きリスト",
  prompt: "順序なしリストの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "ul", items: ["りんご"] },
  hint: "-, *, + のいずれかで始めます。",
  answer: "- りんご",
  check: (s) => /^\s*[-*+]\s+りんご\s*$/.test(s)
},
{
  id: "nested-ul",
  label: "ネストリスト",
  prompt: "インデント付きリストの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "ul", items: ["親", ["子"]] },
  hint: "子項目は半角スペース2つ以上、またはタブで字下げします。",
  answer: "- 親\n  - 子",
  check: (s) => /^\s*[-*+]\s+親\s*\n(?: {2,}|\t)[-*+]\s+子\s*$/.test(s)
},
{
  id: "ol-item",
  label: "番号付きリスト",
  prompt: "番号付きリストの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "ol", items: ["最初の手順"] },
  hint: "数字 + . + 半角スペース。",
  answer: "1. 最初の手順",
  check: (s) => /^\s*1\.\s+最初の手順\s*$/.test(s)
},
{
  id: "line-break",
  label: "改行",
  prompt: "段落内改行の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "lineBreak", lines: ["1行目", "2行目"] },
  hint: "行末に半角スペース2つ、バックスラッシュ、または <br> を使います。",
  answer: "1行目  \n2行目",
  check: (s) => /^\s*1行目 {2}\n2行目\s*$/.test(s) || /^\s*1行目\\\n2行目\s*$/.test(s) || /^\s*1行目\s*<br\s*\/?>\s*\n?2行目\s*$/i.test(s)
},
{
  id: "table",
  label: "テーブル",
  prompt: "テーブルの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "table", headers: ["名前", "役割"], rows: [["太郎", "管理者"]] },
  hint: "見出し行、区切り行、データ行を書きます。",
  answer: "| 名前 | 役割 |\n| ---- | ---- |\n| 太郎 | 管理者 |",
  check: (s) => /^\s*\|\s*名前\s*\|\s*役割\s*\|\s*\n\|\s*:?-{3,}:?\s*\|\s*:?-{3,}:?\s*\|\s*\n\|\s*太郎\s*\|\s*管理者\s*\|\s*$/.test(s)
},
{
  id: "table-align",
  label: "配置付きテーブル",
  prompt: "中央寄せを含むテーブルの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "table", headers: ["左", "中央", "右"], rows: [["A", "B", "C"]], align: ["left", "center", "right"] },
  hint: ":---, :---:, ---: で列の揃えを指定します。",
  answer: "| 左 | 中央 | 右 |\n| :--- | :---: | ---: |\n| A | B | C |",
  check: (s) => /^\s*\|\s*左\s*\|\s*中央\s*\|\s*右\s*\|\s*\n\|\s*:?-{1,}\s*\|\s*:?-{1,}:\s*\|\s*-{1,}:\s*\|\s*\n\|\s*A\s*\|\s*B\s*\|\s*C\s*\|\s*$/.test(s)
},
{
  id: "html-table",
  label: "HTMLテーブル",
  prompt: "HTMLテーブルの表示になるよう、HTMLタグを書いてください。",
  targetRender: { tag: "htmlTable", headers: ["名前", "説明"], rows: [["table", "テーブル"]] },
  hint: "<table> の中に <th> と <td> を書きます。",
  answer: "<table>\n<tr><th>名前</th><th>説明</th></tr>\n<tr><td>table</td><td>テーブル</td></tr>\n</table>",
  check: (s) => /^\s*<table>\s*\n<tr><th>名前<\/th><th>説明<\/th><\/tr>\s*\n<tr><td>table<\/td><td>テーブル<\/td><\/tr>\s*\n<\/table>\s*$/i.test(s)
},
{
  id: "footnote",
  label: "脚注",
  prompt: "脚注付きテキストの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "footnote", text: "本文", note: "注釈" },
  hint: "文中に [^1]、別行に [^1]: 注釈を書きます。",
  answer: "本文[^1]\n\n[^1]: 注釈",
  check: (s) => /^\s*本文\[\^1\]\s*\n\s*\n?\[\^1\]:\s+注釈\s*$/.test(s)
},
{
  id: "color",
  label: "文字色",
  prompt: "赤文字の表示になるよう、HTMLタグを使って書いてください。",
  targetRender: { tag: "color", text: "赤文字", color: "red" },
  hint: "<span style=\"color: red;\">...</span> または <font color=\"red\">...</font> を使います。",
  answer: "<span style=\"color: red;\">赤文字</span>",
  check: (s) => /^\s*(<span\s+style=["'][^"']*color:\s*red;?[^"']*["']>赤文字<\/span>|<span\s+style=[^>\s]*color:\s*red;?>赤文字<\/span>|<font\s+color=["']red["']>赤文字<\/font>)\s*$/i.test(s)
},
{
  id: "details",
  label: "折りたたみ",
  prompt: "折りたたみ表示になるよう、HTMLタグを書いてください。",
  targetRender: { tag: "details", title: "タイトル", text: "内容" },
  hint: "<details> と <summary> を使います。",
  answer: "<details>\n<summary>タイトル</summary>\n\n内容\n</details>",
  check: (s) => /^\s*<details>\s*\n<summary>タイトル<\/summary>\s*\n\s*\n?内容\s*\n<\/details>\s*$/i.test(s)
},
{
  id: "note",
  label: "注記ブロック",
  prompt: "注意の注記ブロック表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "note", tone: "warn", text: "注意してください" },
  hint: ":::note warn で始め、::: で閉じます。",
  answer: ":::note warn\n注意してください\n:::",
  check: (s) => /^\s*:::note\s+warn\s*\n注意してください\s*\n:::\s*$/.test(s)
},
{
  id: "github-alert",
  label: "GitHub Alert",
  prompt: "GitHub AlertのNOTE表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "note", tone: "note", text: "知っておくと便利です" },
  hint: "引用ブロックの先頭に [!NOTE] を書きます。",
  answer: "> [!NOTE]\n> 知っておくと便利です",
  check: (s) => /^\s*>\s*\[!NOTE\]\s*\n>\s*知っておくと便利です\s*$/.test(s)
},
{
  id: "github-warning",
  label: "GitHub Warning",
  prompt: "GitHub AlertのWARNING表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "note", tone: "warning", text: "注意してください" },
  hint: "引用ブロックの先頭に [!WARNING] を書きます。",
  answer: "> [!WARNING]\n> 注意してください",
  check: (s) => /^\s*>\s*\[!WARNING\]\s*\n>\s*注意してください\s*$/.test(s)
},
{
  id: "github-tip",
  label: "GitHub Tip",
  prompt: "GitHub AlertのTIP表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "note", tone: "tip", text: "より簡単に進めるヒントです" },
  hint: "引用ブロックの先頭に [!TIP] を書きます。",
  answer: "> [!TIP]\n> より簡単に進めるヒントです",
  check: (s) => /^\s*>\s*\[!TIP\]\s*\n>\s*より簡単に進めるヒントです\s*$/.test(s)
},
{
  id: "github-important",
  label: "GitHub Important",
  prompt: "GitHub AlertのIMPORTANT表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "note", tone: "important", text: "重要な情報です" },
  hint: "引用ブロックの先頭に [!IMPORTANT] を書きます。",
  answer: "> [!IMPORTANT]\n> 重要な情報です",
  check: (s) => /^\s*>\s*\[!IMPORTANT\]\s*\n>\s*重要な情報です\s*$/.test(s)
},
{
  id: "github-caution",
  label: "GitHub Caution",
  prompt: "GitHub AlertのCAUTION表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "note", tone: "caution", text: "リスクがあります" },
  hint: "引用ブロックの先頭に [!CAUTION] を書きます。",
  answer: "> [!CAUTION]\n> リスクがあります",
  check: (s) => /^\s*>\s*\[!CAUTION\]\s*\n>\s*リスクがあります\s*$/.test(s)
},
{
  id: "math-inline",
  label: "インライン数式",
  prompt: "インライン数式の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "mathInline", text: "E = mc^2" },
  hint: "$...$ で囲みます。",
  answer: "$E = mc^2$",
  check: (s) => /^\s*(\$E = mc\^2\$|\$`E = mc\^2`\$)\s*$/.test(s)
},
{
  id: "math-block",
  label: "数式ブロック",
  prompt: "数式ブロックの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "mathBlock", text: "x^2 + y^2 = 1" },
  hint: "$$ で上下を囲むか、math のコードブロックを使います。",
  answer: "$$\nx^2 + y^2 = 1\n$$",
  check: (s) => /^\s*\$\$\s*\nx\^2 \+ y\^2 = 1\s*\n\$\$\s*$/.test(s) || /^\s*```math\s*\nx\^2 \+ y\^2 = 1\s*\n```\s*$/.test(s)
},
{
  id: "mermaid",
  label: "Mermaid",
  prompt: "Mermaid図の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "diagram", kind: "mermaid", text: "graph TD\nA --> B" },
  hint: "mermaid を指定したコードブロックを書きます。",
  answer: "```mermaid\ngraph TD\nA --> B\n```",
  check: (s) => /^\s*```mermaid\s*\ngraph TD\s*\nA\s*-->\s*B\s*\n```\s*$/.test(s)
},
{
  id: "plantuml",
  label: "PlantUML",
  prompt: "PlantUML図の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "diagram", kind: "plantuml", text: "Alice -> Bob: Hello" },
  hint: "plantuml または uml を指定したコードブロックを書きます。",
  answer: "```plantuml\nAlice -> Bob: Hello\n```",
  check: (s) => /^\s*```(?:plantuml|uml)\s*\nAlice\s*->\s*Bob:\s*Hello\s*\n```\s*$/.test(s)
},
{
  id: "plantuml-raw",
  label: "PlantUML生記法",
  prompt: "PlantUMLの生記法表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "diagram", kind: "plantuml", text: "@startuml\nAlice -> Bob: Hello\n@enduml" },
  hint: "@startuml と @enduml で囲みます。",
  answer: "@startuml\nAlice -> Bob: Hello\n@enduml",
  check: (s) => /^\s*@startuml\s*\nAlice\s*->\s*Bob:\s*Hello\s*\n@enduml\s*$/i.test(s)
},
{
  id: "emoji",
  label: "絵文字",
  prompt: "絵文字の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "emoji", text: "レビューOK", emoji: "🚢" },
  hint: ":+1: や :shipit: のようにコロンで囲みます。",
  answer: "レビューOK :shipit:",
  check: (s) => /^\s*レビューOK\s+:shipit:\s*$/.test(s)
},
{
  id: "mention",
  label: "メンション",
  prompt: "GitHubのメンション表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "mention", text: "@github/support" },
  hint: "@ユーザー名 または @org/team の形で書きます。",
  answer: "@github/support",
  check: (s) => /^\s*@github\/support\s*$/.test(s)
},
{
  id: "issue-reference",
  label: "Issue参照",
  prompt: "Issue番号参照の表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "issue", text: "#739" },
  hint: "# の後に番号を書きます。",
  answer: "#739",
  check: (s) => /^\s*#739\s*$/.test(s)
},
{
  id: "task-escaped-paren",
  label: "括弧始まりタスク",
  prompt: "括弧で始まる未完了タスクの表示になるよう、Markdownを書いてください。",
  targetRender: { tag: "task", items: [["(Optional) followup", false]] },
  hint: "タスク文が括弧で始まる場合は \\( のようにエスケープします。",
  answer: "- [ ] \\(Optional) followup",
  check: (s) => /^\s*-\s+\[ \]\s+\\\(Optional\)\s+followup\s*$/.test(s)
},
{
  id: "escape",
  label: "エスケープ",
  prompt: "Markdown記号を無効化して表示されるよう、バックスラッシュで書いてください。",
  targetRender: { tag: "esc", text: "*not italic*" },
  hint: "記号の前にバックスラッシュを書きます。",
  answer: "\\*not italic\\*",
  check: (s) => /^\s*\\\*not italic\\\*\s*$/.test(s)
},
{
  id: "comment",
  label: "コメントアウト",
  prompt: "一部のテキストを非表示にするコメントアウトを書いてください。",
  targetRender: { tag: "comment", text: "見える文章" },
  hint: "<!-- と --> で囲んだ部分は表示されません。",
  answer: "見える<!--隠す-->文章",
  check: (s) => /^\s*見える<!--隠す-->文章\s*$/.test(s)
},
{
  id: "description-list",
  label: "説明リスト",
  prompt: "説明リストの表示になるよう、HTMLタグを書いてください。",
  targetRender: { tag: "description", term: "リンゴ", desc: "赤いフルーツ" },
  hint: "<dl> の中に <dt> と <dd> を書きます。",
  answer: "<dl>\n<dt>リンゴ</dt>\n<dd>赤いフルーツ</dd>\n</dl>",
  check: (s) => /^\s*<dl>\s*\n<dt>リンゴ<\/dt>\s*\n<dd>赤いフルーツ<\/dd>\s*\n<\/dl>\s*$/i.test(s)
}];


// ------------------------ DICT (記法事典) --------------------
export const DICT = [
{ cat: "見出し", syntax: "# 見出し1", render: { tag: "h1", text: "見出し1" } },
{ cat: "見出し", syntax: "## 見出し2", render: { tag: "h2", text: "見出し2" } },
{ cat: "見出し", syntax: "### 見出し3", render: { tag: "h3", text: "見出し3" } },
{ cat: "見出し", syntax: "#### 見出し4", render: { tag: "h4", text: "見出し4" } },
{ cat: "見出し", syntax: "##### 見出し5", render: { tag: "h5", text: "見出し5" } },
{ cat: "見出し", syntax: "###### 見出し6", render: { tag: "h6", text: "見出し6" } },
{ cat: "段落", syntax: "通常の文章です。", render: { tag: "paragraph", text: "通常の文章です。" } },
{ cat: "強調", syntax: "**太字**", render: { tag: "bold", text: "太字" } },
{ cat: "強調", syntax: "*イタリック*", render: { tag: "italic", text: "イタリック" } },
{ cat: "強調", syntax: "***太字イタリック***", render: { tag: "boldItalic", text: "太字イタリック" } },
{ cat: "強調", syntax: "**これは _非常に_ 重要です**", render: { tag: "nestedBoldItalic", before: "これは", em: "非常に", after: "重要です" } },
{ cat: "強調", syntax: "~~取り消し線~~", render: { tag: "strike", text: "取り消し線" } },
{ cat: "強調", syntax: "~取り消し線~", render: { tag: "strike", text: "取り消し線" } },
{ cat: "強調", syntax: "<u>下線</u>", render: { tag: "underline", text: "下線" } },
{ cat: "強調", syntax: "<ins>下線</ins>", render: { tag: "underline", text: "下線" } },
{ cat: "HTML", syntax: "H<sub>2</sub>O", render: { tag: "sub", before: "H", text: "2", after: "O" } },
{ cat: "HTML", syntax: "x<sup>2</sup>", render: { tag: "sup", before: "x", text: "2", after: "" } },
{ cat: "コード", syntax: "`inline code`", render: { tag: "code", text: "inline code" } },
{ cat: "コード", syntax: "`#ffce44`", render: { tag: "code", text: "#ffce44" } },
{ cat: "コード", syntax: "`rgb(9, 105, 218)`", render: { tag: "code", text: "rgb(9, 105, 218)" } },
{ cat: "コード", syntax: "`hsl(212, 92%, 45%)`", render: { tag: "code", text: "hsl(212, 92%, 45%)" } },
{ cat: "コード", syntax: "`` `backtick` ``", render: { tag: "code", text: "`backtick`" } },
{ cat: "コード", syntax: "```js\\nconsole.log('Hi');\\n```", render: { tag: "block", text: "console.log('Hi');", lang: "js" } },
{ cat: "コード", syntax: "```js:app.js\\nconsole.log('Hi');\\n```", render: { tag: "block", text: "console.log('Hi');", lang: "js", file: "app.js" } },
{ cat: "コード", syntax: "```diff\\n- old\\n+ new\\n```", render: { tag: "block", text: "- old\n+ new", lang: "diff" } },
{ cat: "コード", syntax: "~~~\\nblock\\n~~~", render: { tag: "block", text: "block" } },
{ cat: "リンク", syntax: "[テキスト](https://example.com)", render: { tag: "link", text: "テキスト", url: "https://example.com" } },
{ cat: "リンク", syntax: "[Qiita](https://qiita.com \"Qiita Home\")", render: { tag: "link", text: "Qiita", url: "https://qiita.com", title: "Qiita Home" } },
{ cat: "リンク", syntax: "[公式][site]\\n\\n[site]: https://example.com", render: { tag: "link", text: "公式", url: "https://example.com" } },
{ cat: "リンク", syntax: "https://example.com", render: { tag: "linkCard", url: "https://example.com" } },
{ cat: "リンク", syntax: "[ガイド](docs/guide.md)", render: { tag: "link", text: "ガイド", url: "docs/guide.md" } },
{ cat: "リンク", syntax: "[設定へ](#settings)", render: { tag: "link", text: "設定へ", url: "#settings" } },
{ cat: "リンク", syntax: "<a name=\"my-custom-anchor-point\"></a>", render: { tag: "anchor", name: "my-custom-anchor-point" } },
{ cat: "画像", syntax: "![alt](image.png)", render: { tag: "image", alt: "alt" } },
{ cat: "画像", syntax: "![alt](image.png \"title\")", render: { tag: "image", alt: "alt", title: "title" } },
{ cat: "画像", syntax: "<img width=\"120\" alt=\"alt\" src=\"image.png\">", render: { tag: "image", alt: "alt", width: 120 } },
{ cat: "画像", syntax: "<picture>\\n<source srcset=\"image.webp\" type=\"image/webp\">\\n<img src=\"image.png\" alt=\"responsive\">\\n</picture>", render: { tag: "picture", alt: "responsive" } },
{ cat: "リスト", syntax: "- 項目A\\n- 項目B", render: { tag: "ul", items: ["項目A", "項目B"] } },
{ cat: "リスト", syntax: "- 親\\n  - 子", render: { tag: "ul", items: ["親", ["子"]] } },
{ cat: "リスト", syntax: "1. 一つ目\\n1. 二つ目", render: { tag: "ol", items: ["一つ目", "二つ目"] } },
{ cat: "リスト", syntax: "- [ ] 未完了\\n- [x] 完了", render: { tag: "task", items: [["未完了", false], ["完了", true]] } },
{ cat: "リスト", syntax: "- [ ] \\\\(Optional) followup", render: { tag: "task", items: [["(Optional) followup", false]] } },
{ cat: "引用", syntax: "> 引用文です", render: { tag: "quote", text: "引用文です" } },
{ cat: "引用", syntax: ">> 二重引用です", render: { tag: "quote", text: "二重引用です", depth: 2 } },
{ cat: "水平線", syntax: "---", render: { tag: "hr" } },
{ cat: "改行", syntax: "1行目  \\n2行目", render: { tag: "lineBreak", lines: ["1行目", "2行目"] } },
{ cat: "改行", syntax: "1行目\\\\\\n2行目", render: { tag: "lineBreak", lines: ["1行目", "2行目"] } },
{ cat: "テーブル", syntax: "| A | B |\\n| - | - |\\n| 1 | 2 |", render: { tag: "table", headers: ["A", "B"], rows: [["1", "2"]] } },
{ cat: "テーブル", syntax: "| 左 | 中央 | 右 |\\n| :-- | :-: | --: |\\n| A | B | C |", render: { tag: "table", headers: ["左", "中央", "右"], rows: [["A", "B", "C"]], align: ["left", "center", "right"] } },
{ cat: "テーブル", syntax: "<table>\\n<tr><th>名前</th><th>説明</th></tr>\\n<tr><td>table</td><td>テーブル</td></tr>\\n</table>", render: { tag: "htmlTable", headers: ["名前", "説明"], rows: [["table", "テーブル"]] } },
{ cat: "脚注", syntax: "本文[^1]\\n\\n[^1]: 注釈", render: { tag: "footnote", text: "本文", note: "注釈" } },
{ cat: "HTML", syntax: "<span style=\"color: red;\">赤文字</span>", render: { tag: "color", text: "赤文字", color: "red" } },
{ cat: "HTML", syntax: "<div style=\"color:red;\">赤文字</div>", render: { tag: "color", text: "赤文字", color: "red" } },
{ cat: "HTML", syntax: "<details>\\n<summary>タイトル</summary>\\n\\n内容\\n</details>", render: { tag: "details", title: "タイトル", text: "内容" } },
{ cat: "HTML", syntax: "<dl>\\n<dt>リンゴ</dt>\\n<dd>赤いフルーツ</dd>\\n</dl>", render: { tag: "description", term: "リンゴ", desc: "赤いフルーツ" } },
{ cat: "注記", syntax: ":::note warn\\n注意してください\\n:::", render: { tag: "note", tone: "warn", text: "注意してください" } },
{ cat: "Alerts", syntax: "> [!NOTE]\\n> 知っておくと便利です", render: { tag: "note", tone: "note", text: "知っておくと便利です" } },
{ cat: "Alerts", syntax: "> [!TIP]\\n> より簡単に進めるヒントです", render: { tag: "note", tone: "tip", text: "より簡単に進めるヒントです" } },
{ cat: "Alerts", syntax: "> [!IMPORTANT]\\n> 重要な情報です", render: { tag: "note", tone: "important", text: "重要な情報です" } },
{ cat: "Alerts", syntax: "> [!WARNING]\\n> 注意してください", render: { tag: "note", tone: "warning", text: "注意してください" } },
{ cat: "Alerts", syntax: "> [!CAUTION]\\n> リスクがあります", render: { tag: "note", tone: "caution", text: "リスクがあります" } },
{ cat: "数式", syntax: "$E = mc^2$", render: { tag: "mathInline", text: "E = mc^2" } },
{ cat: "数式", syntax: "$`E = mc^2`$", render: { tag: "mathInline", text: "E = mc^2" } },
{ cat: "数式", syntax: "$$\\nx^2 + y^2 = 1\\n$$", render: { tag: "mathBlock", text: "x^2 + y^2 = 1" } },
{ cat: "図表", syntax: "```mermaid\\ngraph TD\\nA --> B\\n```", render: { tag: "diagram", kind: "mermaid", text: "graph TD\nA --> B" } },
{ cat: "図表", syntax: "```plantuml\\nAlice -> Bob: Hello\\n```", render: { tag: "diagram", kind: "plantuml", text: "Alice -> Bob: Hello" } },
{ cat: "図表", syntax: "@startuml\\nAlice -> Bob: Hello\\n@enduml", render: { tag: "diagram", kind: "plantuml", text: "@startuml\nAlice -> Bob: Hello\n@enduml" } },
{ cat: "絵文字", syntax: "いいね :+1:", render: { tag: "emoji", text: "いいね", emoji: "👍" } },
{ cat: "絵文字", syntax: "レビューOK :shipit:", render: { tag: "emoji", text: "レビューOK", emoji: "🚢" } },
{ cat: "GitHub", syntax: "@github/support", render: { tag: "mention", text: "@github/support" } },
{ cat: "GitHub", syntax: "#739", render: { tag: "issue", text: "#739" } },
{ cat: "エスケープ", syntax: "\\\\*not italic\\\\*", render: { tag: "esc", text: "*not italic*" } },
{ cat: "コメント", syntax: "見える<!--隠す-->文章", render: { tag: "comment", text: "見える文章" } }];
