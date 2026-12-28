# EPOP 式词汇 App · 第一周开工包（个人版 · 安卓）

> 目标：给自己做一个 EPOP 式英语词汇 App。这一包已经包含**能直接在手机浏览器里玩的 1100 词完整版**（50 种子 + 1050 扩展，每个词都配了插画）+ 扩库方案 + 可直接复制的提示词 + 7 天任务表。

## 包里有什么

```
EPOP式词汇App/
├─ app/                         ← 原型本体（PWA）
│  ├─ index.html                   1100 词版：今日 / 学习 / 复习 / 我的，3 种题型，遗忘曲线复习，错词本，发音，记忆插画，连击特效，跟读评分，每日新词数设置，备份导入导出
│  ├─ img/p01.jpg … p1100.jpg      1100 张统一风格记忆插画（480×480，共约 38.7MB）
│  ├─ manifest.webmanifest         PWA 配置（添加到主屏幕）
│  ├─ sw.js                        离线缓存（含 1100 张插画，缓存名 shici-v35）
│  ├─ icon-192.png / icon-512.png  App 图标
│  ├─ icon.ico                     Windows 快捷方式图标
├─ 手机扫码打开.vbs             ← 桌面「十词-手机扫码」快捷方式调用的脚本（静默启动小服务）
├─ 手机预览.py                  ← 局域网小服务：给手机提供 App + 生成二维码页
├─ 手机扫码.html                ← 二维码页模板（含「关闭电脑上的服务」按钮）
├─ 扫码页.html                  ← 双击扫码图标后自动生成的二维码页
├─ preview/                     ← 截图（首页 / 学习 / 我的 / 答题反馈 / 扫码页）
├─ 01_PRD一页纸.md
├─ 02_页面清单与7天任务.md        ← 含手机安装说明（扫码 / GitHub Pages / PWABuilder）
├─ 03_提示词_第一周.md            ← 扩 300 词 / 改功能 / 看图自检 / 抽检词库
├─ 04_词库范围_300词.md
├─ 十词_线上二维码.png          ← 手机扫它直接打开线上版（https，可跟读录音）
└─ README.md
```

跟读评分服务在**同级目录** `../十词本地API服务/`（不在 `app/` 里，也不进 GitHub 仓库）：`server.mjs` + `config.json`（讯飞密钥只放这里）+ 桌面「十词评分服务」图形启动器。

## 线上地址（D6 已完成）

**https://jiangjoe701-create.github.io/** （仓库：`jiangjoe701-create/jiangjoe701-create.github.io`，Public，免费 GitHub Pages）

- 手机相机 / 微信扫 `十词_线上二维码.png` 即可打开；手机 Chrome 里点右上角菜单 →「添加到主屏幕」，以后从桌面图标进。
- 线上是 **https**：跟读录音在手机上也能用（第一次点跟读，浏览器问麦克风权限点「允许」）；首次打开会缓存约 38.7MB 资源（等十来秒），之后断网也能用。
- 电脑桌面新增 **「十词-手机版」** 快捷方式，双击用默认浏览器打开线上版；原来的「十词」（本地 Chrome 小窗）和「十词-手机扫码」（仅同 WiFi 局域网）继续保留。
- 线上内容与本地 `app/` 完全一致（v3.5 / 1100 词 / 缓存名 `shici-v35`）。
- 手机跟读评分（v3.5 最快）：电脑双击「十词评分服务」→ 窗口第二张卡片显示并自动复制「手机公网入口（Cloudflare 快线）：https://xxxx.trycloudflare.com」→ 手机直接打开这个地址（不用填服务地址，同源自动评分；首次打开要缓存约 38MB，等几秒）。Cloudflare 30 秒内建不起来会自动切回 Serveo 备用隧道（地址不同、稍慢），断线自动重连并复制新地址。

## 马上看效果（电脑：双击桌面「十词」）

桌面已经建好带图标的快捷方式：

