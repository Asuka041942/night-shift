window.STREET_DATA = {
  "schema": 1,
  "version": "10.8",
  "settings": {
    "days": 30,
    "districts": [
      "淡村路尾",
      "天下人间",
      "万o广场"
    ],
    "living": [
      30,
      68,
      130
    ],
    "debtLimit": [
      -150,
      -260,
      -420
    ],
    "moveCost": [
      85,
      180
    ],
    "promotion": [
      [
        0,
        0,
        0
      ],
      [
        5,
        220,
        4
      ],
      [
        12,
        560,
        8
      ]
    ],
    "soloRarity": [
      [
        55,
        33,
        11,
        1
      ],
      [
        44,
        38,
        15,
        3
      ],
      [
        35,
        40,
        20,
        5
      ]
    ],
    "raidSolo": [
      5,
      8,
      10
    ],
    "raidJob": [
      6,
      9,
      12
    ],
    "delayJob": [
      14,
      20,
      26
    ],
    "recovery": {
      "energy": 10,
      "mind": 3
    },
    "offerDays": {
      "foot": 4,
      "hair": 6,
      "ktv": 6,
      "club": 10,
      "biz": 12
    },
    "songReward": {
      "ktv": 40,
      "biz": 70
    },
    "selfSongMind": 25,
    "ambientChance": 75,
    "repeatCooldown": 4,
    "karaokeChance": 24,
    "raidCooldown": 7,
    "huntChance": [
      55,
      35,
      20
    ],
    "venueIntroPriority": true
  },
  "jobs": [
    {
      "id": "solo",
      "name": "个体户",
      "tier": -1,
      "cut": 0,
      "base": 0,
      "rar": [
        51,
        35,
        13,
        1
      ],
      "desc": "无抽成 · 客流波动 · 同行冲突多"
    },
    {
      "id": "foot",
      "name": "金盆洗脚·足浴按摩",
      "tier": 0,
      "cut": 0.25,
      "base": 48,
      "rar": [
        50,
        34,
        14,
        2
      ],
      "desc": "稳定底薪 · 领班管理"
    },
    {
      "id": "hair",
      "name": "一剪没·美容美发",
      "tier": 0,
      "cut": 0.22,
      "base": 45,
      "rar": [
        48,
        35,
        14,
        3
      ],
      "desc": "稳定底薪 · 洗剪吹套餐"
    },
    {
      "id": "ktv",
      "name": "金嗓子KTV",
      "tier": 1,
      "cut": 0.3,
      "base": 82,
      "rar": [
        31,
        42,
        20,
        7
      ],
      "desc": "更多客人 · 空台与排班"
    },
    {
      "id": "club",
      "name": "东方魅力·夜总会",
      "tier": 2,
      "cut": 0.38,
      "base": 135,
      "rar": [
        14,
        31,
        35,
        20
      ],
      "desc": "高阶客群 · 高抽成 · 经营风险"
    },
    {
      "id": "biz",
      "name": "万o商务KTV",
      "tier": 2,
      "cut": 0.33,
      "base": 112,
      "rar": [
        18,
        38,
        30,
        14
      ],
      "desc": "商务客户 · 稳定客流 · 工资结算"
    }
  ],
  "clients": [
    {
      "id": "c0",
      "r": "N",
      "name": "实习探花博主",
      "desc": "他说自己是做自媒体的，需要练手。",
      "value": 95,
      "silhouette": "cap",
      "options": []
    },
    {
      "id": "c1",
      "r": "N",
      "name": "工地张哥",
      "desc": "钱少话不多，蹬就完了",
      "value": 115,
      "silhouette": "helmet",
      "options": []
    },
    {
      "id": "c2",
      "r": "N",
      "name": "团购哥们",
      "desc": "居然一下子涌进来四个人！？\n你犹豫着要不要把其他人打出去，只留一个人。",
      "value": 80,
      "silhouette": "round",
      "options": [
        {
          "id": "service_mx92aaqs",
          "title": "允许四个人一起（严重损耗）",
          "desc": "这是一次很大胆的尝试，不过如果成功了，以后或许可以拓宽客源……",
          "result": "你的人生从未如此充实，但是你想再也不要尝试了，拓宽客源计划暂缓。",
          "mode": "normal",
          "tip": 300,
          "energy": -40,
          "mind": -40
        }
      ]
    },
    {
      "id": "c3",
      "r": "N",
      "name": "精神股东",
      "desc": "钱不多，最爱问你为什么不从良。",
      "value": 90,
      "silhouette": "glasses",
      "options": [
        {
          "id": "extra",
          "title": "忍辱负重",
          "desc": "听完全部教导换取额外小费。",
          "result": "“我不是看不起你啊，我先把这话说前头。我绝对没有看不起你的意思。我是心疼。心疼和看不起是两码事，你别一听就急。你说你年纪轻轻的，干点啥不好？你哪怕去超市收银呢，去饭店端盘子呢，去学个美甲、学个烘焙、学个护理，哪个不能干？工资低点怕啥？稳定啊。稳定压倒一切，懂不懂？你们年轻人就是心浮气躁，总想一步登天。哪有那么多一步登天？都是一步一个脚印走出来的。我当年下岗的时候，兜里就剩几十块钱，上有老下有小，我不也熬过来了？人这一辈子，谁没个难处？难处不可怕，走错路才可怕。路走错了，你越努力越麻烦。你今天觉得来钱快，明天呢？后天呢？十年后呢？你想过没有？你父母要是知道了，心里什么滋味？你亲戚逢年过节问你干什么工作，你怎么说？你总不能一辈子躲着吧？人活一张脸，树活一张皮。名声这个东西，平时看不见，真到用的时候就值钱了。你现在觉得无所谓，等你以后想正经找个对象、想成个家、想让孩子上个好学校，你就知道厉害了。我不是吓唬你，我是给你打预防针。还有啊，你别老看那些短视频。整天这个独立那个自由的，把你们年轻人脑子都看坏了。自由是啥？自由不是想干啥就干啥，自由是能管住自己。你别不爱听，我说话直。我说话直是因为我把你当自己人。外人谁跟你说这些？外人只会捧着你，说你好听的，然后看你笑话。我不一样，我图啥？我啥也不图。我跟你非亲非故，我坐这儿跟你费唾沫星子，我图啥？我就是看你跟我侄女差不多大，我心里过不去。”\n这小费来得太不容易了。",
          "mode": "normal",
          "tip": 35,
          "energy": -5,
          "mind": -18
        }
      ]
    },
    {
      "id": "c4",
      "r": "R",
      "name": "格子衫打工人",
      "desc": "他问你们这里有没有绩效考核。",
      "value": 135,
      "silhouette": "glasses",
      "options": []
    },
    {
      "id": "c5",
      "r": "R",
      "name": "本地房东二代",
      "desc": "嘴上说不靠家里，手机铃声是收租到账。",
      "value": 145,
      "silhouette": "student",
      "options": []
    },
    {
      "id": "c6",
      "r": "R",
      "name": "百合女孩",
      "desc": "她似乎很担心你拒绝她。”如果你不喜欢，我们就纯聊天也可以的。“",
      "value": 125,
      "silhouette": "woman",
      "options": [
        {
          "id": "service_mxa18yjr",
          "title": "只是陪着她聊天",
          "desc": "你温柔地把她请进屋，与她坦诚相待，但是并不动手。",
          "result": "一晚上过去，你感到了许久未有的平和。",
          "mode": "free",
          "tip": 0,
          "energy": 0,
          "mind": 20
        }
      ]
    },
    {
      "id": "c7",
      "r": "R",
      "name": "西装小老板",
      "desc": "请叫他某总，店里一共两个员工。",
      "value": 155,
      "silhouette": "suit",
      "options": []
    },
    {
      "id": "c8",
      "r": "SR",
      "name": "煤老板",
      "desc": "大哥今夜似乎有备而来。",
      "value": 180,
      "silhouette": "round",
      "options": [
        {
          "id": "extra",
          "title": "加钟",
          "desc": "多赚小费，额外消耗体力。",
          "result": "看着晃动的天花板，你数着过去的一分一秒。",
          "mode": "normal",
          "tip": 100,
          "energy": -18,
          "mind": -5
        }
      ]
    },
    {
      "id": "c9",
      "r": "SR",
      "name": "拆迁户·刚到账",
      "desc": "有钱，没别的，造就完了。",
      "value": 230,
      "silhouette": "round",
      "options": []
    },
    {
      "id": "c10",
      "r": "SR",
      "name": "小处男",
      "desc": "如果不是找不到，谁愿意就这样交出自己珍贵的第一次呢？",
      "value": 205,
      "silhouette": "glasses",
      "options": []
    },
    {
      "id": "c11",
      "r": "SR",
      "name": "商场钻石会员",
      "desc": "攒积分的姿势比过年收红包还熟练。",
      "value": 245,
      "silhouette": "suit",
      "options": []
    },
    {
      "id": "c12",
      "r": "SSR",
      "name": "神秘富哥团伙",
      "desc": "商K，就是商量K线的地方",
      "value": 550,
      "silhouette": "suit",
      "options": [
        {
          "id": "vip",
          "title": "至尊VIP服务",
          "desc": "额外小费；大幅消耗精神和体力。",
          "result": "钱是赚到了，人也快没了。",
          "mode": "normal",
          "tip": 180,
          "energy": -16,
          "mind": -22
        }
      ]
    },
    {
      "id": "c13",
      "r": "SSR",
      "name": "东方魅力·至尊大客户",
      "desc": "最高级的神龙套黑桃A在他面前摆了一排，漫天礼花中他是最闪耀的焦点。",
      "value": 650,
      "silhouette": "suit",
      "options": []
    },
    {
      "id": "c14",
      "r": "SSR",
      "name": "喜欢角色扮演的青年",
      "desc": "扭捏了半天，他拿出一套非常资产阶级的衣服给你换上，还问你有没有读过《钢铁是怎样练成的》。",
      "value": 580,
      "silhouette": "glasses",
      "options": []
    },
    {
      "id": "c15",
      "r": "SSR",
      "name": "全场买单的姐",
      "desc": "「告诉我，你嘴上功夫真的那么了得吗。」",
      "value": 700,
      "silhouette": "woman",
      "options": []
    },
    {
      "id": "student",
      "r": "N",
      "name": "钻石男大",
      "desc": "22岁，兜里没几分钱但还是愿意找你。看起来很顺眼。花样不多但愿意学。",
      "value": 90,
      "silhouette": "student",
      "options": [
        {
          "id": "free",
          "title": "免费服务",
          "desc": "不收客卡费用；体力照常消耗。",
          "result": "你很高贵，但是面对钻石男大，可以免费。",
          "mode": "free",
          "tip": 0,
          "energy": 0,
          "mind": 22
        }
      ]
    },
    {
      "id": "cos",
      "r": "SR",
      "name": "资深角色厨",
      "desc": "对COS造型的还原度有执念，愿意额外支付小费。希望能喊你妈妈。",
      "value": 160,
      "silhouette": "glasses",
      "options": [
        {
          "id": "cos",
          "title": "满足COS要求",
          "desc": "额外小费；换装折腾，消耗更多体力和精神。",
          "result": "小哥非常满意。你对这个角色彻底祛魅了。",
          "mode": "normal",
          "tip": 110,
          "energy": -15,
          "mind": -14
        }
      ]
    },
    {
      "id": "fit",
      "r": "R",
      "name": "健身房男模",
      "desc": "28岁，肩宽腿长。目测下肢力量发达。",
      "value": 140,
      "silhouette": "fit",
      "options": [
        {
          "id": "free",
          "title": "免费服务",
          "desc": "不收客卡费用；额外消耗体力。",
          "result": "你宣布今天做慈善。健身房倒是不用去了，就是怕明天起不来。",
          "mode": "free",
          "tip": 0,
          "energy": -8,
          "mind": 30
        }
      ]
    },
    {
      "id": "client_mx92tta7",
      "r": "R",
      "name": "缺乏睡眠的男孩",
      "desc": "”我不会动你的，我只是希望你能抱着我，然后给我唱摇篮曲，让我好好睡一觉。可以吗？“",
      "value": 90,
      "silhouette": "woman",
      "options": []
    },
    {
      "id": "client_mxa08x2x",
      "r": "R",
      "name": "暗访记者",
      "desc": "他是来暗访的，但是拍完素材问完价格后还不肯走。",
      "value": 75,
      "silhouette": "suit",
      "options": []
    },
    {
      "id": "client_mxa0acsa",
      "r": "R",
      "name": "据说是熟客",
      "desc": "“你不记得我了吗？不给熟客打点折？”",
      "value": 75,
      "silhouette": "suit",
      "options": []
    },
    {
      "id": "client_mxa0e49a",
      "r": "SR",
      "name": "体制内",
      "desc": "「发票怎么开？」",
      "value": 120,
      "silhouette": "suit",
      "options": []
    },
    {
      "id": "client_mxa0f07c",
      "r": "R",
      "name": "离异男",
      "desc": "他说世上没有好女人了。",
      "value": 75,
      "silhouette": "round",
      "options": []
    },
    {
      "id": "client_mxa0iqfm",
      "r": "R",
      "name": "复读生",
      "desc": "被爸爸带着来的，希望你提供放松压力服务，好摒弃杂念，一心备考。",
      "value": 75,
      "silhouette": "student",
      "options": [
        {
          "id": "service_mxa12yru",
          "title": "连爸爸一起接了",
          "desc": "大家都辛苦了",
          "result": "二人把长久以来的压力释放了出来。一家三口一睡到天亮。",
          "mode": "normal",
          "tip": 100,
          "energy": -20,
          "mind": 0
        }
      ]
    },
    {
      "id": "client_mxa0l3g5",
      "r": "SR",
      "name": "外国人",
      "desc": "恐怕会受贯穿伤。",
      "value": 200,
      "silhouette": "suit",
      "options": [
        {
          "id": "service_mxa0tdmr",
          "title": "中国人不接外国人",
          "desc": "凤女应当配龙子，安能屈身侍黑夷！",
          "result": "你用你流利的英语，言辞拒绝了对方！",
          "mode": "free",
          "tip": 0,
          "energy": 0,
          "mind": 20
        },
        {
          "id": "service_mxa0whya",
          "title": "免费服务",
          "desc": "Yes, and?",
          "result": "Why do you care so much whose **** I ride???",
          "mode": "normal",
          "tip": 0,
          "energy": -20,
          "mind": 30
        }
      ]
    },
    {
      "id": "client_mxa0o6wa",
      "r": "R",
      "name": "妈宝男",
      "desc": "他说他得打电话问问下一步该怎么办。",
      "value": 75,
      "silhouette": "student",
      "options": [
        {
          "id": "service_mxa14bf2",
          "title": "叫他滚",
          "desc": "本店不欢迎还在吃奶的小孩。",
          "result": "他打电话叫来了妈妈，妈妈扬言要把你的店扬了。",
          "mode": "free",
          "tip": 0,
          "energy": 0,
          "mind": 10
        },
        {
          "id": "service_mxa15q13",
          "title": "叫他把妈妈也叫过来",
          "desc": "你决定成为二人的妈妈。",
          "result": "那孩子最感兴趣的好像不是你，不过无所谓了。",
          "mode": "normal",
          "tip": 50,
          "energy": -15,
          "mind": 0
        }
      ]
    },
    {
      "id": "client_mxa0s2un",
      "r": "R",
      "name": "民间科学家",
      "desc": "他说他发明了永动机（指自己）",
      "value": 75,
      "silhouette": "suit",
      "options": []
    }
  ],
  "songs": [
    {
      "id": "nostalgia",
      "who": "怀旧粤语大哥",
      "clue": "他把车钥匙往桌上一放，打开一段老演唱会录像，说自己年轻时最想组个乐队，今天只想听香港老摇滚。",
      "songs": [
        "《海阔天空》",
        "《小苹果》",
        "《后来》"
      ],
      "right": 0,
      "win": "前奏一响，大哥把眼镜摘下来，站起来开始打空气吉他。领班在门口看得以为团建开始了。",
      "lose": "大哥看了一眼屏幕：「我说的是老摇滚，不是公司年会。」"
    },
    {
      "id": "business",
      "who": "闽南生意大哥",
      "clue": "他刚谈完一单生意，说自己从摆摊起家，最爱唱闽南语的励志歌。「年轻人，还是要拼。」",
      "songs": [
        "《朋友》",
        "《爱拼才会赢》",
        "《十年》"
      ],
      "right": 1,
      "win": "大哥拿麦克风的姿势像在剪彩：「这首有精神！」他当场给你加了唱歌奖金。",
      "lose": "大哥一脸茫然：「我讲的是闽南语啊。」领班默默在账单上记了一笔。"
    },
    {
      "id": "heartbreak",
      "who": "失恋打工大哥",
      "clue": "他翻着十年前的合照，说当初不该和前任分开。问他想唱什么，他说最爱陈奕迅那首讲十年后重逢的歌。",
      "songs": [
        "《突然的自我》",
        "《小苹果》",
        "《十年》"
      ],
      "right": 2,
      "win": "大哥唱到一半，把麦克风放下：「妹妹，你是真懂。」你没有说话，因为你只懂搜索框。",
      "lose": "大哥叹了口气：「我都失恋了，你还给我选这个。」"
    },
    {
      "id": "party",
      "who": "团建气氛组大哥",
      "clue": "他嫌全场坐得太直，说要来一首当年广场舞爆款，最好一响大家都能跟着跳。还说自己最喜欢筷子兄弟。",
      "songs": [
        "《后来》",
        "《小苹果》",
        "《月亮代表我的心》"
      ],
      "right": 1,
      "win": "大哥一拍大腿：「这才叫有气氛！」全包厢站起来，连送果盘的人都没能逃过团建。",
      "lose": "大哥看着安静的包厢：「妹妹，这是团建，不是散伙饭。」"
    },
    {
      "id": "quiz_mx7jd0m3",
      "who": "小众哥",
      "clue": "大哥说：“当年这首歌放到高潮却被人切断，我在原地愣了好久。当年的我已苍老，如今的我正风华正茂。”",
      "songs": [
        "《波西米亚狂想曲》",
        "《稻香》",
        "《跳楼机》"
      ],
      "right": 0,
      "win": "客人搂着你大喊“妈妈——”，唱完后哭了出来",
      "lose": "客人不太满意。“果然神总是孤独的，连你也不能理解我。”"
    }
  ],
  "events": [
    {
      "id": "ting_meet",
      "title": "淡村路尾·人淡如菊",
      "body": "路灯下多了个穿素色衣服的姑娘，叫小婷。气质高雅，人淡如菊，安静如鸡。别人问她怎么不从良，她只说：「我这么优秀，叫我怎么从良。」",
      "enabled": true,
      "repeat": false,
      "priority": 100,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>s.district===0&&s.day>=2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "请教小婷如何做到不内耗",
          "hint": "结识小婷",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "小婷淡淡一笑：「只要比较豁出去比较敢一点就好。」",
            "e": {
              "mind": 5
            },
            "flags": [
              "ting_met"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "远远欣赏一下这份清高",
          "hint": "结识小婷",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她看了你一眼，点点头。你觉得她不像来上班的，这条街似乎本身就属于她。",
            "e": {
              "mind": 3
            },
            "flags": [
              "ting_met"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "ting_fairy",
      "title": "小婷竟然是仙子来的",
      "body": "今天你又见到了小婷。红姐说，小婷不是来竞争业绩的，她是仙子下凡体验人间。小婷身后甚至出现了一个很不科学的发光圆环。你仔细一看，居然不是补光灯。",
      "enabled": true,
      "repeat": false,
      "priority": 110,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "daysSince:ting_meet",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "special",
      "originalCondition": "s=>s.district===0&&has(s,'ting_met')&&s.day>(s.last.ting_meet||0)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "参拜小婷仙子",
          "hint": "解锁日常参拜",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你双手合十：「仙子怎么看待同行扯头花。」小婷说：「花无百日红，仙与鸡不同。」你的心情突然好了不少。",
            "e": {
              "mind": 20
            },
            "flags": [
              "ting_revealed"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "仙子怎么做到这么美的",
          "hint": "解锁日常参拜",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "小婷说：「只是天生就是高级脸，靴靴」。你受到了鼓舞。",
            "e": {
              "mind": 12,
              "energy": 8
            },
            "flags": [
              "ting_revealed"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "model_meet",
      "title": "商K来了一位东欧名模",
      "body": "休息室里来了一位高个模特，长腿、轮廓分明，不过举止有点豪放。小丽悄悄问你：「她穿高跟鞋是不是得两米了？」",
      "enabled": true,
      "repeat": false,
      "priority": 95,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>s.job==='biz'&&!closed(s)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "过去聊聊",
          "hint": "结识东欧名模",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你问对方怎么能长这么高，对方回答「人家是东欧混血来的啦」。\n你听声音听出来了对方其实是个男人。",
            "e": {
              "mind": 6,
              "fame": 1
            },
            "flags": [
              "model_met"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "教一下对方拍照姿势",
          "hint": "结识东欧名模",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你一眼就识破了对方的男相，过去教他坐的时候把腿并拢点。对方很感激。",
            "e": {
              "charm": 1,
              "mind": 4
            },
            "flags": [
              "model_met"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "venueIntro": true
    },
    {
      "id": "first",
      "title": "淡村路尾，新人报到",
      "body": "你刚站到路灯下面，豹纹红姐便看了你一眼。\n「谁把共享单车停我工位上了？」\n你往左右看了看。她说的是你。",
      "enabled": true,
      "repeat": false,
      "priority": 120,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "core",
      "originalCondition": "s=>s.day===1",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "姐，工位是公共资源吧？",
          "hint": "战力 ≥ 6：获得街头威望；否则挨一顿嘴炮",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "红姐收回了她的豹纹袖子。你成功实现职场平权。",
            "e": {
              "fame": 3,
              "energy": -12
            },
            "hong": -1
          },
          "branches": [],
          "originalRule": "s=>s.power>=6?res('红姐收回了她的豹纹袖子。你成功实现职场平权。',{fame:3,energy:-12},{hong:-1}):res('你进行了三分钟有关公共资源的演讲。红姐问你是不是大学生。',{fame:1,energy:-12},{hong:-1})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "红姐，你这豹纹真高级",
          "hint": "名声 +2 · 红姐关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「识货，拼夕夕三十九块九。」她当场给你发了链接。",
            "e": {
              "fame": 2
            },
            "hong": 2
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "换个路灯，今天不内耗",
          "hint": "体力 +6",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你给自己换了个工位，工位旁边甚至有一只猫。",
            "e": {
              "energy": 6
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "opening": true
    },
    {
      "id": "offer_foot",
      "title": "收到拉拢：金盆洗脚·足浴按摩",
      "body": "金盆洗脚的领班来发名片。\n「妹妹，站着挣钱多累。来我们这儿，站着开会。」\n她说店里客流稳定，工资按班结算，就是账单上多了个管理费。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "recruit",
      "originalCondition": "s=>s.district===JOBS[j].tier&&s.day>=day&&s.day-s.arrived>=({foot:3,hair:5,ktv:2,club:2,biz:4}[j])&&s.day-s.lastOffer>=3&&s.fame>=([2,6,12][s.district])&&!has(s,'offer_'+j)&&s.job!==j",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 每班底薪 ¥48 · 抽成 25%",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你被拉进了工作群。群公告第一条：严禁在群内讨论工资。",
            "e": {
              "fame": 1
            },
            "offers": [
              "foot"
            ],
            "job": "foot"
          },
          "branches": [],
          "originalRule": "s=>res('你被拉进了工作群。群公告第一条：严禁在群内讨论工资。',{fame:1},{offers:[j],job:j})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "先把领班的微信加上",
          "hint": "保留入职机会 · 继续目前工作",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你把备注改成了「可能的甲方」。",
            "e": {
              "fame": 1
            },
            "offers": [
              "foot"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('你把备注改成了「可能的甲方」。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "谢邀，暂时灵活就业",
          "hint": "继续目前工作 · 名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "自由诚可贵，底薪价更高。你决定再考虑考虑。",
            "e": {
              "fame": 1
            },
            "offers": [
              "foot"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('自由诚可贵，底薪价更高。你决定再考虑考虑。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "offer_hair",
      "title": "收到拉拢：一剪没·美容美发",
      "body": "街对面的一剪没突然开始招人。老板顶着一头令人肃然起敬的锡纸烫。\n「来吧，包工作服，不包审美。」\n你看了看海报：入职即赠同款发型。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "recruit",
      "originalCondition": "s=>s.district===JOBS[j].tier&&s.day>=day&&s.day-s.arrived>=({foot:3,hair:5,ktv:2,club:2,biz:4}[j])&&s.day-s.lastOffer>=3&&s.fame>=([2,6,12][s.district])&&!has(s,'offer_'+j)&&s.job!==j",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 每班底薪 ¥45 · 抽成 22%",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你被拉进了工作群。群公告第一条：严禁在群内讨论工资。",
            "e": {
              "fame": 1
            },
            "offers": [
              "hair"
            ],
            "job": "hair"
          },
          "branches": [],
          "originalRule": "s=>res('你被拉进了工作群。群公告第一条：严禁在群内讨论工资。',{fame:1},{offers:[j],job:j})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "先把领班的微信加上",
          "hint": "保留入职机会 · 继续目前工作",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你把备注改成了「可能的甲方」。",
            "e": {
              "fame": 1
            },
            "offers": [
              "hair"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('你把备注改成了「可能的甲方」。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "谢邀，暂时灵活就业",
          "hint": "继续目前工作 · 名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "自由诚可贵，底薪价更高。你决定再考虑考虑。",
            "e": {
              "fame": 1
            },
            "offers": [
              "hair"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('自由诚可贵，底薪价更高。你决定再考虑考虑。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "offer_ktv",
      "title": "收到拉拢：金嗓子KTV",
      "body": "天下人间的第一份工作邀约来自金嗓子KTV。领班自称从不画饼，因为饼都放在员工餐里。\n「包厢多，姐妹多，规矩也多。」",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "recruit",
      "originalCondition": "s=>s.district===JOBS[j].tier&&s.day>=day&&s.day-s.arrived>=({foot:3,hair:5,ktv:2,club:2,biz:4}[j])&&s.day-s.lastOffer>=3&&s.fame>=([2,6,12][s.district])&&!has(s,'offer_'+j)&&s.job!==j",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 每班底薪 ¥82 · 抽成 30%",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你被拉进了工作群。群公告第一条：严禁在群内讨论工资。",
            "e": {
              "fame": 1
            },
            "offers": [
              "ktv"
            ],
            "job": "ktv"
          },
          "branches": [],
          "originalRule": "s=>res('你被拉进了工作群。群公告第一条：严禁在群内讨论工资。',{fame:1},{offers:[j],job:j})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "先把领班的微信加上",
          "hint": "保留入职机会 · 继续目前工作",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你把备注改成了「可能的甲方」。",
            "e": {
              "fame": 1
            },
            "offers": [
              "ktv"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('你把备注改成了「可能的甲方」。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "谢邀，暂时灵活就业",
          "hint": "继续目前工作 · 名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "自由诚可贵，底薪价更高。你决定再考虑考虑。",
            "e": {
              "fame": 1
            },
            "offers": [
              "ktv"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('自由诚可贵，底薪价更高。你决定再考虑考虑。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "offer_club",
      "title": "收到拉拢：东方魅力·夜总会",
      "body": "东方魅力的经理拿着一份镀金招聘简介。上面写着「格局、平台、赋能」三个词。\n具体工资在最后一页，抽成在倒数第二页。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "recruit",
      "originalCondition": "s=>s.district===JOBS[j].tier&&s.day>=day&&s.day-s.arrived>=({foot:3,hair:5,ktv:2,club:2,biz:4}[j])&&s.day-s.lastOffer>=3&&s.fame>=([2,6,12][s.district])&&!has(s,'offer_'+j)&&s.job!==j",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 每班底薪 ¥135 · 抽成 38%",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你被拉进了工作群。群公告第一条：严禁在群内讨论工资。",
            "e": {
              "fame": 1
            },
            "offers": [
              "club"
            ],
            "job": "club"
          },
          "branches": [],
          "originalRule": "s=>res('你被拉进了工作群。群公告第一条：严禁在群内讨论工资。',{fame:1},{offers:[j],job:j})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "先把领班的微信加上",
          "hint": "保留入职机会 · 继续目前工作",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你把备注改成了「可能的甲方」。",
            "e": {
              "fame": 1
            },
            "offers": [
              "club"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('你把备注改成了「可能的甲方」。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "谢邀，暂时灵活就业",
          "hint": "继续目前工作 · 名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "自由诚可贵，底薪价更高。你决定再考虑考虑。",
            "e": {
              "fame": 1
            },
            "offers": [
              "club"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('自由诚可贵，底薪价更高。你决定再考虑考虑。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "offer_biz",
      "title": "收到拉拢：万o商务KTV",
      "body": "万o商务KTV的领班叫你去看看。她介绍公司文化时说了五遍「家人们」。\n你决定先看看家人们的工资条。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "recruit",
      "originalCondition": "s=>s.district===JOBS[j].tier&&s.day>=day&&s.day-s.arrived>=({foot:3,hair:5,ktv:2,club:2,biz:4}[j])&&s.day-s.lastOffer>=3&&s.fame>=([2,6,12][s.district])&&!has(s,'offer_'+j)&&s.job!==j",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 每班底薪 ¥112 · 抽成 33%",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你被拉进了工作群。群公告第一条：严禁在群内讨论工资。",
            "e": {
              "fame": 1
            },
            "offers": [
              "biz"
            ],
            "job": "biz"
          },
          "branches": [],
          "originalRule": "s=>res('你被拉进了工作群。群公告第一条：严禁在群内讨论工资。',{fame:1},{offers:[j],job:j})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "先把领班的微信加上",
          "hint": "保留入职机会 · 继续目前工作",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你把备注改成了「可能的甲方」。",
            "e": {
              "fame": 1
            },
            "offers": [
              "biz"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('你把备注改成了「可能的甲方」。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "谢邀，暂时灵活就业",
          "hint": "继续目前工作 · 名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "自由诚可贵，底薪价更高。你决定再考虑考虑。",
            "e": {
              "fame": 1
            },
            "offers": [
              "biz"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('自由诚可贵，底薪价更高。你决定再考虑考虑。',{fame:1},{offers:[j]})",
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "hairpull",
      "title": "同行扯头花，今日团建",
      "body": "小丽说你占了她的工位，红姐说小丽占了她的工位。三个人站在一条线上，形成了极其复杂的劳动关系。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>solo(s)&&s.day>=2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "今天用实力说话",
          "hint": "战力 ≥ 8：名声 +4；不足则体力大降",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "一场短暂的卡通混战后，路灯下面多了两个空位。",
            "e": {
              "fame": 4,
              "energy": -16
            },
            "hong": -1,
            "li": -1
          },
          "branches": [],
          "originalRule": "s=>s.power>=8?res('一场短暂的卡通混战后，路灯下面多了两个空位。',{fame:4,energy:-16},{hong:-1,li:-1}):res('你的嘴是王者，你的体力是青铜。姐妹们扶你坐到了塑料凳上。',{energy:-28,fame:-1})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "姐妹，别把资本的矛盾转嫁给劳动者",
          "hint": "名声 +2 · 关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐本来准备骂人，听完开始讨论房租涨价。",
            "e": {
              "fame": 2,
              "energy": -4
            },
            "hong": 1,
            "li": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "今天提前收工",
          "hint": "休班 · 体力 +25",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你带着完整的假睫毛回了家。",
            "e": {
              "energy": 25
            },
            "skip": true,
            "skipReason": "主动休班，避免继续冲突。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "rain",
      "title": "淡村路尾，今日空军",
      "body": "天气预报说小雨，结果雨大到共享单车开始自由漂流。\n你发朋友圈：今天接到的唯一客人，是冷空气。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>solo(s)&&s.district===0",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "回去补觉",
          "hint": "休班 · 体力 +34",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你睡得很好，钱包睡得更好。",
            "e": {
              "energy": 34
            },
            "skip": true,
            "skipReason": "暴雨休班。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "照常上班，顺便发条朋友圈",
          "hint": "体力 −7 · 名声 +2；本班收益打折",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「人在工位，魂在三亚。」这条朋友圈获得了红姐的一个赞。",
            "e": {
              "energy": -7,
              "fame": 2
            },
            "mult": 0.5
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "跟姐妹去吃粉",
          "hint": "−¥15 · 体力 +20 · 休班",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "街上没有生意，粉店倒是坐满了你的同行。",
            "e": {
              "cash": -15,
              "energy": 20
            },
            "skip": true,
            "hong": 1
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=15"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "bro",
      "title": "路遇同行",
      "body": "路灯下面来了一个穿紧身衬衫的男人。\n他看见你，点了点头：「同行？」\n聊了一会儿才知道他叫阿杰，他说：「姐妹，我只喜欢男的。」",
      "enabled": true,
      "repeat": false,
      "priority": 72,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.day>=2&&s.district<=1",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "交换一下打工经验",
          "hint": "名声 +2 · 结识阿杰",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们发现无论男女，职业生涯最大的竞争对手都是房东。",
            "e": {
              "fame": 2,
              "energy": 4
            },
            "bro": 2,
            "flags": [
              "bro_met"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "请教他的护肤心得",
          "hint": "魅力 +2 · 结识阿杰",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他严肃推荐了一个叫「睡够八小时」的项目。你表示不具备消费条件。",
            "e": {
              "charm": 2
            },
            "bro": 1,
            "flags": [
              "bro_met"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "祝他早日上岸",
          "hint": "名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他也祝你上岸。你俩站在同一条路边，像两个互相送别的船长。",
            "e": {
              "fame": 1
            },
            "flags": [
              "bro_met"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "bro2",
      "title": "阿杰转行做男装主播了",
      "body": "阿杰突然换了西装，朋友圈签名从「人间值得」变成了「努力搞钱」。\n他说直播间每天都有人问链接，只有他喜欢的那个男的问他下班没有。",
      "enabled": true,
      "repeat": false,
      "priority": 70,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "daysSince:bro",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "originalCondition": "s=>s.district>=1&&has(s,'bro_met')&&s.day>=6",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "给他发个恭喜",
          "hint": "名声 +2 · 阿杰关系提升",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他给你回了个大拇指，然后发来三条励志语录。",
            "e": {
              "fame": 2
            },
            "bro": 2
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "约他吃顿饭，交流行业变迁",
          "hint": "−¥35 · 体力 +18 · 名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们在火锅店讨论了半天，结论是打工在哪里都是打工。",
            "e": {
              "cash": -35,
              "energy": 18,
              "fame": 2
            },
            "bro": 2
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=35"
        },
        {
          "legacyIndex": 2,
          "title": "互相拉黑资本家",
          "hint": "名声 +1 · 体力 +8",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们拉黑的第一个人是给你们发成功学视频的朋友。",
            "e": {
              "fame": 1,
              "energy": 8
            },
            "bro": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "hongmeal",
      "title": "红姐今天不扯头花",
      "body": "红姐拎着两份猪脚饭，问你有没有空。\n「我发现这条街最大的敌人不是你，是房租。」",
      "enabled": true,
      "repeat": false,
      "priority": 69,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.hong>=2&&s.day>=4",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "陪姐吃饭，今天交心",
          "hint": "体力 +18 · 名声 +2 · 关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们讨论了五套致富方案，最后一致决定先吃饱。",
            "e": {
              "energy": 18,
              "fame": 2
            },
            "hong": 3
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "AA一下",
          "hint": "−¥20 · 体力 +12 · 关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐说不用，转头收了你的红包。",
            "e": {
              "cash": -20,
              "energy": 12
            },
            "hong": 2
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=20"
        },
        {
          "legacyIndex": 2,
          "title": "姐，我要去更大的平台",
          "hint": "名声 +3",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她沉默了片刻，说「出去见世面也好，别忘了吃饭」。",
            "e": {
              "fame": 3
            },
            "hong": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "honghelp",
      "title": "红姐给你撑场面",
      "body": "红姐远远就喊你的名字。她说今天听见有人在背后议论你，顺手把那个人的朋友圈屏蔽了。",
      "enabled": true,
      "repeat": false,
      "priority": 65,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.hong>=4&&s.day>=7",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "姐妹互助协会正式成立",
          "hint": "名声 +4 · 体力 +10",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "会长、会员、会计全部由红姐兼任。",
            "e": {
              "fame": 4,
              "energy": 10
            },
            "flags": [
              "union"
            ],
            "hong": 2
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "给红姐买两杯奶茶",
          "hint": "−¥28 · 体力 +20 · 关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她一边说不要甜的，一边点了全糖加双份珍珠。",
            "e": {
              "cash": -28,
              "energy": 20
            },
            "hong": 2
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=28"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "li",
      "title": "小丽的朋友圈",
      "body": "小丽发了一条自拍：「做自己的光，不必照亮别人。」\n配图是你工位上的那盏路灯。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>solo(s)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "评论：好亮啊，这是我的灯",
          "hint": "名声 +2 · 小丽关系下降",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "评论区突然出现了十三个「哈哈哈」。",
            "e": {
              "fame": 2
            },
            "li": -2
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "互拍两张美照",
          "hint": "魅力 +2 · 小丽关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你俩的照片里一共修掉了六条电线和四个路人。",
            "e": {
              "charm": 2
            },
            "li": 2
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "不看朋友圈，省流量",
          "hint": "体力 +8",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "今天的情绪稳定程度超越百分之九十九的朋友圈用户。",
            "e": {
              "energy": 8
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "live",
      "title": "直播走红：当代灵活就业观察",
      "body": "你直播时顺手把红姐的塑料凳拍进去了。\n弹幕忽然开始复读：\n「公主请上班！」\n「这什么产业园？」",
      "enabled": true,
      "repeat": false,
      "priority": 60,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "originalCondition": "s=>s.day>=3",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "让红姐来讲两句",
          "hint": "名声 +5 · 触发走红线 · 网络人气 +4",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐对镜头讲了十分钟自己的劳动观。网友剪成了一段职场鸡汤。",
            "e": {
              "fame": 5,
              "energy": -8,
              "online": 4
            },
            "flags": [
              "viral"
            ],
            "hong": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "展示科技与狠活",
          "hint": "科技 ≥ 2：名声 +6；否则 +2 · 网络人气提升",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "网友说你最大的科技就是灯光。",
            "e": {
              "fame": 2,
              "energy": -7
            },
            "flags": []
          },
          "branches": [],
          "originalRule": "s=>res(s.tech>=2?'你的脸在美颜滤镜里触发了套娃效果。':'网友说你最大的科技就是灯光。',{fame:s.tech>=2?6:2,energy:-7},{flags:s.tech>=2?['viral']:[]})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "关播，网友的生活不归我管",
          "hint": "体力 +10",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你关掉手机，世界终于少了一位情绪博主。",
            "e": {
              "energy": 10
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "live2",
      "title": "网友千里迢迢来打卡",
      "body": "有个大学生扛着自拍杆来找「路灯女神」。另一个说要把你写进城市社会学作业。\n你发现淡村路尾突然拥有了文化旅游价值。",
      "enabled": true,
      "repeat": false,
      "priority": 82,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "originalCondition": "s=>has(s,'viral')&&s.day>=5",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "搞签名照和周边",
          "hint": "+¥150 · 名声 +4 · 体力 −16 · 网络人气 +3",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "第一款周边是印着「公主请上班」的塑料凳。",
            "e": {
              "cash": 150,
              "fame": 4,
              "energy": -16,
              "online": 3
            },
            "flags": [
              "merch"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "认真接受访谈",
          "hint": "名声 +5 · 体力 −5 · 网络人气 +4",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你给他上了一节有关工资、房租和抽成的公开课。",
            "e": {
              "fame": 5,
              "energy": -5,
              "online": 4
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "不做景点了，今天休班",
          "hint": "体力 +30 · 无本班收入",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "网友对着一盏空路灯拍了九张照片。",
            "e": {
              "energy": 30
            },
            "skip": true,
            "skipReason": "自愿休班。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "live3",
      "title": "MCN想签你：赛道红利",
      "body": "商务负责人说你有「下沉市场人设的天然势能」。你问给不给底薪，他突然说自己网不好。",
      "enabled": true,
      "repeat": false,
      "priority": 67,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "originalCondition": "s=>has(s,'viral')&&s.fame>=10&&s.day>=9",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "只接有明码标价的广告",
          "hint": "+¥240 · 名声 +3 · 网络人气 +3",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "对方最终同意按合同付款。广告主是一家塑料凳制造厂。",
            "e": {
              "cash": 240,
              "fame": 3,
              "online": 3
            },
            "flags": [
              "signed"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "拒绝，继续做自己的老板",
          "hint": "名声 +3 · 网络人气 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没签约，网友说你不忘初心。",
            "e": {
              "fame": 3,
              "online": 2
            },
            "flags": [
              "indie_viral"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "我先问问他们交不交社保",
          "hint": "名声 +2 · 体力 +10 · 网络人气 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "对方显示正在输入，直到第二天也没输入完。",
            "e": {
              "fame": 2,
              "energy": 10,
              "online": 1
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "scan",
      "title": "扫黄打非专项整治",
      "body": "街区贴出了整治通知，今晚停止相关营业。红姐把塑料凳收进屋里，说：「老板有通知，灵活就业也要有通知。」",
      "enabled": true,
      "repeat": true,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>solo(s)&&s.day>=4",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "配合管理，今天休班",
          "hint": "今晚零收入 · 体力 +25",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你回家吃饭、睡觉，手机里一堆同行在互发晚安。",
            "e": {
              "energy": 25
            },
            "skip": true,
            "skipReason": "公共整治期间停止营业。",
            "flags": [
              "scan"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "顺便考虑转行",
          "hint": "休班 · 名声 +2 · 体力 +18",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你打开招聘软件，发现有一家公司把无薪加班写成了年轻人的机会。",
            "e": {
              "fame": 2,
              "energy": 18
            },
            "skip": true,
            "skipReason": "整治期间休班。",
            "flags": [
              "scan",
              "career_thought"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 7
    },
    {
      "id": "raid",
      "title": "场所被扫黄：停业通知",
      "body": null,
      "bodyExample": "万o商务KTV发出停业通知，今晚起暂停营业三天。领班在群里发了一张莲花图片，配文：「愿一切安好。」\n下面清一色的回复：收到。",
      "enabled": true,
      "repeat": true,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>!solo(s)&&!closed(s)&&s.day>=5",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "配合停业，休息三天",
          "hint": null,
          "hintExample": "本班无收入 · 门店停业至第 14 天",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把工牌收起来，获得了三天没有收入的休假。",
            "e": {
              "energy": 32
            },
            "skip": true,
            "close": 2,
            "skipReason": "依法暂停营业。",
            "flags": [
              "scan"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "领取离职材料",
          "hint": "本班无收入 · 切回个体户身份（次日）",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拿走自己的东西，领班在群里宣布「人员结构正常优化」。",
            "e": {
              "energy": 20
            },
            "skip": true,
            "close": 2,
            "job": "solo",
            "skipReason": "停业并离职。",
            "flags": [
              "scan",
              "quit_after_scan"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 7
    },
    {
      "id": "delay",
      "title": "财务说工资在走流程",
      "body": "发薪群里，所有人都发了问号。\n财务回：系统故障。\n红姐回：建议系统先吃饭。",
      "enabled": true,
      "repeat": true,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>!solo(s)&&!closed(s)&&s.day>=4",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "保留记录，要求明确结算时间",
          "hint": "本班工资暂缓到账 · 记入应收款",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "财务说下次统一结算，你把聊天记录和工资单都存好了。",
            "e": {
              "fame": 1
            },
            "hold": true,
            "flags": [
              "pay_delay"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "暂停当晚工作，书面沟通",
          "hint": "无本班收入 · 体力 +20",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你不是不配合工作，你只是在等待工资和工作建立联系。",
            "e": {
              "energy": 20
            },
            "skip": true,
            "skipReason": "暂停工作，沟通工资结算。",
            "flags": [
              "pay_delay"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "要求核对账目后辞职",
          "hint": "本班工资暂缓 · 次日恢复个体户",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "领班说咱们都是一家人。你说那也得把账算清楚。",
            "e": {
              "fame": 2
            },
            "hold": true,
            "job": "solo",
            "flags": [
              "pay_delay"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 2
    },
    {
      "id": "payback",
      "title": "工资终于到账",
      "body": null,
      "bodyExample": "你保存的工资单总算派上用场。门店通知可以结算拖欠的 ¥150。",
      "enabled": true,
      "repeat": true,
      "priority": 88,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>s.arrears>0&&s.day>=5",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "核对账目，先收一部分",
          "hint": null,
          "hintExample": "到账 ¥98 · 剩余继续应收",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "财务终于发来一个转账，比表情包实用多了。",
            "e": {
              "cash": 98,
              "fame": 1
            },
            "recover": 98,
            "flags": [
              "paid_back"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('财务终于发来一个转账，比表情包实用多了。',{cash:Math.ceil(s.arrears*.65),fame:1},{recover:Math.ceil(s.arrears*.65),flags:['paid_back']})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "收款后请姐妹吃饭",
          "hint": null,
          "hintExample": "到账 ¥98 · −¥40 · 体力 +20",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "姐妹们一致同意，工资本来就是自己的，没必要感谢老板。",
            "e": {
              "cash": 58,
              "energy": 20
            },
            "recover": 98,
            "hong": 1,
            "flags": [
              "paid_back"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('姐妹们一致同意，工资本来就是自己的，没必要感谢老板。',{cash:Math.ceil(s.arrears*.65)-40,energy:20},{recover:Math.ceil(s.arrears*.65),hong:1,flags:['paid_back'] })",
          "originalAvailability": "s=>Math.ceil(s.arrears*.65)+s.cash>=40"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 3
    },
    {
      "id": "rush",
      "title": "天降大客户",
      "body": "门口来了一位大客户，穿衣非常朴素，手机壳的四个角都碎了。\n领班看见他的会员卡，瞬间从方言切换到普通话。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>!solo(s)&&!closed(s)&&s.district>=1&&s.day>=6",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "从容接待，不搞个人崇拜",
          "hint": "本班必出 SSR 客卡 · 体力 −8",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "大客户说他最喜欢的就是大家都把他当普通人。领班在旁边疯狂点头。",
            "e": {
              "energy": -8,
              "fame": 2
            },
            "force": "SSR",
            "flags": [
              "big_client"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "请同事一块接待",
          "hint": "本班必出 SR 客卡 · 名声 +5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "姐妹们第一次体验到共同富裕的短暂瞬间。",
            "e": {
              "fame": 5
            },
            "force": "SR",
            "hong": 1,
            "li": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "leader",
      "title": "领班开会：向行业标杆看齐",
      "body": "领班在白板上写了三个字：执行力。\n你等了四十分钟，发现会议内容只是重新解释这三个字。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>!solo(s)&&!closed(s)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "认真做笔记",
          "hint": "名声 +3 · 体力 −9",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "领班说你学习能力很强，并安排你明天写会议纪要。",
            "e": {
              "fame": 3,
              "energy": -9
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "问问底薪能不能涨",
          "hint": "名声 +1 · 体力 −4",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "会议突然进入总结环节。",
            "e": {
              "fame": 1,
              "energy": -4
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "申请今天休班",
          "hint": "体力 +32 · 无本班收入",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你请假成功，领班把你从会议照片里裁了出去。",
            "e": {
              "energy": 32
            },
            "skip": true,
            "skipReason": "已请假。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "publicity",
      "title": "本店推出年度员工评选",
      "body": "员工大会上，老板说最佳员工奖品是「董事长亲笔签名」。\n你问有没有现金。主持人说下一位。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>!solo(s)&&!closed(s)&&s.day>=4",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "参与评选",
          "hint": "魅力 ≥ 9：名声 +4；否则 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你拿到了奖状，奖状相框需要自己购买。",
            "e": {
              "fame": 4,
              "energy": -6
            }
          },
          "branches": [],
          "originalRule": "s=>res(s.charm>=9?'你拿到了奖状，奖状相框需要自己购买。':'你获得了精神鼓励。',{fame:s.charm>=9?4:1,energy:-6})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "不参赛，帮姐妹拉票",
          "hint": "名声 +2 · 小丽关系提升",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "小丽拿了奖，把奖状挂在员工更衣柜的门背后。",
            "e": {
              "fame": 2
            },
            "li": 2
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "收工前吃完员工餐",
          "hint": "体力 +15",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "员工餐是本场大会唯一具有实际价值的奖品。",
            "e": {
              "energy": 15
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "empty",
      "title": "全员空台，公主们开始斗地主",
      "body": "包厢没动静，领班一遍遍从走廊经过。\n小丽打出一对二：「谁要？」\n全场没人要，包括客人。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>!solo(s)&&!closed(s)&&s.day>=3",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "斗地主，等待下班",
          "hint": "无客卡，仅领当班底薪 · 体力 +8",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你输给了红姐五包纸巾。",
            "e": {
              "energy": 8
            },
            "noCard": true,
            "flags": [
              "empty_shift"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "帮忙整理员工休息室",
          "hint": "无客卡，仅领底薪 · 名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "领班表扬了你，还把整理休息室写进了你的岗位职责。",
            "e": {
              "fame": 2
            },
            "noCard": true
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "申请早点回去",
          "hint": "休班 · 体力 +28 · 无工资",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你一路走回家，路上的共享单车都比店里忙。",
            "e": {
              "energy": 28
            },
            "skip": true,
            "skipReason": "提前休班。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "techface",
      "title": "亲妈不识，人脸识别罢工",
      "body": "你去取快递，屏幕说「非本人」。你又试了一遍，屏幕说「请勿使用他人照片」。\n店里的医美广告上写着：新的人生，从脸开始。",
      "enabled": true,
      "repeat": false,
      "priority": 74,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.tech>=3&&s.day>=4",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "给医美老板打电话",
          "hint": "名声 +3 · 触发后续",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "老板沉默两秒：「这是我们的典型成功案例。」",
            "e": {
              "fame": 3
            },
            "flags": [
              "face_fail"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "去人工窗口办理",
          "hint": "体力 −8 · 名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "工作人员核对完成，说你确实是你本人。你感觉获得了哲学上的肯定。",
            "e": {
              "energy": -8,
              "fame": 1
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "发个短视频：科技改变命运",
          "hint": "名声 +5 · 触发走红线",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "视频标题《我现在连我自己都高攀不起》。",
            "e": {
              "fame": 5,
              "energy": -8
            },
            "flags": [
              "viral",
              "face_fail"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "ad",
      "title": "医美店缺一个活体广告牌",
      "body": "老板要拍术前术后对比。你看完排版，发现两张照片的主要区别是右边那个收了钱。",
      "enabled": true,
      "repeat": false,
      "priority": 68,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.tech>=3&&s.day>=6",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "签短期广告合同",
          "hint": "+¥200 · 名声 +4",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你成了广告代言人。红姐看完海报说：这一看就很贵。",
            "e": {
              "cash": 200,
              "fame": 4
            },
            "flags": [
              "clinic_ad"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "坚持先看授权条款",
          "hint": "+¥90 · 名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "老板第一次发现自己的顾客认识合同两个字。",
            "e": {
              "cash": 90,
              "fame": 2
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "不当模板，做自己",
          "hint": "名声 +3 · 体力 +10",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "老板立刻把「做自己」三个字放到下一版广告上。",
            "e": {
              "fame": 3,
              "energy": 10
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "loan",
      "title": "医美销售的灵魂拷问",
      "body": "老板把镜子递给你：「你舍得给自己的梦想定价吗？」\n你看了一眼价签。梦想今天售价168。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.day>=4",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "付全款，买个自信",
          "hint": "−¥168 · 魅力 +6 · 科技 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "镜子里的你已经快需要一个新的身份证头像。",
            "e": {
              "cash": -168,
              "charm": 6,
              "tech": 2,
              "energy": -10
            }
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=168"
        },
        {
          "legacyIndex": 1,
          "title": "不买，余额也是颜值",
          "hint": "名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "销售说你还不够爱自己。你说你比较爱自己的余额。",
            "e": {
              "fame": 2
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "只和老板拍合照",
          "hint": "名声 +1 · 魅力 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们的合照看起来像一款脸部滤镜的两个版本。",
            "e": {
              "fame": 1,
              "charm": 1
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "rent",
      "title": "房东来收租了",
      "body": "房东说他最近经济压力很大，三套房子的贷款都快还不上了。\n你说自己也有压力。\n他说那咱们互相理解一下，你先转账。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.day>=4",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "交房租",
          "hint": "−¥65 · 体力 +6",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "房东收完钱，朋友圈发了一条「自律的人生」。",
            "e": {
              "cash": -65,
              "energy": 6
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "协商延期，先付一部分",
          "hint": "−¥35 · 名声 −1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们进行了友好的民事协商，房东终于肯先走了。",
            "e": {
              "cash": -35,
              "fame": -1
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "找姐妹聊聊，还是先付",
          "hint": "−¥65 · 体力 +12 · 名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "姐妹群里所有人都发表了关于房东的独立见解。",
            "e": {
              "cash": -65,
              "energy": 12,
              "fame": 1
            },
            "hong": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "lottery",
      "title": "格子衫哥的人生规划",
      "body": "老熟客说他有一个宏大的计划：今天买彩票，明天退休，后天回老家修别墅。\n他问你信不信。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.day>=2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "信，你以后可是某总",
          "hint": "名声 +1 · 埋下后续",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他认真记下了你的祝福，甚至把你备注成事业贵人。",
            "e": {
              "fame": 1
            },
            "flags": [
              "lottery_kind"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "先把花呗还了再说",
          "hint": "名声 +1 · 埋下后续",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他沉默片刻，说你这种人不懂长期主义。",
            "e": {
              "fame": 1
            },
            "flags": [
              "lottery_mock"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "我也祝自己财务自由",
          "hint": "体力 +5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "两个人对着街口的福彩广告进行了三秒钟的精神富裕。",
            "e": {
              "energy": 5
            },
            "flags": [
              "lottery_kind"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "lottery2",
      "title": "老熟客中了彩票",
      "body": "格子衫哥再出现的时候，格子衫仍然是那件，只是手腕上多了一个非常巨大的手表。",
      "enabled": true,
      "repeat": false,
      "priority": 76,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.day>=7&&(has(s,'lottery_kind')||has(s,'lottery_mock'))",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "哟，某总",
          "hint": "过去的态度决定红包",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "他给你看了一眼余额，然后把手机锁屏。",
            "e": {
              "cash": 10,
              "fame": 1
            }
          },
          "branches": [],
          "originalRule": "s=>has(s,'lottery_kind')?res('「当初你是唯一信我的人。」他请全街喝奶茶，并给你一个感谢红包。',{cash:300,fame:3},{flags:['lottery_reward']}):res('他给你看了一眼余额，然后把手机锁屏。',{cash:10,fame:1})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "提醒他先存一点钱",
          "hint": "名声 +3",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他沉思之后把自己的别墅规划缩小成了一套房。",
            "e": {
              "fame": 3
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "求财运，不求他",
          "hint": "体力 +8",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你摸了摸他的手表，完成了一次民间转运仪式。",
            "e": {
              "energy": 8
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "host",
      "title": "牛郎店·角色反转",
      "body": "你终于到了万o广场，红姐发来一张店铺促销海报。你决定体验一次消费者的生活。\n少爷整齐地站成一排，经理笑着问：「姐，今天是放松还是谈心？」\n你忽然意识到自己成了甲方。",
      "enabled": true,
      "repeat": false,
      "priority": 81,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.district===2&&s.cash>=18",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "点一杯水，听听打工人故事",
          "hint": "−¥90 · 名声 +3 · 体力 +15",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "一桌人聊到劳动合同，少爷们差点现场成立读书会。",
            "e": {
              "cash": -90,
              "fame": 3,
              "energy": 15
            },
            "flags": [
              "host_visit"
            ]
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=90"
        },
        {
          "legacyIndex": 1,
          "title": "公主请买单",
          "hint": "−¥260 · 体力 +35 · 名声 +4",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你结账时面不改色，回家后连计算器都不敢打开。",
            "e": {
              "cash": -260,
              "energy": 35,
              "fame": 4
            },
            "flags": [
              "host_visit",
              "host_big"
            ]
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=260"
        },
        {
          "legacyIndex": 2,
          "title": "把消费降级到楼下奶茶",
          "hint": "−¥18 · 体力 +12",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "少爷很失落，奶茶店很高兴。",
            "e": {
              "cash": -18,
              "energy": 12
            },
            "flags": [
              "host_visit"
            ]
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=18"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "host2",
      "title": "少爷的情绪价值售后",
      "body": "牛郎店给你发消息：「姐，想你啦。」\n你仔细一看，消息后面附了一张促销海报。",
      "enabled": true,
      "repeat": false,
      "priority": 66,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.district===2&&has(s,'host_visit')",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "姐也想你们的打折活动",
          "hint": "名声 +3 · 体力 +5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "对方回复：姐真幽默。随后又发了张海报。",
            "e": {
              "fame": 3,
              "energy": 5
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "不回，做人要有职业边界",
          "hint": "体力 +12",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你在自己身上实践了一次健康的消费者保护。",
            "e": {
              "energy": 12
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "把促销海报发给红姐",
          "hint": "名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐看了一眼价格：「还是猪脚饭提供的情绪价值稳定。」",
            "e": {
              "fame": 2
            },
            "hong": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "boss",
      "title": "万o广场的高净值人群",
      "body": "一个穿着拖鞋的姐姐和一个穿着昂贵西装的男人同时进店。西装男一直在谈现金流。\n拖鞋姐直接刷了卡。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.district===2&&!solo(s)&&!closed(s)&&s.day>=9",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "认真接待，不以穿着论英雄",
          "hint": "本班必出 SSR · 名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "姐姐说「你倒是比那些讲格局的实在」。",
            "e": {
              "fame": 2
            },
            "force": "SSR"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "让同事也来认识一下",
          "hint": "本班 SR · 名声 +5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "大家一致决定以后再也不根据鞋子的价格判断一个人的钱包。",
            "e": {
              "fame": 5
            },
            "force": "SR",
            "li": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "k歌",
      "title": "大哥别摸了唱一会儿吧",
      "body": "包厢里大哥的手不太安分。你挡开他的手，把麦克风递过去：「大哥别摸了，唱一会儿吧。」他看着点歌屏，开始聊自己喜欢什么歌。",
      "enabled": true,
      "repeat": true,
      "priority": 82,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>['ktv','biz'].includes(s.job)&&!closed(s)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "打开点歌台",
          "hint": "根据客人特点选歌",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "进入点歌环节。",
            "e": {},
            "nextEvent": "song_business"
          },
          "branches": [],
          "originalRule": "s=>res('进入点歌环节。',{},{nextEvent:'song_'+SONGS[rand(s,0,SONGS.length-1)].id})",
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "hairjob",
      "title": "一剪没的客户说随便",
      "body": "客人要求「随便剪剪」。老板非常认真地执行了随便。客人照完镜子，说自己下个月要出国。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.job==='hair'&&!closed(s)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "帮忙安抚，安排售后",
          "hint": "名声 +3 · 体力 −5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你用十分钟让客户和自己新的发际线达成和解。",
            "e": {
              "fame": 3,
              "energy": -5
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "替客人打电话请老板负责",
          "hint": "名声 +2 · 体力 +6",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "老板说：这是一款有态度的发型。你把原话转述给了客户。",
            "e": {
              "fame": 2,
              "energy": 6
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "footjob",
      "title": "金盆洗脚的企业文化",
      "body": "老板宣布今日口号：「金盆洗脚，明天更好！」\n员工集体跟读三次，隔壁面馆老板听见都进来问有没有优惠。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.job==='foot'&&!closed(s)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "当一天优秀员工",
          "hint": "名声 +3 · 体力 −10",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拿到了优秀员工贴纸一张，贴纸成本两毛。",
            "e": {
              "fame": 3,
              "energy": -10
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "举手问能不能取消晨会",
          "hint": "名声 +1 · 体力 +7",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "老板说建议很好，明天开会专门讨论。",
            "e": {
              "fame": 1,
              "energy": 7
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "closed",
      "title": "门店还是没开",
      "body": "你问领班什么时候恢复营业。领班发来一张群通知截图，内容和昨天一模一样。",
      "enabled": true,
      "repeat": true,
      "priority": 130,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "core",
      "originalCondition": "s=>!solo(s)&&closed(s)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "安心休息",
          "hint": "休班 · 体力 +35",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "今日完成的主要工作是等待。",
            "e": {
              "energy": 35
            },
            "skip": true,
            "skipReason": "门店停业中。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "办理离职手续",
          "hint": "休班 · 次日切回个体户",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你收好自己的工资单，结束了这一段劳动关系。",
            "e": {
              "energy": 22
            },
            "skip": true,
            "job": "solo",
            "skipReason": "停业期间办理离职。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "tired",
      "title": "你在工位上修仙",
      "body": "你的肉体到岗了，灵魂正在出租屋里睡觉。\n体力不足的你突然理解了为什么人类需要周末。",
      "enabled": true,
      "repeat": true,
      "priority": 135,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "core",
      "originalCondition": "s=>s.energy<=18",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "今天休班，命比钱贵",
          "hint": "体力 +45 · 本班零收入",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你睡得非常扎实，梦里也没给老板回消息。",
            "e": {
              "energy": 45
            },
            "skip": true,
            "skipReason": "健康休班。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "先打个盹再说",
          "hint": "体力 +25 · 低强度班次，客卡收益减半",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "一觉醒来，你终于从一具移动的工牌恢复成了人。",
            "e": {
              "energy": 25
            },
            "mult": 0.5,
            "energyShift": 8
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "burnout",
      "title": "精神状态：勿扰模式",
      "body": "你看着工作群的99+消息，突然不想回任何一个。红姐说：「今天人先下班，钱明天再说。」",
      "enabled": true,
      "repeat": true,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "core",
      "originalCondition": "始终可触发",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "关手机，休班一天",
          "hint": "精神 +30 · 体力 +20 · 无收入",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把所有群都设成免打扰。今天最成功的一笔投资是睡眠。",
            "e": {
              "mind": 30,
              "energy": 20
            },
            "skip": true,
            "skipReason": "健康休班。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "请姐妹陪你吃顿饭",
          "hint": "−¥25 · 精神 +40 · 体力 +10 · 休班",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "没人聊业绩，大家一起吃完一顿热饭。",
            "e": {
              "cash": -25,
              "mind": 40,
              "energy": 10
            },
            "skip": true,
            "skipReason": "健康休班。",
            "hong": 1
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=25"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "broke",
      "title": "余额申请破产保护",
      "body": "你的余额已经不太像一个数字了，更像数学题里等待填入的负号。\n红姐给你发了一张猪脚饭照片。",
      "enabled": true,
      "repeat": true,
      "priority": 115,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>s.cash<0",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "收下姐妹的饭，继续生活",
          "hint": "体力 +22 · +¥35",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐给你打了三十五块钱，说等你发财了请她吃烤串。",
            "e": {
              "energy": 22,
              "cash": 35
            },
            "hong": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "今天休息，整理账本",
          "hint": "体力 +35 · 无班次收入",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你发现最贵的东西不是生活，而是你幻想中的生活。",
            "e": {
              "energy": 35
            },
            "skip": true,
            "skipReason": "休班理账。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "bag",
      "title": "假包遇到真包",
      "body": "一位姐姐拿着和你一模一样的名牌包。你花了八十，她花了八万。\n两个人同时开始研究对方的包。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.day>=3",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "夸她选款有品位",
          "hint": "名声 +2 · 魅力 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她也夸你很有品位。你们完成了一次跨越阶层的审美交流。",
            "e": {
              "fame": 2,
              "charm": 1
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "认真研究品牌溢价",
          "hint": "名声 +3",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你的结论是装一百块现金的时候，两只包功能完全相同。",
            "e": {
              "fame": 3
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "赶紧把钱收好",
          "hint": "体力 +8",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你的包里最珍贵的不是包，而是里面的钱。",
            "e": {
              "energy": 8
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "taxi",
      "title": "打车遇到前老板",
      "body": "司机问你最近在哪里发财。你刚要回答，突然认出这是以前给你开会的领班。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.district>=1",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "原来大家都在灵活就业",
          "hint": "名声 +2 · 体力 +8",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们讨论了从企业文化到平台抽成的进化史。",
            "e": {
              "fame": 2,
              "energy": 8
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "师傅，能不能别走远路",
          "hint": "体力 +12",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他哈哈一笑，给你少收了五块钱。",
            "e": {
              "cash": 5,
              "energy": 12
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "richlie",
      "title": "某总的商业计划",
      "body": "一个自称做投资的大哥说能带你一起做事业，打开PPT的第一页是「万亿蓝海」。第二页是他的收款码。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.district>=1",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "谢谢某总，拒绝预付投资",
          "hint": "名声 +2 · 体力 +5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你问他能不能先投他自己。他说格局不够的人看不到机会。",
            "e": {
              "fame": 2,
              "energy": 5
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "把PPT发给红姐鉴赏",
          "hint": "名声 +3 · 红姐关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐回复：连我卖假睫毛的都没这么敢吹。",
            "e": {
              "fame": 3
            },
            "hong": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "建议他去打螺丝体验人生",
          "hint": "名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "某总说自己以前也是从基层做起来的。你问具体做过什么，他看了看表。",
            "e": {
              "fame": 1
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "landlord",
      "title": "退租时的七宗罪",
      "body": "房东检查房间，说墙上有个以前就有的钉眼，地砖上有你留下的呼吸痕迹。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>s.district>=1",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "拿入住照片，正常协商",
          "hint": "+¥75 · 名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拿回了押金。房东朋友圈发文：人心不古。",
            "e": {
              "cash": 75,
              "fame": 2
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "把经过写成吐槽",
          "hint": "名声 +4 · 体力 −5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "评论区人人都在分享自己的押金故事。",
            "e": {
              "fame": 4,
              "energy": -5
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "先吃饭，回头处理",
          "hint": "体力 +15",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你不能控制房东的人格，但可以控制今天的碳水。",
            "e": {
              "energy": 15
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "union",
      "title": "姐妹群的周末研讨会",
      "body": "群公告：禁止互抢工位，禁止造谣，禁止在别人刚睡着时发60秒语音。\n最后一条由红姐本人违反。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>has(s,'union')||s.hong>=3||s.li>=2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "担任调解员",
          "hint": "名声 +4 · 体力 −8",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你用了二十分钟总结问题，红姐用三秒钟总结了你。",
            "e": {
              "fame": 4,
              "energy": -8
            },
            "hong": 1,
            "li": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "发奶茶券庆祝和平",
          "hint": "−¥30 · 体力 +12 · 关系提升",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "和平维持到大家开始讨论谁拿到了最大杯。",
            "e": {
              "cash": -30,
              "energy": 12
            },
            "hong": 2,
            "li": 2
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=30"
        },
        {
          "legacyIndex": 2,
          "title": "把群静音",
          "hint": "体力 +18",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "这个世界的音量终于降低了百分之八十。",
            "e": {
              "energy": 18
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "dinner",
      "title": "今日份员工餐是空气炸锅",
      "body": "老板发群消息：公司新购置空气炸锅一台，今后大家都能享受健康的生活方式。\n今天员工餐只有空气，没有炸锅。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>!solo(s)&&!closed(s)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "自带猪脚饭",
          "hint": "−¥22 · 体力 +22",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你用自己的钱实现了公司倡导的健康生活。",
            "e": {
              "cash": -22,
              "energy": 22
            }
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=22"
        },
        {
          "legacyIndex": 1,
          "title": "向领班反映",
          "hint": "名声 +2 · 体力 +5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "领班发来一个抱抱表情，让你先克服一下。",
            "e": {
              "fame": 2,
              "energy": 5
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "和姐妹拼单",
          "hint": "−¥12 · 体力 +15 · 关系提升",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们用团购达成了微型共同富裕。",
            "e": {
              "cash": -12,
              "energy": 15
            },
            "li": 1
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=12"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "soloRich",
      "title": "全村唯一的神秘大哥",
      "body": "街边停下一辆车，窗户缓缓降下。你以为是来问路的，结果对方掏出一张金灿灿的会员卡。\n红姐在远处露出了看见拆迁公告的表情。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>solo(s)&&s.day>=5",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "平常心，正常接待",
          "hint": "本班必出 SR；名声 ≥ 12 时 SSR",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "对方觉得你说话很实在，夸你有专业素养。",
            "e": {
              "fame": 2
            },
            "force": "SSR"
          },
          "branches": [],
          "originalRule": "s=>res('对方觉得你说话很实在，夸你有专业素养。',{fame:2},{force:s.fame>=12?'SSR':'SR'})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "喊姐妹来帮忙",
          "hint": "本班 R · 名声 +4 · 关系提升",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们一致认为今晚最好的生意是交情。",
            "e": {
              "fame": 4
            },
            "force": "R",
            "hong": 1,
            "li": 1
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "indie_gift",
      "title": "直播间空降榜一大佬",
      "body": "开播半天，在线人数终于超过了你微信未读消息的数量。\n一个叫「人生如茶」的账号连送了几个虚拟礼物。弹幕：姐，拿到结果了！",
      "enabled": true,
      "repeat": false,
      "priority": 90,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "online",
          "op": "gte",
          "value": 2
        },
        {
          "field": "day",
          "op": "gte",
          "value": 2
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "special",
      "originalCondition": "s=>solo(s)&&s.indie===1&&s.day>=2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "感谢榜一，继续直播",
          "hint": "打赏 +¥55 · 名声 +2 · 网络人气 +2 · 榜一好感 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你终于知道了直播间里除了你和机器人，还有活人。平台结算完，你的余额多了五十五。",
            "e": {
              "cash": 55,
              "fame": 2,
              "energy": -5,
              "online": 2
            },
            "indie": 2,
            "relations": {
              "fan": 1
            },
            "flags": [
              "fan_gift"
            ]
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "indie",
                  "op": "gte",
                  "value": 2
                }
              ],
              "result": {
                "text": "你终于知道了直播间里除了你和机器人，还有活人。平台结算完，你的余额多了五十五。",
                "e": {
                  "cash": 55,
                  "fame": 2,
                  "energy": -5,
                  "online": 2
                },
                "relations": {
                  "fan": 1
                },
                "flags": [
                  "fan_gift"
                ]
              }
            }
          ],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "礼貌感谢，不加班",
          "hint": "打赏 +¥25 · 名声 +1 · 网络人气 +1 · 榜一好感 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你感谢完就下播了。榜一说下次见，房东说今晚见。",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 1
            },
            "indie": 2,
            "relations": {
              "fan": 1
            },
            "flags": [
              "fan_gift"
            ]
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "indie",
                  "op": "gte",
                  "value": 2
                }
              ],
              "result": {
                "text": "你感谢完就下播了。榜一说下次见，房东说今晚见。",
                "e": {
                  "cash": 25,
                  "fame": 1,
                  "online": 1
                },
                "relations": {
                  "fan": 1
                },
                "flags": [
                  "fan_gift"
                ]
              }
            }
          ],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "xz_meet",
      "title": "东方魅力的气质姐",
      "body": "新来的同事叫小支。她说话轻声细语，举手投足都透露着知性美。一看就特别温柔善良。",
      "enabled": true,
      "repeat": false,
      "priority": 90,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>s.job==='club'&&!closed(s)&&s.day<=DAYS-2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "和她打个招呼",
          "hint": "结识小支 · 名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "小支笑了笑，说很喜欢你今天的衣服。你觉得在这儿遇到这样的人不容易。",
            "e": {
              "fame": 1
            },
            "flags": [
              "xz_met"
            ],
            "xzMet": 12
          },
          "branches": [],
          "originalRule": "s=>res('小支笑了笑，说很喜欢你今天的衣服。你觉得在这儿遇到这样的人不容易。',{fame:1},{flags:['xz_met'],xzMet:s.day})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "各干各的，保持同事关系",
          "hint": "结识小支",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "她把休息室的门替你扶了一下。你们没有多聊。",
            "e": {},
            "flags": [
              "xz_met"
            ],
            "xzMet": 12
          },
          "branches": [],
          "originalRule": "s=>res('她把休息室的门替你扶了一下。你们没有多聊。',{},{flags:['xz_met'],xzMet:s.day})",
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "venueIntro": true
    },
    {
      "id": "xz_offer",
      "title": "小支：有个私活",
      "body": "散场前，小支找到你。她说外面有个私活，是大老板，不想让老板分一大笔，问你愿不愿意一起去。\n「就我们两个人。」\n她笑起来还是那么有气质。",
      "enabled": true,
      "repeat": false,
      "priority": 120,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "daysSince:xz_meet",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "special",
      "originalCondition": "s=>s.job==='club'&&!closed(s)&&has(s,'xz_met')&&s.day>s.xzMet&&s.day<DAYS",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "跟小支一起去",
          "hint": "离开夜总会 · 未知遭遇",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你答应了小支。",
            "e": {},
            "nextEvent": "xz_trap",
            "flags": [
              "xz_accepted"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "谢邀，今晚只想下班",
          "hint": "拒绝邀约 · 保持正常班次",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "小支没有坚持。她道了声晚安，你回到员工休息室。",
            "e": {
              "mind": 3
            },
            "flags": [
              "xz_refused"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "xz_trap",
      "title": "气质姐的另一面",
      "body": "到了地方，你才发现事情不对。小支拿出绳子，企图绑住你。你明白所谓的私活根本不存在。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "linked",
      "conditions": [],
      "system": "normal",
      "originalCondition": "s=>false",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "反抗，设法脱身",
          "hint": null,
          "hintExample": "战力判定：16/16 · 胜负决定命运",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "你打倒了小支，逃到安全的地方并报警。直到回家，你才想起她第一次见你时夸过你的衣服。",
            "e": {
              "energy": -35,
              "mind": -30,
              "fame": 4
            },
            "skip": true,
            "skipReason": "离开危险现场，今晚休班。",
            "flags": [
              "xz_survived"
            ]
          },
          "branches": [],
          "originalRule": "s=>s.power>=16?res('你打倒了小支，逃到安全的地方并报警。直到回家，你才想起她第一次见你时夸过你的衣服。',{energy:-35,mind:-30,fame:4},{skip:true,skipReason:'离开危险现场，今晚休班。',flags:['xz_survived']}):res('你没能逃出去。次日，工作群里有人问你是不是辞职了。你的头像再也没有亮起来。',{mind:-20},{skip:true,skipReason:'本班未能结算。',end:'missing'})",
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "xz_rumor",
      "title": "姐妹群：重磅新闻",
      "body": "群里突然都在转发一则新闻：夜总会里曾藏着一名杀人犯。小支的名字出现在了消息里。\n红姐发来一条语音：「你前几天是不是跟她很熟？」",
      "enabled": true,
      "repeat": false,
      "priority": 110,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "daysSince:xz_offer",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "special",
      "originalCondition": "s=>has(s,'xz_refused')&&s.day>(s.last.xz_offer||0)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "接受采访",
          "hint": "精神 −8 · 解锁传闻",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你接受了记者的采访，在他的讲述中你才明白过来，原来看上去弱不禁风的小支，手里已经有了好几条人命了。\n记者的采访触发了你的创伤，你后怕得泪流满面。",
            "e": {
              "mind": -10
            },
            "flags": [
              "xz_rumor"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "跟姐妹确认平安",
          "hint": "精神 +3 · 名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "那晚姐妹群里没有人发业绩截图，大家只互相报了平安。",
            "e": {
              "mind": 3,
              "fame": 1
            },
            "flags": [
              "xz_rumor"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "gray_meet",
      "title": "灰灰男：你叫我灰哥就行",
      "body": "来了个穿得很普通的男人，手机倒是从来没停止振动。\n有人说他做灰产，问具体干什么，领班只回了句：「别问我，我也不知道。」\n他给自己起了个外号，灰灰男。",
      "enabled": true,
      "repeat": false,
      "priority": 90,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>highJob(s)&&s.day<=DAYS-2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "聊天，看看他人怎么样",
          "hint": "好感 +2 · 结识灰灰男",
          "availability": "legacy",
          "conditions": [],
          "outcome": "legacy",
          "result": {
            "text": "他没给你看账户余额，倒是给你看了他家猫的视频。猫比他本人更像正经人。",
            "e": {
              "fame": 1
            },
            "gray": 2,
            "grayMet": 12,
            "flags": [
              "gray_met"
            ]
          },
          "branches": [],
          "originalRule": "s=>res('他没给你看账户余额，倒是给你看了他家猫的视频。猫比他本人更像正经人。',{fame:1},{gray:2,grayMet:s.day,flags:['gray_met']})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "保持距离，专心上班",
          "hint": "不发展关系",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他问你是不是话很少。你说下班后话比较多，主要跟房东说。",
            "e": {},
            "flags": [
              "gray_declined"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "venueIntro": true
    },
    {
      "id": "gray_proposal",
      "title": "灰灰男：要不要拿个大结果",
      "body": "灰灰男今天没穿平时的衣服。他说想结束这段不着调的生活，也想和你认真过日子。\n他拿出一枚戒指。\n姐妹群里，红姐已经打好了八个字：恭喜公主，拿到结果。",
      "enabled": true,
      "repeat": false,
      "priority": 130,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:gray_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:gray_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "relation:gray",
          "op": "gte",
          "value": 6
        },
        {
          "field": "daysSince:gray_meet",
          "op": "gte",
          "value": 3
        },
        {
          "field": "grayAccountReady",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "special",
      "originalCondition": "s=>highJob(s)&&has(s,'gray_met')&&!has(s,'gray_declined')&&s.gray>=6&&s.day>=s.grayMet+2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "答应结婚，结束夜班生涯",
          "hint": "达成婚姻结局 · 彩礼 ¥8,888",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你领了证，也收到了结婚礼金。领班问你什么时候回来上班。你把群昵称改成了「已下班」。",
            "e": {
              "cash": 8888,
              "mind": 25
            },
            "skip": true,
            "skipReason": "结束夜班生涯。",
            "end": "married"
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "charm",
                  "op": "gte",
                  "value": 28
                }
              ],
              "result": {
                "text": "他看了你一会儿，把戒指盒合上。\n「你这么有本事，有没有想过换个地方生活？我正好要出国。」",
                "e": {},
                "nextEvent": "gray_spy_offer"
              }
            }
          ],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "不结婚，继续自己的生活",
          "hint": "保持自由 · 名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没有接受戒指。红姐撤回了那条还没发出去的朋友圈。",
            "e": {
              "fame": 2,
              "mind": 5
            },
            "flags": [
              "gray_declined"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true
    },
    {
      "id": "final",
      "title": "今晚是最后一班",
      "body": "三十天过去了，街口的路灯还亮着，领班还在发群公告。\n你的余额、脸、朋友圈，已经和第一天不太一样。",
      "enabled": true,
      "repeat": false,
      "priority": 100,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "core",
      "originalCondition": "s=>s.day===DAYS",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "上完这班，明天开始新生活",
          "hint": "正常结算 · 名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你对镜子里的自己说：公主，下班。",
            "e": {
              "fame": 2
            }
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "今天不营业，给自己放个假",
          "hint": "休班 · 体力 +40",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你关了手机，在还没天亮的时候就回到了家。",
            "e": {
              "energy": 40
            },
            "skip": true,
            "skipReason": "最后一天自主休班。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "ordinary",
      "title": "夜班日常",
      "body": null,
      "bodyExample": "领班发来一句「家人们，加油」。你已经在工位上，等着今天的结算。",
      "enabled": true,
      "repeat": true,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "core",
      "originalCondition": "始终可触发",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "正常营业",
          "hint": "按本班规则结算",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "今天没什么大事发生，但日子总得过。",
            "e": {}
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "少上一会儿",
          "hint": "客卡收益减半 · 体力 +15",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你决定把一点时间还给自己。",
            "e": {
              "energy": 15
            },
            "mult": 0.5,
            "energyShift": 6
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "休班",
          "hint": "体力 +32 · 无班次收入",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "今天的最大成就是没有把自己累坏。",
            "e": {
              "energy": 32
            },
            "skip": true,
            "skipReason": "主动休班。"
          },
          "branches": [],
          "originalAvailability": "()=>true"
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "fan_meet",
      "title": "榜一大哥：你就是本人啊？",
      "body": "你刚下播，一个男人认出了你。\n「我是人生如茶。」\n你愣了半天，终于把屏幕上那个金色昵称和眼前这个人对上了号。他说自己是专程来见你的。",
      "enabled": true,
      "repeat": false,
      "priority": 110,
      "chance": 80,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:fan_gift",
          "op": "eq",
          "value": true
        },
        {
          "field": "online",
          "op": "gte",
          "value": 12
        },
        {
          "field": "day",
          "op": "gte",
          "value": 6
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "聊一会儿，认识一下本人",
          "hint": "榜一好感 +2 · 解锁人物关系",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他在网上讲话像霸总，现实里连点菜都要先问你的意见。你对这个人的印象突然变得具体了。",
            "e": {
              "mind": 4
            },
            "relations": {
              "fan": 2
            },
            "flags": [
              "fan_met"
            ]
          },
          "branches": []
        },
        {
          "title": "还是当直播间的老观众吧",
          "hint": "不发展线下关系",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他点点头，说以后还是直播间见。你保住了一个观众和自己的边界。",
            "e": {
              "mind": 3
            },
            "flags": [
              "fan_declined"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "fan_offer",
      "title": "榜一大哥：要不我养你？",
      "body": "那天的事情过后，人生如茶又来找你。\n他说家里的事情自己会处理，问你还愿不愿意跟他在一起。\n「不如你别上班了，我养你。」\n你想起他女儿的那句话，也想起直播间那个永远金灿灿的昵称。",
      "enabled": true,
      "repeat": false,
      "priority": 130,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:fan_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fan_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "relation:fan",
          "op": "gte",
          "value": 8
        },
        {
          "field": "online",
          "op": "gte",
          "value": 18
        },
        {
          "field": "day",
          "op": "gte",
          "value": 18
        },
        {
          "field": "daysSince:fan_meet",
          "op": "gte",
          "value": 5
        },
        {
          "field": "flag:fan_family_resolved",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:fan_daughter",
          "op": "gte",
          "value": 2
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "答应，公主提前下班",
          "hint": "特殊结局 · 获得虚构赠款 ¥5,200",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你关掉直播间，置顶公告换成了「主播暂时不播了」。他给了你一笔生活费。以后会怎样，三十天的模拟器管不到。",
            "e": {
              "cash": 5200,
              "mind": 12
            },
            "skip": true,
            "skipReason": "结束本轮职业生涯。",
            "end": "fan_sponsor"
          },
          "branches": []
        },
        {
          "title": "不接受，直播间见",
          "hint": "保持独立",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你说你还想过自己的日子。榜一沉默了一会儿，后来还是进了直播间。这回他只发了一句「晚上好」。",
            "e": {
              "mind": 10
            },
            "flags": [
              "fan_declined"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true
    },
    {
      "id": "street_bag",
      "title": "淡村路尾 · 包差点没了",
      "body": "刚到街口，有人突然抢你的包。\n你抓住肩带，心跳一下子快起来。今晚的收入还没到账，包里却装着你全部的家当。",
      "enabled": true,
      "repeat": false,
      "priority": 85,
      "chance": 70,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 0
        },
        {
          "field": "job",
          "op": "eq",
          "value": "solo"
        },
        {
          "field": "day",
          "op": "gte",
          "value": 2
        },
        {
          "field": "day",
          "op": "lte",
          "value": 10
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "护住自己和随身物品",
          "hint": "战力 ≥ 9：保住财物；不足：受伤、休班",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "混乱过后你发现包里的钱少了，人也吓得不轻。红姐陪你回去休息。",
            "e": {
              "cash": -45,
              "energy": -22,
              "mind": -15
            },
            "skip": true,
            "skipReason": "受伤，暂停营业。"
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "power",
                  "op": "gte",
                  "value": 9
                }
              ],
              "result": {
                "text": "对方见你没有那么好欺负，松手离开了。你检查了一遍，东西都还在。",
                "e": {
                  "energy": -8,
                  "mind": -5,
                  "fame": 1
                },
                "flags": [
                  "street_survivor"
                ]
              }
            }
          ]
        },
        {
          "title": "先脱身，今晚不营业",
          "hint": "损失 ¥35 · 休班",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你先确保自己安全，随后和姐妹们汇合。今晚的钱以后再赚。",
            "e": {
              "cash": -35,
              "mind": -7,
              "energy": 8
            },
            "skip": true,
            "skipReason": "主动避险休班。"
          },
          "branches": []
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "street_harass",
      "title": "淡村路尾 · 今晚不太平",
      "body": "街口来了个脾气很差的陌生人，堵着你不肯让你走。\n平时嫌红姐的防身课太费体力，今天你突然想起了她。",
      "enabled": true,
      "repeat": false,
      "priority": 85,
      "chance": 70,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 0
        },
        {
          "field": "job",
          "op": "eq",
          "value": "solo"
        },
        {
          "field": "day",
          "op": "gte",
          "value": 2
        },
        {
          "field": "day",
          "op": "lte",
          "value": 10
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "保护自己，摆脱纠缠",
          "hint": "战力 ≥ 7：安全脱身；不足：受伤、休班",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你终于摆脱了纠缠，但整晚都在发抖。今天实在没有办法继续工作。",
            "e": {
              "energy": -25,
              "mind": -17
            },
            "skip": true,
            "skipReason": "受伤，暂停营业。"
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "power",
                  "op": "gte",
                  "value": 7
                }
              ],
              "result": {
                "text": "你及时脱身，来到有其他人的地方。红姐说，这几天练的战力总算没白费。",
                "e": {
                  "energy": -10,
                  "mind": -3,
                  "fame": 2
                },
                "flags": [
                  "street_survivor"
                ]
              }
            }
          ]
        },
        {
          "title": "求助同行，提前收工",
          "hint": "休班 · 体力 +12",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐陪你离开街口。她没有问你今晚赚了多少，只说先回去吃点东西。",
            "e": {
              "energy": 12,
              "mind": -5
            },
            "skip": true,
            "skipReason": "主动避险休班。"
          },
          "branches": []
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "event_mx7jq49h",
      "title": "遇见小宇",
      "body": "一个大学生样子的男生指名点了你。\n他似乎是某个一流大学的高材生，说得一口流利的英语。",
      "enabled": true,
      "repeat": false,
      "priority": 65,
      "chance": 50,
      "weight": 10,
      "trigger": "custom",
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "biz"
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "告诉他你也会一点英语",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他微笑地指正了你的发音错误。\n他似乎觉得你很有趣。",
            "e": {
              "fame": 2
            },
            "relations": {
              "npc_mx7j3h5s": 2
            },
            "flags": [
              "yu_met"
            ]
          },
          "branches": []
        },
        {
          "title": "表示你对这个不感兴趣",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他试着在你面前拽了几句英语，但是你见多识广，根本不在乎他的开屏行为。\n不过他似乎并没有退缩。",
            "e": {
              "mind": 2
            },
            "relations": {
              "npc_mx7j3h5s": 3
            },
            "flags": [
              "yu_met"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "venueIntro": true
    },
    {
      "id": "event_mx7kcn3j",
      "title": "小宇的邀请",
      "body": "小宇又来了。这次他没有急着离开。\n他问你，愿不愿意跟他走，永远离开这里。\n你知道这是不符合店内规定的，而且你和对方也不是很熟。",
      "enabled": true,
      "repeat": false,
      "priority": 90,
      "chance": 50,
      "weight": 10,
      "trigger": "custom",
      "conditions": [
        {
          "field": "seen:event_mx7jq49h",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:event_mx7jq49h",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "和他走",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你决定自愿成为对方的俘虏，离开了这个风月场所。",
            "e": {},
            "nextEvent": "event_mx7kn3g2"
          },
          "branches": []
        },
        {
          "title": "拒绝他",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你不想激怒对方，委婉地表达了拒绝。\n小宇很失望，“你宁愿留在这里也不和我走？”\n你叫来了保安，把他赶了出去。",
            "e": {
              "mind": -15
            },
            "relations": {}
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "event_mx7kn3g2",
      "title": "答应了小宇",
      "body": "你和小宇回去了，在他租来的公寓，你们过起了花天酒地的日子。\n但是小宇似乎仍然不开心，有什么秘密在他心头困扰着他，但是你也没有在意。只要他好好的就好。\n直到今天，你发现他偷偷在你水里下药。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "linked",
      "conditions": [],
      "system": "normal",
      "choices": [
        {
          "title": "当场质问他",
          "hint": "考验精神",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没能说服他，在争吵中，你意识到，他早就想自杀了，只是他舍不得你，所以想要带你走。他失去理智时力量如此之大，你根本无法招架。\n再也没人听说过你们二人的消息。",
            "e": {},
            "skip": true,
            "end": "missing"
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "mind",
                  "op": "gte",
                  "value": 40
                }
              ],
              "result": {
                "text": "在你强大的精神力量面前，他的脆弱无所遁形。这个曾经的高材生哭着向你坦白，原来他犯下了一起谋杀案，现在想要带着你一起自杀，但是听完你的话后，他意识到这么做太自私了。\n你报了警，把他绳之以法。但你的心灵也受到了极大的创伤。",
                "e": {
                  "mind": -20
                },
                "skip": true,
                "job": "solo",
                "flags": [
                  "yu_survived"
                ]
              }
            }
          ]
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "gray_spy_offer",
      "title": "灰灰男：这次不是旅游",
      "body": "灰灰男把手机扣在桌上，说自己不久就要出国。\n「这次可能不是旅游。那边有一份很特别的工作，挺适合你。愿不愿意一起去？」\n你看了看他的脸。你以前以为他每次接电话都只是装神秘。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "linked",
      "conditions": [],
      "system": "normal",
      "choices": [
        {
          "title": "跟他出国，接受新的身份和任务",
          "hint": "",
          "availability": "custom",
          "conditions": [
            {
              "field": "charm",
              "op": "gte",
              "value": 28
            },
            {
              "field": "grayAccountReady",
              "op": "eq",
              "value": 1
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "你从未想过，美貌，也可以作为武器。即使在21世纪的当下，美人计这种古老的计策，依然在流行——",
            "e": {
              "mind": 12
            },
            "skip": true,
            "skipReason": "结束夜班生涯。",
            "end": "gray_spy"
          },
          "branches": []
        },
        {
          "title": "我只是想和你结婚",
          "hint": "仍然达成原来的婚姻结局",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你领了证，也收到了结婚礼金。领班问你什么时候回来上班。你把群昵称改成了「已下班」。",
            "e": {
              "cash": 8888,
              "mind": 25
            },
            "skip": true,
            "skipReason": "结束夜班生涯。",
            "end": "married"
          },
          "branches": []
        },
        {
          "title": "算了，我还是留在这里",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把戒指还给他。你觉得自己的生活已经够像连续剧了。",
            "e": {
              "mind": 5
            },
            "flags": [
              "gray_declined"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "fan_family",
      "title": "榜一大哥的家庭群",
      "body": "吃饭时，榜一的手机亮了一下。锁屏上是一张全家福。\n你问他照片是什么时候拍的。他说去年。你又问那是谁，他终于承认，自己已经结婚，女儿也早就成年了。\n他在直播间的昵称叫「人生如茶」，现实里的人生似乎比茶复杂得多。",
      "enabled": true,
      "repeat": false,
      "priority": 125,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:fan_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fan_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "relation:fan",
          "op": "gte",
          "value": 5
        },
        {
          "field": "daysSince:fan_meet",
          "op": "gte",
          "value": 2
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "问清楚这段关系到底算什么",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他说会把事情说清楚，请你再给一点时间。你把手机倒扣在桌上，第一次没回他的消息。",
            "e": {
              "mind": -12
            },
            "flags": [
              "fan_family_continue"
            ]
          },
          "branches": []
        },
        {
          "title": "结束关系，不再私下见面",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你说以后别再来找你。回去之后，你发现那个金色昵称还挂在直播间的榜单上。",
            "e": {
              "mind": -8
            },
            "flags": [
              "fan_declined"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4
    },
    {
      "id": "fan_daughter",
      "title": "榜一大哥：家庭售后",
      "body": "一个成年女孩拦住了你。她自称是榜一的女儿。\n「我爸给你刷的那些钱，你知道是谁的钱吗？」\n你还没有说完，她突然扯住了你的头发。周围有人举起了手机。",
      "enabled": true,
      "repeat": false,
      "priority": 126,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:fan_family_continue",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fan_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "daysSince:fan_family",
          "op": "gte",
          "value": 1
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "自己挡开她，叫工作人员过来",
          "hint": "战力 ≥12 减轻损耗，否则休班、体力 −18",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "工作人员把你们分开。你回到休息室，手还在抖。榜一发来一句「别跟孩子一般见识」。你让他先把自己的事处理明白。",
            "e": {
              "energy": -18,
              "mind": -25
            },
            "flags": [
              "fan_family_resolved"
            ],
            "relations": {
              "fan": -1
            },
            "skip": true,
            "skipReason": "今晚暂停营业。"
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "power",
                  "op": "gte",
                  "value": 12
                }
              ],
              "result": {
                "text": "你一把推开她，工作人员及时赶来，扶着你往外走。一边走，你和对方一边对骂。对骂中，你竟感到十分畅快，尽管眼泪仍然控制不住地落了下来。",
                "e": {
                  "energy": -6,
                  "mind": -12
                },
                "flags": [
                  "fan_family_resolved"
                ],
                "relations": {
                  "fan": -1
                }
              }
            }
          ]
        },
        {
          "title": "离开现场，从此不再见他",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你请工作人员陪你离开，一路上的人都在对你指指点点，你感到恶心。榜一发了一长串语音，你一条都没点开。",
            "e": {
              "mind": -10,
              "energy": -5
            },
            "flags": [
              "fan_declined"
            ],
            "skip": true,
            "skipReason": "先离开现场。"
          },
          "branches": []
        },
        {
          "title": "红姐！",
          "hint": "红姐好感 ≥6 · 姐妹救援",
          "availability": "custom",
          "conditions": [
            {
              "field": "known:hong",
              "op": "eq",
              "value": true
            },
            {
              "field": "relation:hong",
              "op": "gte",
              "value": 6
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "「干什么呢？」红姐挤进人群，把你护到身后，叫来工作人员。\n她拉着你去吃饭。你说这下又欠她一个人情。\n「欠什么欠。」她把筷子塞到你手里，「吃饭。」",
            "e": {
              "energy": -4,
              "mind": -5
            },
            "flags": [
              "fan_family_resolved",
              "hong_rescue_fan"
            ],
            "relations": {
              "fan": -1,
              "hong": 2
            },
            "skip": true,
            "skipReason": "姐妹陪你休息，今晚暂停营业。"
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4
    },
    {
      "id": "anon_contact_card",
      "title": "探花博主的后续邀约",
      "body": "以前遇见的那位实习探花博主突然发来消息：「原来你也开直播啊。」\n他说还有另外一种内容事业，和你现在的直播间完全分开。你听了半天，发现他连自己究竟有几个账号都数不清。",
      "enabled": true,
      "repeat": false,
      "priority": 94,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_contacted",
          "op": "eq",
          "value": false
        },
        {
          "field": "day",
          "op": "gte",
          "value": 3
        },
        {
          "field": "clientSeen:c0",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "先认识一下，听听他怎么说",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你记住了这个自称做成人向内容的博主。他给你发来一份虚构合作邀约，说不必和现在的直播间用同一个身份。",
            "e": {
              "mind": -2
            },
            "flags": [
              "anon_contacted",
              "anon_invited"
            ]
          },
          "branches": []
        },
        {
          "title": "我还是做现在的直播吧",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把话题转回直播间的塑料凳。他说以后有机会再合作。",
            "e": {},
            "flags": [
              "anon_contacted",
              "anon_declined"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4
    },
    {
      "id": "anon_contact",
      "title": "直播间来了个同行",
      "body": "直播间来了个自称做自媒体的账号。下播后他找你聊天，介绍自己是做成人向内容的博主。\n「你也可以有另一个账号。」他说。\n你问他那份工作到底是什么。他说，反正和你现在的直播间不是同一门生意。",
      "enabled": true,
      "repeat": false,
      "priority": 80,
      "chance": 45,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_contacted",
          "op": "eq",
          "value": false
        },
        {
          "field": "day",
          "op": "gte",
          "value": 3
        },
        {
          "field": "clientSeen:c0",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "先认识一下，听听他怎么说",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你记住了这个自称做成人向内容的博主。他给你发来一份虚构合作邀约，说不必和现在的直播间用同一个身份。",
            "e": {
              "mind": -2
            },
            "flags": [
              "anon_contacted",
              "anon_invited"
            ]
          },
          "branches": []
        },
        {
          "title": "我还是做现在的直播吧",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把话题转回直播间的塑料凳。他说以后有机会再合作。",
            "e": {},
            "flags": [
              "anon_contacted",
              "anon_declined"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "anon_leak",
      "title": "匿名账号并不匿名",
      "body": "你收到一条陌生私信。对方准确说出了你曾经工作过的街区，还转来一张你没有发布过的照片。\n你看着这条消息，突然感觉身边到处都是窥视自己的眼睛。",
      "enabled": true,
      "repeat": false,
      "priority": 120,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:anon_post2",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "暂停账号，保存证据并寻求帮助",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你暂停了更新，也把威胁消息保存下来。今晚的精神已经不太够用了。",
            "e": {
              "mind": -20
            },
            "flags": [
              "anon_leaked",
              "anon_closed"
            ]
          },
          "branches": []
        },
        {
          "title": "先处理骚扰，暂时保留账号",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你向平台举报骚扰，把这件事告诉了信任的人。但从此每一次消息提示音，都会让你不由自主地心颤。",
            "e": {
              "mind": -28
            },
            "flags": [
              "anon_leaked"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4
    },
    {
      "id": "anon_stalker",
      "title": "危险开盒男",
      "body": "下班路上，有个陌生男人叫出了你匿名账号的名字。\n你认出他就是那个反复发来威胁消息的人。\n他似乎认为，关注过你就等于认识你。你向后退了一步。",
      "enabled": true,
      "repeat": false,
      "priority": 129,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:anon_leaked",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:anon_leak",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "回到有人值守的地方，报警求助",
          "hint": "战力 ≥12 可减轻损耗",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "姐妹陪你等到事情处理完。你终于可以回家了，但你始终忘不了那个人临走前冲你喊的话。\n”你这样的人也敢报警？！“",
            "e": {
              "mind": -16,
              "energy": -8
            },
            "flags": [
              "anon_stalker_resolved"
            ],
            "skip": true,
            "skipReason": "处理跟踪事件，今晚休班。"
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "power",
                  "op": "gte",
                  "value": 12
                }
              ],
              "result": {
                "text": "你及时摆脱纠缠，来到有人值守的地方并报了警。你终于可以回家，但还是忍不住回头看了几次。",
                "e": {
                  "mind": -9,
                  "energy": -4
                },
                "flags": [
                  "anon_stalker_resolved"
                ],
                "skip": true,
                "skipReason": "处理跟踪事件，今晚休班。"
              }
            }
          ]
        },
        {
          "title": "给阿杰打电话",
          "hint": "阿杰好感 ≥6 · 朋友救援",
          "availability": "custom",
          "conditions": [
            {
              "field": "flag:bro_met",
              "op": "eq",
              "value": true
            },
            {
              "field": "relation:bro",
              "op": "gte",
              "value": 6
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "阿杰赶来接你，陪你等到工作人员处理完。回去的路上他一直讲直播间的破事，直到你终于笑了一下。\n「姐，今晚别看手机了。明天再说。」",
            "e": {
              "mind": -4,
              "energy": -3
            },
            "flags": [
              "anon_stalker_resolved",
              "bro_rescue_stalker"
            ],
            "relations": {
              "bro": 2
            },
            "skip": true,
            "skipReason": "朋友陪你离开，今晚休班。"
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4
    },
    {
      "id": "anon_career",
      "title": "两个账号，两种人生",
      "body": "事情告一段落后，你重新打开了手机。\n一个账号的观众还在问你今天有没有开播，另一个账号的结算通知也还在。\n你忽然意识到，这两种工作已经不只是两个昵称了。接下来，你打算把哪一个当作自己的事业？",
      "enabled": true,
      "repeat": false,
      "priority": 118,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:anon_stalker_resolved",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_post3",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "daysSince:anon_stalker",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "继续匿名账号，把它当作自己的事业",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你决定把这份新事业继续做下去，同时保留停止更新的权利。",
            "e": {
              "mind": -4
            },
            "flags": [
              "anon_career"
            ]
          },
          "branches": []
        },
        {
          "title": "结束匿名事业，回归原来的生活",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你关掉了另一个账号的提醒。今晚的直播间只剩下一种身份。",
            "e": {
              "mind": 8
            },
            "flags": [
              "anon_closed"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4
    },
    {
      "id": "live_face_crash",
      "title": "直播事故：科技临时下线",
      "body": "你正在直播。镜头里的脸突然变得很不对劲。\n弹幕先问是不是特效，接着有人发了一句：「原生脸顶号了！」\n你盯着屏幕，终于意识到这场直播可能需要提前结束。",
      "enabled": true,
      "repeat": false,
      "priority": 80,
      "chance": 25,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "tech",
          "op": "gte",
          "value": 5
        },
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "立即关播，去检查一下",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你关掉镜头，安排休息和检查。直播间最后停在了一张写着「主播暂时离开」的图片。",
            "e": {
              "mind": -12,
              "fame": -2
            },
            "flags": [
              "live_face_crashed"
            ]
          },
          "branches": []
        },
        {
          "title": "自嘲两句，再提前下播",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你说宝宝主播的脸一直都是这样的呀，刚刚是故意做的表情。弹幕开始刷「有点像一个女明星」，你看着满屏哈哈哈，心情却没那么好。",
            "e": {
              "mind": -22,
              "fame": 2,
              "online": 1
            },
            "flags": [
              "live_face_crashed"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "stream",
        "indie_content"
      ]
    },
    {
      "id": "opening_hunt",
      "title": "第一天，工位还没热",
      "body": "你刚走到街口，小丽就问你是不是新来的。她指了指前面几个陌生人：「姐妹，今天各凭本事。」",
      "enabled": true,
      "repeat": false,
      "priority": 120,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "day",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "opening": true,
      "choices": [
        {
          "title": "行，今天看看运气",
          "hint": "进入街口来客选择",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们各自站开。你第一次觉得这条街比招聘软件还难懂。",
            "e": {
              "fame": 1
            },
            "li": 1
          },
          "branches": []
        },
        {
          "title": "今天不和姐妹争",
          "hint": "正常营业；精神 +5",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把位置让给小丽。她没客气，顺手把凳子也搬走了。",
            "e": {
              "mind": 5
            },
            "li": 1,
            "hunt": false
          },
          "branches": []
        }
      ]
    },
    {
      "id": "opening_style",
      "title": "小丽的新人指导",
      "body": "小丽认真端详你三秒：「姐妹，你这套衣服，是准备上班还是去参加家长会？」她掏出手机，给你看了自己二十八张自拍。",
      "enabled": true,
      "repeat": false,
      "priority": 120,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "day",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "opening": true,
      "choices": [
        {
          "title": "请她指导一下穿搭",
          "hint": "魅力 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你照着她的建议改了一下造型。她满意地说：现在至少不像来收物业费的。",
            "e": {
              "charm": 2
            },
            "li": 2
          },
          "branches": []
        },
        {
          "title": "我自有自己的风格",
          "hint": "名声 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你坚持做自己。小丽点点头，说你有成为独立设计师的潜力。",
            "e": {
              "fame": 2
            },
            "li": 1
          },
          "branches": []
        }
      ]
    },
    {
      "id": "opening_firstbill",
      "title": "入行第一课：算账",
      "body": "街边有人询问价格，又突然说自己手机没电。你还在琢磨发生了什么，红姐已经在旁边翻白眼。",
      "enabled": true,
      "repeat": false,
      "priority": 120,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "day",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "opening": true,
      "choices": [
        {
          "title": "请红姐讲讲这里的规矩",
          "hint": "名声 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐说第一课是先把账算清楚。你记下来的第一条经验是：别把承诺当成余额。",
            "e": {
              "fame": 2
            },
            "hong": 2
          },
          "branches": []
        },
        {
          "title": "不纠结，继续今天的工作",
          "hint": "精神 +5",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你买了瓶水，觉得新人生的第一课可能就是别太在意陌生人。",
            "e": {
              "mind": 5
            }
          },
          "branches": []
        }
      ]
    },
    {
      "id": "opening_protection",
      "title": "新人保护期",
      "body": "你站了十分钟就想找地方坐。红姐把一把塑料凳递过来：「先坐着。今天别跟人吵架。」",
      "enabled": true,
      "repeat": false,
      "priority": 120,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "day",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "opening": true,
      "choices": [
        {
          "title": "谢谢姐，借个位置",
          "hint": "体力 +8 · 红姐关系改善",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐又给你塞了包纸巾。你发现初次见面也可以不以扯头花开始。",
            "e": {
              "energy": 8
            },
            "hong": 2
          },
          "branches": []
        },
        {
          "title": "聊聊附近的情况",
          "hint": "名声 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你听了半天，终于分清了这条街上哪几盏灯是坏的。",
            "e": {
              "fame": 2
            },
            "hong": 1
          },
          "branches": []
        }
      ]
    },
    {
      "id": "mama_hint",
      "title": "红姐：你有没有想过自己当老板？",
      "body": "姐妹群里还在争论谁请下一杯奶茶。红姐忽然说：「你挺会张罗的。不如以后自己当个老板？」\n小丽说：「那我是不是终于不用听领班开会了？」\n你第一次认真想起这个可能。\n（姐妹局会积累关系。以个体户身份多组织聚会、攒下本钱，就有机会收到创业邀约。）",
      "enabled": true,
      "repeat": false,
      "priority": 90,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "day",
          "op": "gte",
          "value": 3
        },
        {
          "field": "job",
          "op": "eq",
          "value": "solo"
        },
        {
          "field": "known:hong",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "以后也许真可以试试",
          "hint": "解锁创业路线提示",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐说：「那就从下次姐妹局开始吧。」",
            "e": {
              "mind": 3
            },
            "flags": [
              "mama_hint_seen"
            ]
          },
          "branches": []
        },
        {
          "title": "先把今天过好再说",
          "hint": "不影响后续创业资格",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐没有再劝。她说人先过好今天，其他以后再想。",
            "e": {
              "mind": 2
            },
            "flags": [
              "mama_hint_seen"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true
    },
    {
      "id": "mama_offer",
      "title": "姐妹们：不如我们自己做主",
      "body": "这一次姐妹局，大家没有谈论领班。红姐说以前的玩笑也许可以当真了。小丽问你以后是不是还会跟她们吃饭。\n你看着存款，第一次觉得自己似乎有另一个选择。\n要不要结束这段夜班人生，去筹备属于自己的小场子？",
      "enabled": true,
      "repeat": false,
      "priority": 115,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:mama_hint_seen",
          "op": "eq",
          "value": true
        },
        {
          "field": "job",
          "op": "eq",
          "value": "solo"
        },
        {
          "field": "actionCount:network",
          "op": "gte",
          "value": 4
        },
        {
          "field": "known:hong",
          "op": "eq",
          "value": true
        },
        {
          "field": "known:li",
          "op": "eq",
          "value": true
        },
        {
          "field": "relation:hong",
          "op": "gte",
          "value": 5
        },
        {
          "field": "cash",
          "op": "gte",
          "value": 800
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "行，今晚我来排班",
          "hint": "−¥500 · 职业结局",
          "availability": "custom",
          "conditions": [
            {
              "field": "cash",
              "op": "gte",
              "value": 800
            },
            {
              "field": "job",
              "op": "eq",
              "value": "solo"
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "你决定拿出一笔本钱，开始筹备自己的夜间娱乐场所。红姐在群里发了一个恭喜发财的表情，小丽问以后开会能不能不要超过十分钟。",
            "e": {
              "cash": -500,
              "mind": 10
            },
            "flags": [
              "mama_started"
            ],
            "end": "mama",
            "skip": true,
            "skipReason": "决定开启新的职业阶段。"
          },
          "branches": []
        },
        {
          "title": "暂时不创业，继续现在的生活",
          "hint": "本局不再收到创业邀约",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你说自己还是想再看看。红姐说行，等什么时候想明白了再聊。",
            "e": {
              "mind": 3
            },
            "flags": [
              "mama_declined"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true
    }
  ],
  "actions": [
    {
      "id": "rest",
      "district": 0,
      "enabled": true,
      "title": "一睡一整天",
      "hint": "体力 +32",
      "flavor": "今天的计划就是没有计划。",
      "exampleTitle": "一睡一整天",
      "exampleHint": "体力 +32 · 精神 +12",
      "exampleFlavor": "早八不存在，晚八不能迟到。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "村里也没什么地方好逛。睡醒一看，天都快黑了。",
        "e": {
          "energy": 32,
          "mind": 12
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "村里也没什么地方好逛。睡醒一看，天都快黑了。",
            "你醒过一次，看见太阳还在，决定再睡一觉。",
            "楼下的电动车来来回回，你把窗帘拉严了一点。"
          ]
        }
      ]
    },
    {
      "id": "meal",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": "−¥12 · 体力 +22",
      "flavor": null,
      "exampleTitle": "路边嗦粉，加个蛋",
      "exampleHint": "−¥12 · 体力 +22 · 精神 +24",
      "exampleFlavor": "今天也是淡村路尾的高净值消费者。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "老板问要不要辣，你说要有生活的那种。",
        "e": {
          "cash": -12,
          "energy": 22,
          "mind": 24
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "老板问要不要辣，你说要有生活的那种。",
            "今天的蛋煎得特别好，你决定给这一天多一点好评。",
            "你坐在塑料凳上喝完最后一口汤。街上还没有什么人。"
          ]
        }
      ]
    },
    {
      "id": "power",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "跟红姐练习扯头花防身",
      "exampleHint": "战力 +3 · 体力 −12",
      "exampleFlavor": "不一定打得过，但不能输在气势。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "红姐说头发是消耗品，尊严不是。",
        "e": {
          "power": 3,
          "energy": -12
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "红姐说头发是消耗品，尊严不是。",
            "红姐说今天练得不错，让你明天先记得吃饭。",
            "你们练完防身，一起坐在塑料凳上喘气。"
          ]
        }
      ]
    },
    {
      "id": "look",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "十元店全套战袍",
      "exampleHint": "−¥20 · 魅力 +2 · 名声 +1",
      "exampleFlavor": "豹纹、亮片、塑料珍珠，一个都不能少。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你全身上下最贵的东西是自信。",
        "e": {
          "cash": -20,
          "charm": 2,
          "fame": 1
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "你全身上下最贵的东西是自信。",
            "十元店老板夸你会搭配，顺手把同款摆到了门口。",
            "你试了三件衣服，决定买那件看起来最不像十块钱的。"
          ]
        }
      ]
    },
    {
      "id": "tech",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": "真正的自爱，是自我提升（指下巴）",
      "exampleTitle": "永远十八·医美体验",
      "exampleHint": "−¥65 · 魅力 +3 · 科技 +1 · 体力 −8",
      "exampleFlavor": "本作虚构属性，不是现实医疗建议。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "老板递来镜子，说这叫原生感。",
        "e": {
          "cash": -65,
          "charm": 3,
          "tech": 1,
          "energy": -8
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "终极返厂",
          "conditions": [
            {
              "field": "tech",
              "op": "gte",
              "value": 5
            }
          ],
          "texts": [
            "前台说你是老熟客，随后拿起登记表认真核对你的名字。",
            "你拿出第一次来店里拍的照片，老板看了半天，说变化确实很大。",
            "老板把镜子转向你。你觉得每次更新都越来越难辨认版本。"
          ]
        },
        {
          "label": "进阶项目",
          "conditions": [
            {
              "field": "tech",
              "op": "gte",
              "value": 2
            }
          ],
          "texts": [
            "你和医美店老板已经熟到不用自我介绍，只需要报项目名称。",
            "老板说今天的方案强调自然。你回想了一下，上次他也是这么说的。",
            "你看着术前术后的对比照片，第一次对「版本迭代」有了直观认识。"
          ]
        },
        {
          "label": "初次体验",
          "conditions": [],
          "texts": [
            "老板递来镜子，说这叫原生感。",
            "咨询师叫你宝贝，结账时叫你女士。",
            "你看了很久的镜子，觉得今天最大的改变是银行卡余额。"
          ]
        }
      ]
    },
    {
      "id": "stream",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "开直播：灵活就业的一天",
      "exampleHint": "名声 +2～5 · 网络人气 +4～6 · 体力 −9",
      "exampleFlavor": "互联网有没有记忆不清楚，房东肯定有。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "直播间三个人，你、红姐，以及一个卖减肥药的机器人。",
        "e": {
          "fame": 2,
          "cash": 5,
          "energy": -9,
          "online": 4
        },
        "flags": [
          "stream_started"
        ],
        "indie": 1
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "阿杰 · 直播连线PK",
          "conditions": [
            {
              "field": "flag:bro_met",
              "op": "eq",
              "value": true
            },
            {
              "field": "seen:bro2",
              "op": "eq",
              "value": true
            },
            {
              "field": "relation:bro",
              "op": "gte",
              "value": 5
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "bro_pk",
          "texts": [
            "阿杰发来连麦邀请：「姐妹，听说你最近很红啊。」你说：「你先把美颜关了再说。」两边的弹幕笑成了一片。",
            "阿杰说输了PK的人要在直播间念对方的自我介绍。你们念到一半，同时笑场。",
            "你和阿杰连麦PK。弹幕争了半天，最后一致要求两个人一起下班。"
          ]
        },
        {
          "label": "知名主播",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 26
            }
          ],
          "texts": [
            "直播间已经有粉丝开始考古了。他们把你第一天的录像称作珍贵早期影像。",
            "今天有人发弹幕说自己是十年老粉。你算了算，自己开播还不到一个月。",
            "你刚说今天想早点下播，弹幕已经替你开好了下一场的排班表。"
          ]
        },
        {
          "label": "小网红",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 15
            }
          ],
          "texts": [
            "有个新来的观众问你是谁。老粉们抢在你前面，把你的人生讲了一遍。",
            "你还没坐稳，弹幕已经在刷你的口头禅。你觉得自己快可以申请商标了。",
            "有人把你的表情做成了表情包。你第一次在网上遇见比本人更忙的自己。"
          ]
        },
        {
          "label": "小有名气",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 5
            }
          ],
          "texts": [
            "直播间终于有了管理。你仔细一看，是红姐。",
            "有人进来打招呼，说昨天也在。你第一次觉得开播有了上班打卡以外的意义。",
            "有个粉丝认真问你今天吃饭没有，评论区开始争论猪脚饭哪家好吃。"
          ]
        },
        {
          "label": "初代主播",
          "conditions": [],
          "texts": [
            "直播间三个人，你、红姐，以及一个卖减肥药的机器人。",
            "唯一的观众问你是不是卖衣服的。你说不是，他走了。",
            "你说欢迎新来的宝宝。在线人数变成了零。你决定欢迎一下自己。"
          ]
        }
      ]
    },
    {
      "id": "solo",
      "district": 0,
      "enabled": true,
      "title": "灵活就业",
      "hint": "+¥35 · 体力 −18",
      "flavor": "白班日结，不保证夜班有收入。",
      "exampleTitle": "灵活就业",
      "exampleHint": "+¥35 · 体力 −18",
      "exampleFlavor": "白班日结，不保证夜班有收入。",
      "group": "工作",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 18
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "白天接了份日结零工。没有工牌，没有年终奖，好在今天的工钱今天到账。",
        "e": {
          "cash": 35,
          "energy": -18,
          "mind": 0
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "白天接了份日结零工。没有工牌，没有年终奖，好在今天的工钱今天到账。",
            "今天的活结束时，手机准时收到了转账。你觉得这是劳动关系中最动人的时刻。",
            "你没留下工牌，只留下了一个收款记录。今天的白班就这样过去了。"
          ]
        }
      ]
    },
    {
      "id": "ting_pray",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "参拜小婷",
      "exampleHint": "免费 · 体力 +6",
      "exampleFlavor": "小婷：别求财，先别急。",
      "group": "人物关系",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你双手合十。小婷说：「随缘。」你说：「好的仙子。」你们对着一只塑料凳静坐了五分钟，世界突然不急着让你成功了。",
        "e": {
          "energy": 6
        }
      },
      "branches": [],
      "slot": "both"
    },
    {
      "id": "join_foot",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "入职：金盆洗脚·足浴按摩",
      "exampleHint": "底薪 ¥48 · 客卡抽成 25% · SSR 2%",
      "exampleFlavor": "有班上了，未必有自由。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班把你拉进了一个叫「相亲相爱一家人」的工作群。",
        "e": {
          "fame": 1
        },
        "job": "foot"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "join_hair",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "入职：一剪没·美容美发",
      "exampleHint": "底薪 ¥45 · 客卡抽成 22% · SSR 3%",
      "exampleFlavor": "有班上了，未必有自由。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班把你拉进了一个叫「相亲相爱一家人」的工作群。",
        "e": {
          "fame": 1
        },
        "job": "hair"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "move",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "晋升到 天下人间",
      "exampleHint": "需第4天起 · 名声 5 · 存款 ¥220；搬迁费 ¥85",
      "exampleFlavor": "换个街区，换一套消费标准。",
      "group": "地盘",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "行李只有一个箱子，雄心壮志倒装了两车。",
        "e": {
          "cash": -85,
          "fame": 1,
          "energy": -8
        },
        "move": true
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_wechat",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "加微信（游戏内）",
      "exampleHint": "名声 +1 · 体力 −3",
      "exampleFlavor": "备注：互联网认识的人。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你们互加了游戏内的虚构好友。对方第一句是早安，第二句是早安（群发）。",
        "e": {
          "fame": 1,
          "energy": -3
        },
        "indie": 3
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_account",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "开通社交账户",
      "exampleHint": "−¥25 · 名声 +2",
      "exampleFlavor": "从个人号变成个人号运营部。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你正式成为本账号的老板、员工、客服和唯一关注者。",
        "e": {
          "cash": -25,
          "fame": 2,
          "energy": -6
        },
        "indie": 4
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_card_a",
      "district": 0,
      "enabled": true,
      "title": "发小卡片：新茶上市",
      "hint": "−¥40 · 名声 +3 · 体力 −6",
      "flavor": "虚构卡片文案 · 仅提升游戏内名声。",
      "exampleTitle": "发小卡片：新茶上市",
      "exampleHint": "−¥40 · 名声 +3 · 体力 −6",
      "exampleFlavor": "躺平文学版。",
      "group": "个体成长",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 6
        }
      ],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你选了「新茶上市」这四个字。红姐看了两秒，说怎么像奶茶店出新品。",
        "e": {
          "cash": -40,
          "fame": 3,
          "energy": -6,
          "mind": 0
        },
        "indie": 5,
        "cardStyle": "新茶上市"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_card_b",
      "district": 0,
      "enabled": true,
      "title": "发小卡片：无上体验",
      "hint": "−¥40 · 名声 +4 · 体力 −9",
      "flavor": "虚构卡片文案 · 仅提升游戏内名声。",
      "exampleTitle": "发小卡片：无上体验",
      "exampleHint": "−¥40 · 名声 +4 · 体力 −9",
      "exampleFlavor": "独立老板版。",
      "group": "个体成长",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 9
        }
      ],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你选了「无上体验」。阿杰看完评价：这四个字听着就很有预算。",
        "e": {
          "cash": -40,
          "fame": 4,
          "energy": -9,
          "mind": 0
        },
        "indie": 5,
        "cardStyle": "无上体验"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_card_c",
      "district": 0,
      "enabled": true,
      "title": "发小卡片：公主今日营业",
      "hint": "−¥40 · 名声 +2 · 体力 −3",
      "flavor": "虚构卡片文案 · 仅提升游戏内名声。",
      "exampleTitle": "发小卡片：公主今日营业",
      "exampleHint": "−¥40 · 名声 +2 · 体力 −3",
      "exampleFlavor": "打工文学版。",
      "group": "个体成长",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 3
        }
      ],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你选了「公主今日营业」。姐妹群里有人问公主什么时候可以不营业。",
        "e": {
          "cash": -40,
          "fame": 2,
          "energy": -3,
          "mind": 0
        },
        "indie": 5,
        "cardStyle": "公主今日营业"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_content",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "更新个人账号",
      "exampleHint": "直播礼物 ¥15～55 · 名声 +2 · 网络人气 +3 · 体力 −8",
      "exampleFlavor": "一人公司，全年无休。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "有人发弹幕问你有没有团队。你说有，前台后台都是我。",
        "e": {
          "cash": 26,
          "fame": 2,
          "energy": -8,
          "online": 3
        },
        "flags": [
          "stream_started"
        ]
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "阿杰 · 直播连线PK",
          "conditions": [
            {
              "field": "flag:bro_met",
              "op": "eq",
              "value": true
            },
            {
              "field": "seen:bro2",
              "op": "eq",
              "value": true
            },
            {
              "field": "relation:bro",
              "op": "gte",
              "value": 5
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "bro_pk",
          "texts": [
            "阿杰发来连麦邀请：「姐妹，听说你最近很红啊。」你说：「你先把美颜关了再说。」两边的弹幕笑成了一片。",
            "阿杰说输了PK的人要在直播间念对方的自我介绍。你们念到一半，同时笑场。",
            "你和阿杰连麦PK。弹幕争了半天，最后一致要求两个人一起下班。"
          ]
        },
        {
          "label": "成熟账号",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 26
            }
          ],
          "texts": [
            "粉丝催更的语气像在追一部连载剧。你发现自己已经有了固定的观众。",
            "评论区出现了考古合集。你第一次希望互联网的记忆没有那么好。",
            "有粉丝建议你成立工作室。你看了一眼自己兼任的所有岗位。"
          ]
        },
        {
          "label": "增长中",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 10
            }
          ],
          "texts": [
            "有人认真分析你这周的更新规律。你本人都没发现自己还有规律。",
            "评论区有人说今天这条不如昨天。你把这句话默默记到了明天的选题里。"
          ]
        },
        {
          "label": "起步",
          "conditions": [],
          "texts": [
            "有人发弹幕问你有没有团队。你说有，前台后台都是我。",
            "你发完内容，自己先给自己点了个赞。",
            "今天有三条评论，其中两条是在问地址的外卖骑手。"
          ]
        }
      ]
    },
    {
      "id": "quit",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "向领班提交口头离职",
      "exampleHint": "切回个体户 · 无抽成",
      "exampleFlavor": "从被资本压榨到自我压榨。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班说年轻人别冲动。你说年轻人已经冲动好几天了。",
        "e": {
          "fame": 1
        },
        "job": "solo"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "shiftprep",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "今天准时参加班前会",
      "exampleHint": "体力 −8 · 名声 +2",
      "exampleFlavor": "员工手册比你的劳动合同还厚。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班讲了半天服务意识，最后宣布纸巾要自带。",
        "e": {
          "fame": 2,
          "energy": -8
        },
        "flags": [
          "briefed"
        ]
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "rest",
      "district": 1,
      "enabled": true,
      "title": "睡一会儿",
      "hint": "体力 +20",
      "flavor": "睡觉也算给自己安排了时间。",
      "exampleTitle": "睡一会儿",
      "exampleHint": "体力 +20 · 精神 +8",
      "exampleFlavor": "早八不存在，晚八不能迟到。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "关掉手机，踏踏实实睡了几个小时。醒来还有自己的时间。",
        "e": {
          "energy": 20,
          "mind": 8
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "关掉手机，踏踏实实睡了几个小时。醒来还有自己的时间。",
            "你把闹钟往后拨了半个小时。醒来时那半个小时已经有了自己的续集。",
            "外面还亮着。你第一次觉得这半天真正属于自己。"
          ]
        }
      ]
    },
    {
      "id": "meal",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": "−¥28 · 体力 +30",
      "flavor": null,
      "exampleTitle": "吃猪脚饭，补一补",
      "exampleHint": "−¥28 · 体力 +30 · 精神 +30",
      "exampleFlavor": "一碗猪脚饭，夜场有盼头。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "老板给你多舀了一勺卤汁，今日唯一的无条件的爱。",
        "e": {
          "cash": -28,
          "energy": 30,
          "mind": 30
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "老板给你多舀了一勺卤汁，今日唯一的无条件的爱。",
            "猪脚饭的老板已经认出了你。你还没开口，他就开始找碗。",
            "隔壁桌在谈年终奖。你认真地把猪脚饭吃完了。"
          ]
        }
      ]
    },
    {
      "id": "power",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "健身房办次卡",
      "exampleHint": "−¥35 · 战力 +4 · 体力 −14",
      "exampleFlavor": "扯头花也需要核心力量。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "教练说你非常适合爆发式运动。",
        "e": {
          "cash": -35,
          "power": 4,
          "energy": -14
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "教练说你非常适合爆发式运动。",
            "健身房镜子照得人很高大。你练完之后只想找一个坐着的地方。",
            "今天教练说比上次进步了。你第一次听见有人夸你的力量。"
          ]
        }
      ]
    },
    {
      "id": "look",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "拼团做全套美甲美睫",
      "exampleHint": "−¥70 · 魅力 +4 · 名声 +2",
      "exampleFlavor": "指甲长度超过剩余存款位数。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你挥手打车，司机以为你在示意航班起飞。",
        "e": {
          "cash": -70,
          "charm": 4,
          "fame": 2
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "你挥手打车，司机以为你在示意航班起飞。",
            "美甲师拍了照，说要放进客片合集。你今天突然拥有了作品集。",
            "你在商场玻璃里看了一眼自己，觉得这笔钱至少花出了颜色。"
          ]
        }
      ]
    },
    {
      "id": "network",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": "−¥35 · 名声 +4 · 体力 +8 · 姐妹好感 +1",
      "flavor": null,
      "exampleTitle": "姐妹局：喝茶吃瓜",
      "exampleHint": "−¥35 · 名声 +4 · 体力 +8 · 精神 +20",
      "exampleFlavor": "这是一场非正式行业交流会。",
      "group": "人物关系",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "三杯奶茶，四个版本的同一桩八卦。",
        "e": {
          "cash": -35,
          "fame": 4,
          "energy": 8,
          "mind": 20
        },
        "relations": {
          "hong": 1,
          "li": 1
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "第一次姐妹局 · 创业伏笔",
          "conditions": [
            {
              "field": "actionCount:network",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "你和红姐、小丽聊到以后。红姐说：「咱们几个要是能自己做主，还用天天听领班念经？」小丽问谁来负责。红姐指了指你。"
          ]
        },
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "三杯奶茶，四个版本的同一桩八卦。",
            "姐妹群里谈了一下午，最后只有奶茶店完成了业绩。",
            "你们交换了近况。讲到工作时大家都叹气，讲到吃什么时突然有了精神。"
          ]
        }
      ]
    },
    {
      "id": "tech",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "永远十八·医美体验",
      "exampleHint": "−¥83 · 魅力 +4 · 科技 +1 · 体力 −8",
      "exampleFlavor": "本作虚构属性，不是现实医疗建议。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "老板递来镜子，说这叫原生感。",
        "e": {
          "cash": -83,
          "charm": 4,
          "tech": 1,
          "energy": -8
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "终极返厂",
          "conditions": [
            {
              "field": "tech",
              "op": "gte",
              "value": 5
            }
          ],
          "texts": [
            "前台说你是老熟客，随后拿起登记表认真核对你的名字。",
            "你拿出第一次来店里拍的照片，老板看了半天，说变化确实很大。",
            "老板把镜子转向你。你觉得每次更新都越来越难辨认版本。"
          ]
        },
        {
          "label": "进阶项目",
          "conditions": [
            {
              "field": "tech",
              "op": "gte",
              "value": 2
            }
          ],
          "texts": [
            "你和医美店老板已经熟到不用自我介绍，只需要报项目名称。",
            "老板说今天的方案强调自然。你回想了一下，上次他也是这么说的。",
            "你看着术前术后的对比照片，第一次对「版本迭代」有了直观认识。"
          ]
        },
        {
          "label": "初次体验",
          "conditions": [],
          "texts": [
            "老板递来镜子，说这叫原生感。",
            "咨询师叫你宝贝，结账时叫你女士。",
            "你看了很久的镜子，觉得今天最大的改变是银行卡余额。"
          ]
        }
      ]
    },
    {
      "id": "stream",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "开直播：灵活就业的一天",
      "exampleHint": "名声 +2～5 · 网络人气 +4～6 · 体力 −9",
      "exampleFlavor": "互联网有没有记忆不清楚，房东肯定有。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "直播间三个人，你、红姐，以及一个卖减肥药的机器人。",
        "e": {
          "fame": 2,
          "cash": 5,
          "energy": -9,
          "online": 4
        },
        "flags": [
          "stream_started"
        ],
        "indie": 1
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "阿杰 · 直播连线PK",
          "conditions": [
            {
              "field": "flag:bro_met",
              "op": "eq",
              "value": true
            },
            {
              "field": "seen:bro2",
              "op": "eq",
              "value": true
            },
            {
              "field": "relation:bro",
              "op": "gte",
              "value": 5
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "bro_pk",
          "texts": [
            "阿杰发来连麦邀请：「姐妹，听说你最近很红啊。」你说：「你先把美颜关了再说。」两边的弹幕笑成了一片。",
            "阿杰说输了PK的人要在直播间念对方的自我介绍。你们念到一半，同时笑场。",
            "你和阿杰连麦PK。弹幕争了半天，最后一致要求两个人一起下班。"
          ]
        },
        {
          "label": "知名主播",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 26
            }
          ],
          "texts": [
            "直播间已经有粉丝开始考古了。他们把你第一天的录像称作珍贵早期影像。",
            "今天有人发弹幕说自己是十年老粉。你算了算，自己开播还不到一个月。",
            "你刚说今天想早点下播，弹幕已经替你开好了下一场的排班表。"
          ]
        },
        {
          "label": "小网红",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 15
            }
          ],
          "texts": [
            "有个新来的观众问你是谁。老粉们抢在你前面，把你的人生讲了一遍。",
            "你还没坐稳，弹幕已经在刷你的口头禅。你觉得自己快可以申请商标了。",
            "有人把你的表情做成了表情包。你第一次在网上遇见比本人更忙的自己。"
          ]
        },
        {
          "label": "小有名气",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 5
            }
          ],
          "texts": [
            "直播间终于有了管理。你仔细一看，是红姐。",
            "有人进来打招呼，说昨天也在。你第一次觉得开播有了上班打卡以外的意义。",
            "有个粉丝认真问你今天吃饭没有，评论区开始争论猪脚饭哪家好吃。"
          ]
        },
        {
          "label": "初代主播",
          "conditions": [],
          "texts": [
            "直播间三个人，你、红姐，以及一个卖减肥药的机器人。",
            "唯一的观众问你是不是卖衣服的。你说不是，他走了。",
            "你说欢迎新来的宝宝。在线人数变成了零。你决定欢迎一下自己。"
          ]
        }
      ]
    },
    {
      "id": "solo",
      "district": 1,
      "enabled": true,
      "title": "灵活就业",
      "hint": "+¥55 · 体力 −22",
      "flavor": "白班日结，不保证夜班有收入。",
      "exampleTitle": "灵活就业",
      "exampleHint": "+¥55 · 体力 −22",
      "exampleFlavor": "白班日结，不保证夜班有收入。",
      "group": "工作",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 22
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "白天接了份日结零工。没有工牌，没有年终奖，好在今天的工钱今天到账。",
        "e": {
          "cash": 55,
          "energy": -22,
          "mind": 0
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "白天接了份日结零工。没有工牌，没有年终奖，好在今天的工钱今天到账。",
            "今天的活结束时，手机准时收到了转账。你觉得这是劳动关系中最动人的时刻。",
            "你没留下工牌，只留下了一个收款记录。今天的白班就这样过去了。"
          ]
        }
      ]
    },
    {
      "id": "join_ktv",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "入职：金嗓子KTV",
      "exampleHint": "底薪 ¥82 · 客卡抽成 30% · SSR 7%",
      "exampleFlavor": "有班上了，未必有自由。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班把你拉进了一个叫「相亲相爱一家人」的工作群。",
        "e": {
          "fame": 1
        },
        "job": "ktv"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "move",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "晋升到 万o广场",
      "exampleHint": "需第8天起 · 名声 12 · 存款 ¥560；搬迁费 ¥180",
      "exampleFlavor": "换个街区，换一套消费标准。",
      "group": "地盘",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "行李只有一个箱子，雄心壮志倒装了两车。",
        "e": {
          "cash": -180,
          "fame": 1,
          "energy": -8
        },
        "move": true
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_wechat",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "加微信（游戏内）",
      "exampleHint": "名声 +1 · 体力 −3",
      "exampleFlavor": "备注：互联网认识的人。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你们互加了游戏内的虚构好友。对方第一句是早安，第二句是早安（群发）。",
        "e": {
          "fame": 1,
          "energy": -3
        },
        "indie": 3
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_account",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "开通社交账户",
      "exampleHint": "−¥25 · 名声 +2",
      "exampleFlavor": "从个人号变成个人号运营部。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你正式成为本账号的老板、员工、客服和唯一关注者。",
        "e": {
          "cash": -25,
          "fame": 2,
          "energy": -6
        },
        "indie": 4
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_card_a",
      "district": 1,
      "enabled": true,
      "title": "发小卡片：新茶上市",
      "hint": "−¥40 · 名声 +3 · 体力 −6",
      "flavor": "虚构卡片文案 · 仅提升游戏内名声。",
      "exampleTitle": "发小卡片：新茶上市",
      "exampleHint": "−¥40 · 名声 +3 · 体力 −6",
      "exampleFlavor": "躺平文学版。",
      "group": "个体成长",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 6
        }
      ],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你选了「新茶上市」这四个字。红姐看了两秒，说怎么像奶茶店出新品。",
        "e": {
          "cash": -40,
          "fame": 3,
          "energy": -6,
          "mind": 0
        },
        "indie": 5,
        "cardStyle": "新茶上市"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_card_b",
      "district": 1,
      "enabled": true,
      "title": "发小卡片：无上体验",
      "hint": "−¥40 · 名声 +4 · 体力 −9",
      "flavor": "虚构卡片文案 · 仅提升游戏内名声。",
      "exampleTitle": "发小卡片：无上体验",
      "exampleHint": "−¥40 · 名声 +4 · 体力 −9",
      "exampleFlavor": "独立老板版。",
      "group": "个体成长",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 9
        }
      ],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你选了「无上体验」。阿杰看完评价：这四个字听着就很有预算。",
        "e": {
          "cash": -40,
          "fame": 4,
          "energy": -9,
          "mind": 0
        },
        "indie": 5,
        "cardStyle": "无上体验"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_card_c",
      "district": 1,
      "enabled": true,
      "title": "发小卡片：公主今日营业",
      "hint": "−¥40 · 名声 +2 · 体力 −3",
      "flavor": "虚构卡片文案 · 仅提升游戏内名声。",
      "exampleTitle": "发小卡片：公主今日营业",
      "exampleHint": "−¥40 · 名声 +2 · 体力 −3",
      "exampleFlavor": "打工文学版。",
      "group": "个体成长",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 3
        }
      ],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你选了「公主今日营业」。姐妹群里有人问公主什么时候可以不营业。",
        "e": {
          "cash": -40,
          "fame": 2,
          "energy": -3,
          "mind": 0
        },
        "indie": 5,
        "cardStyle": "公主今日营业"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_content",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "更新个人账号",
      "exampleHint": "直播礼物 ¥15～55 · 名声 +2 · 网络人气 +3 · 体力 −8",
      "exampleFlavor": "一人公司，全年无休。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "有人发弹幕问你有没有团队。你说有，前台后台都是我。",
        "e": {
          "cash": 26,
          "fame": 2,
          "energy": -8,
          "online": 3
        },
        "flags": [
          "stream_started"
        ]
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "阿杰 · 直播连线PK",
          "conditions": [
            {
              "field": "flag:bro_met",
              "op": "eq",
              "value": true
            },
            {
              "field": "seen:bro2",
              "op": "eq",
              "value": true
            },
            {
              "field": "relation:bro",
              "op": "gte",
              "value": 5
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "bro_pk",
          "texts": [
            "阿杰发来连麦邀请：「姐妹，听说你最近很红啊。」你说：「你先把美颜关了再说。」两边的弹幕笑成了一片。",
            "阿杰说输了PK的人要在直播间念对方的自我介绍。你们念到一半，同时笑场。",
            "你和阿杰连麦PK。弹幕争了半天，最后一致要求两个人一起下班。"
          ]
        },
        {
          "label": "成熟账号",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 26
            }
          ],
          "texts": [
            "粉丝催更的语气像在追一部连载剧。你发现自己已经有了固定的观众。",
            "评论区出现了考古合集。你第一次希望互联网的记忆没有那么好。",
            "有粉丝建议你成立工作室。你看了一眼自己兼任的所有岗位。"
          ]
        },
        {
          "label": "增长中",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 10
            }
          ],
          "texts": [
            "有人认真分析你这周的更新规律。你本人都没发现自己还有规律。",
            "评论区有人说今天这条不如昨天。你把这句话默默记到了明天的选题里。"
          ]
        },
        {
          "label": "起步",
          "conditions": [],
          "texts": [
            "有人发弹幕问你有没有团队。你说有，前台后台都是我。",
            "你发完内容，自己先给自己点了个赞。",
            "今天有三条评论，其中两条是在问地址的外卖骑手。"
          ]
        }
      ]
    },
    {
      "id": "quit",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "向领班提交口头离职",
      "exampleHint": "切回个体户 · 无抽成",
      "exampleFlavor": "从被资本压榨到自我压榨。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班说年轻人别冲动。你说年轻人已经冲动好几天了。",
        "e": {
          "fame": 1
        },
        "job": "solo"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "shiftprep",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "今天准时参加班前会",
      "exampleHint": "体力 −8 · 名声 +2",
      "exampleFlavor": "员工手册比你的劳动合同还厚。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班讲了半天服务意识，最后宣布纸巾要自带。",
        "e": {
          "fame": 2,
          "energy": -8
        },
        "flags": [
          "briefed"
        ]
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "rest",
      "district": 2,
      "enabled": true,
      "title": "睡一会儿",
      "hint": "体力 +20",
      "flavor": "睡觉也算给自己安排了时间。",
      "exampleTitle": "睡一会儿",
      "exampleHint": "体力 +20 · 精神 +8",
      "exampleFlavor": "早八不存在，晚八不能迟到。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "关掉手机，踏踏实实睡了几个小时。醒来还有自己的时间。",
        "e": {
          "energy": 20,
          "mind": 8
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "关掉手机，踏踏实实睡了几个小时。醒来还有自己的时间。",
            "你睡醒后看了一眼手机，把工作群重新设成免打扰。",
            "商场的音乐还在楼下循环播放。你在房间里听见了自己的呼吸。"
          ]
        }
      ]
    },
    {
      "id": "meal",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": "−¥85 · 体力 +43",
      "flavor": null,
      "exampleTitle": "商场做个水疗",
      "exampleHint": "−¥85 · 体力 +43 · 精神 +36",
      "exampleFlavor": "终于也轮到你在别人店里当顾客。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "躺下的那一刻，你和资本达成短暂和解。",
        "e": {
          "cash": -85,
          "energy": 43,
          "mind": 36
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "躺下的那一刻，你和资本达成短暂和解。",
            "今天终于不用回复任何人的消息，只需要回答水温合不合适。",
            "你看了一眼消费账单，决定至少把这份安静享受完。"
          ]
        }
      ]
    },
    {
      "id": "power",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "报私教：新时代女性力量",
      "exampleHint": "−¥110 · 战力 +6 · 体力 −12",
      "exampleFlavor": "主打一个体面地有战斗力。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "教练第一次见到做完深蹲还在骂领班的人。",
        "e": {
          "cash": -110,
          "power": 6,
          "energy": -12
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "教练第一次见到做完深蹲还在骂领班的人。",
            "你练完走出健身房，发现自己拎购物袋的姿势都变了。",
            "私教说今天核心很稳。你希望存款也能这么稳。"
          ]
        }
      ]
    },
    {
      "id": "look",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "万o广场柜姐式改造",
      "exampleHint": "−¥180 · 魅力 +6 · 名声 +3",
      "exampleFlavor": "不买房，先买一个像有房的样子。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "镜子里的你像终于从发工资的人变成发工资的人。",
        "e": {
          "cash": -180,
          "charm": 6,
          "fame": 3
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "镜子里的你像终于从发工资的人变成发工资的人。",
            "柜姐问你平时喜欢什么风格。你说喜欢看起来不用看价签的风格。",
            "你拎着购物袋走出门店，短暂地获得了一种城市归属感。"
          ]
        }
      ]
    },
    {
      "id": "host",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": "−¥220 · 体力 +20 · 名声 +2",
      "flavor": null,
      "exampleTitle": "逛牛郎店：公主请消费",
      "exampleHint": "−¥220 · 体力 +20 · 名声 +2 · 精神 +45",
      "exampleFlavor": "角色互换。今天你是尊贵的甲方。",
      "group": "消费",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "少爷叫你宝宝，你只想问有没有满减。",
        "e": {
          "cash": -220,
          "energy": 20,
          "fame": 2,
          "mind": 45
        },
        "flags": [
          "host_visit"
        ]
      },
      "branches": [],
      "slot": "both"
    },
    {
      "id": "network",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": "−¥60 · 名声 +5 · 体力 +10 · 姐妹好感 +1",
      "flavor": null,
      "exampleTitle": "去商场姐妹局",
      "exampleHint": "−¥60 · 名声 +5 · 体力 +10 · 精神 +20",
      "exampleFlavor": "合影九张，实际消费两杯柠檬水。",
      "group": "人物关系",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你们的朋友圈看起来已经实现财务自由。",
        "e": {
          "cash": -60,
          "fame": 5,
          "energy": 10,
          "mind": 20
        },
        "relations": {
          "hong": 1,
          "li": 1
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "第一次姐妹局 · 创业伏笔",
          "conditions": [
            {
              "field": "actionCount:network",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "你和红姐、小丽聊到以后。红姐说：「咱们几个要是能自己做主，还用天天听领班念经？」小丽问谁来负责。红姐指了指你。"
          ]
        },
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "你们的朋友圈看起来已经实现财务自由。",
            "有人拍照有人修图，等发完朋友圈，商场都快关门了。",
            "你们认真讨论了最近的生活，最后决定下次换一家甜品店。"
          ]
        }
      ]
    },
    {
      "id": "tech",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "永远十八·医美体验",
      "exampleHint": "−¥101 · 魅力 +5 · 科技 +1 · 体力 −8",
      "exampleFlavor": "本作虚构属性，不是现实医疗建议。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "老板递来镜子，说这叫原生感。",
        "e": {
          "cash": -101,
          "charm": 5,
          "tech": 1,
          "energy": -8
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "终极返厂",
          "conditions": [
            {
              "field": "tech",
              "op": "gte",
              "value": 5
            }
          ],
          "texts": [
            "前台说你是老熟客，随后拿起登记表认真核对你的名字。",
            "你拿出第一次来店里拍的照片，老板看了半天，说变化确实很大。",
            "老板把镜子转向你。你觉得每次更新都越来越难辨认版本。"
          ]
        },
        {
          "label": "进阶项目",
          "conditions": [
            {
              "field": "tech",
              "op": "gte",
              "value": 2
            }
          ],
          "texts": [
            "你和医美店老板已经熟到不用自我介绍，只需要报项目名称。",
            "老板说今天的方案强调自然。你回想了一下，上次他也是这么说的。",
            "你看着术前术后的对比照片，第一次对「版本迭代」有了直观认识。"
          ]
        },
        {
          "label": "初次体验",
          "conditions": [],
          "texts": [
            "老板递来镜子，说这叫原生感。",
            "咨询师叫你宝贝，结账时叫你女士。",
            "你看了很久的镜子，觉得今天最大的改变是银行卡余额。"
          ]
        }
      ]
    },
    {
      "id": "stream",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "开直播：灵活就业的一天",
      "exampleHint": "名声 +2～5 · 网络人气 +4～6 · 体力 −9",
      "exampleFlavor": "互联网有没有记忆不清楚，房东肯定有。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "直播间三个人，你、红姐，以及一个卖减肥药的机器人。",
        "e": {
          "fame": 2,
          "cash": 5,
          "energy": -9,
          "online": 4
        },
        "flags": [
          "stream_started"
        ],
        "indie": 1
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "阿杰 · 直播连线PK",
          "conditions": [
            {
              "field": "flag:bro_met",
              "op": "eq",
              "value": true
            },
            {
              "field": "seen:bro2",
              "op": "eq",
              "value": true
            },
            {
              "field": "relation:bro",
              "op": "gte",
              "value": 5
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "bro_pk",
          "texts": [
            "阿杰发来连麦邀请：「姐妹，听说你最近很红啊。」你说：「你先把美颜关了再说。」两边的弹幕笑成了一片。",
            "阿杰说输了PK的人要在直播间念对方的自我介绍。你们念到一半，同时笑场。",
            "你和阿杰连麦PK。弹幕争了半天，最后一致要求两个人一起下班。"
          ]
        },
        {
          "label": "知名主播",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 26
            }
          ],
          "texts": [
            "直播间已经有粉丝开始考古了。他们把你第一天的录像称作珍贵早期影像。",
            "今天有人发弹幕说自己是十年老粉。你算了算，自己开播还不到一个月。",
            "你刚说今天想早点下播，弹幕已经替你开好了下一场的排班表。"
          ]
        },
        {
          "label": "小网红",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 15
            }
          ],
          "texts": [
            "有个新来的观众问你是谁。老粉们抢在你前面，把你的人生讲了一遍。",
            "你还没坐稳，弹幕已经在刷你的口头禅。你觉得自己快可以申请商标了。",
            "有人把你的表情做成了表情包。你第一次在网上遇见比本人更忙的自己。"
          ]
        },
        {
          "label": "小有名气",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 5
            }
          ],
          "texts": [
            "直播间终于有了管理。你仔细一看，是红姐。",
            "有人进来打招呼，说昨天也在。你第一次觉得开播有了上班打卡以外的意义。",
            "有个粉丝认真问你今天吃饭没有，评论区开始争论猪脚饭哪家好吃。"
          ]
        },
        {
          "label": "初代主播",
          "conditions": [],
          "texts": [
            "直播间三个人，你、红姐，以及一个卖减肥药的机器人。",
            "唯一的观众问你是不是卖衣服的。你说不是，他走了。",
            "你说欢迎新来的宝宝。在线人数变成了零。你决定欢迎一下自己。"
          ]
        }
      ]
    },
    {
      "id": "solo",
      "district": 2,
      "enabled": true,
      "title": "灵活就业",
      "hint": "+¥75 · 体力 −26",
      "flavor": "白班日结，不保证夜班有收入。",
      "exampleTitle": "灵活就业",
      "exampleHint": "+¥75 · 体力 −26",
      "exampleFlavor": "白班日结，不保证夜班有收入。",
      "group": "工作",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 26
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "白天接了份日结零工。没有工牌，没有年终奖，好在今天的工钱今天到账。",
        "e": {
          "cash": 75,
          "energy": -26,
          "mind": 0
        }
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "白天接了份日结零工。没有工牌，没有年终奖，好在今天的工钱今天到账。",
            "今天的活结束时，手机准时收到了转账。你觉得这是劳动关系中最动人的时刻。",
            "你没留下工牌，只留下了一个收款记录。今天的白班就这样过去了。"
          ]
        }
      ]
    },
    {
      "id": "join_club",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "入职：东方魅力·夜总会",
      "exampleHint": "底薪 ¥135 · 客卡抽成 38% · SSR 20%",
      "exampleFlavor": "有班上了，未必有自由。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班把你拉进了一个叫「相亲相爱一家人」的工作群。",
        "e": {
          "fame": 1
        },
        "job": "club"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "join_biz",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "入职：万o商务KTV",
      "exampleHint": "底薪 ¥112 · 客卡抽成 33% · SSR 14%",
      "exampleFlavor": "有班上了，未必有自由。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班把你拉进了一个叫「相亲相爱一家人」的工作群。",
        "e": {
          "fame": 1
        },
        "job": "biz"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_wechat",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "加微信（游戏内）",
      "exampleHint": "名声 +1 · 体力 −3",
      "exampleFlavor": "备注：互联网认识的人。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你们互加了游戏内的虚构好友。对方第一句是早安，第二句是早安（群发）。",
        "e": {
          "fame": 1,
          "energy": -3
        },
        "indie": 3
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_account",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "开通社交账户",
      "exampleHint": "−¥25 · 名声 +2",
      "exampleFlavor": "从个人号变成个人号运营部。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你正式成为本账号的老板、员工、客服和唯一关注者。",
        "e": {
          "cash": -25,
          "fame": 2,
          "energy": -6
        },
        "indie": 4
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_card_a",
      "district": 2,
      "enabled": true,
      "title": "发小卡片：新茶上市",
      "hint": "−¥40 · 名声 +3 · 体力 −6",
      "flavor": "虚构卡片文案 · 仅提升游戏内名声。",
      "exampleTitle": "发小卡片：新茶上市",
      "exampleHint": "−¥40 · 名声 +3 · 体力 −6",
      "exampleFlavor": "躺平文学版。",
      "group": "个体成长",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 6
        }
      ],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你选了「新茶上市」这四个字。红姐看了两秒，说怎么像奶茶店出新品。",
        "e": {
          "cash": -40,
          "fame": 3,
          "energy": -6,
          "mind": 0
        },
        "indie": 5,
        "cardStyle": "新茶上市"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_card_b",
      "district": 2,
      "enabled": true,
      "title": "发小卡片：无上体验",
      "hint": "−¥40 · 名声 +4 · 体力 −9",
      "flavor": "虚构卡片文案 · 仅提升游戏内名声。",
      "exampleTitle": "发小卡片：无上体验",
      "exampleHint": "−¥40 · 名声 +4 · 体力 −9",
      "exampleFlavor": "独立老板版。",
      "group": "个体成长",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 9
        }
      ],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你选了「无上体验」。阿杰看完评价：这四个字听着就很有预算。",
        "e": {
          "cash": -40,
          "fame": 4,
          "energy": -9,
          "mind": 0
        },
        "indie": 5,
        "cardStyle": "无上体验"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_card_c",
      "district": 2,
      "enabled": true,
      "title": "发小卡片：公主今日营业",
      "hint": "−¥40 · 名声 +2 · 体力 −3",
      "flavor": "虚构卡片文案 · 仅提升游戏内名声。",
      "exampleTitle": "发小卡片：公主今日营业",
      "exampleHint": "−¥40 · 名声 +2 · 体力 −3",
      "exampleFlavor": "打工文学版。",
      "group": "个体成长",
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 3
        }
      ],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你选了「公主今日营业」。姐妹群里有人问公主什么时候可以不营业。",
        "e": {
          "cash": -40,
          "fame": 2,
          "energy": -3,
          "mind": 0
        },
        "indie": 5,
        "cardStyle": "公主今日营业"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "indie_content",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "更新个人账号",
      "exampleHint": "直播礼物 ¥15～55 · 名声 +2 · 网络人气 +3 · 体力 −8",
      "exampleFlavor": "一人公司，全年无休。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "有人发弹幕问你有没有团队。你说有，前台后台都是我。",
        "e": {
          "cash": 26,
          "fame": 2,
          "energy": -8,
          "online": 3
        },
        "flags": [
          "stream_started"
        ]
      },
      "branches": [],
      "slot": "main",
      "textPool": [
        {
          "label": "阿杰 · 直播连线PK",
          "conditions": [
            {
              "field": "flag:bro_met",
              "op": "eq",
              "value": true
            },
            {
              "field": "seen:bro2",
              "op": "eq",
              "value": true
            },
            {
              "field": "relation:bro",
              "op": "gte",
              "value": 5
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "bro_pk",
          "texts": [
            "阿杰发来连麦邀请：「姐妹，听说你最近很红啊。」你说：「你先把美颜关了再说。」两边的弹幕笑成了一片。",
            "阿杰说输了PK的人要在直播间念对方的自我介绍。你们念到一半，同时笑场。",
            "你和阿杰连麦PK。弹幕争了半天，最后一致要求两个人一起下班。"
          ]
        },
        {
          "label": "成熟账号",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 26
            }
          ],
          "texts": [
            "粉丝催更的语气像在追一部连载剧。你发现自己已经有了固定的观众。",
            "评论区出现了考古合集。你第一次希望互联网的记忆没有那么好。",
            "有粉丝建议你成立工作室。你看了一眼自己兼任的所有岗位。"
          ]
        },
        {
          "label": "增长中",
          "conditions": [
            {
              "field": "fame",
              "op": "gte",
              "value": 10
            }
          ],
          "texts": [
            "有人认真分析你这周的更新规律。你本人都没发现自己还有规律。",
            "评论区有人说今天这条不如昨天。你把这句话默默记到了明天的选题里。"
          ]
        },
        {
          "label": "起步",
          "conditions": [],
          "texts": [
            "有人发弹幕问你有没有团队。你说有，前台后台都是我。",
            "你发完内容，自己先给自己点了个赞。",
            "今天有三条评论，其中两条是在问地址的外卖骑手。"
          ]
        }
      ]
    },
    {
      "id": "quit",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "向领班提交口头离职",
      "exampleHint": "切回个体户 · 无抽成",
      "exampleFlavor": "从被资本压榨到自我压榨。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班说年轻人别冲动。你说年轻人已经冲动好几天了。",
        "e": {
          "fame": 1
        },
        "job": "solo"
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "shiftprep",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "今天准时参加班前会",
      "exampleHint": "体力 −8 · 名声 +2",
      "exampleFlavor": "员工手册比你的劳动合同还厚。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "领班讲了半天服务意识，最后宣布纸巾要自带。",
        "e": {
          "fame": 2,
          "energy": -8
        },
        "flags": [
          "briefed"
        ]
      },
      "branches": [],
      "slot": "main"
    },
    {
      "id": "gray_date",
      "district": 2,
      "enabled": true,
      "title": "灰灰男：一起吃饭",
      "hint": null,
      "flavor": "他开玩笑说别人上班打工，他上班打人。\n你听不懂。",
      "exampleTitle": "灰灰男：一起吃饭",
      "exampleHint": "−¥50 · 好感 +2 · 体力 +12",
      "exampleFlavor": "他说他不打工，工作打他。",
      "group": "人物关系",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你们吃完烧烤。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。",
        "e": {
          "cash": -50,
          "energy": 12
        },
        "gray": 2
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_account_agreed",
              "op": "eq",
              "value": false
            },
            {
              "field": "activeAccounts",
              "op": "gt",
              "value": 0
            }
          ],
          "result": {
            "text": "你问灰灰男今天有没有空。\n一个红色的感叹号出现在消息旁边。\n你又发了一条。\n还是红色的感叹号。",
            "e": {
              "mind": -15
            },
            "flags": [
              "gray_declined",
              "gray_blocked"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_account_agreed",
              "op": "eq",
              "value": false
            },
            {
              "field": "activeAccounts",
              "op": "eq",
              "value": 0
            }
          ],
          "result": {
            "text": "他如约而至。你告诉他，那些账号已经关掉了。\n他看了一眼手机，把手机扣在桌上。\n「那以后就好好过日子吧。」",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_agreed"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "gte",
              "value": 1
            },
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": false
            },
            {
              "field": "liveAccountActive",
              "op": "eq",
              "value": 1
            },
            {
              "field": "anonAccountActive",
              "op": "eq",
              "value": 1
            }
          ],
          "result": {
            "text": "吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号和匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_request"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "gte",
              "value": 1
            },
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": false
            },
            {
              "field": "liveAccountActive",
              "op": "eq",
              "value": 1
            },
            {
              "field": "anonAccountActive",
              "op": "eq",
              "value": 0
            }
          ],
          "result": {
            "text": "吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_request"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "gte",
              "value": 1
            },
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": false
            },
            {
              "field": "liveAccountActive",
              "op": "eq",
              "value": 0
            },
            {
              "field": "anonAccountActive",
              "op": "eq",
              "value": 1
            }
          ],
          "result": {
            "text": "吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_request"
            ]
          }
        }
      ],
      "slot": "both",
      "textPool": [
        {
          "label": "魅力高·微妙伏笔",
          "conditions": [
            {
              "field": "charm",
              "op": "gte",
              "value": 28
            },
            {
              "field": "relation:gray",
              "op": "gte",
              "value": 4
            }
          ],
          "texts": [
            "灰灰男看着你，忽然说你比刚认识的时候更像另一个人。你问是褒义还是贬义，他说是本事。",
            "他接完电话回来，问你有没有想过出远门。你说先吃饭。"
          ]
        },
        {
          "label": "熟悉",
          "conditions": [
            {
              "field": "relation:gray",
              "op": "gte",
              "value": 6
            }
          ],
          "texts": [
            "他让你帮忙给猫挑个名字。你终于在这顿饭里遇到了一件可以在电话里说的事。",
            "他说自己最近可能要出差。你问什么时候回来，他说到时候告诉你。",
            "你们坐了很久，今天他居然没接电话。你觉得这比鲜花更稀有。"
          ]
        },
        {
          "label": "相处渐深",
          "conditions": [
            {
              "field": "relation:gray",
              "op": "gte",
              "value": 4
            }
          ],
          "texts": [
            "他问你最近工作怎么样。你吐槽领班，他听得非常认真，却没提供任何职业建议。",
            "他讲了一件以前的事，讲到一半又改口说算了。你把剩下的菜吃完了。"
          ]
        },
        {
          "label": "初识",
          "conditions": [],
          "texts": [
            "你们吃了顿饭。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。",
            "他给你看了张猫的照片。你发现这个人唯一能公开的生活可能就是猫。",
            "结账前他问你下次想吃什么。你说看自己下次发不发工资。"
          ]
        }
      ]
    },
    {
      "id": "gray_date",
      "district": 0,
      "enabled": true,
      "title": "灰灰男：一起吃饭",
      "hint": null,
      "flavor": "他说吃麻辣烫没什么不好的。",
      "exampleTitle": "灰灰男：一起吃饭",
      "exampleHint": "−¥50 · 好感 +2 · 体力 +12",
      "exampleFlavor": "他说他不打工，工作打他。",
      "group": "人物关系",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你们吃完烧烤。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。",
        "e": {
          "cash": -50,
          "energy": 12
        },
        "gray": 2
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_account_agreed",
              "op": "eq",
              "value": false
            },
            {
              "field": "activeAccounts",
              "op": "gt",
              "value": 0
            }
          ],
          "result": {
            "text": "你问灰灰男今天有没有空。\n一个红色的感叹号出现在消息旁边。\n你又发了一条。\n还是红色的感叹号。",
            "e": {
              "mind": -15
            },
            "flags": [
              "gray_declined",
              "gray_blocked"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_account_agreed",
              "op": "eq",
              "value": false
            },
            {
              "field": "activeAccounts",
              "op": "eq",
              "value": 0
            }
          ],
          "result": {
            "text": "他如约而至。你告诉他，那些账号已经关掉了。\n他看了一眼手机，把手机扣在桌上。\n「那以后就好好过日子吧。」",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_agreed"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "gte",
              "value": 1
            },
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": false
            },
            {
              "field": "liveAccountActive",
              "op": "eq",
              "value": 1
            },
            {
              "field": "anonAccountActive",
              "op": "eq",
              "value": 1
            }
          ],
          "result": {
            "text": "吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号和匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_request"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "gte",
              "value": 1
            },
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": false
            },
            {
              "field": "liveAccountActive",
              "op": "eq",
              "value": 1
            },
            {
              "field": "anonAccountActive",
              "op": "eq",
              "value": 0
            }
          ],
          "result": {
            "text": "吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_request"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "gte",
              "value": 1
            },
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": false
            },
            {
              "field": "liveAccountActive",
              "op": "eq",
              "value": 0
            },
            {
              "field": "anonAccountActive",
              "op": "eq",
              "value": 1
            }
          ],
          "result": {
            "text": "吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_request"
            ]
          }
        }
      ],
      "slot": "both",
      "textPool": [
        {
          "label": "魅力高·微妙伏笔",
          "conditions": [
            {
              "field": "charm",
              "op": "gte",
              "value": 28
            },
            {
              "field": "relation:gray",
              "op": "gte",
              "value": 4
            }
          ],
          "texts": [
            "灰灰男看着你，忽然说你比刚认识的时候更像另一个人。你问是褒义还是贬义，他说是本事。",
            "他接完电话回来，问你有没有想过出远门。你说先吃饭。"
          ]
        },
        {
          "label": "熟悉",
          "conditions": [
            {
              "field": "relation:gray",
              "op": "gte",
              "value": 6
            }
          ],
          "texts": [
            "他让你帮忙给猫挑个名字。你终于在这顿饭里遇到了一件可以在电话里说的事。",
            "他说自己最近可能要出差。你问什么时候回来，他说到时候告诉你。",
            "你们坐了很久，今天他居然没接电话。你觉得这比鲜花更稀有。"
          ]
        },
        {
          "label": "相处渐深",
          "conditions": [
            {
              "field": "relation:gray",
              "op": "gte",
              "value": 4
            }
          ],
          "texts": [
            "他问你最近工作怎么样。你吐槽领班，他听得非常认真，却没提供任何职业建议。",
            "他讲了一件以前的事，讲到一半又改口说算了。你把剩下的菜吃完了。"
          ]
        },
        {
          "label": "初识",
          "conditions": [],
          "texts": [
            "你们吃了顿饭。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。",
            "他给你看了张猫的照片。你发现这个人唯一能公开的生活可能就是猫。",
            "结账前他问你下次想吃什么。你说看自己下次发不发工资。"
          ]
        }
      ]
    },
    {
      "id": "gray_date",
      "district": 1,
      "enabled": true,
      "title": "灰灰男：一起吃饭",
      "hint": null,
      "flavor": "他也是偶尔才有机会回国，主要是为了见你",
      "exampleTitle": "灰灰男：一起吃饭",
      "exampleHint": "−¥50 · 好感 +2 · 体力 +12",
      "exampleFlavor": "他说他不打工，工作打他。",
      "group": "人物关系",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你们吃完烧烤。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。",
        "e": {
          "cash": -50,
          "energy": 12
        },
        "gray": 2
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_account_agreed",
              "op": "eq",
              "value": false
            },
            {
              "field": "activeAccounts",
              "op": "gt",
              "value": 0
            }
          ],
          "result": {
            "text": "你问灰灰男今天有没有空。\n一个红色的感叹号出现在消息旁边。\n你又发了一条。\n还是红色的感叹号。",
            "e": {
              "mind": -15
            },
            "flags": [
              "gray_declined",
              "gray_blocked"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_account_agreed",
              "op": "eq",
              "value": false
            },
            {
              "field": "activeAccounts",
              "op": "eq",
              "value": 0
            }
          ],
          "result": {
            "text": "他如约而至。你告诉他，那些账号已经关掉了。\n他看了一眼手机，把手机扣在桌上。\n「那以后就好好过日子吧。」",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_agreed"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "gte",
              "value": 1
            },
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": false
            },
            {
              "field": "liveAccountActive",
              "op": "eq",
              "value": 1
            },
            {
              "field": "anonAccountActive",
              "op": "eq",
              "value": 1
            }
          ],
          "result": {
            "text": "吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号和匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_request"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "gte",
              "value": 1
            },
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": false
            },
            {
              "field": "liveAccountActive",
              "op": "eq",
              "value": 1
            },
            {
              "field": "anonAccountActive",
              "op": "eq",
              "value": 0
            }
          ],
          "result": {
            "text": "吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_request"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "gte",
              "value": 1
            },
            {
              "field": "flag:gray_account_request",
              "op": "eq",
              "value": false
            },
            {
              "field": "liveAccountActive",
              "op": "eq",
              "value": 0
            },
            {
              "field": "anonAccountActive",
              "op": "eq",
              "value": 1
            }
          ],
          "result": {
            "text": "吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
            "e": {
              "cash": -50,
              "energy": 12,
              "mind": 5
            },
            "gray": 2,
            "flags": [
              "gray_account_request"
            ]
          }
        }
      ],
      "slot": "both",
      "textPool": [
        {
          "label": "魅力高·微妙伏笔",
          "conditions": [
            {
              "field": "charm",
              "op": "gte",
              "value": 28
            },
            {
              "field": "relation:gray",
              "op": "gte",
              "value": 4
            }
          ],
          "texts": [
            "灰灰男看着你，忽然说你比刚认识的时候更像另一个人。你问是褒义还是贬义，他说是本事。",
            "他接完电话回来，问你有没有想过出远门。你说先吃饭。"
          ]
        },
        {
          "label": "熟悉",
          "conditions": [
            {
              "field": "relation:gray",
              "op": "gte",
              "value": 6
            }
          ],
          "texts": [
            "他让你帮忙给猫挑个名字。你终于在这顿饭里遇到了一件可以在电话里说的事。",
            "他说自己最近可能要出差。你问什么时候回来，他说到时候告诉你。",
            "你们坐了很久，今天他居然没接电话。你觉得这比鲜花更稀有。"
          ]
        },
        {
          "label": "相处渐深",
          "conditions": [
            {
              "field": "relation:gray",
              "op": "gte",
              "value": 4
            }
          ],
          "texts": [
            "他问你最近工作怎么样。你吐槽领班，他听得非常认真，却没提供任何职业建议。",
            "他讲了一件以前的事，讲到一半又改口说算了。你把剩下的菜吃完了。"
          ]
        },
        {
          "label": "初识",
          "conditions": [],
          "texts": [
            "你们吃了顿饭。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。",
            "他给你看了张猫的照片。你发现这个人唯一能公开的生活可能就是猫。",
            "结账前他问你下次想吃什么。你说看自己下次发不发工资。"
          ]
        }
      ]
    },
    {
      "id": "network",
      "district": 0,
      "enabled": true,
      "title": "姐妹局：街口喝奶茶",
      "hint": "−¥20 · 名声 +1 · 体力 +5 · 姐妹好感 +1",
      "flavor": "红姐和小丽都在。",
      "exampleTitle": "姐妹局：街口喝奶茶",
      "exampleHint": "−¥20 · 名声 +1 · 体力 +5 · 精神 +10",
      "exampleFlavor": "聊聊各自的生活。",
      "group": "人物关系",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "红姐、小丽和你凑在一张小桌边，聊了半天房租。",
        "e": {
          "cash": -20,
          "fame": 1,
          "energy": 5,
          "mind": 10
        },
        "relations": {
          "hong": 1,
          "li": 1
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "第一次姐妹局 · 创业伏笔",
          "conditions": [
            {
              "field": "actionCount:network",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "你和红姐、小丽聊到以后。红姐说：「咱们几个要是能自己做主，还用天天听领班念经？」小丽问谁来负责。红姐指了指你。"
          ]
        },
        {
          "label": "村口姐妹局",
          "conditions": [],
          "texts": [
            "红姐和小丽一人一杯奶茶。你们研究了半天，最后决定还是自己当老板比较好。",
            "你帮两人调停了一场关于哪家粉店好吃的争论。小丽说你适合当主持人。",
            "红姐带了一包瓜子。你们从上班聊到以后要做什么，三个人都没有标准答案。"
          ]
        }
      ]
    }
  ],
  "customActions": [
    {
      "id": "fan_date",
      "title": "榜一大哥：见个面",
      "hint": "−¥35 · 好感 +2（上限10） · 体力 −8",
      "flavor": "他终于不需要先充值再讲话了。",
      "group": "人物关系",
      "enabled": true,
      "showConditions": [
        {
          "field": "flag:fan_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fan_declined",
          "op": "eq",
          "value": false
        }
      ],
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 8
        },
        {
          "field": "cash",
          "op": "gte",
          "value": 35
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你们聊了会儿天。他说你本人和直播间里不太一样。你说当然，直播间有美颜。",
        "e": {
          "cash": -35,
          "energy": -8,
          "mind": 4
        },
        "relations": {
          "fan": 2
        }
      },
      "branches": [],
      "slot": "both",
      "textPool": [
        {
          "label": "家庭风波之后",
          "conditions": [
            {
              "field": "flag:fan_family_resolved",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "他问你最近睡得好不好。你本来想说挺好，又觉得没必要替他把话说完。",
            "你们坐在一起。他讲自己最近很忙，你看了一眼他反扣在桌上的手机。",
            "他叫你别想太多。你心想，这句话如果能恢复精神值就好了。"
          ]
        },
        {
          "label": "得知已婚之后",
          "conditions": [
            {
              "field": "flag:fan_family_continue",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你们约在一家饭店。他把电话静音了，你注意到了，但是没有问。",
            "他照常给你点了喜欢的菜。你第一次没觉得这算特别的待遇。"
          ]
        },
        {
          "label": "非常熟悉",
          "conditions": [
            {
              "field": "relation:fan",
              "op": "gte",
              "value": 9
            }
          ],
          "texts": [
            "他现在已经不问你什么时候下播，而是问你什么时候下班。",
            "他把你常点的菜提前点好了。你甚至不需要再看菜单。",
            "你们聊到很晚。他最后问你明天想干什么。你说先睡个好觉。"
          ]
        },
        {
          "label": "暧昧",
          "conditions": [
            {
              "field": "relation:fan",
              "op": "gte",
              "value": 7
            }
          ],
          "texts": [
            "吃饭时，他很自然地记住了你不爱吃的东西。",
            "他给你讲起年轻时候的事。你发现这个金色昵称也有一些不好意思说的话。",
            "他开始用语音而不是弹幕跟你说晚安。"
          ]
        },
        {
          "label": "逐渐熟悉",
          "conditions": [
            {
              "field": "relation:fan",
              "op": "gte",
              "value": 5
            }
          ],
          "texts": [
            "你终于知道了他的真名，但还是习惯叫他榜一大哥。",
            "今天你们没有聊直播间的数据，只聊了附近哪家店难吃。",
            "他说自己很少跟别人说这些事。你笑了笑，没有接话。"
          ]
        },
        {
          "label": "初识",
          "conditions": [],
          "texts": [
            "你们聊了会儿天。他说你本人和直播间里不太一样。你说当然，直播间有美颜。",
            "他刚见到你就说起你昨天直播讲的笑话。你本人已经不记得了。",
            "他对着菜单研究半天，最后还是问你想吃什么。"
          ]
        }
      ]
    },
    {
      "id": "walk_free",
      "title": "逛街不买",
      "hint": "免费 · 体力 −3",
      "flavor": "逛街的成本也可以是零。",
      "group": "日常",
      "slot": "both",
      "enabled": true,
      "showConditions": [
        {
          "field": "district",
          "op": "gte",
          "value": 1
        }
      ],
      "conditions": [],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你在商场和街边随便走走。路过喜欢的橱窗，没有扫码，也没有付款。",
        "e": {
          "energy": -3,
          "mind": 14
        }
      },
      "branches": [],
      "textPool": [
        {
          "label": "日常轮换",
          "conditions": [],
          "texts": [
            "你在商场和街边随便走走。路过喜欢的橱窗，没有扫码，也没有付款。",
            "你看了三家店，试了两副眼镜，今天成功花掉了零元。",
            "商场的空调比出租屋舒服。你坐了一会儿，决定不为这件事买单。"
          ]
        }
      ]
    },
    {
      "id": "anon_open",
      "title": "开通匿名账号",
      "hint": "体力 −8",
      "flavor": "与日常直播独立；不增加普通网络人气。",
      "group": "个体成长",
      "slot": "main",
      "enabled": true,
      "showConditions": [
        {
          "field": "flag:anon_invited",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_opened",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:anon_closed",
          "op": "eq",
          "value": false
        }
      ],
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 8
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你给这个新身份起了一个名字。你的两个账号第一次出现在同一部手机上，彼此却并不认识。",
        "e": {
          "energy": -8,
          "mind": -3
        },
        "flags": [
          "anon_opened"
        ]
      },
      "branches": []
    },
    {
      "id": "anon_update",
      "title": "更新匿名账号",
      "hint": "+¥55～120 · 体力 −12",
      "flavor": "匿名事业独立推进；不增加普通直播人气。",
      "group": "个体成长",
      "slot": "main",
      "enabled": true,
      "showConditions": [
        {
          "field": "flag:anon_opened",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_closed",
          "op": "eq",
          "value": false
        }
      ],
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 12
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "第一笔分成到账了。你看着那个陌生的昵称，一时还没反应过来那是自己。",
        "e": {
          "cash": 55,
          "energy": -12,
          "mind": -5
        },
        "flags": [
          "anon_post1"
        ]
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:anon_post3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "无穷无尽的脚照！无穷无尽的脚照！无穷无尽的脚照！",
            "e": {
              "cash": 95,
              "energy": -12,
              "mind": -4
            }
          }
        },
        {
          "conditions": [
            {
              "field": "flag:anon_post2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "诞生了一条爆款，但是你真的不明白爆点在哪里。",
            "e": {
              "cash": 120,
              "energy": -12,
              "mind": -8
            },
            "flags": [
              "anon_post3"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:anon_post1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "第二次结算时，你终于不用向平台确认小数点的位置了。",
            "e": {
              "cash": 85,
              "energy": -12,
              "mind": -6
            },
            "flags": [
              "anon_post2"
            ]
          }
        }
      ]
    },
    {
      "id": "anon_stop",
      "title": "停止匿名账号",
      "hint": "精神 +8",
      "flavor": "仅结束匿名事业，普通直播仍然保留。",
      "group": "日常",
      "slot": "both",
      "enabled": true,
      "showConditions": [
        {
          "field": "flag:anon_opened",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_closed",
          "op": "eq",
          "value": false
        }
      ],
      "conditions": [],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你关掉了那个账号的通知。今天的手机终于安静了一点。",
        "e": {
          "mind": 8
        },
        "flags": [
          "anon_closed"
        ]
      },
      "branches": []
    },
    {
      "id": "live_close",
      "title": "注销直播／个人账号",
      "hint": "停止普通直播及个人账号收入",
      "flavor": "注销后本局无法重新开通，原有人气与成就保留。",
      "group": "日常",
      "slot": "both",
      "enabled": true,
      "showConditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        }
      ],
      "conditions": [],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你注销了普通直播和个人账号。熟悉的头像、榜单和未读消息突然都不见了。以前积累的人气还留在你的人生记录里。",
        "e": {},
        "flags": [
          "live_closed",
          "fan_declined"
        ]
      },
      "branches": []
    },
    {
      "id": "bro_date",
      "title": "阿杰：出来吃个饭",
      "hint": "−¥25 · 体力 +5 · 好感 +2",
      "flavor": "老同行聊聊近况。",
      "group": "人物关系",
      "slot": "both",
      "enabled": true,
      "showConditions": [
        {
          "field": "flag:bro_met",
          "op": "eq",
          "value": true
        }
      ],
      "conditions": [
        {
          "field": "cash",
          "op": "gte",
          "value": 25
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你们拼了一顿饭。阿杰说，今天终于不用对着镜头说家人了。",
        "e": {
          "cash": -25,
          "energy": 5,
          "mind": 10
        },
        "relations": {
          "bro": 2
        }
      },
      "branches": [],
      "textPool": [
        {
          "label": "老朋友",
          "conditions": [],
          "texts": [
            "阿杰给你看了他新买的衬衫，问你有没有一种年薪百万的感觉。你说看上去至少不用交房租。",
            "你们一边吃饭一边吐槽工作。阿杰接到电话，立刻换成了商务普通话。",
            "你们聊起刚认识的时候。阿杰说那会儿你还不怎么会骂人。"
          ]
        }
      ]
    }
  ],
  "npcs": [
    {
      "id": "hong",
      "name": "红姐",
      "desc": "老同行",
      "min": -10,
      "max": 15,
      "role": "同行",
      "meetFlag": "",
      "meetEvents": [
        "first",
        "opening_firstbill",
        "opening_protection"
      ]
    },
    {
      "id": "li",
      "name": "小丽",
      "desc": "同行",
      "min": -10,
      "max": 15,
      "role": "同行",
      "meetFlag": "",
      "meetEvents": [
        "hairpull",
        "li",
        "opening_hunt",
        "opening_style"
      ]
    },
    {
      "id": "bro",
      "name": "阿杰",
      "desc": "男装主播",
      "min": -10,
      "max": 15,
      "role": "同行",
      "meetFlag": "bro_met",
      "meetEvents": [
        "bro"
      ]
    },
    {
      "id": "gray",
      "name": "灰灰男",
      "desc": "高级场所剧情人物",
      "min": 0,
      "max": 10,
      "role": "熟人",
      "meetFlag": "gray_met",
      "meetEvents": [
        "gray_meet"
      ]
    },
    {
      "id": "ting",
      "name": "小婷",
      "desc": "仙子",
      "min": 0,
      "max": 10,
      "role": "同行",
      "meetFlag": "ting_met",
      "meetEvents": [
        "ting_meet"
      ]
    },
    {
      "id": "xz",
      "name": "小支",
      "desc": "很有知性美",
      "min": 0,
      "max": 10,
      "role": "同事",
      "meetFlag": "xz_met",
      "meetEvents": [
        "xz_meet"
      ]
    },
    {
      "id": "model",
      "name": "米娜",
      "desc": "东欧男模",
      "min": 0,
      "max": 10,
      "role": "同事",
      "meetFlag": "model_met",
      "meetEvents": [
        "model_meet"
      ]
    },
    {
      "id": "fan",
      "name": "榜一大哥",
      "desc": "网名「人生如茶」，直播间的老观众。",
      "min": 0,
      "max": 10,
      "role": "网络",
      "meetFlag": "fan_gift",
      "meetEvents": [
        "indie_gift",
        "fan_meet"
      ]
    },
    {
      "id": "npc_mx7j3h5s",
      "name": "高材生",
      "desc": "小宇，不知为何出手阔绰。",
      "min": 0,
      "max": 10,
      "role": "熟人",
      "meetFlag": "yu_met",
      "meetEvents": [
        "event_mx7jq49h"
      ]
    },
    {
      "id": "anon_blogger",
      "name": "探花博主",
      "desc": "自称做自媒体，有过合作邀约。",
      "min": 0,
      "max": 10,
      "role": "网络同行",
      "meetFlag": "anon_contacted",
      "meetEvents": [
        "anon_contact_card",
        "anon_contact"
      ]
    },
    {
      "id": "anon_stalker_npc",
      "name": "危险开盒男",
      "desc": "曾经发来威胁消息并跟踪你的人。",
      "min": 0,
      "max": 0,
      "role": "危险人物",
      "meetFlag": "anon_stalker_resolved",
      "meetEvents": [
        "anon_stalker"
      ]
    }
  ],
  "endings": [
    {
      "id": "missing",
      "name": "未读消息 · 失踪",
      "desc": "你的手机再也没有上线。领班把你的名字从排班表上划掉，姐妹群的最后一条消息是「有人见过她吗？」",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.forcedEnd==='missing'",
      "hint": "留意高级场所的私下邀约。",
      "kind": "ending"
    },
    {
      "id": "married",
      "name": "灰灰男 · 公主拿到大结果",
      "desc": "你结束了夜班生涯，和灰灰男结婚。姐妹们在群里刷屏恭喜。\n两年后，他为你办好了出国的手续。去机场前一天，你回到你们当初相遇的地方，发现已经人去楼空，你不禁感慨万分。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.forcedEnd==='married'",
      "hint": "高级场所认识职业不详的熟人。多相处几次；如果有网络账号，可能需要作出取舍。",
      "kind": "ending"
    },
    {
      "id": "gray_spy",
      "name": "特务J",
      "kind": "ending",
      "desc": "你跟着灰灰男出了国。在他的精心包装下，你换了名字，也换了职业。\n你仍然时常想起故国的那些人，他们永远都不会知道，他们曾经认识、关照过的那个女孩，为了他们的幸福生活，做出了多么大的贡献和牺牲！\n祖国啊祖国，何日能够回到你怀抱！",
      "hint": "有些职业，对魅力的要求并不比夜场低。",
      "enabled": true,
      "trigger": "linked",
      "conditions": []
    },
    {
      "id": "fan_sponsor",
      "name": "榜一大哥 · 主播暂时不播了",
      "desc": "你关掉直播间，结束这段夜班生涯。\n你相信这是一段你值得托付的关系，也相信自己能处理好他的家庭关系。但关掉直播间前，有人留言，自称是上一个被他玩完抛弃的主播。\n现在你只能祈祷自己不会是下一个。",
      "hint": "持续直播积累网络人气；与老观众线下相处，经历家庭风波之后再做选择。",
      "enabled": true,
      "trigger": "linked",
      "conditions": [],
      "kind": "ending"
    },
    {
      "id": "insolvent",
      "name": "余额不足",
      "desc": "借了借呗换花呗，拆了东墙补西墙，你终于无力为继，离开了这片伤心地……",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.forcedEnd==='insolvent'",
      "hint": "生活费照常扣除；如果负债超过地盘的承受范围……",
      "kind": "ending"
    },
    {
      "id": "burnout",
      "name": "精神崩溃",
      "desc": "长期的精神透支磨灭了你的心气，巨大的痛苦使你陷入了永无止境的昏睡……",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.forcedEnd==='burnout'",
      "hint": "精神长期透支，没有给自己留下休息的机会。",
      "kind": "ending"
    },
    {
      "id": "xz_escape",
      "name": "劫后余生",
      "desc": "劫后余生的每一天，都在惊恐中度过。你时常后怕，如果那时不是自己足够强壮，将会迎来怎样的下场。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>has(s,'xz_survived')",
      "hint": "成功从危险下逃出",
      "kind": "achievement"
    },
    {
      "id": "end_mx918t5i",
      "name": "成人教育家",
      "kind": "ending",
      "desc": "你的战场不在此地，全国各地，哪里需要你，你就去往哪里。你是大家口中的老师，女神。未来或许会有人在模糊的画质之下，靠一颗不起眼的黑痣回想起你的身影。",
      "hint": "在接触直播后，尝试另一种网络事业，并经历它的代价。",
      "enabled": true,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:anon_opened",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_post3",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_career",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_closed",
          "op": "eq",
          "value": false
        }
      ]
    },
    {
      "id": "mama",
      "name": "妈妈桑 · 今晚我来排班",
      "kind": "ending",
      "desc": "你终于从领班的排班表里消失了。\n新的招牌亮起来的时候，红姐在你旁边站了很久。小丽把姐妹群的名字改成了「老板娘和她的朋友们」。\n有人问你以前是做什么的。\n你想了一下，说：「以前？以前我也在等下班。」",
      "hint": "以个体户身份，多组织姐妹局（至少4次），红姐好感≥5，认识红姐和小丽，存款≥800。收到创业邀约后自主选择。",
      "enabled": true,
      "trigger": "linked",
      "conditions": []
    },
    {
      "id": "indie_brand",
      "name": "一人公司 · 董事长本人",
      "desc": "你有账号、有自己的虚构名片，还有一份偶尔到账的直播收入。公司只有一个员工，连年终大会都不用订包厢。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "originalCondition": "s=>s.indie===5&&solo(s)&&s.cash>=500",
      "hint": "坚持个体户路线，完成个人品牌的全部成长阶段，并保有一笔存款。",
      "kind": "ending"
    },
    {
      "id": "tech",
      "name": "科技飞升·本人已下线",
      "desc": "人脸识别认不出你，手术台已经被你躺热了，但是你已经停不下来。\n美，美，美，我要变美，我要变得更美……",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.tech>=6",
      "hint": "医美做到第六次之后，镜子里的自己可能已经有些陌生。",
      "kind": "achievement"
    },
    {
      "id": "debt",
      "name": "美丽的欠条",
      "desc": "三十天里你努力变美、努力赚钱。最终余额没能跑赢消费。在催债的打手到来之前，你只得离开牌桌。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.cash<0",
      "hint": "坚持到最后一天，但账户余额仍然为负。",
      "kind": "ending"
    },
    {
      "id": "host",
      "name": "今夜我是真正的公主",
      "desc": "香槟塔属于你，账单也属于你。但是只要相信自己幸福过，不就足够了吗？",
      "enabled": true,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:host_big",
          "op": "eq",
          "value": true
        }
      ],
      "originalCondition": "s=>has(s,'host_big')",
      "hint": "万o广场的反向消费，可能让你坐到另一边。",
      "kind": "achievement"
    },
    {
      "id": "viral",
      "name": "主播是大家永远的家人",
      "desc": "你发现直播似乎比站街来钱快多了，而你也发自内心地爱上了直播间的家人们。他们听你说话，唱歌，带货，守卫你的每一次PK，你发自内心相信这样的日子可以一直持续下去。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "online",
          "op": "gte",
          "value": 30
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        }
      ],
      "originalCondition": "s=>has(s,'viral')&&s.fame>=26&&(has(s,'merch')||has(s,'signed')||has(s,'indie_viral'))",
      "hint": "让直播内容走红，积累名声，再面对合作机会。",
      "kind": "ending"
    },
    {
      "id": "queen",
      "name": "东方魅力·年度销冠",
      "desc": "领班给你颁了奖，财务给你发了工资。这是你职业生涯中第一次两个部门同时靠谱。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.district===2&&s.job==='club'&&s.ssr>=1&&s.cash>=900",
      "hint": "在东方魅力工作，遇见顶级客卡，并积攒足够的存款。",
      "kind": "achievement"
    },
    {
      "id": "ssr",
      "name": "SSR收集狂魔",
      "desc": "别人抽到紫光都要截图，你的客户图鉴却金光闪闪。好运到底值多少钱，工资条已经告诉了你。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.ssr>=3",
      "hint": "一局内多次遇见最高稀有度客卡。",
      "kind": "achievement"
    },
    {
      "id": "rich",
      "name": "万o广场高净值散户",
      "desc": "你去了万o广场，消费观发生了天翻地覆的变化：从前嫌奶茶贵，现在嫌所有东西都贵。存款使你保持清醒。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.district===2&&s.cash>=1800",
      "hint": "到达万o广场并积累可观存款。",
      "kind": "achievement"
    },
    {
      "id": "solo",
      "name": "个体户的终极形态",
      "desc": "你没有领班，也没有企业文化。没有人给你发优秀员工奖，但至少收入归自己。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>solo(s)&&s.cash>=850&&s.district>=1",
      "hint": "保持个体户身份，在更高级地盘实现一定积蓄。",
      "kind": "ending"
    },
    {
      "id": "sister",
      "name": "姐妹互助协会会长",
      "desc": "虽然不是亲生的姐妹，但在这条街上认识的大家仍然给了你难以忘怀的温暖。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>has(s,'union')||s.hong>=6",
      "hint": "多照顾同行关系，尤其是红姐。",
      "kind": "achievement"
    },
    {
      "id": "pay",
      "name": "工资条比男人靠谱",
      "desc": "你收回了欠薪，顺便学会了保存自己的记录。你发朋友圈庆祝下班，没有提任何老板。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>has(s,'paid_back')",
      "hint": "经历欠薪，最终追回应收工资。",
      "kind": "achievement"
    },
    {
      "id": "worker",
      "name": "本店优秀家人",
      "desc": "你从灵活就业进入了有组织的就业。领班说你很有潜力，希望你把潜力留在店里。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>!solo(s)",
      "hint": "以门店员工的身份走到最后。",
      "kind": "ending"
    },
    {
      "id": "ordinary",
      "name": "淡村路尾·仍在营业",
      "desc": "三十天不算太长，也不算太短。你还在努力过日子。今晚先吃饭，明天再说。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>true",
      "hint": "平平常常，坚持完成三十天。",
      "kind": "ending"
    }
  ],
  "ambient": [
    {
      "id": "slice_chair",
      "title": "路灯下的固定资产",
      "body": "街口新添了一把塑料凳。红姐郑重宣布，这是本街区第一笔基础设施投资。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 0
        },
        {
          "field": "known:hong",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "slice_delivery",
      "title": "外卖到了",
      "body": "骑手对着门牌号看了半天。你给他指路，他问你是不是物业。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 0
        }
      ]
    },
    {
      "id": "slice_laundry",
      "title": "洗衣日",
      "body": "隔壁阳台上晾着七件一模一样的豹纹睡衣。你第一次看到了规模化生产的优势。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 0
        }
      ]
    },
    {
      "id": "slice_rainbow",
      "title": "十元店",
      "body": "店里的墨镜写着「巴黎最新款」，包装背面写着义乌。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 0
        }
      ]
    },
    {
      "id": "slice_pigeon",
      "title": "街区考勤",
      "body": "一只鸽子每天都比你早到路灯下。你怀疑它是这里唯一拥有编制的员工。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 0
        }
      ]
    },
    {
      "id": "slice_notice",
      "title": "房东的朋友圈",
      "body": "房东发了一张海边照片，配文「努力的人运气不会太差」。你想起自己的房租。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 0
        },
        {
          "field": "day",
          "op": "gte",
          "value": 3
        }
      ]
    },
    {
      "id": "slice_breakfast",
      "title": "老板娘记住了你",
      "body": "粉店老板娘没问你要不要辣，直接说：「还是老样子吧？」",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 0
        },
        {
          "field": "day",
          "op": "gte",
          "value": 4
        }
      ]
    },
    {
      "id": "slice_glass",
      "title": "新地盘的镜子",
      "body": "天下人间的电梯镜子比出租屋的还大。你不小心给自己的倒影让了个位置。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 1
        }
      ]
    },
    {
      "id": "slice_ktv",
      "title": "金嗓子循环播放",
      "body": "隔壁包厢一晚上唱了五遍《朋友》。你已经可以预测下一句什么时候跑调。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "ktv"
        }
      ]
    },
    {
      "id": "slice_foot",
      "title": "员工通告",
      "body": "金盆洗脚群公告：严禁在工作群讨论非工作内容。紧接着领班发了三条拼多多链接。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "foot"
        }
      ]
    },
    {
      "id": "slice_hair",
      "title": "一剪没的哲学",
      "body": "店长拿着吹风机说：「发型这个事，主要还是看心态。」",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "hair"
        }
      ]
    },
    {
      "id": "slice_club",
      "title": "后台的镜子",
      "body": "东方魅力的休息室里，八个人同时打开前置摄像头。没有一个人在照镜子。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "club"
        }
      ]
    },
    {
      "id": "slice_biz",
      "title": "商K的果盘",
      "body": "果盘里每种水果只有两片。你看了一眼价格，决定尊重它们的身价。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "biz"
        }
      ]
    },
    {
      "id": "slice_mall",
      "title": "万o的消费观",
      "body": "你路过一家店，发现一只购物袋比你以前一周的房租还贵。",
      "enabled": true,
      "chance": 100,
      "weight": 1,
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 2
        }
      ]
    },
    {
      "id": "slice_charm",
      "title": "陌生人的误会",
      "body": "便利店老板问你是不是楼上的模特。你说不是。他说：「那你应该去试试。」",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "charm",
          "op": "gte",
          "value": 18
        }
      ]
    },
    {
      "id": "slice_power",
      "title": "半条街的和平",
      "body": "曾经和你争过位置的同行远远看见你，吓得抱头鼠窜。",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "power",
          "op": "gte",
          "value": 18
        }
      ]
    },
    {
      "id": "slice_fame",
      "title": "被认出来了",
      "body": "你买东西时有人突然问：「你是不是那个公主请上班？」你还没回答，老板已经开始看热闹了。",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "fame",
          "op": "gte",
          "value": 15
        }
      ]
    },
    {
      "id": "slice_tech",
      "title": "科技的代价",
      "body": "商场门禁连续三次没有认出你。你站在原地，和机器进行了一次长达五秒的对视。",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "tech",
          "op": "gte",
          "value": 4
        }
      ]
    },
    {
      "id": "slice_mind",
      "title": "今天不想笑",
      "body": "你在电梯里盯着楼层数字。门开了才发现自己已经忘记要去哪一层。",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "mind",
          "op": "lte",
          "value": 24
        }
      ]
    },
    {
      "id": "slice_cash",
      "title": "财务自由的幻觉",
      "body": "你第一次认真研究存款利息。算完发现，距离靠利息生活还差一位数。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "cash",
          "op": "gte",
          "value": 1500
        }
      ]
    },
    {
      "id": "slice_hong",
      "title": "红姐的塑料凳",
      "body": "红姐给你发了张照片：原来的位置还留着那把凳子。她说：「有空回来坐坐。」",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "known:hong",
          "op": "eq",
          "value": true
        },
        {
          "field": "relation:hong",
          "op": "gte",
          "value": 3
        },
        {
          "field": "district",
          "op": "gte",
          "value": 1
        }
      ]
    },
    {
      "id": "slice_li",
      "title": "小丽发来新照片",
      "body": "小丽发来两张自拍，问你哪一张好看。你仔细对比了五分钟，唯一的区别是时间戳。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "known:li",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "slice_ting",
      "title": "仙子动态",
      "body": "小婷在朋友圈发布了新的单曲，你才发现仙子完全是才女来的！",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "known:ting",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "slice_bro",
      "title": "阿杰的新业务",
      "body": "阿杰给你发来一段直播切片。他在镜头里叫大家「家人」，下播后发给你一句「累死了姐妹」。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:bro_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "day",
          "op": "gte",
          "value": 7
        }
      ]
    },
    {
      "id": "slice_model",
      "title": "米娜的自拍",
      "body": "米娜发来一张镜子自拍，手机已经举到门框那么高。你问她是不是需要另一面镜子。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "known:model",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "slice_gray",
      "title": "灰哥的未读消息",
      "body": "灰灰男发来一个猫猫表情包，过了一分钟撤回，又发了一个一模一样的。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:gray_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:gray_declined",
          "op": "eq",
          "value": false
        }
      ]
    },
    {
      "id": "slice_fan",
      "title": "直播间的老熟人",
      "body": "榜一今天没有打赏，只发了一句「吃了吗」。这是你今天收到的最短一条消息。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:fan_gift",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fan_declined",
          "op": "eq",
          "value": false
        }
      ]
    },
    {
      "id": "slice_yu",
      "title": "小宇的消息",
      "body": "小宇给你转了一篇英语教程，说你喜欢可以学习一下。过了半小时后，他又发一条消息，说这是他编写的。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:yu_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:yu_survived",
          "op": "eq",
          "value": false
        },
        {
          "field": "seen:event_mx7kcn3j",
          "op": "eq",
          "value": false
        }
      ]
    },
    {
      "id": "slice_online",
      "title": "弹幕的二创",
      "body": "你刷到一个用你声音做的表情包。转发数比原直播观看人数还多。",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "online",
          "op": "gte",
          "value": 12
        }
      ]
    },
    {
      "id": "slice_late",
      "title": "月末",
      "body": "你翻了一遍手机相册。这些天的照片，有些你记得，有些已经不知道是在哪条街拍的。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "day",
          "op": "gte",
          "value": 24
        }
      ]
    },
    {
      "id": "slice_anon_phone",
      "title": "两个昵称",
      "body": "手机的两个通知几乎同时响起。你先看了一眼左边，再看了一眼右边，忽然觉得自己像在给两家公司打工。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:anon_opened",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:anon_closed",
          "op": "eq",
          "value": false
        }
      ]
    },
    {
      "id": "slice_anon_quiet",
      "title": "通知静音",
      "body": "你关掉了陌生人消息提醒。手机安静下来的时候，你才发现自己已经很久没有把它反扣在桌上了。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:anon_leaked",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "slice_gray_passport",
      "title": "出差",
      "body": "灰灰男说要去出差，回来给你带点东西。你问去哪，他只回了一个猫猫表情包。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:gray_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "charm",
          "op": "gte",
          "value": 28
        },
        {
          "field": "flag:gray_declined",
          "op": "eq",
          "value": false
        }
      ]
    },
    {
      "id": "slice_fan_family",
      "title": "未接电话",
      "body": "榜一给你打来电话，又在响起的第二声时挂断。过了一会儿，他发消息说刚才不方便。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:fan_family_continue",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fan_declined",
          "op": "eq",
          "value": false
        }
      ]
    },
    {
      "id": "slice_tech_stream",
      "title": "系统维护",
      "body": "昨天还在夸你美颜参数的观众，今天开始问主播本人是不是又把手术台躺热了。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:live_face_crashed",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "slice_hong_rescue",
      "title": "红姐的消息",
      "body": "红姐问你头皮还疼不疼。你说好多了。她回：「那就好，下次别一个人扛。」",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "flag:hong_rescue_fan",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "slice_bro_rescue",
      "title": "阿杰发来晚安",
      "body": "阿杰发了一张猫睡觉的图。配文只有四个字：禁止加班。",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "flag:bro_rescue_stalker",
          "op": "eq",
          "value": true
        }
      ]
    }
  ]
};
