window.STREET_DATA = {
  "schema": 1,
  "version": "9.3",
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
      7,
      13,
      19
    ],
    "raidJob": [
      9,
      14,
      20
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
    "selfSongMind": 25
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
      "name": "团购哥",
      "desc": "不是吧大哥，这也能团购？",
      "value": 90,
      "silhouette": "round",
      "options": []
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
          "result": "有时候你也好奇同样的话他对多少人说过了。",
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
      "name": "钓鱼佬",
      "desc": "今天空军，明天还要空军。",
      "value": 125,
      "silhouette": "cap",
      "options": []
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
      "desc": "他的人生从三天前开始加速。",
      "value": 230,
      "silhouette": "round",
      "options": []
    },
    {
      "id": "c10",
      "r": "SR",
      "name": "榜一大哥",
      "desc": "线下本人和头像相差三个物种。",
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
      "desc": "他出场时，领班忽然开始用普通话。",
      "value": 650,
      "silhouette": "suit",
      "options": []
    },
    {
      "id": "c14",
      "r": "SSR",
      "name": "失散多年的榜一",
      "desc": "他说：原来你真的在线下上班。",
      "value": 580,
      "silhouette": "glasses",
      "options": []
    },
    {
      "id": "c15",
      "r": "SSR",
      "name": "全场买单的姐",
      "desc": "「妹妹，今晚不谈男人，谈财务自由。」",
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
      ]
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
      "conditions": [],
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
      ]
    },
    {
      "id": "model_meet",
      "title": "商K来了一位东欧名模",
      "body": "休息室里来了一位高个模特，长腿、轮廓分明，坐着都像在拍杂志。小丽悄悄问你：「她穿高跟鞋是不是得两米了？」",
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
            "text": "你问对方怎么能长这么高，对方回答「是东欧混血来的」。\n你听声音听出来了对方其实是个男人。",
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      "conditions": [],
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    },
    {
      "id": "scan",
      "title": "扫黄打非专项整治",
      "body": "街区贴出了整治通知，今晚停止相关营业。红姐把塑料凳收进屋里，说：「老板有通知，灵活就业也要有通知。」",
      "enabled": true,
      "repeat": false,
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
      ]
    },
    {
      "id": "raid",
      "title": "场所被扫黄：停业通知",
      "body": null,
      "bodyExample": "万o商务KTV发出停业通知，今晚起暂停营业三天。领班在群里发了一张莲花图片，配文：「愿一切安好。」\n下面清一色的回复：收到。",
      "enabled": true,
      "repeat": false,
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
      ]
    },
    {
      "id": "delay",
      "title": "财务说工资在走流程",
      "body": "发薪群里，所有人都发了问号。\n财务回：系统故障。\n红姐回：建议系统先吃饭。",
      "enabled": true,
      "repeat": false,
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
      ]
    },
    {
      "id": "payback",
      "title": "工资终于到账",
      "body": null,
      "bodyExample": "你保存的工资单总算派上用场。门店通知可以结算拖欠的 ¥150。",
      "enabled": true,
      "repeat": false,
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      "conditions": [],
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
      ]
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
      ]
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
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>has(s,'xz_refused')&&s.day>(s.last.xz_offer||0)",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "还好那天没去",
          "hint": "精神 −8 · 解锁传闻",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你重新看了一眼那条没有赴约的聊天记录，关掉手机。",
            "e": {
              "mind": -8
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
      ]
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
      ]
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
      "trigger": "legacy",
      "conditions": [],
      "system": "special",
      "originalCondition": "s=>highJob(s)&&has(s,'gray_met')&&!has(s,'gray_declined')&&s.gray>=6&&s.day>=s.grayMet+2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "答应结婚，结束夜班生涯",
          "hint": "达成婚姻结局 · 虚构彩礼 ¥8,888",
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
          "branches": [],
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
      ]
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
      ]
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
      ]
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
      ]
    },
    {
      "id": "fan_offer",
      "title": "榜一大哥：要不我养你？",
      "body": "人生如茶说，直播间每晚刷礼物也不是长久之计。\n「不如你别上班了，我养你。」\n你一时分不清这是告白、辞职通知，还是他想把直播间变成私人订阅。",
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
          "value": 6
        },
        {
          "field": "online",
          "op": "gte",
          "value": 18
        },
        {
          "field": "day",
          "op": "gte",
          "value": 10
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
      ]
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
      ]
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
      ]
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
          "value": "club"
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
      ]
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
      ]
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
      ]
    }
  ],
  "actions": [
    {
      "id": "rest",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "睡到自然醒",
      "exampleHint": "体力 +32",
      "exampleFlavor": "早八不存在，晚八不能迟到。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "睡醒发现太阳已经准备下班。",
        "e": {
          "energy": 32
        }
      },
      "branches": []
    },
    {
      "id": "meal",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "路边嗦粉，加个蛋",
      "exampleHint": "−¥12 · 体力 +22",
      "exampleFlavor": "今天也是淡村路尾的高净值消费者。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "老板问要不要辣，你说要有生活的那种。",
        "e": {
          "cash": -12,
          "energy": 22
        }
      },
      "branches": []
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
      "branches": []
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
      "branches": []
    },
    {
      "id": "tech",
      "district": 0,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
    },
    {
      "id": "rest",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "睡到自然醒",
      "exampleHint": "体力 +32",
      "exampleFlavor": "早八不存在，晚八不能迟到。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "睡醒发现太阳已经准备下班。",
        "e": {
          "energy": 32
        }
      },
      "branches": []
    },
    {
      "id": "meal",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "吃猪脚饭，补一补",
      "exampleHint": "−¥28 · 体力 +30",
      "exampleFlavor": "一碗猪脚饭，夜场有盼头。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "老板给你多舀了一勺卤汁，今日唯一的无条件的爱。",
        "e": {
          "cash": -28,
          "energy": 30
        }
      },
      "branches": []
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
      "branches": []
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
      "branches": []
    },
    {
      "id": "network",
      "district": 1,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "姐妹局：喝茶吃瓜",
      "exampleHint": "−¥35 · 名声 +4 · 体力 +8",
      "exampleFlavor": "这是一场非正式行业交流会。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "三杯奶茶，四个版本的同一桩八卦。",
        "e": {
          "cash": -35,
          "fame": 4,
          "energy": 8
        }
      },
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
    },
    {
      "id": "rest",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "睡到自然醒",
      "exampleHint": "体力 +32",
      "exampleFlavor": "早八不存在，晚八不能迟到。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "睡醒发现太阳已经准备下班。",
        "e": {
          "energy": 32
        }
      },
      "branches": []
    },
    {
      "id": "meal",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "商场做个水疗",
      "exampleHint": "−¥85 · 体力 +43",
      "exampleFlavor": "终于也轮到你在别人店里当顾客。",
      "group": "日常",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "躺下的那一刻，你和资本达成短暂和解。",
        "e": {
          "cash": -85,
          "energy": 43
        }
      },
      "branches": []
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
      "branches": []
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
      "branches": []
    },
    {
      "id": "host",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "逛牛郎店：公主请消费",
      "exampleHint": "−¥220 · 体力 +20 · 名声 +2",
      "exampleFlavor": "角色互换。今天你是尊贵的甲方。",
      "group": "消费",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "少爷叫你宝宝，你只想问有没有满减。",
        "e": {
          "cash": -220,
          "energy": 20,
          "fame": 2
        },
        "flags": [
          "host_visit"
        ]
      },
      "branches": []
    },
    {
      "id": "network",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "去商场姐妹局",
      "exampleHint": "−¥60 · 名声 +5 · 体力 +10",
      "exampleFlavor": "合影九张，实际消费两杯柠檬水。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你们的朋友圈看起来已经实现财务自由。",
        "e": {
          "cash": -60,
          "fame": 5,
          "energy": 10
        }
      },
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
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
      "branches": []
    },
    {
      "id": "gray_date",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": null,
      "flavor": null,
      "exampleTitle": "灰灰男：下班吃宵夜",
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
      "branches": []
    }
  ],
  "customActions": [
    {
      "id": "fan_date",
      "title": "榜一大哥：见个面",
      "hint": "好感 +2 · 体力 −6 · 精神 +4",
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
        },
        {
          "field": "relation:fan",
          "op": "lt",
          "value": 8
        }
      ],
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 6
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你们聊了会儿天。他说你本人和直播间里不太一样。你说当然，直播间有美颜。",
        "e": {
          "energy": -6,
          "mind": 4
        },
        "relations": {
          "fan": 2
        }
      },
      "branches": []
    }
  ],
  "npcs": [
    {
      "id": "hong",
      "name": "红姐",
      "desc": "老同行",
      "min": -10,
      "max": 15
    },
    {
      "id": "li",
      "name": "小丽",
      "desc": "同行",
      "min": -10,
      "max": 15
    },
    {
      "id": "bro",
      "name": "阿杰",
      "desc": "男装主播",
      "min": -10,
      "max": 15
    },
    {
      "id": "gray",
      "name": "灰灰男",
      "desc": "高级场所剧情人物",
      "min": 0,
      "max": 10
    },
    {
      "id": "ting",
      "name": "小婷",
      "desc": "仙子",
      "min": 0,
      "max": 10
    },
    {
      "id": "xz",
      "name": "小支",
      "desc": "很有知性美",
      "min": 0,
      "max": 10
    },
    {
      "id": "model",
      "name": "米娜",
      "desc": "东欧男模",
      "min": 0,
      "max": 10
    },
    {
      "id": "fan",
      "name": "榜一大哥",
      "desc": "网名「人生如茶」，直播间的老观众。",
      "min": 0,
      "max": 10
    },
    {
      "id": "npc_mx7j3h5s",
      "name": "高材生",
      "desc": "小宇，出手阔绰。",
      "min": 0,
      "max": 10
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
      "hint": "气质出众的同行，有时不只是一段普通的工作关系。留意高级场所的私下邀约。"
    },
    {
      "id": "married",
      "name": "灰灰男 · 公主拿到大结果",
      "desc": "你结束了夜班生涯，和灰灰男结婚。姐妹们在群里刷屏恭喜。至于未来是什么样，三十天的模拟器也没有答案。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.forcedEnd==='married'",
      "hint": "高级场所遇见一位职业不详的人。多相处几次，也许会有人主动提出新的生活。"
    },
    {
      "id": "fan_sponsor",
      "name": "榜一大哥 · 主播暂时不播了",
      "desc": "你关掉直播间，结束这段夜班生涯。有人说你拿到了大结果，也有人问你以后怎么办。故事到这里暂时停播。",
      "hint": "持续直播，提高网络人气。老观众可能专程来见你；见面后继续相处，或许会收到特别的邀约。",
      "enabled": true,
      "trigger": "linked",
      "conditions": []
    },
    {
      "id": "insolvent",
      "name": "余额不足",
      "desc": "房租和生活费没有等到下一笔收入。你决定先离开这份工作，回到能负担的生活里。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.forcedEnd==='insolvent'",
      "hint": "生活费照常扣除；如果负债超过地盘的承受范围……"
    },
    {
      "id": "burnout",
      "name": "精神崩溃",
      "desc": "长期的精神透支磨灭了你的心气，巨大的痛苦使你陷入了永无止境的昏睡……",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.forcedEnd==='burnout'",
      "hint": "精神长期透支，没有给自己留下休息的机会。"
    },
    {
      "id": "xz_escape",
      "name": "我不接私活了",
      "desc": "劫后余生的每一天，都在惊恐中度过。你时常后怕，如果那时不是自己足够强壮，将会迎来怎样的下场。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>has(s,'xz_survived')",
      "hint": "遇到气质姐的特殊邀约时，靠自己的双手搏出未来。"
    },
    {
      "id": "indie_brand",
      "name": "一人公司 · 董事长本人",
      "desc": "你有账号、有自己的虚构名片，还有一份偶尔到账的直播收入。公司只有一个员工，连年终大会都不用订包厢。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.indie===5&&solo(s)&&s.cash>=500",
      "hint": "坚持个体户路线，完成个人品牌的全部成长阶段，并保有一笔存款。"
    },
    {
      "id": "tech",
      "name": "科技飞升·本人已下线",
      "desc": "人脸识别认不出你，医美店把你的照片放在「行业案例」第一页。你已经不是普通顾客，而是一项技术指标。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.tech>=6",
      "hint": "医美做到第六次之后，镜子里的自己可能已经有些陌生。"
    },
    {
      "id": "debt",
      "name": "美丽的欠条",
      "desc": "三十天里你努力变美、努力赚钱。最终余额没能跑赢消费。在催债的打手到来之前，你只得离开牌桌。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.cash<0",
      "hint": "坚持到最后一天，但账户余额仍然为负。"
    },
    {
      "id": "host",
      "name": "今夜我是真正的公主",
      "desc": "香槟塔属于你，账单也属于你。但是只要相信自己幸福过，不就足够了吗？",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>has(s,'host_big')",
      "hint": "万o广场的反向消费，可能让你坐到另一边。"
    },
    {
      "id": "viral",
      "name": "主播是大家永远的家人",
      "desc": "你可以讨厌主播，但你不能否认主播对大家的爱啊！",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>has(s,'viral')&&s.fame>=26&&(has(s,'merch')||has(s,'signed')||has(s,'indie_viral'))",
      "hint": "让直播内容走红，积累名声，再面对合作机会。"
    },
    {
      "id": "queen",
      "name": "东方魅力·年度销冠",
      "desc": "领班给你颁了奖，财务给你发了工资。这是你职业生涯中第一次两个部门同时靠谱。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.district===2&&s.job==='club'&&s.ssr>=1&&s.cash>=900",
      "hint": "在东方魅力工作，遇见顶级客卡，并积攒足够的存款。"
    },
    {
      "id": "ssr",
      "name": "SSR收集狂魔",
      "desc": "别人抽到紫光都要截图，你的客户图鉴却金光闪闪。好运到底值多少钱，工资条已经告诉了你。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.ssr>=3",
      "hint": "一局内多次遇见最高稀有度客卡。"
    },
    {
      "id": "rich",
      "name": "万o广场高净值散户",
      "desc": "你去了万o广场，消费观发生了天翻地覆的变化：从前嫌奶茶贵，现在嫌所有东西都贵。存款使你保持清醒。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.district===2&&s.cash>=1800",
      "hint": "到达万o广场并积累可观存款。"
    },
    {
      "id": "solo",
      "name": "个体户的终极形态",
      "desc": "你没有领班，也没有企业文化。没有人给你发优秀员工奖，但至少收入归自己。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>solo(s)&&s.cash>=850&&s.district>=1",
      "hint": "保持个体户身份，在更高级地盘实现一定积蓄。"
    },
    {
      "id": "sister",
      "name": "姐妹互助协会会长",
      "desc": "虽然不是亲生的姐妹，但在这条街上认识的大家仍然给了你难以忘怀的温暖。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>has(s,'union')||s.hong>=6",
      "hint": "多照顾同行关系，尤其是红姐。"
    },
    {
      "id": "pay",
      "name": "工资条比男人靠谱",
      "desc": "你收回了欠薪，顺便学会了保存自己的记录。你发朋友圈庆祝下班，没有提任何老板。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>has(s,'paid_back')",
      "hint": "经历欠薪，最终追回应收工资。"
    },
    {
      "id": "worker",
      "name": "本店优秀家人",
      "desc": "你从灵活就业进入了有组织的就业。领班说你很有潜力，希望你把潜力留在店里。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>!solo(s)",
      "hint": "以门店员工的身份走到最后。"
    },
    {
      "id": "ordinary",
      "name": "淡村路尾·仍在营业",
      "desc": "三十天不算太长，也不算太短。你还在努力过日子。今晚先吃饭，明天再说。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>true",
      "hint": "平平常常，坚持完成三十天。"
    }
  ]
};