- **「十词」**：双击 → Chrome 弹出一个手机大小的窗口，直接点着玩（不用开网页、不用记地址）。
- **「十词-手机版」**：双击 → 浏览器打开线上 HTTPS 版（https://jiangjoe701-create.github.io/），手机同款、可跟读录音。
- **「十词-手机扫码」**：双击 → 浏览器自动弹出二维码页 → 手机（同一个 WiFi）扫码 → 手机 Chrome 直接打开 App；用完在二维码页点「用完了，关闭电脑上的服务」。（备用方式；手机跟读录音请用「十词-手机版」或线上二维码。）

如果桌面图标被删：双击 `app/index.html` 也能在浏览器打开；或跟我说一声我再建。
想直接看某一屏：在地址后加 `#me`、`?demo=learn`、`?demo=review`。

## 马上装到安卓手机

最简单：**手机扫 `十词_线上二维码.png`（或浏览器直接打开 https://jiangjoe701-create.github.io/）→ 手机 Chrome 右上角菜单 →「添加到主屏幕」**，不用开电脑、不用同一 WiFi，跟读录音和离线都能用。
局域网备用方案和排错（防火墙、IP 不对怎么办）看 `02_页面清单与7天任务.md` 的「三、手机安装说明」。

## 已实现的功能（v3.5）

- 1100 个高频口语词/短语（578 短语 + 522 单词；p01–p50 种子 + p51–p1100 扩展，每条例句均包含该词，填空可用）
- v1.3 新增 p301–p350 共 50 个：p301–p325 口语短语/习语（get by、cut down on、hang in there 等 25 个）+ p326–p350 生活/出行/职场/情绪词（appointment、traffic jam、colleague、overwhelmed 等 25 个，其中 3 个多词名词），全部配统一风格插画
- v1.4 新增 p351–p400 共 50 个：p351–p375 口语短语/习语（get around、keep it up、in person、out of stock、work overtime 等 25 个）+ p376–p400 生活/出行/职场/情绪词（subscription、invoice、passport、timetable、frustrated、routine 等 25 个），全部配统一风格插画
- v1.5 新增 p401–p450 共 50 个：p401–p425 高频短语/动词短语（look up to、drop out、fill out、pay off、take on、in common、for good 等 25 个）+ p426–p450 学习/职场/数字生活/出行词（collaborate、delegate、productive、concentrate、assignment、password、notification、downtown、neighborhood 等 25 个），全部配统一风格插画
- v1.6 新增 p451–p500 共 50 个：p451–p475 高频短语/动词短语/习语（come along、cut back on、get across、pull over、settle down、in detail、at last、by heart、all of a sudden 等 25 个）+ p476–p500 性格情绪/人际/环保生活词（generous、honest、optimistic、empathy、compromise、community、volunteer、pollution、recycle、confidence、achievement 等 25 个），全部配统一风格插画
- v1.7 收尾修复：发音试听增加“测试系统英语语音”说明并换成自然例句；错词当轮补考答对后仍留在当天复习队列；复习页空状态显示“明天有 N 个词到期复习”；补上 favicon 引用；11 条 5 词老例句补足到 6–15 词
- v1.8 新增 p501–p550 共 50 个：p501–p525 高频短语/动词短语/习语（get the hang of、go for it、come in handy、on the spot、break the ice、hit the road、piece of cake、spill the beans、see eye to eye、take the lead 等 25 个）+ p526–p550 学习/职场/健康/沟通/数字生活/情绪词（promotion、presentation、candidate、internship、lecture、comprehension、nutrition、insomnia、clarify、persuade、browser、charger、update、podcast、gratitude、anxiety、resilience 等 25 个），全部配统一风格插画
- v1.9 新增 p551–p600 共 50 个：p551–p575 高频短语/动词短语/习语（keep your fingers crossed、play it by ear、make the most of、take it for granted、in the same boat、cost an arm and a leg、hit the books、hit the sack、call the shots、think outside the box、burn out、make ends meet、go the extra mile、day off 等 25 个）+ p576–p600 学习/职场/健康/沟通/数字生活/情绪词（vocabulary、pronunciation、tutor、fluency、resign、recruit、bonus、client、supervisor、therapy、meditation、recovery、vitamin、misunderstand、conversation、gesture、tone、screenshot、stream、emoji、bookmark、jealous、guilty、lonely、panic 共 25 个），全部配统一风格插画
- v2.0 跟读评分：接入讯飞语音评测（流式版）音素级评分（本地 API 服务，密钥不进网页）；录 3 秒 → 回放 → 自动评分（总分 + 准确度 / 流利度 / 完整度 / 标准度 + 逐词音节 / 音素标红）；「我的」页可保存评分服务地址并检测连接；换评分通道只改本地服务的 `config.json`；点喇叭按钮朗读时喇叭会轻跳、声波条上下动，读完自动停
- v2.1 连击扩展：连击表扬扩成 3/5/7/10/15/20/30/50/80 九档（Good! / Great! / Excellent! / Amazing! / Unbelievable! / Unstoppable! / Godlike! / Legendary! / Perfect!），每档配独立的 Web Audio 阶梯音效；在表扬音效之后、到下一高阶之前答错，会触发低沉下行和弦 + 慢速 “Shut down!” 终结播报
- v2.2 音效分流 + 手机直连：普通答对有独立的两音上行音效，普通答错有低沉的短下行音效；连击奖励只播对应阶梯奖励音效，不再与普通答对音效重叠；shutdown 终结时只播低沉终结音，不再叠加普通答错音；用 Serveo 隧道直接打开 App 时，评分接口自动同源，无需手填地址
- 三种题型：看英选中、看中选英、例句选词填空
- 答错当轮再练一次；答完展示音标、中文、例句、例句翻译、用法提示
- **记忆插画**：1100 个词各配一张统一风格插画（暖米色 + 深绿 + 橙色扁平插画），答完自动出现在词卡顶部；答完自动滚到词卡
- **连击 combo**：连续答对计数（答错清零），顶部显示「🔥 连击 ×N」；连对 3 / 5 / 7 / 10 / 15 / 20 / 30 / 50 / 80 题时弹出居中大字动画 + 对应阶梯音效（逐级加长加亮，Web Audio 现场合成、不占空间、离线可响）+ 英文语音表扬 **Good! / Great! / Excellent! / Amazing! / Unbelievable! / Unstoppable! / Godlike! / Legendary! / Perfect!**（音调略高、语速轻快）；若在表扬之后、下一个更高阶之前答错，会播低沉下行和弦 + 慢速 **Shut down!** 终结播报；结果页显示「最高连击」
- v2.3 跟读提速：上传前自动裁掉录音首尾静音（3 秒录音通常只传 1 秒左右，前后各留一点余量不削尾音），讯飞流式评测与手机上传都更快；手机公网入口改用 Cloudflare 免费快速隧道（`十词本地API服务/bin/cloudflared.exe`，无需注册，单次往返约 0.4–0.6 秒），30 秒内建不起来自动切回 Serveo 备用隧道，断线自动重连并复制新地址；实测本机 3 秒录音点「开始跟读」到出分约 4.7 秒（其中评分约 1.5 秒），经 Cloudflare 隧道约 5.2 秒（评分约 2.1 秒）
- v2.4 每天新词数改成步进器：「我的」页设置行左侧保留「10 个」（点一下回到默认 10），右侧是上下箭头步进器（每次 ±5，长按连续加减），点中间数字可直接输入 0–100 任意整数（回车/失焦确认，空值恢复原值，超范围自动夹到 0–100）；到 0 或 100 时对应箭头置灰；设为 0 时首页显示「今天不学新词」只保留到期复习，超过 30 会给一句灰色提醒；首页大数字、标题和用时提示跟着实际新词数联动；旧备份里的 10/15/20 无缝兼容
- v2.5 错词本：答错过的词自动收进错词本（任何题型、任何模式答错都算；定级测不算）；复习页新增「📕 错词本」卡片（按错次从多到少列出词、中文和「错 N 次」），今日页出现「错词本（N）」入口，我的页记忆盒子下方显示错词本数量；点「集中复习错词」进入错词本专项练习（一轮最多 30 个，随机出题，答错照常当轮重练）；错词再连续答对 2 次（答错当轮的重练不算）就移出，答错则连对次数清零重新算（错次累计保留）；答题反馈卡显示「错词本 · 错过 N 次 · 再连续答对 X 次移出 / 已移出错词本」，结果页显示本轮移出几个；老记录里 `wrong>0` 的词会自动进本，旧备份无需迁移
- v2.6 扩词到 650：新增 p601–p650 共 50 个，全部配统一风格插画——p601–p625 高频短语/动词短语/习语 25 个（pull off、hand in、see off、put out、back out、come down with、get away with、take after、lose track of、out of the question、out of date、behind the scenes、against the odds、against the clock、in other words、at first sight、around the corner、around the clock、on the fence、break a leg、hit it off、order in、get the ball rolling、sleep on it、easier said than done）；p626–p650 学习/职场/健康/沟通/数字生活/情绪词 25 个（syllabus、seminar、thesis、plagiarism、appraisal、onboarding、agenda、vacancy、fatigue、dehydration、metabolism、migraine、reassure、contradict、sarcasm、small talk、phishing、glitch、meme、caption、annoyed、thrilled、homesick、insecure、impatient，其中 small talk 按短语计）
- v2.7 扩词到 700：新增 p651–p700 共 50 个，全部配统一风格插画——p651–p675 高频短语/动词短语/习语 25 个（take a look、get in the way、keep a low profile、touch on、follow through、bring in、cut off、fill up、give off、let alone、make room for、on short notice、on the contrary、for the sake of、in the face of、by chance、in a nutshell、off the top of my head、stand up for、turn a blind eye to、break the news、keep your word、make a living、pay a visit、have a say）；p676–p700 学习/职场/健康/沟通/数字生活/情绪词 25 个（campus、major、tuition、curriculum、transcript、contract、shift、remote、vendor、freelance、portfolio、brainstorm、probation、protein、calorie、chronic、diagnose、hint、emphasize、whisper、confess、algorithm、spam、scroll、upset）
- v2.8 扩词到 750：新增 p701–p750 共 50 个，全部配统一风格插画——p701–p725 高频短语/动词短语/习语 25 个（make sense of、once and for all、all the time、in the first place、without a doubt、to some extent、in response to、in favor of、at stake、up in the air、out of reach、out of place、in the mood for、off duty、in stock、go viral、ring a bell、foot the bill、go Dutch、long story short、fair enough、my treat、don't mention it、count me in、on the house）；p726–p750 学习/职场/健康/沟通/数字生活/情绪词 25 个（freshman、tutorial、essay、academic、hire、workflow、proposal、workshop、layoff、qualification、diet、surgery、dizzy、sore、vaccine、respond、exaggerate、accent、idiom、database、tablet、keyboard、virtual、ashamed、proud）
- v2.9 扩词到 800：新增 p751–p800 共 50 个，全部配统一风格插画——p751–p775 高频短语/动词短语/习语 25 个（on top of that、all in all、read between the lines、beat around the bush、sit tight、stay tuned、take a risk、hold your breath、out of breath、under pressure、at a loss、for a change、in vain、by no means、drop a hint、miss the point、no point in、it's no use、on a daily basis、for sale、out of control、under control、take the blame、speak your mind、look on the bright side）；p776–p800 学习/职场/健康/沟通/数字生活/情绪词 25 个（textbook、dorm、faculty、attendance、manager、assistant、workplace、leadership、payroll、fever、cough、hygiene、immune、eye contact、body language、slang、paraphrase、declare、account、username、icon、gadget、bored、cheerful、confused，其中 eye contact、body language 按短语计）
- v3.0 扩词到 850：新增 p801–p850 共 50 个，全部配统一风格插画——p801–p825 高频短语/动词短语/习语 25 个（on the whole、take it or leave it、once in a blue moon、on edge、under the radar、make a scene、raise your voice、get the wrong idea、that's a deal、no kidding、don't get me wrong、believe it or not、out of curiosity、keep it down、get a grip、bite the bullet、break even、face to face、at the moment、by the time、as if、now that、the other day、one way or another、in a way）；p826–p850 学习/职场/健康/沟通/数字生活/情绪词 25 个（degree、term、handout、literature、revise、memo、director、executive、investor、retire、pill、bandage、counseling、stretch、gossip、rumor、yell、debate、software、hardware、browse、upgrade、offline、eager、desperate）
- v3.1 扩词到 900：新增 p851–p900 共 50 个，全部配统一风格插画——p851–p875 高频短语/动词短语/习语 25 个（from scratch、in progress、on hold、behind schedule、ahead of schedule、on the same page、by the book、in the loop、up to date、at all costs、word for word、as a rule、for the most part、all the way、in return、in turn、by nature、put yourself in my shoes、on the tip of my tongue、on thin ice、on the ball、safe and sound、well worth it、count on、get around to）；p876–p900 学习/职场/健康/沟通/数字生活/情绪词 25 个（quiz、diploma、grammar、fluent、raise、paperwork、report、department、task、customer、nurse、dentist、sneeze、wound、wellbeing、inform、request、opinion、topic、advice、router、headphone、link、cloud、content）
- v3.2 扩词到 950：新增 p901–p950 共 50 个，全部配统一风格插画——p901–p925 高频短语/动词短语/习语 25 个（at long last、for once、in no time、at the sight of、in the name of、in light of、regardless of、instead of、on the verge of、in the course of、out of the way、at hand、by hand、on a large scale、in conflict with、at ease、off guard、by far、far from、anything but、nothing but、other than、would rather、had better、used to）；p926–p950 学习/职场/健康/沟通/数字生活/情绪词 25 个（spelling、dictionary、knowledge、subject、score、conference、startup、brand、marketing、profit、partnership、headache、appetite、painkiller、temperature、discussion、reaction、complaint、expression、firewall、cursor、website、grumpy、hopeful、vulnerable）
- v3.3 扩词到 1000：新增 p951–p1000 共 50 个，全部配统一风格插画——p951–p975 高频短语/动词短语/习语 25 个（as well、as well as、in addition、except for、at most、in total、in brief、above all、first of all、in a word、that is to say、for instance、at random、on one's own、as far as、as for、according to、no longer、at the same time、now and then、for the time being、in the middle of、next to、all over、day and night）；p976–p1000 学习/职场/健康/沟通/数字生活/情绪词 25 个（notebook、exam、grade、draft、outline、employer、employee、career、intern、negotiation、shipment、ambulance、blood、lung、pulse、explanation、suggestion、response、greeting、digital、virus、backup、furious、terrified、calm）
- v3.4 扩词到 1050：新增 p1001–p1050 共 50 个，全部配统一风格插画——p1001–p1025 高频短语/动词短语/习语 25 个（all set、better off、in the short term、by and large、as of、prior to、owing to、in accordance with、with regard to、provided that、even if、in order to、so far so good、get the picture、at odds with、to begin with、last but not least、for the record、in due course、at best、even though、what if、in that case、along with、in front of）；p1026–p1050 学习/职场/健康/沟通/数字生活/情绪词 25 个（mentor、consensus、initiative、accountable、productivity、incentive、milestone、briefing、concise、subtle、bilingual、flashcard、recite、mental、workout、stamina、allergic、reflect、interaction、awkward、stubborn、install、sync、lag、inbox）
- v3.5 扩词到 1100：新增 p1051–p1100 共 50 个，全部配统一风格插画——p1051–p1075 高频短语/动词短语/书面表达 25 个（from now on、ahead of time、no matter what、around the world、come up、you bet、on a budget、by any chance、in demand、in contrast、take into account、in line with、more often than not、without hesitation、right off the bat、out of the ordinary、the other way around、make do with、give or take、hold your horses、under the impression、come to terms with、in the wake of、with flying colors、up and running）；p1076–p1100 职场/学习/健康/沟通/数字生活/情绪词 25 个（stakeholder、quota、outsource、streamline、clause、hybrid、revenue、pension、research、cite、enroll、scholar、recall、dosage、rash、cramp、bruise、dialogue、persuasive、criticism、imply、subscribe、clickbait、delighted、relief）
- **全局交互手感**：所有按钮 / 选项 / 链接 / 底部 Tab 鼠标移上去有悬停高亮（深绿描边、浅绿底、轻微上浮，Tab 图标放大变色），按下有缩放反馈；每次点击都有一声轻“嗒”音效（主按钮略低沉带尾音、Tab 略清脆、普通选项轻快），同样是 Web Audio 合成、不占空间
- **设置与备份**：「我的」页可调每天新词数 0–100（左侧「10 个」点一下回默认，上下箭头每次 ±5、可长按连发，点中间数字直接输入）；一键「导出备份」下载 JSON，换手机或清缓存后用「导入备份」恢复（导入会覆盖当前进度）
- 7 层遗忘曲线复习（0/1/2/4/7/15/30 天），答对升级、答错归零
- **错词本（v2.5）**：答错的词自动进错词本，复习页可看列表并「集中复习错词」；再连续答对 2 次（重练不算）移出，答错回本；`WB_NEED` 控制次数，`wrongList()` / `wrongCount()` / `inWrongBook()` 是核心函数
- 浏览器 TTS 发音（单词 + 例句），免费、无需联网
- 连续天数、正确率、记忆盒子统计；本地存储，不上传
- **20 题定级测**：B1 / B2 各抽 10 题，按答对数给粗略 CEFR（A2 起步 / B1 基础 / B1+ 稳 / B2 进阶 / B2+ 熟练）+ 每日新词建议，可一键按建议设置
- **跟读评分（v2.3）**：词卡底部「🎤 跟读一下」→ 录 3 秒（可提前停，自动裁掉首尾静音再上传）→「▶ 回放 / 🔁 重录」→ 自动调用本机「十词评分服务」→ 讯飞语音评测（流式版）返回总分、准确度 / 流利度 / 完整度 / 标准度、逐词分数与音素级标红；「我的」页可设置评分服务地址并检测连接；录音只用于本次评分，不长期保存；本机打开 `http://127.0.0.1:8787/` 或线上版均可（先启动桌面「十词评分服务」）
- PWA：可添加到主屏幕、离线打开（1100 张插画已一并缓存）

## 接下来七天

按 `02_页面清单与7天任务.md` 的 D1–D7 做即可（当前进度：1100 词 + 插画全部完成，D3 设置备份、D4 定级测、D5 跟读、D6 部署 GitHub Pages 已完成，只剩 D7）：
D1 装手机玩 → D2 扩到 300 词（已完成，后续再扩到 600 词；v2.6 到 650 词，v2.7 到 700 词，v2.8 到 750 词，v2.9 到 800 词，v3.0 到 850 词，v3.1 到 900 词，v3.2 到 950 词，v3.3 到 1000 词，v3.4 到 1050 词，v3.5 到 1100 词）→ D4 定级测 20 题（已完成）→ D5 加跟读（已完成）→ D6 GitHub Pages 离线可用（已完成，https://jiangjoe701-create.github.io/）→ D7 连用一天 + 记 3 个不爽。

## 想改就改这几处（都在 app/index.html 顶部）

- 每天新词数：在 App「我的」页用步进器调（0–100，默认 10，箭头步进 ±5）；范围/步进/默认值在 `TOP_MIN / TOP_MAX / TOP_STEP / TOP_DEFAULT`，取整夹取在 `normalizeTopN()`，读写入口是 `topN()` / `setTopN()` / `stepTopN()`。
- `TITLE`：品牌名（当前「十词」）。
- `WORDS = [...]`：词库（当前 1100 条；用提示词 1 继续扩词后整段替换，同时用提示词 5 补图并更新 sw.js）。
- `COMBO_PRAISE`：连击表扬阶梯（当前 3→Good! / 5→Great! / 7→Excellent! / 10→Amazing! / 15→Unbelievable! / 20→Unstoppable! / 30→Godlike! / 50→Legendary! / 80→Perfect!，可增减档位、改词）。
- `COMBO_SFX`：连击音效谱子（`[频率Hz, 延迟秒, 时长秒, 波形, 音量]` 数组，九档各一组，可自行改音高或换旋律）；`SHUTDOWN_SFX` 是连击被终结的低沉音效。
- `playClickSfx`：全局点击音效（`primary` / `tab` / 普通三种音色，改里面的频率和音量即可）。
- `C` 色板：`--paper / --green / --orange` 在 `<style>` 顶部。