window.STREET_DATA = {
  "schema": 1,
  "version": "10.16",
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
      "foot": 2,
      "hair": 3,
      "ktv": 1,
      "club": 1,
      "biz": 1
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
    "venueIntroPriority": true,
    "ringFee": 35,
    "finance": {
      "sisterRelation": 3,
      "sisterPenalty": 2,
      "sisterLimit": 450,
      "microLimit": 700,
      "microRate": 2,
      "microTerm": 7
    },
    "growthTitleTiers": {
      "charm": [
        [
          0,
          "路人甲",
          "mirror"
        ],
        [
          8,
          "小有姿色",
          "spark"
        ],
        [
          14,
          "永远十八",
          "spark"
        ],
        [
          21,
          "合照C位",
          "diamond"
        ],
        [
          28,
          "街区顶美",
          "diamond"
        ],
        [
          40,
          "人间绝色",
          "crown"
        ],
        [
          55,
          "祸国殃民",
          "crown"
        ],
        [
          70,
          "美神降临",
          "crown"
        ]
      ],
      "power": [
        [
          0,
          "一碰就散",
          "bandage"
        ],
        [
          6,
          "能扯两下",
          "bolt"
        ],
        [
          9,
          "不好惹",
          "bolt"
        ],
        [
          12,
          "头花战神",
          "shield"
        ],
        [
          18,
          "街区拳王",
          "shield"
        ],
        [
          26,
          "淡村战神",
          "shield"
        ],
        [
          36,
          "人形核武器",
          "shield"
        ],
        [
          50,
          "一拳超人",
          "shield"
        ]
      ],
      "fame": [
        [
          0,
          "籍籍无名",
          "quiet"
        ],
        [
          5,
          "初出茅庐",
          "megaphone"
        ],
        [
          12,
          "街口熟脸",
          "megaphone"
        ],
        [
          18,
          "街区红人",
          "star"
        ],
        [
          26,
          "小有名气",
          "star"
        ],
        [
          40,
          "远近闻名",
          "starburst"
        ],
        [
          60,
          "江湖传说",
          "starburst"
        ],
        [
          80,
          "全城顶流",
          "starburst"
        ],
        [
          100,
          "时代符号",
          "crown"
        ],
        [
          120,
          "现象级人物",
          "crown"
        ]
      ],
      "tech": [
        [
          0,
          "原厂设置",
          "phone"
        ],
        [
          1,
          "略施科技",
          "scan"
        ],
        [
          3,
          "亲妈不识",
          "scan"
        ],
        [
          5,
          "美颜顶号",
          "chip"
        ],
        [
          7,
          "赛博飞升",
          "chip"
        ],
        [
          10,
          "全身迭代",
          "chip"
        ],
        [
          13,
          "硅基生命",
          "chip"
        ]
      ]
    },
    "workAccess": {
      "active": true,
      "arrivalWait": {
        "foot": 0,
        "hair": 0,
        "ktv": 1,
        "club": 1,
        "biz": 2
      },
      "fame": [
        2,
        6,
        12
      ],
      "karaokeCooldown": 2
    }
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
      "cut": 0.6,
      "base": 25,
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
      "desc": "商K · 每班自费手环 · 空台无班费 · 职级可晋升"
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
      "options": [],
      "huntName": "戴棒球帽的来客",
      "huntClue": "他反复看手机取景框，似乎很在意站的位置。"
    },
    {
      "id": "c1",
      "r": "N",
      "name": "工地张哥",
      "desc": "钱少话不多，蹬就完了",
      "value": 115,
      "silhouette": "helmet",
      "options": [],
      "huntName": "戴安全帽的大哥",
      "huntClue": "袖口沾着一点灰，电话里还在说工地上的事。"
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
      ],
      "huntName": "看优惠券的大哥",
      "huntClue": "手机页面一直停在团购和优惠券之间。"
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
          "result": "「我不是看不起你啊，我先把这话说前头。我绝对没有看不起你的意思。我是心疼。心疼和看不起是两码事，你别一听就急。你说你年纪轻轻的，干点啥不好？你哪怕去超市收银呢，去饭店端盘子呢，去学个美甲、学个烘焙、学个护理，哪个不能干？工资低点怕啥？稳定啊。稳定压倒一切，懂不懂？你们年轻人就是心浮气躁，总想一步登天。哪有那么多一步登天？都是一步一个脚印走出来的。我当年下岗的时候，兜里就剩几十块钱，上有老下有小，我不也熬过来了？人这一辈子，谁没个难处？难处不可怕，走错路才可怕。路走错了，你越努力越麻烦。你今天觉得来钱快，明天呢？后天呢？十年后呢？你想过没有？你父母要是知道了，心里什么滋味？你亲戚逢年过节问你干什么工作，你怎么说？你总不能一辈子躲着吧？人活一张脸，树活一张皮。名声这个东西，平时看不见，真到用的时候就值钱了。你现在觉得无所谓，等你以后想正经找个对象、想成个家、想让孩子上个好学校，你就知道厉害了。我不是吓唬你，我是给你打预防针。还有啊，你别老看那些短视频。整天这个独立那个自由的，把你们年轻人脑子都看坏了。自由是啥？自由不是想干啥就干啥，自由是能管住自己。你别不爱听，我说话直。我说话直是因为我把你当自己人。外人谁跟你说这些？外人只会捧着你，说你好听的，然后看你笑话。我不一样，我图啥？我啥也不图。我跟你非亲非故，我坐这儿跟你费唾沫星子，我图啥？我就是看你跟我侄女差不多大，我心里过不去。」\n这小费来得太不容易了。",
          "mode": "normal",
          "tip": 35,
          "energy": -5,
          "mind": -18
        }
      ],
      "huntName": "戴眼镜的热心观众",
      "huntClue": "他把手机上的主播榜单放大了好几次，还在谈评论区。"
    },
    {
      "id": "c4",
      "r": "R",
      "name": "格子衫打工人",
      "desc": "他问你们这里有没有绩效考核。",
      "value": 135,
      "silhouette": "glasses",
      "options": [],
      "huntName": "格子衫来客",
      "huntClue": "手机上的工作群消息一直响个不停。"
    },
    {
      "id": "c5",
      "r": "R",
      "name": "本地房东二代",
      "desc": "嘴上说不靠家里，手机铃声是收租到账。",
      "value": 145,
      "silhouette": "student",
      "options": [],
      "huntName": "打扮随意的青年",
      "huntClue": "他在电话里交代家里几套房子的物业费。"
    },
    {
      "id": "c6",
      "r": "R",
      "name": "百合女孩",
      "desc": "她似乎很担心你拒绝她：「如果你不喜欢，我们就纯聊天也可以的。」",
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
      ],
      "huntName": "独自来的女孩",
      "huntClue": "她在街口犹豫了一会儿，但看上去又不是同行。"
    },
    {
      "id": "c7",
      "r": "R",
      "name": "西装小老板",
      "desc": "请叫他某总，店里一共两个员工。",
      "value": 155,
      "silhouette": "suit",
      "options": [],
      "huntName": "提公文包的小老板",
      "huntClue": "他刚挂掉一个关于店铺进货的电话，西装有些皱。"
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
      ],
      "huntName": "穿着朴素的大哥",
      "huntClue": "他在电话里讨论一批煤的价格，脚下的鞋不怎么起眼。"
    },
    {
      "id": "c9",
      "r": "SR",
      "name": "拆迁户·刚到账",
      "desc": "有钱，没别的，造就完了。",
      "value": 230,
      "silhouette": "round",
      "options": [],
      "huntName": "兴高采烈的大哥",
      "huntClue": "他一边走一边看手机银行，念叨拆迁款总算到账了。"
    },
    {
      "id": "c10",
      "r": "SR",
      "name": "小处男",
      "desc": "如果不是找不到，谁愿意就这样交出自己珍贵的第一次呢？",
      "value": 205,
      "silhouette": "glasses",
      "options": [],
      "huntName": "拘谨的眼镜青年",
      "huntClue": "他几次开口又停下，像是还没想好该怎么打招呼。"
    },
    {
      "id": "c11",
      "r": "SR",
      "name": "商场钻石会员",
      "desc": "攒积分的姿势比过年收红包还熟练。",
      "value": 245,
      "silhouette": "suit",
      "options": [],
      "huntName": "拎购物袋的西装来客",
      "huntClue": "他手里有商场的高级会员卡，刚从专柜方向过来。"
    },
    {
      "id": "c12",
      "r": "SSR",
      "name": "神秘富哥团伙",
      "desc": "商K，就是商量K线的地方",
      "value": 650,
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
      ],
      "huntName": "低调的西装男",
      "huntClue": "他等着几名衣着相似的人过来，似乎是一起来的。"
    },
    {
      "id": "c13",
      "r": "SSR",
      "name": "东方魅力·至尊大客户",
      "desc": "最高级的神龙套黑桃A在他面前摆了一排，漫天礼花中他是最闪耀的焦点。",
      "value": 650,
      "silhouette": "suit",
      "options": [],
      "huntName": "被人认出来的来客",
      "huntClue": "附近有员工主动向他打招呼，他很熟悉高端门店的名字。"
    },
    {
      "id": "c14",
      "r": "SR",
      "name": "喜欢角色扮演的青年",
      "desc": "扭捏了半天，他拿出一套非常资产阶级的衣服给你换上，还问你有没有读过《钢铁是怎样练成的》。",
      "value": 480,
      "silhouette": "glasses",
      "options": [],
      "huntName": "背小包的眼镜青年",
      "huntClue": "他在手机里翻看人物设定图，十分局促。"
    },
    {
      "id": "c15",
      "r": "SSR",
      "name": "全场买单的姐",
      "desc": "「告诉我，你嘴上功夫真的那么了得吗。」",
      "value": 700,
      "silhouette": "woman",
      "options": [],
      "huntName": "打扮利落的姐姐",
      "huntClue": "她刚才帮同伴结了账，正在挥手叫大家一起过去。"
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
      ],
      "huntName": "打扮干净的青年",
      "huntClue": "他在群里回复学校的消息，看上去人畜无害。"
    },
    {
      "id": "cos",
      "r": "SR",
      "name": "资深角色厨",
      "desc": "他穿着一件上面布满了黑白动漫女头像的T恤，有点令人望而生畏。",
      "value": 160,
      "silhouette": "glasses",
      "options": [
        {
          "id": "cos",
          "title": "COS委托",
          "desc": "他希望你能打扮成他喜欢的角色形象，最好还能让他叫妈妈。",
          "result": "你对这个角色彻底祛魅了。",
          "mode": "normal",
          "tip": 110,
          "energy": -15,
          "mind": -14
        }
      ],
      "huntName": "戴眼镜的动漫爱好者",
      "huntClue": "他的包上挂了好几个角色挂件，正在看展会信息。"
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
          "desc": "顶帅，喜欢就接。",
          "result": "你宣布今天做慈善。健身房倒是不用去了，就是怕明天起不来。",
          "mode": "free",
          "tip": 0,
          "energy": -8,
          "mind": 30
        }
      ],
      "huntName": "穿运动衣的来客",
      "huntClue": "肩背很宽，手里拎着健身包。"
    },
    {
      "id": "client_mx92tta7",
      "r": "R",
      "name": "缺乏睡眠的青年",
      "desc": "「我不会动你，可以陪着我，给我唱摇篮曲，让我好好睡一觉吗？」",
      "value": 90,
      "silhouette": "glasses",
      "options": [],
      "huntName": "倦容明显的来客",
      "huntClue": "他揉了好几次眼睛，看起来没休息好。"
    },
    {
      "id": "client_mxa08x2x",
      "r": "R",
      "name": "暗访记者",
      "desc": "他是来暗访的，但是拍完素材问完价格后还不肯走。",
      "value": 75,
      "silhouette": "suit",
      "options": [],
      "huntName": "格外留意四周的来客",
      "huntClue": "他不时停下来记几句话，对周围的营业规则尤其好奇。"
    },
    {
      "id": "client_mxa0acsa",
      "r": "R",
      "name": "社会青年",
      "desc": "他问你他的红色头发像不像韩信。",
      "value": 75,
      "silhouette": "suit",
      "options": [],
      "huntName": "红色头发的青年",
      "huntClue": "一身皮衣，一身烟味。"
    },
    {
      "id": "client_mxa0e49a",
      "r": "SR",
      "name": "体制内",
      "desc": "「发票怎么开？」",
      "value": 120,
      "silhouette": "suit",
      "options": [],
      "huntName": "衣着整齐的来客",
      "huntClue": "他反复看时间，提起单位时总是含糊带过。"
    },
    {
      "id": "client_mxa0f07c",
      "r": "R",
      "name": "离异男",
      "desc": "他说世上没有好女人了。",
      "value": 75,
      "silhouette": "round",
      "options": [],
      "huntName": "有些心事的大哥",
      "huntClue": "他刚结束一通关于旧家物品和搬家的电话。"
    },
    {
      "id": "client_mxa0iqfm",
      "r": "R",
      "name": "附近学校屡屡落榜的备考生",
      "desc": "似乎积蓄了很多压力需要释放。",
      "value": 75,
      "silhouette": "student",
      "options": [],
      "huntName": "背着双肩包的来客",
      "huntClue": "面容倦怠，有着深深的黑眼圈。"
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
          "result": "你用流利的英语，严词拒绝了对方！",
          "mode": "reject",
          "tip": 0,
          "energy": 0,
          "mind": 20
        },
        {
          "id": "service_mxa0whya",
          "title": "免费服务",
          "desc": "Yes, and?",
          "result": "Why do you care so much whose **** I ride???",
          "mode": "free",
          "tip": 0,
          "energy": -20,
          "mind": 30
        }
      ],
      "huntName": "说着另一种语言的来客",
      "huntClue": "他看了看手机上的翻译页面，再向附近的人询问。"
    },
    {
      "id": "client_mxa0o6wa",
      "r": "R",
      "name": "成年了的妈宝男",
      "desc": "凡事先问问妈妈该怎么做",
      "value": 75,
      "silhouette": "student",
      "options": [
        {
          "id": "service_mxa14bf2",
          "title": "叫他滚",
          "desc": "不接待还在吃奶的孩子。",
          "result": "对方把妈妈叫过来了，你们大吵一架，对方妈妈说要把你们店扬了。",
          "mode": "reject",
          "tip": 0,
          "energy": 0,
          "mind": 10
        },
        {
          "id": "service_mxa15q13",
          "title": "把他妈妈也叫过来",
          "desc": "电话里说不清楚不如现场指导",
          "result": "结束了，你好像不是他最感兴趣的那个，不过也无所谓吧？",
          "mode": "normal",
          "tip": 50,
          "energy": -15,
          "mind": 0
        }
      ],
      "huntName": "正在打电话的来客",
      "huntClue": "他遇到事情先打电话问家人，暂时没有自己拿主意。"
    },
    {
      "id": "client_mxa0s2un",
      "r": "R",
      "name": "民间科学家",
      "desc": "他说他发明了永动机（指自己）",
      "value": 75,
      "silhouette": "suit",
      "options": [],
      "huntName": "拿着笔记本的来客",
      "huntClue": "他在本子上画示意图，还在向旁人解释自己的研究。"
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
      "clue": "大哥说：「当年这首歌放到高潮却被人切断，我在原地愣了好久。当年的我已苍老，如今的我正风华正茂。」",
      "songs": [
        "《波西米亚狂想曲》",
        "《稻香》",
        "《跳楼机》"
      ],
      "right": 0,
      "win": "客人搂着你大喊「妈妈——」，唱完后哭了出来。",
      "lose": "客人不太满意：「果然神总是孤独的，连你也不能理解我。」"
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
            "text": "小婷掏出小镜子补了点唇蜜，淡淡一笑：「只要比较豁出去、比较敢一点就好惹。」",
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
            "text": "她远远冲你矜持地颔首，顺手补了点唇蜜。从大沙田到淡村路尾，这地界看着全是她的主场！",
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
      "body": "今晚又在路灯下撞见小婷。路过几个老姐妹压低声音嘀咕：「天啦噜，真是淡村路尾保护神显灵了！」\n她自顾自理了理衣角，神色依旧人淡如菊。",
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
            "text": "你双手合十：「仙子，同行天天扯头花怎么办呀？」\n小婷眼皮都没抬：「花无百日红，仙与鸡不同。不努力的，难逃一吸惹。」\n听完你居然真通透了！",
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
            "text": "小婷轻轻拢了拢头发，一脸不以为意：「没有啦，只是天生就是高级脸，靴靴。」\n这话听着离谱，可不知怎么，你腰杆都跟着挺直了。",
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
      "venueIntro": true,
      "careerIntro": "biz"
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
          "outcome": "custom",
          "result": {
            "text": "你进行了三分钟有关公共资源的演讲。红姐问你是不是大学生。",
            "e": {
              "fame": 1,
              "energy": -12
            },
            "hong": -1
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "power",
                  "op": "gte",
                  "value": 6
                }
              ],
              "result": {
                "text": "红姐收回了她的豹纹袖子。你成功实现职场平权。",
                "e": {
                  "fame": 3,
                  "energy": -12
                },
                "hong": -1
              }
            }
          ],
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
      "originalCondition": "主动求职：所在街区、开放日、到达间隔、名声、门店营业及额外条件；已获邀约的旧存档保留。",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 每班底薪 ¥48 · 抽成 25%",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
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
          "outcome": "custom",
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
          "outcome": "custom",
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
      "cooldown": 4,
      "recruitPreview": true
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
      "originalCondition": "主动求职：所在街区、开放日、到达间隔、名声、门店营业及额外条件；已获邀约的旧存档保留。",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 每班底薪 ¥25 · 抽成 60%",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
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
          "outcome": "custom",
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
          "outcome": "custom",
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
      "cooldown": 4,
      "recruitPreview": true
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
      "originalCondition": "主动求职：所在街区、开放日、到达间隔、名声、门店营业及额外条件；已获邀约的旧存档保留。",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 每班底薪 ¥82 · 抽成 30%",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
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
          "outcome": "custom",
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
          "outcome": "custom",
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
      "cooldown": 4,
      "recruitPreview": true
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
      "originalCondition": "主动求职：所在街区、开放日、到达间隔、名声、门店营业及额外条件；已获邀约的旧存档保留。",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 每班底薪 ¥135 · 抽成 38%",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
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
          "outcome": "custom",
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
          "outcome": "custom",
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
      "cooldown": 4,
      "recruitPreview": true
    },
    {
      "id": "offer_biz",
      "title": "收到拉拢：万o商务KTV",
      "body": "万o商务KTV的领班给你看了一张手环。\n「新人红环。每天来上班要自己付入场费，有接待才有班费，白板也不退。」\n你第一次见到一份还没发工资就已经产生支出的工作。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "legacy",
      "conditions": [],
      "system": "recruit",
      "originalCondition": "主动求职：所在街区、开放日、到达间隔、名声、门店营业及额外条件；已获邀约的旧存档保留。",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "入职！从此有组织有纪律",
          "hint": "明晚起入职 · 手环费另计 · 有接待才结算班费",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你进了工作群。领班给你拍了张红手环的照片，提醒你先看当天的费用。",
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
          "outcome": "custom",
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
          "outcome": "custom",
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
      "cooldown": 4,
      "recruitPreview": true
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
          "outcome": "custom",
          "result": {
            "text": "你的嘴是王者，你的体力是青铜。姐妹们扶你坐到了塑料凳上。",
            "e": {
              "energy": -28,
              "fame": -1
            }
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "power",
                  "op": "gte",
                  "value": 8
                }
              ],
              "result": {
                "text": "一场短暂的卡通混战后，路灯下面多了两个空位。",
                "e": {
                  "fame": 4,
                  "energy": -16
                },
                "hong": -1,
                "li": -1
              }
            }
          ],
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
      "body": "天气预报说小雨，结果雨大到共享单车开始自由漂流。",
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
            "text": "静脉曲张让你的腿阵阵发痒！",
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
      "body": "路灯下面来了一个穿紧身衬衫的男人。\n你试探地问：「要按摩吗？」\n聊了一会儿才知道他叫阿杰，他说：「妈呀姐妹，素同行惹！」",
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
          "title": "交流喜好",
          "hint": "名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你俩喜欢的类型正好相反，不过没关系，这样不会抢客人。",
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
            "text": "聊了两句才知道，他上岸是因为处上对象了！你嘴上埋怨他藏得够深，心里替他高兴——看他发来的合照，是真的挺幸福。",
            "e": {
              "fame": 2,
              "mind": 10
            },
            "bro": 2
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "约他吃顿饭",
          "hint": "−¥35 · 体力 +10 · 名声 +2 · 阿杰关系提升",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他来火锅店居然把对象也带来了！你举起杯子冲对面笑：「丑话说前头啊，我可是阿杰娘家人，你要是对他不好，我可不答应！」\n一桌人都笑出了声。",
            "e": {
              "cash": -35,
              "energy": 10,
              "fame": 2,
              "mind": 10
            },
            "bro": 2
          },
          "branches": [],
          "originalAvailability": "s=>s.cash>=35"
        }
      ],
      "schedule": "story",
      "maxWait": 4,
      "cooldown": 4
    },
    {
      "id": "hongmeal",
      "title": "红姐今天不扯头花",
      "body": "红姐拎着两份猪脚饭，问你有没有空。\n「在这条街上，我们这些人得互相关照。」",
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
          "hint": "名声 +1 · 关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她沉默了片刻，说：「出去见世面也好，别忘了吃饭。」",
            "e": {
              "fame": 1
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
          "hint": "名声 +2 · 体力 +10",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "会长、会员、会计全部由红姐兼任。",
            "e": {
              "fame": 2,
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
      "body": "你直播时顺手把淡村路尾的路牌拍进去了。\n弹幕似乎认出了这是哪里，纷纷刷起了歌词。据说这是这条街的守护神仙子的出道曲。",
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
          "title": "跟着唱两句",
          "hint": "名声 +5 · 触发走红线 · 网络人气 +4",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你跟着翻唱了仙子的出道曲，弹幕瞬间刷屏，没过十分钟，直播间里挤满了同行。",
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
          "outcome": "custom",
          "result": {
            "text": "网友说你最大的科技就是灯光。",
            "e": {
              "fame": 2,
              "online": 2,
              "energy": -7
            },
            "flags": []
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "tech",
                  "op": "gte",
                  "value": 2
                }
              ],
              "result": {
                "text": "你的脸在美颜滤镜里触发了套娃效果。",
                "e": {
                  "fame": 6,
                  "online": 4,
                  "energy": -7
                },
                "flags": [
                  "viral"
                ]
              }
            }
          ],
          "originalRule": "s=>res(s.tech>=2?'你的脸在美颜滤镜里触发了套娃效果。':'网友说你最大的科技就是灯光。',{fame:s.tech>=2?6:2,energy:-7},{flags:s.tech>=2?['viral']:[]})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "紧急避险下播",
          "hint": "体力 +5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你一把捂住镜头下了播，生怕熟人认出这条街。",
            "e": {
              "energy": 5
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
          "title": "存好截图，问清楚哪天发",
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
          "title": "不发钱就不上班，今晚歇了",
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
          "title": "算清账，老娘不干了！",
          "hint": "本班工资暂缓 · 次日恢复个体户",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "领班在群里艾特你：「咱们都是一家人，别闹太难看。」你秒回：「亲兄弟还明算账呢，结清我就走！」",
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
          "title": "从容接待",
          "hint": "本班必出 SSR 客卡 · 名声 +2 · 体力 −8",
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
          "hint": "本班必出 SR 客卡 · 名声 +3",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "姐妹们第一次体验到共同富裕的短暂瞬间。",
            "e": {
              "fame": 3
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
          "hint": "名声 +2 · 体力 −9",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "领班说你学习能力很强，并安排你明天写会议纪要。",
            "e": {
              "fame": 2,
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
          "hint": "魅力 ≥ 9：名声 +3；否则 +1 · 体力 −6",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你获得了精神鼓励。",
            "e": {
              "fame": 1,
              "energy": -6
            }
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "charm",
                  "op": "gte",
                  "value": 9
                }
              ],
              "result": {
                "text": "你拿到了奖状，奖状相框需要自己购买。",
                "e": {
                  "fame": 3,
                  "energy": -6
                }
              }
            }
          ],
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
      "body": "你进不了小区大门了，门禁连响三声「未能识别」。\n你站在闸机前，彻底愣住了。",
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
          "hint": "名声 +1 · 触发后续",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "老板沉默两秒：「这是我们的典型成功案例。」",
            "e": {
              "fame": 1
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
          "hint": "名声 +3 · 体力 −8 · 触发走红线",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "视频标题《变美需谨慎：我的医美之路》。",
            "e": {
              "fame": 3,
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
      "body": "老板尖叫说「宝宝你在咱们家做的效果真的太好了，简直就是活招牌呀！」她想给你拍一个术前术后对比。",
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
          "hint": "+¥200 · 名声 +3",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你成了广告代言人。现在所有人都知道你的脸是医美堆出来的了。",
            "e": {
              "cash": 200,
              "fame": 3
            },
            "flags": [
              "clinic_ad"
            ]
          },
          "branches": [],
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 2,
          "title": "不当模板，做自己",
          "hint": "名声 +1 · 体力 +10",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "老板立刻把「做自己」三个字放到下一版广告上。",
            "e": {
              "fame": 1,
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
      "body": "老板说有免费的检测服务，这一检测不要紧，原来你颧骨外扩，反颌，太阳穴凹陷，鼻基底凹陷，鼻头肥大，嘴凸，双下巴，面部不对称，上睑下垂。\n「我们今天刚好有一项特别适合宝宝的套餐呀，也是很难得刚好请到了大医院的医生来做的，宝宝做完后我们还送你一套护理真的很划算呢」",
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
          "title": "该花就得花",
          "hint": "−¥168 · 魅力 +6 · 科技 +2 · 体力 −10",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "医生把削下来的骨头给你看了，你淡淡地想，这就是美丽的代价。",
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
          "hint": "不消费",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "尽管你颧骨外扩，反颌，太阳穴凹陷，鼻基底凹陷，鼻头肥大，嘴凸，双下巴，面部不对称，上睑下垂，你还是相信自己很美。",
            "e": {
              "fame": 0,
              "mind": 4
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
          "outcome": "custom",
          "result": {
            "text": "他给你看了一眼余额，然后把手机锁屏。",
            "e": {
              "cash": 10,
              "fame": 1
            }
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "flag:lottery_kind",
                  "op": "eq",
                  "value": true
                }
              ],
              "result": {
                "text": "「当初你是唯一信我的人。」他请全街喝奶茶，并给你一个感谢红包。",
                "e": {
                  "cash": 300,
                  "fame": 2
                },
                "flags": [
                  "lottery_reward"
                ]
              }
            }
          ],
          "originalRule": "s=>has(s,'lottery_kind')?res('「当初你是唯一信我的人。」他请全街喝奶茶，并给你一个感谢红包。',{cash:300,fame:3},{flags:['lottery_reward']}):res('他给你看了一眼余额，然后把手机锁屏。',{cash:10,fame:1})",
          "originalAvailability": "()=>true"
        },
        {
          "legacyIndex": 1,
          "title": "提醒他先存一点钱",
          "hint": "名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他沉思之后把自己的别墅规划缩小成了一套房。",
            "e": {
              "fame": 1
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
      "enabled": false,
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
          "originalAvailability": "s=>s.cash>=90",
          "hostSpend": true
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
          "originalAvailability": "s=>s.cash>=260",
          "hostSpend": true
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
          "title": "姐没空来",
          "hint": "名声 +1 · 体力 +5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "对方秒回：「没关系的姐，姐可以先包一套大三元存在我们这里，下次姐有空来喝，我们送馄饨呀！」",
            "e": {
              "fame": 1,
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
          "hint": "名声 +2 · 红姐关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐看了一眼价格：「什么样都能当牛郎啊，门槛是不是有点低。」",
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
            "text": "姐姐说：「你倒是比那些讲格局的实在。」",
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
          "hint": "本班 SR · 名声 +3",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "大家一致决定以后再也不根据鞋子的价格判断一个人的钱包。",
            "e": {
              "fame": 3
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
      "cooldown": 4,
      "careerIntro": "ktv"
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
          "hint": "名声 +2 · 体力 −5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你用十分钟让客户和自己新的发际线达成和解。",
            "e": {
              "fame": 2,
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
            "text": "老板说：「这是一款有态度的发型。」你原话转述给了客户。",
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
      "cooldown": 4,
      "careerIntro": "hair"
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
          "hint": "名声 +2 · 体力 −10",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拿到了优秀员工贴纸一张，贴纸成本两毛。",
            "e": {
              "fame": 2,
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
      "cooldown": 4,
      "careerIntro": "foot"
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
      "body": "望着街上来往的车辆，你忽然很想往里走一步，这样明天就不用上班了。\n不行，真到极限了。",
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
          "hint": "−¥25 · 精神 +40 · 体力 +10 · 红姐关系改善 · 休班",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐二话不说拉你去吃热饭，谁也没提上班的事。「吃饱了再说！」",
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
      "title": "一张欠条的开始",
      "body": "银行卡终于给你发来了一个不需要猜的数字。\n你问红姐最近是不是也手头紧。她说：「大姐，你知道我不借钱的」\n",
      "enabled": false,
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
          "title": "先去上班，收工再想办法",
          "hint": "正常结算本班",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐提醒你，借来的钱也要记账。你把计算器放回口袋。",
            "e": {
              "mind": 3
            }
          },
          "branches": []
        },
        {
          "title": "今晚实在撑不住了",
          "hint": "休班，无夜班收入",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你睡了一觉，醒来还是得面对账单。",
            "e": {
              "energy": 25,
              "mind": 6
            },
            "skip": true,
            "skipReason": "休班理账。"
          },
          "branches": []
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
      "enabled": false,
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
          "hint": "+¥5 · 体力 +12",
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
          "hint": "名声 +1 · 红姐关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐回复：「连我卖假睫毛的都没这么敢吹。」",
            "e": {
              "fame": 1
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
              "fame": 1,
              "mind": 6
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
          "hint": "名声 +2 · 体力 −5",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "评论区人人都在分享自己的押金故事。",
            "e": {
              "fame": 2,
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
          "hint": "名声 +2 · 体力 −8",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你用了二十分钟总结问题，红姐用三秒钟总结了你。",
            "e": {
              "fame": 2,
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
      "body": "街边停下一辆车，窗户缓缓降下。你以为是来问路的，结果对方露出一嘴金牙。\n红姐在远处露出了看见拆迁公告的表情。",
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
          "outcome": "custom",
          "result": {
            "text": "对方觉得你说话很实在，夸你有专业素养。",
            "e": {
              "fame": 2
            },
            "force": "SR"
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "fame",
                  "op": "gte",
                  "value": 12
                }
              ],
              "result": {
                "text": "「慕名而来，果然不虚此行。」对方说。\n你没想到你在这一行也是有口碑了。",
                "e": {
                  "fame": 2
                },
                "force": "SSR"
              }
            }
          ],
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
            "text": "小支轻声细语地夸你：「你今天这身真衬肤色！」在这地方碰上这么客气的同事，还挺少见的。",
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
      "venueIntro": true,
      "careerIntro": "club"
    },
    {
      "id": "xz_offer",
      "title": "小支：有个私活",
      "body": "散场前，小支把你落在休息室的外套递过来，低声问：「今晚外面有个私活，报酬不错，去不去？」说完又笑着补了句：「不想去就算了，看你今天脸色也不太好。」",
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
          "hint": "接受额外工作邀约 · 收益与风险未知",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「行啊，反正闲着也是闲着。」你套上外套跟她出了门。",
            "e": {},
            "flags": [
              "xz_accepted"
            ],
            "randomNext": {
              "xz_private_ok": 75,
              "xz_trap": 25
            }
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
            "text": "小支点点头，一点也没劝：「那早点回去歇着吧，晚安。」",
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
      "title": "小支的另一面",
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
          "hint": "战力 ≥18：成功脱身；否则进入失踪结局",
          "hintExample": "战力 ≥24：成功脱身；否则进入失踪结局",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没能逃出去。\n次日，工作群里有人问你是不是辞职了。\n你的头像再也没有亮起来。这条街上失踪的人太多了，你也只是其中一个。",
            "e": {
              "mind": -20
            },
            "skip": true,
            "skipReason": "本班未能结算。",
            "end": "missing"
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "power",
                  "op": "gte",
                  "value": 18
                }
              ],
              "result": {
                "text": "你惊恐地一把把小支推翻，趁着她还没站起来，你猛地关上门，脱掉高跟鞋没了命地发足狂奔，终于逃出生天。",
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
              }
            }
          ],
          "originalRule": "s=>s.power>=16?res('你打倒了小支，逃到安全的地方并报警。直到回家，你才想起她第一次见你时夸过你的衣服。',{energy:-35,mind:-30,fame:4},{skip:true,skipReason:'离开危险现场，今晚休班。',flags:['xz_survived']}):res('你没能逃出去。次日，工作群里有人问你是不是辞职了。你的头像再也没有亮起来。',{mind:-20},{skip:true,skipReason:'本班未能结算。',end:'missing'})",
          "originalAvailability": "()=>true"
        },
        {
          "title": "你找错人了",
          "hint": "战力 ≥36 · 有胜算 · 仍会消耗体力",
          "availability": "custom",
          "conditions": [
            {
              "field": "power",
              "op": "gte",
              "value": 36
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "你使出抢头花时的技术猛击小支，将小支打倒在地。\n这时，房间黑暗深处传来一声男人的吼声，一个黑影蹿了出来。\n你闪身躲过，一脚高跟鞋踹在对方裆部，对方当即捂着裆跪下了。\n「虽然不知道你们打算干嘛，但你们肯定是找错对手了。」\n你用从绳艺中学到的技术，将二人绑了个严严实实。接着用小支的手机拨通了报警电话，将手机丢在他们身边，扬长而去。",
            "e": {
              "energy": -20,
              "mind": -8,
              "fame": 10
            },
            "skip": true,
            "skipReason": "警方处理事件，今晚休班。",
            "flags": [
              "xz_survived",
              "xz_reported"
            ]
          },
          "branches": [],
          "hiddenWhenLocked": true,
          "id": "xz_counter"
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
          "hint": "解锁传闻",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "记者把案情一字一句念给你听——那个平时递纸巾、请吃宵夜、看上去弱不禁风的小支，身上居然背着好几条人命！\n录到一半，你手脚冰凉，眼泪止不住地往下掉。",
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
      "body": "来了个穿得很普通的男人，手机倒是从来没停止振动。\n有人说他做灰产，问具体干什么，领班只回了句：「别问我，我也不知道。」\n他给自己起了个外号，灰灰男。\n（他似乎格外看重外形。魅力达到55，或许会有意想不到的机会。点击魅力称号可查看具体数值。）",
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
      "body": "灰灰男今天难得穿了身正经西装。他掏出个绒布盒子推到你面前，里面躺着一枚戒指。\n「不想再过以前那种不着调的日子了，我想跟你认真过。」他看着你，「今天这个不算正式的，等你跟了我，咱去国外办场大的，好不好？」",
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
          "value": 10
        },
        {
          "field": "daysSince:gray_meet",
          "op": "gte",
          "value": 5
        },
        {
          "field": "grayAccountReady",
          "op": "eq",
          "value": 1
        },
        {
          "field": "actionCount:gray_date",
          "op": "gte",
          "value": 4
        },
        {
          "field": "seen:gray_absence",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:gray_absence",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "special",
      "originalCondition": "s=>highJob(s)&&has(s,'gray_met')&&!has(s,'gray_declined')&&s.gray>=6&&s.day>=s.grayMet+2",
      "choices": [
        {
          "legacyIndex": 0,
          "title": "答应结婚，结束夜班生涯",
          "hint": "达成婚姻结局 · 礼金 ¥8,888",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你同意了，也收到了结婚礼金。尽管没能登记，但是据他所说，你们俩的灵魂连接早已超越一纸证书。",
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
                  "value": 55
                }
              ],
              "result": {
                "text": "他盯着你看了两秒，啪一声把戒指盒合上了。\n「其实我想问很久了——你这么有本事，有没有想过换个地方施展？我正好要出国。」",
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
            "text": "你没有接受。灰灰男把戒指摔到了地上，有那么一瞬间你怀疑他想打你，但是他还是停手了。\n戒指躺在地上，你们俩都没有去捡。",
            "e": {
              "fame": 2,
              "mind": 0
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
            "text": "你对镜子里的自己说：「公主，下班。」",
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
            "text": "今晚不拼了，提前收工回屋躺着。",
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
            "text": "今晚彻底休班，手机一关，爱谁上谁上！",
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
      "body": "你刚下播，路边有个男人走过来叫住你。\n「是我，人生如茶。」\n你愣了一下，才把屏幕里那个金色昵称和眼前的人对上号。他说自己是专程过来见你的。",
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
            "text": "他在网上讲话像霸总，真坐进馆子里，点个青菜都要先问你吃不吃蒜。吃完饭，你们顺手加了微信。",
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
            "text": "他愣了一下：「你这样的还是第一次见。」说完转身走了。第二天开播，他照常进了直播间。",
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
      "body": "那阵子过后，人生如茶又约你出来。\n「我已经和家里摊牌了。我试过不见你，做不到，实在忘不了你。身边的朋友都说，也许这一次我是真动了感情。」\n「别上班了，直播也别播了，我养你，你要什么我都给你。」\n「家里的事宽限我几天，但我一天都等不下去了，我今天就想娶你。」",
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
          "value": 10
        },
        {
          "field": "online",
          "op": "gte",
          "value": 30
        },
        {
          "field": "day",
          "op": "gte",
          "value": 20
        },
        {
          "field": "daysSince:fan_meet",
          "op": "gte",
          "value": 6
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
        },
        {
          "field": "actionCount:fan_date",
          "op": "gte",
          "value": 5
        },
        {
          "field": "flag:fan_reconnect_first",
          "op": "eq",
          "value": true
        },
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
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
            "text": "你关掉直播间，置顶公告换成了「主播暂时不播了」。他转来一笔生活费。他家里肯定不会祝福，但日子终归是自己过的，如人饮水，冷暖自知。",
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
            "text": "你说你还想过自己的日子。他沉默了一会儿，问：「如果没有家里那档子事，你还会拒绝我吗？」\n「大哥，哪有那么多如果。」你说，「我只是不喜欢被人瞒着耍。」",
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
      "body": "刚拐出街口，斜刺里蹿出个人，一把拽住了你的包带！\n你死死抓着不放——今晚还没开张呢，包里可装着你全部家当！",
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
          "title": "死死拽住，跟他拼了！",
          "hint": "战力 ≥ 9：保住财物；不足：受伤、休班",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "拉扯间肩带崩断了，对方抓了把现金扭头就跑。红姐跑过来扶你：「人没事吧？别站了，姐送你回去！」",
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
                "text": "你一脚踹在他小腿上，顺势喊了声「抢劫啦！」对方疼得松了手，扭头窜进了巷子。你打开包清点了一遍，一分没少！",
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
          "title": "松手保命，今晚不干了",
          "hint": "损失 ¥35 · 体力 +8 · 休班",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没敢硬抢，退开两步喊人，包里还是被顺走了点零钱。红姐拉着你往大路走：「命比钱贵，今晚收工！」",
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
      "body": "街口来了个满身酒气的男的，伸手横在墙上堵着你不让走：「急啥啊，陪哥聊两句！」\n平时总嫌红姐的防身课费体力，这会儿你倒真想起她来了。",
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
          "title": "推开他，硬闯出去！",
          "hint": "战力 ≥ 7：安全脱身；不足：受伤、休班",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你挣了好几下才从他胳膊底下钻出来，一路小跑回巷子口，手抖得连手机都拿不稳。今晚是没法干了。",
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
                "text": "你照着红姐教的招，反手一拧他手腕顺势顶开，几步跨到大马路亮堂处。红姐听完直乐：「行啊，防身课没白上！」",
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
          "title": "喊红姐过来救场",
          "hint": "休班 · 体力 +12",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐拎着保温杯冲过来把人骂跑了，一把拉住你胳膊：「晦气！走，今晚不干了，吃碗热粉去！」",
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
      "body": "这个戴眼镜的研究生一看就是老学霸，似乎不太懂怎么和女生打交道。\n他一上来就聊自己正在看的书。你问他干嘛不回学校找同学聊，他说：「他们都不懂。」",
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
          "title": "简单聊聊",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「天呐，我都毕业几年了，怎么上班还得听人讲书？」他愣了一下，似乎挺惊讶你读过书。",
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
        },
        {
          "title": "礼貌聊两句，不再联系",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你祝他学业顺利，也没有交换联系方式。",
            "e": {
              "mind": 2
            },
            "flags": [
              "yu_declined"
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
      "body": "小宇又来找你。他说自己总也忘不了你。\n「你以前说过，不知道以后想干什么。那我们能不能先去别的地方住一阵子？」",
      "enabled": true,
      "repeat": false,
      "priority": 90,
      "chance": 50,
      "weight": 10,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:yu_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:yu_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_survived",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_left",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_friends_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:yu_friends",
          "op": "gte",
          "value": 1
        },
        {
          "field": "relation:npc_mx7j3h5s",
          "op": "gte",
          "value": 6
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
            "text": "「去哪儿啊？」他没明说，只拉着你的手往外走。你还是跟着离开了门店。",
            "e": {},
            "nextEvent": "event_mx7kn3g2",
            "flags": [
              "yu_left"
            ]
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
            "text": "「我还没疯到跟人说走就走。」你抽出手。他盯着你看了两秒，没再劝。",
            "e": {
              "mind": -4
            },
            "flags": [
              "yu_declined"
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
      "id": "event_mx7kn3g2",
      "title": "答应了小宇",
      "body": "你和小宇回去了，在他租来的公寓，你们过起了花天酒地的日子。\n但是小宇似乎仍然不开心，有什么秘密在他心头困扰着他，但是你也没有在意。只要他好好的就好。\n一天，他说要庆祝生日，他递给你一杯酒。",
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
          "title": "发现酒里异常",
          "hint": "考验精神",
          "availability": "custom",
          "conditions": [
            {
              "field": "mind",
              "op": "gte",
              "value": 40
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "「这酒怎么是这个颜色？」你把杯子重重顿在桌上，盯着他问，「你在里面放了什么？！」\n他僵在原地，手开始抖。你步步紧逼，没给他半点喘息的机会，这个曾经的高材生突然蹲在地上嚎啕大哭起来——他坦白自己背了人命，原本想拉你一起走，被你骂醒了才说自己太自私。\n你抖着手报了警，亲眼看着他被带走。警察走后，你坐在地上发了很久的呆。",
            "e": {
              "mind": -20
            },
            "skip": true,
            "job": "solo",
            "flags": [
              "yu_survived"
            ],
            "skipReason": "离开危险现场，今晚休班。"
          },
          "branches": [],
          "hiddenWhenLocked": true
        },
        {
          "title": "一饮而尽",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "喝下去后不久，你就出现了头晕想呕的症状，小宇低着头看着你，你的眼皮渐渐沉重。\n「我很喜欢你，相信我，我很快就会来找你的。」\n你意识到酒里被加了东西，但是你已经无力反抗。\n你努力睁开眼睛，你看到的最后一幕，是他在房间里踱步，但他始终没有像他说的那样，喝下毒酒随你而来。",
            "e": {},
            "end": "missing"
          },
          "branches": []
        }
      ],
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4
    },
    {
      "id": "gray_spy_offer",
      "title": "灰灰男：这次不是旅游",
      "body": "灰灰男把手机反扣在桌上，压低声音：「我过几天就出国。这回不是旅游，那边有份很特别的活儿，就你这条件最合适。敢不敢跟我一起走？」",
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
          "hint": "魅力 ≥55",
          "availability": "custom",
          "conditions": [
            {
              "field": "charm",
              "op": "gte",
              "value": 55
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
            "text": "虽说照样没能登记，但他爽快转了结婚礼金。领班问你什么时候回来上班，你把群昵称改成了「已下班」。",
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
            "text": "你把戒指盒推了回去：「拉倒吧，我这日子已经够像连续剧了！」",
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
      "body": "你们正商量下次去哪家店吃饭，桌上的手机亮了。\n锁屏弹出「相亲相爱一家人（3）」的消息，备注「宝贝女儿」发来一句：「爸，妈问你今晚回不回家吃。」\n你们都沉默了。",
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
        },
        {
          "field": "actionCount:fan_date",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "问清楚这段关系到底算什么",
          "hint": "榜一好感 −2 · 继续关系",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他把手机按灭扣在桌上，皱了皱眉：「我和她早没感情了，就为了孩子撑着。这事一时扯不清，你给我点时间，别在这儿闹好不好？」\n那顿饭不欢而散。回到家，你把他之前送的小熊玩偶摔在了墙上。",
            "e": {
              "mind": -12
            },
            "flags": [
              "fan_family_continue"
            ],
            "relations": {
              "fan": -2
            }
          },
          "branches": []
        },
        {
          "title": "结束关系，不再私下见面",
          "hint": "榜一好感 −2 · 结束关系",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拿起包站起来，说以后别再来找你。他伸了下手，又缩了回去。\n回到家，你拉黑了他，顺手清空了聊天记录。",
            "e": {
              "mind": -8
            },
            "flags": [
              "fan_declined"
            ],
            "relations": {
              "fan": -2
            }
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 1,
      "cooldown": 4
    },
    {
      "id": "fan_daughter",
      "title": "榜一大哥：家庭售后",
      "body": "一个二十来岁的姑娘在街口拦住你，把手机怼到你眼前，屏幕上是你的直播间。\n「『人生如茶』是我爸。他给你刷的那些钱，你知道是谁的钱吗？」\n你还没说完，她一把扯住你的头发。周围有人举起了手机。",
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
          "hint": "战力 ≥12：减轻身心损耗，但榜一好感 −6；否则好感 −4、休班",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "工作人员把人拉开。你回到休息室，手还在抖。\n过了一会儿，人生如茶发来几条消息：「她才多大，你就不能让着她点？」「早让你平时低调点，别什么都往网上发，现在闹成这样我回家怎么交代？」「别跟孩子一般见识，我也很难做，你就不能体谅我一下？」\n你回了一句：先把你自己家的事处理明白。",
            "e": {
              "energy": -18,
              "mind": -25
            },
            "flags": [
              "fan_family_resolved"
            ],
            "relations": {
              "fan": -4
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
                "text": "你一把推开她，工作人员及时赶来，扶着你往外走。一边走，你和对方一边对骂。对骂中，你竟感到十分畅快，尽管眼泪仍然控制不住地落了下来。\n没多久，人生如茶发来消息：「你怎么能动手推她？她是我女儿！闹成这样你让我怎么面对家里？这几天先别联系了，你也体谅体谅我。」",
                "e": {
                  "energy": -6,
                  "mind": -12
                },
                "flags": [
                  "fan_family_resolved"
                ],
                "relations": {
                  "fan": -6
                }
              }
            }
          ]
        },
        {
          "title": "离开现场，从此不再见他",
          "hint": "榜一好感 −2 · 结束关系",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你请工作人员陪你挤出人群。一路上的人都在指指点点，你觉得恶心。\n人生如茶连发了七八条五十九秒的语音，底下跟着一句「你听我解释」。你一条都没点开。",
            "e": {
              "mind": -10,
              "energy": -5
            },
            "flags": [
              "fan_declined"
            ],
            "skip": true,
            "skipReason": "先离开现场。",
            "relations": {
              "fan": -2
            }
          },
          "branches": []
        },
        {
          "title": "红姐！",
          "hint": "红姐好感 ≥6 · 姐妹救援 · 榜一好感 −2",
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
            "text": "「干什么呢！撒手！」红姐挤进人群把你护到身后，转头冲举手机的路人骂了句「拍什么拍」，随即喊来工作人员清了场。\n她拉你去巷口吃面。手机亮了一下，人生如茶发来：「听说你叫了外人？家事闹这么大让我怎么出门？」你把手机反扣在桌上，说又欠红姐一个人情。\n「欠什么欠。」她把筷子塞到你手里，「吃饭。」",
            "e": {
              "energy": -4,
              "mind": -5
            },
            "flags": [
              "fan_family_resolved",
              "hong_rescue_fan"
            ],
            "relations": {
              "fan": -2,
              "hong": 2
            },
            "skip": true,
            "skipReason": "姐妹陪你休息，今晚暂停营业。"
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 1,
      "cooldown": 4
    },
    {
      "id": "anon_contact_card",
      "title": "探花博主的后续邀约",
      "body": "以前遇过的那个实习探花博主突然发来微信：「哟，原来你也开播啦？」\n他神神秘秘聊了半天，说外面还有条来钱更快的匿名赛道，不露脸，和现在这号完全分开。你问他自己手里有几个号，他掰着指头数了半天，自己先数乱了。",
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
          "title": "行，听听他怎么说",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他给你甩过来一串分成截图和注册流程：「大号照常播，小号闷声发大财！谁认识谁啊？」",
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
          "title": "拉倒吧，我就播现在这个",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「不弄那些虚头巴脑的，我还是守着我的塑料凳直播吧。」他嘿嘿一笑：「行，回头改主意随时找我！」",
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
      "body": "下播后，后台冒出条私信，对方头像挂着「自媒体合作」，一开口就直奔主题：「姐，只靠这直播间能挣几个钱？有没有兴趣开个不露脸的匿名小号，搞点成人向内容？」\n你问具体干嘛，他回得挺含糊：「反正跟你现在这号各赚各的，两不耽误！」",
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
          "title": "行，听听他怎么说",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他给你甩过来一串分成截图和注册流程：「大号照常播，小号闷声发大财！谁认识谁啊？」",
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
          "title": "拉倒吧，我就播现在这个",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「不弄那些虚头巴脑的，我还是守着我的塑料凳直播吧。」他回了个抱拳表情：「行，以后有缘再合作！」",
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
      "body": "凌晨收到一条陌生私信。对方报出了你干活的街区，紧接着甩过来一张你从没发过的背影照，底下只跟了一句：「别装不认识啊，刚路过看见你了。」\n你盯着屏幕，后背一下子凉了。",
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
          "title": "立刻停更，截屏留证",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你手抖着把聊天记录全截了图，立刻停了匿名号。坐回床上时，窗外随便响点动静你都得抬头看一眼。",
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
          "title": "举报拉黑，账号先留着",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把那号举报拉黑，顺手给红姐发了条消息报平安。号是留住了，可打那以后，手机一响你心口就跟着一跳。",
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
      "body": "收工往回走，暗处突然窜出个男的，张嘴喊出了你匿名号的网名。\n「藏挺深啊！装什么清高，我私信你怎么不回？」\n正是发私信威胁你的那个变态！他往前凑了两步，你本能地往后退开。",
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
          "title": "往亮处跑，直接报警！",
          "hint": "战力 ≥12 可减轻损耗",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你甩开他冲进路边便利店报了警，姐妹赶来陪你做完笔录。临被带走前，那男的冲你啐了一口，嘶吼道：\n「你这样的人也敢报警？！」",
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
                "text": "他伸手来拽你胳膊，你反手狠狠一推，转身冲进大马路亮堂处的便利店报了警。做完笔录往回走，你还是隔两步就忍不住回头看一眼。",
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
            "text": "阿杰套了件外套就打车冲了过来，一直陪你等到警察把人带走。回去路上他一路嘴碎讲直播间的破事，总算把你逗笑了一声。\n「姐，今晚别看手机了！天大的事明儿再说！」",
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
      "body": "风波过去，你重新点开手机。\n公开号后台躺着粉丝的催播私信，匿名号那头，新一笔分成刚刚到账。\n两个号，两笔钱，两副面孔。接下来，你打算押哪一边？",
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
          "title": "继续干匿名号，闷声赚大钱",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你点开匿名号后台收了款。这行来钱快，既然干到这份上了，索性干到底。",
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
          "title": "注销匿名号，老实播大号",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你点了注销确认，把那个号彻底清出手机。今晚老老实实只播大号。",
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
      "body": "正播着，镜头里的脸突然不太对劲。\n弹幕先问是不是开了特效，接着有人刷了一句：「原生脸顶号了！」\n你盯着屏幕里那张不太听使唤的脸，一时没敢再动眉毛。",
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
            "text": "你一把切掉镜头，画面停在「主播暂时离开」的图上，抓起包就出门去检查。",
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
      "body": "刚走到街口，小丽上下打量你两眼：「新来的？」她冲前面几个路人抬了抬下巴：「姐妹，今天各凭本事啊！」",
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
            "text": "你们各自散开站好。前面几个人走走停停，你盯着看了半天——妈呀，这比招聘软件还难懂！",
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
      "body": "街边有个男的凑过来问完价，一摸兜：「哎呀手机没电了，要不咱先走，回头我补你？」\n你还没反应过来，红姐在旁边直接翻了个白眼。",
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
          "hint": "名声 +2 · 红姐关系改善",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐嗑着瓜子说：「新人第一课，先收钱再干活！手机没电的、明天转账的，全当没听见。」",
            "e": {
              "fame": 2
            },
            "hong": 2
          },
          "branches": []
        },
        {
          "title": "算了，当没遇见过这号人",
          "hint": "精神 +5",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「切，没电还出来逛什么街啊！」你转身去小卖部买了瓶冰水，站回路灯底下。",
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
            "text": "红姐又往你手里塞了包纸巾：「晚上风大，擦擦鼻涕。」居然没扯头花，这开局还怪顺的！",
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
      "body": "姐妹群里正扯皮谁请下一杯奶茶，红姐忽然冒出一句：「你这么会张罗，以后干脆自己当老板算了？」\n小丽秒回：「真的吗？！那我以后是不是不用听领班开会了！」\n（姐妹局会积累关系。以个体户身份多组织聚会、攒下本钱，就有机会收到创业邀约。）",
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
          "title": "「行啊，等我攒够本钱！」",
          "hint": "解锁创业路线提示",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐回了个OK：「那就从下次姐妹局攒局开始！」",
            "e": {
              "mind": 3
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
      "body": "这回姐妹局谁也没提领班。红姐把瓜子往桌上一放：「咱以前瞎聊那事，我看能当真了。场子我都打听好了，你出头不？」\n小丽赶紧补了一句：「你当了老板，以后还得跟我们一块儿吃粉啊！」\n你低头看了一眼存款余额。要不要收手不干夜班，筹备自己的小场子？",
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
            "text": "「干了！今晚我来排班！」你拍板拿出本钱。\n红姐在群里连发三个「恭喜发财」大表情，小丽紧跟着问：「老板，咱以后开晨会能不超过十分钟不？」",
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
          "title": "先不干，我再闯闯",
          "hint": "本局不再收到创业邀约",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「我再看看吧，现在还没玩够呢。」红姐点点头：「行，你什么时候想明白了随时叫我！」",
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
    },
    {
      "id": "host_duty_meet",
      "title": "牛郎担当：今天还是老位置？",
      "body": "刚进卡座，阿哲已经把你上次喝的酒端了过来，顺手替你接过包。\n「今天别的桌叫我都没去，就等着你呢。」他在你身旁坐下，笑着凑近了点，「你今天穿这身也太犯规了吧？害我刚进门眼睛就没挪开过。」\n他碰了碰你的杯沿，声音放软了点：\n「以后不许看店里别的男孩子了，我会吃醋的。指名我当你的担当，好不好？」",
      "enabled": true,
      "repeat": false,
      "priority": 106,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "hostSpent",
          "op": "gte",
          "value": 300
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "行，以后就指名你了",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「真的？拉钩！」他眼睛一亮，当着你的面把微信备注改成了你的名字，没加「姐」字。\n「以后不管开心还是受委屈，第一个找我！我这个月业绩还差一点呢，公主可要多来照顾我生意呀！」",
            "e": {
              "mind": 6
            },
            "relations": {
              "host_duty": 2
            }
          },
          "branches": []
        },
        {
          "title": "「这套话术我上班天天说，换个新的」",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你乐了：「这套话术我上班也说，换点新鲜的吧。」\n阿哲愣了两秒，自己也噗嗤笑出来，往沙发背上一靠：「行，碰上行家了！那今晚不走流程，姐，咱俩纯吐槽业绩？」",
            "e": {
              "mind": 4
            },
            "relations": {
              "host_duty": 1
            }
          },
          "branches": []
        }
      ],
      "presentation": "comedy",
      "dayMessage": true
    },
    {
      "id": "host_regular_meet",
      "title": "地雷妹的爱情咨询",
      "body": "二十多岁的小满凑过来坐下，把手机怼到你眼前——上面是担当发来的「宝宝今天好想你，睡不着」。\n「姐，你觉得这句是营业，还是真的？」\n这语气你上班天天用，话到嘴边却没立刻说出口。",
      "enabled": true,
      "repeat": false,
      "priority": 105,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "hostSpent",
          "op": "gte",
          "value": 500
        },
        {
          "field": "seen:host_duty_meet",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:host_duty_meet",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "实话跟她说吧",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她听完急了：「就算他不是真的喜欢我，但是我花了钱啊！？他装也要装像样吧，怎么可以用套话搪塞消费者？」",
            "e": {
              "mind": 7
            },
            "relations": {
              "host_regular": 2
            }
          },
          "branches": []
        },
        {
          "title": "姐妹，下次一起喝杯奶茶吧",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她眼睛一亮：「好啊好啊！那咱把彼此的担当也带上，来个四人约会呗？」",
            "e": {
              "mind": 4
            },
            "relations": {
              "host_regular": 1
            }
          },
          "branches": []
        }
      ],
      "presentation": "comedy",
      "dayMessage": true
    },
    {
      "id": "host_vip",
      "title": "小满的香槟塔",
      "body": "小满今天穿得格外漂亮。她告诉你，她给自己的担当开了香槟塔。这是你第一次见。\n\n主持人： 今夜最美丽、最闪耀的小满公主，为她最爱的担当送上——香槟塔一座！\n全员： 香槟塔！香槟塔！谢谢小满公主的香槟塔！\n主持人： 今晚谁是最幸福的男人？\n全员： 小满的男人！\n主持人： 钱可以买到香槟，买不到什么？\n全员： 买不到爱情！\n主持人： 但是今晚——\n全员： 爱情属于小满！\n主持人： 一生一次的相遇，一心一意的宠爱！让我们一起倒数！\n全员： 三！二！一！CHAMPAGNE！\n\n礼花炸开，金色的酒液从塔顶倾泻而下。小满的担当从背后搂住她，在所有人的起哄声中亲了一下她的脸颊。\n「最喜欢你了，宝宝！」\n\n灯光暗下来，所有人都在鼓掌。小满被请到台前，和担当一起往塔顶倒酒。她招呼你赶紧帮她录像。\n散场后，你陪她在门口等了很久。她的担当说自己还有一桌客人，让她先回去。\n过了一会儿，你看见他搂着另一个女人上了车。",
      "enabled": true,
      "repeat": false,
      "priority": 104,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "hostSpent",
          "op": "gte",
          "value": 800
        },
        {
          "field": "seen:host_regular_meet",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:host_regular_meet",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "姐妹，走，我们去吃东西",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她一路上都在低头给担当发消息。就算你劝她吃点，她也没心情。\n过了一会儿，她的手机屏幕亮了起来，她的脸也亮了起来。\n「我得回家啦，他今晚会回家的，我得给他准备好夜宵。不然他肯定累坏了。」说完，她满面春风地回去了。",
            "e": {
              "mind": 1
            },
            "relations": {
              "host_duty": 2,
              "host_regular": 1
            }
          },
          "branches": []
        },
        {
          "title": "质问牛郎",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「我不明白你哪里不懂了。」牛郎冷冷地看着你，「我的女人由我守护，不需要你多管闲事。有问题让小满来找我。」",
            "e": {
              "fame": 2,
              "mind": -2
            }
          },
          "branches": []
        }
      ],
      "presentation": "comedy",
      "dayMessage": true
    },
    {
      "id": "host_final",
      "title": "今夜，公主不必上班",
      "body": "还是老位置。你刚坐下，小满就凑过来，像什么也没发生过一样：「姐，今天要不要也开一座香槟塔？」\n阿哲顺手把酒单翻到最后一页：「今天也让我们的公主风光一下？」\n你盯着那串数字：888。",
      "enabled": true,
      "repeat": false,
      "priority": 112,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "hostSpent",
          "op": "gte",
          "value": 1000
        },
        {
          "field": "seen:host_vip",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:host_vip",
          "op": "gte",
          "value": 2
        },
        {
          "field": "day",
          "op": "gte",
          "value": 23
        },
        {
          "field": "district",
          "op": "eq",
          "value": 2
        },
        {
          "field": "cash",
          "op": "gte",
          "value": 888
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "id": "host_tower_buy",
          "title": "开香槟塔",
          "hint": "−¥888 · 进入香槟仪式",
          "availability": "custom",
          "conditions": [
            {
              "field": "cash",
              "op": "gte",
              "value": 888
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "你付了888元。少爷们开始布置香槟塔，小满举起手机，准备替你录像。",
            "e": {
              "cash": -888
            },
            "flags": [
              "host_tower_paid"
            ],
            "nextEvent": "host_champagne_call"
          },
          "branches": [],
          "hostSpend": true
        },
        {
          "id": "host_tower_decline",
          "title": "算了，今晚不开塔",
          "hint": "不再收到本局邀约",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你啪一声合上酒单。小满愣了：「姐，你不高兴啦？」\n「没，」你拎起包，「今天想早点回家。」",
            "e": {
              "mind": 5
            },
            "flags": [
              "host_final_declined"
            ]
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "dayMessage": true
    },
    {
      "id": "host_champagne_call",
      "title": "香槟之夜",
      "body": "香槟杯一层一层垒了起来。你坐在正中央，阿哲站在你身边。小满已经举起了手机。\n主持人试了试麦克风：「准备好了吗？今天的主角是我们的公主！」\n他们在等你发话。",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 1,
      "trigger": "linked",
      "conditions": [],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "presentation": "emotion",
      "choices": [
        {
          "id": "host_tower_celebrate",
          "title": "庆祝！开始香槟 Call",
          "hint": "达成公主结局",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "主持人：今夜最闪耀的公主，为她最爱的担当送上——香槟塔一座！\n全员：谢谢公主！香槟塔！香槟塔！\n主持人：今晚谁是最幸福的人？\n全员：我们最美的公主！\n主持人：一生一次的相遇，一心一意的宠爱！三、二、一——\n全员：CHAMPAGNE！\n礼花炸开。阿哲搂住你，所有人都在叫你的名字。小满把视频发给你，问你开不开心。\n你说，开心呀。",
            "e": {
              "mind": 12
            },
            "end": "host",
            "skip": true,
            "skipReason": "选择结束本轮人生。",
            "flags": [
              "host_ending_chosen"
            ]
          },
          "branches": []
        },
        {
          "id": "host_tower_smash",
          "title": "把香槟塔砸了",
          "hint": "战力 ≥32 · 解锁特殊成就 · 不退钱",
          "availability": "custom",
          "conditions": [
            {
              "field": "power",
              "op": "gte",
              "value": 32
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "这是你预谋已久的。\n你举起香槟瓶，随后猛地砸向香槟塔。\n香槟塔倒了，玻璃杯碎了一地，满地碎金，所有人都愣住了。小满的手机还在录像。\n主持人握着麦克风，不知道该不该继续。\n「我买的塔，我乐意。」\n临走前，你对小满说：「小满，看到了吗，你消费来的东西就是玩具，要怎么玩应当由你自己决定，别被玩具玩了啊。」",
            "e": {
              "energy": -8,
              "mind": 8,
              "fame": 4
            },
            "flags": [
              "host_tower_smashed"
            ],
            "end": "host_tower_smash_achievement",
            "skip": true,
            "skipReason": "香槟仪式中断，今晚提前收工。"
          },
          "branches": []
        }
      ]
    },
    {
      "id": "live_milestone5",
      "title": "直播 · 第一个真正的老粉",
      "body": "刚开播两分钟，一个眼熟的ID飘了进来：「主播今天准时啊！昨天没赶上，我今天特意定了闹钟！」\n公屏空荡荡的，这一条挂了半天。",
      "enabled": true,
      "repeat": false,
      "priority": 76,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 5
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "给他封个「开山元老」",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你冲镜头一抱拳：「行！以后你就是咱直播间开山元老！」\n底下另外两个活人跟着起哄：「那我呢？我排老二！」公屏拢共三个人，倒很认真地商量起了粉丝名。",
            "e": {
              "online": 2,
              "mind": 3
            }
          },
          "branches": []
        }
      ],
      "presentation": "comedy",
      "afterActions": [
        "stream",
        "indie_content"
      ]
    },
    {
      "id": "live_milestone15",
      "title": "直播 · 全网开始模仿你",
      "body": "有人把你的鬼畜视频转进了个情感讨论群。\n一条评论问：「姐，怎么判断一个人是不是真喜欢我？」底下排了一百多楼，全在催你开麦讲讲。",
      "enabled": true,
      "repeat": false,
      "priority": 75,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 15
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 3
        },
        {
          "field": "seen:live_milestone5",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "转发并认领原版",
          "hint": "网络人气 +3 · 名声 +1",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你顺手转发了一句：「谢邀，本人在此。」评论区一路摸进主页考古，粉丝涨了一截。",
            "e": {
              "online": 3,
              "fame": 1
            }
          },
          "branches": []
        },
        {
          "title": "给自己点个不感兴趣",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你给自己点了个「不感兴趣」——真受不了自己被剪成这样！关掉推送，下楼买了份炒粉。",
            "e": {
              "mind": 8
            }
          },
          "branches": []
        }
      ],
      "presentation": "comedy",
      "afterActions": [
        "stream",
        "indie_content"
      ]
    },
    {
      "id": "live_route_fork",
      "title": "账号改版 · 下一阶段选哪条赛道？",
      "body": "鬼畜切片带了一波新流量进来，可杂粉多、留存低，后台也弹出了「垂直人设扶持」提示。\n看着这几天完全分成三派的私信和弹幕，你想把号往哪边带？",
      "enabled": true,
      "repeat": false,
      "priority": 76,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "dayMessage": true,
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "seen:live_milestone15",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:sub_open",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "做情感算账博主（大女主止损）",
          "hint": "开启情感博主路线 · 算账拿结果 · 陪跑变现",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把简介改成「专治恋爱脑，不谈虚情只算账」。开播试麦第一句就是：「别哭了姐妹，先把他半年给你转过多少钱报个总数。」弹幕齐刷「姐，太醒脑了」。",
            "e": {
              "online": 3,
              "fame": 2,
              "mind": 3
            },
            "flags": [
              "mentor_open"
            ]
          },
          "branches": []
        },
        {
          "title": "做自然女战力主播（纯素颜吐槽）",
          "hint": "开启女权博主路线 · 拒容貌焦虑 · 战力防身",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你顺手把美颜参数全拉到零，简介换成「拒绝服美役，只聊夜班遇见的恶心男」。公屏静了两秒，紧接着女粉的点赞瞬间刷屏。",
            "e": {
              "online": 3,
              "fame": 2,
              "power": 1,
              "mind": 4
            },
            "flags": [
              "fem_open"
            ]
          },
          "branches": []
        },
        {
          "title": "做城中村抽象主播（整活飞升）",
          "hint": "开启亚文化博主路线 · 塑料凳美学 · 飞升成圣",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你连夜把直播间标题改成「淡村路尾当代艺术驻留地」，背景音循环放着电瓶车报警声。评论区清一色刷起「这姐精神状态领先我十年」。",
            "e": {
              "online": 3,
              "fame": 2,
              "mind": 5
            },
            "flags": [
              "sub_open"
            ]
          },
          "branches": []
        },
        {
          "title": "先不定型，继续日常播着看看",
          "hint": "之后可在白天「个体成长」里自选路线",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你划掉了后台的赛道弹窗。流量这东西先顺其自然，真想立人设了，再去白天安排试播也不迟。",
            "e": {
              "mind": 4
            }
          },
          "branches": []
        }
      ],
      "presentation": "emotion"
    },
    {
      "id": "live_milestone26",
      "title": "直播 · 同行主播发来连麦",
      "body": "一位小有名气的主播邀你连麦。他架着提词器，你端着一碗晚饭。\n「姐妹，跟大家聊聊呗，你爆火的秘诀到底是啥？」",
      "enabled": true,
      "repeat": false,
      "priority": 74,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 26
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 5
        },
        {
          "field": "seen:live_milestone15",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "边吃边跟他唠淡村路尾",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你咽下嘴里的饭，从淡村路尾的路灯一路唠到房东催租。「秘诀？穷啊！」对面听得忘了翻提纲，直播间涌进来不少新号。",
            "e": {
              "online": 4,
              "fame": 2,
              "energy": -5
            }
          },
          "branches": []
        },
        {
          "title": "「秘诀就是别饿着，我先吃饭了」",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「秘诀就是按点吃饭！」你冲镜头挥挥手断了连麦。对面还在喊「别走啊姐妹」，你已经把补光灯关了。",
            "e": {
              "mind": 7
            }
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "afterActions": [
        "stream",
        "indie_content"
      ]
    },
    {
      "id": "live_milestone40",
      "title": "直播 · 老主播也有保质期",
      "body": "新主播模仿你的口头禅，弹幕却开始说他比原版更有意思。你还没宣布自己过气，粉丝已经在替你写怀旧小作文。",
      "enabled": true,
      "repeat": false,
      "priority": 73,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:stream_started",
          "op": "eq",
          "value": true
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 40
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 8
        },
        {
          "field": "seen:live_milestone26",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "换套新活整一整",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把用了半个月的开场白撤了，硬着头皮整了套新活。前十分钟冷得吓人，后来公屏慢慢热了起来。",
            "e": {
              "online": 3,
              "fame": 2,
              "energy": -6
            }
          },
          "branches": []
        },
        {
          "title": "「爱看谁看谁，我按点下班」",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「爱看谁看谁吧！」你关掉实时热榜，按点下播，手机往床上一扔。",
            "e": {
              "mind": 10
            }
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "afterActions": [
        "stream",
        "indie_content"
      ]
    },
    {
      "id": "anon_milestone5",
      "title": "匿名账号 · 死忠粉还是变态？",
      "body": "你刷到一个小号，天天在广场发小作文自称是你现实里的对象：「昨晚又陪她散步到两点，她真依赖我。」\n问题是，你压根不认识这人！",
      "enabled": true,
      "repeat": false,
      "priority": 76,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "anonAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 5
        },
        {
          "field": "actionCount:anon_update",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "私信好好跟他说",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你发私信让他把那些臆想帖删了。对方秒回一长串「对不起打扰女神了」，紧接着把帖子全清干净了。哎，居然还挺讲理？",
            "e": {
              "mind": 6
            }
          },
          "branches": []
        },
        {
          "title": "直接做挂条挂他！",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "气笑了！你截完图火速发了条避雷挂条。他那些离谱梦男发言立刻被转疯了，顺带给你的号引来一大波乐子人。",
            "e": {
              "mind": 2,
              "online": 9
            }
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "afterActions": [
        "anon_update"
      ]
    },
    {
      "id": "anon_milestone15",
      "title": "匿名账号 · 竟然有讨论组了",
      "body": "你偶然点进一个几百人的讨论组，全在扒你的匿名号。有人画表分析你的上线时间，有人信誓旦旦猜你平时干嘛的。你翻了半天，愣是没认出里面说的是自己。",
      "enabled": true,
      "repeat": false,
      "priority": 75,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "anonAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 15
        },
        {
          "field": "actionCount:anon_update",
          "op": "gte",
          "value": 2
        },
        {
          "field": "seen:anon_milestone5",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "发动态警告：「别扒三次元！」",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你直接发了条置顶：「看号就看号，别瞎扒我现实生活！」评论区立刻安静了一半。",
            "e": {
              "mind": 5
            }
          },
          "branches": []
        },
        {
          "title": "披马甲混进去围观他们瞎编",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你开小号混进群潜水看了一晚上。有人笃定你是高校女博，有人说你在国外留过学——连你自己都差点信了！",
            "e": {
              "mind": 7
            }
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "afterActions": [
        "anon_update"
      ]
    },
    {
      "id": "anon_milestone26",
      "title": "匿名账号 · 另一个名字，比本人更红",
      "body": "这个匿名马甲居然比你本人还红，连专属黑话都有了。评论区有人笃定你住在海边豪宅，有人刷：「女神私底下肯定连脏话都不会说吧！」\n你低头看了眼脚上九块九的塑料拖鞋。",
      "enabled": true,
      "repeat": false,
      "priority": 74,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "anonAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 26
        },
        {
          "field": "actionCount:anon_update",
          "op": "gte",
          "value": 3
        },
        {
          "field": "seen:anon_milestone15",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "捂好马甲，别串台了",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你给两个号换了不一样的头像和通知铃声，默念三遍：千万别切错号发错图！",
            "e": {
              "mind": 5
            }
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "afterActions": [
        "anon_update"
      ]
    },
    {
      "id": "anon_milestone40",
      "title": "匿名账号 · 观众有了自己的剧本",
      "body": "你换了个风格发了条新动态，评论区瞬间吵翻了。\n「变味了，以前那套多绝啊」「楼上别指导了，这才是她本人吧！」两条评论底下互骂了三百楼，没人问过你这个本人。",
      "enabled": true,
      "repeat": false,
      "priority": 73,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "anonAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 40
        },
        {
          "field": "actionCount:anon_update",
          "op": "gte",
          "value": 5
        },
        {
          "field": "seen:anon_milestone26",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "随他们吵，老娘爱发啥发啥",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你一条也没回复，顺手关了评论提醒。号是自己的，爱怎么演我说了算！",
            "e": {
              "mind": 8
            }
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "afterActions": [
        "anon_update"
      ]
    },
    {
      "id": "model_style",
      "title": "米娜：你能不能教教我？",
      "body": "米娜掏出手机，翻出三张存下来的造型照递给你：「我想换种自己喜欢的打扮，可一上镜就浑身僵硬。你能陪我练练吗？」",
      "enabled": true,
      "repeat": false,
      "priority": 88,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:model_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:model_meet",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "一起试试妆容和拍照姿势",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你教她怎么摆肩、怎么找光，连着拍了十几张。她挑中一张存进相册，咧嘴笑得比初遇时自在多了。",
            "e": {
              "mind": 5
            },
            "relations": {
              "model": 2
            },
            "flags": [
              "model_style_ready"
            ]
          },
          "branches": []
        },
        {
          "title": "你喜欢哪一种，就先试哪一种",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她听完愣了一下，笑说：「对哦，原来不用先问别人像不像！」你们约好有空继续练。",
            "e": {
              "mind": 4
            },
            "relations": {
              "model": 2
            },
            "flags": [
              "model_style_ready"
            ]
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "dayMessage": true
    },
    {
      "id": "model_plan",
      "title": "米娜：我攒了一笔钱",
      "body": "散场后，米娜拉着你坐了会儿，低声说自己攒了笔钱，打算去咨询性别肯定手术。\n「准备挺久了，心里既盼着，又有点打鼓，想先听听专业医生怎么说。」她冲你笑笑，「没事，我就是想找个人说说。」",
      "enabled": true,
      "repeat": false,
      "priority": 87,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:model_style_ready",
          "op": "eq",
          "value": true
        },
        {
          "field": "actionCount:model_practice",
          "op": "gte",
          "value": 1
        },
        {
          "field": "relation:model",
          "op": "gte",
          "value": 3
        },
        {
          "field": "daysSince:model_style",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "帮她把要问医生的问题列出来",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你找来张纸条，陪她把担心的事一条条写了下来。她把纸折好收进包里：「谢谢你啊，既没劝我别去，也没催我快点。」",
            "e": {
              "mind": 6
            },
            "relations": {
              "model": 2
            },
            "flags": [
              "model_plan_supported"
            ]
          },
          "branches": []
        },
        {
          "title": "陪她喝完这杯，听她说完",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没插话，一直听她聊到天快亮。起身时她松了口气：「有些话憋了太久，终于能跟朋友讲出来了！」",
            "e": {
              "mind": 5
            },
            "relations": {
              "model": 1
            },
            "flags": [
              "model_plan_supported"
            ]
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "dayMessage": true
    },
    {
      "id": "model_news",
      "title": "米娜的朋友圈",
      "body": "米娜发了一张新的自拍，说自己已经预约了咨询。她还没决定所有事情，但今天心情很好。\n「我希望，你下次见到我时，我已经成为我理想中的自己了。」\n你看了一会儿照片，给她点了个赞。",
      "enabled": true,
      "repeat": false,
      "priority": 86,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:model_plan_supported",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:model_plan",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "期待下次见面",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你回复：「下次再见面，我们一起去拍写真吧！」",
            "e": {
              "mind": 7
            },
            "relations": {
              "model": 1
            },
            "flags": [
              "model_story_complete"
            ]
          },
          "branches": []
        }
      ],
      "presentation": "emotion",
      "dayMessage": true
    },
    {
      "id": "xz_report_news",
      "title": "姐妹群：淡村战神",
      "body": "姐妹群里正在转发警方通报。大家讨论的焦点很快从案件变成了你。\n你讲述了那惊心动魄的一晚，众人都纷纷惊叹你简直就是战神下凡。",
      "enabled": true,
      "repeat": false,
      "priority": 110,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:xz_reported",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:xz_trap",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "谢谢红姐当年教的防身课",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你谦虚地表示：「都是红姐教得好。」\n红姐哈哈大笑：「青出于蓝胜于蓝，以后我就自称是战神师父啦！」",
            "e": {
              "mind": 5,
              "fame": 2
            },
            "relations": {
              "hong": 1
            }
          },
          "branches": []
        }
      ],
      "presentation": "comedy",
      "dayMessage": true
    },
    {
      "id": "xz_private_ok",
      "title": "小支：真的有私活",
      "body": "活儿顺顺利利干完了。小支先把报酬转给你，转身又拎了两碗宵夜回来。\n你打趣她这么请客迟早亏本，她笑笑：「那是我的事，你趁热吃。」",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 8,
      "trigger": "linked",
      "conditions": [],
      "system": "normal",
      "choices": [
        {
          "title": "和她一起吃宵夜",
          "hint": "额外工作收入 ¥260 · 今晚收工",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们坐到店家开始收桌。她抱怨上个领班，你讲起自己刚来淡村路尾那会儿的糗事。回去路上，她把最后一包纸巾塞给你。",
            "e": {
              "energy": -12,
              "mind": 7
            },
            "fixedNightPay": 260,
            "flags": [
              "xz_success_1"
            ],
            "relations": {
              "xz": 3
            },
            "skip": true,
            "skipReason": "额外工作已结束，今晚不再安排普通班次。"
          },
          "branches": []
        },
        {
          "title": "收下报酬，早点回家",
          "hint": "额外工作收入 ¥260 · 今晚收工",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她笑着挥挥手：「下次再约！」回去路上你点开账单一看，数额还真比想的多。",
            "e": {
              "energy": -8,
              "mind": 3
            },
            "fixedNightPay": 260,
            "flags": [
              "xz_success_1"
            ],
            "relations": {
              "xz": 1
            },
            "skip": true,
            "skipReason": "额外工作已结束，今晚不再安排普通班次。"
          },
          "branches": []
        }
      ],
      "schedule": "normal",
      "maxWait": 2,
      "cooldown": 4
    },
    {
      "id": "xz_offer_again",
      "title": "小支：还是上次那个活儿",
      "body": "小支问你还记不记得上次一起吃宵夜的地方。\n「今天又有人找我了。上次不是挺顺利的吗？」她说。\n你想起那天提早回家时，账户里多出来的那笔钱。",
      "enabled": true,
      "repeat": false,
      "priority": 119,
      "chance": 100,
      "weight": 8,
      "trigger": "custom",
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "club"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:xz_success_1",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:xz_survived",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:xz_refused",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:xz_rumor",
          "op": "eq",
          "value": false
        },
        {
          "field": "daysSince:xz_private_ok",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "再和她合作一次",
          "hint": "额外工作邀约 · 收益与风险未知",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拿上外套，和小支一起离开。",
            "e": {},
            "flags": [
              "xz_accepted_again"
            ],
            "randomNext": {
              "xz_private_ok_again": 50,
              "xz_trap": 50
            }
          },
          "branches": []
        },
        {
          "title": "今天还是在店里上班",
          "hint": "保持正常班次",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她说行，改天再吃宵夜。你们在门口分开。",
            "e": {
              "mind": 2
            },
            "flags": [
              "xz_refused",
              "xz_refused_again"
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
      "id": "xz_private_ok_again",
      "title": "小支：这次也很顺利",
      "body": "你们第二次合作也顺利结束。临走前，小支突然问你是不是一直把她想成特别会说话的人。\n「其实我平时话没这么多，只有对熟悉的人才这样啦！」",
      "enabled": true,
      "repeat": false,
      "priority": 0,
      "chance": 100,
      "weight": 8,
      "trigger": "linked",
      "conditions": [],
      "system": "normal",
      "choices": [
        {
          "title": "和她道别，约下次吃饭",
          "hint": "额外工作收入 ¥330 · 今晚收工",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「过几天我可能要请个长假，出去散散心。」你以为她又被领班烦到了，顺嘴说了句「去吧去吧，多玩几天」。",
            "e": {
              "energy": -12,
              "mind": 6
            },
            "fixedNightPay": 330,
            "flags": [
              "xz_success_2"
            ],
            "relations": {
              "xz": 2
            },
            "skip": true,
            "skipReason": "额外工作已结束，今晚不再安排普通班次。"
          },
          "branches": []
        }
      ],
      "schedule": "normal",
      "maxWait": 2,
      "cooldown": 4
    },
    {
      "id": "xz_offer_final",
      "title": "小支：请假前的最后一单",
      "body": "散场前，小支把工牌收进包里，走过来冲你笑了一下。\n「我明天就请长假了。走之前还有最后一个私活，报酬比前两次都高，就喊了你一个人。」\n她的行李箱已经寄存在前台，拉链拉得严严实实。",
      "enabled": true,
      "repeat": false,
      "priority": 119,
      "chance": 100,
      "weight": 8,
      "trigger": "custom",
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "club"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:xz_success_2",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:xz_survived",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:xz_refused",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:xz_rumor",
          "op": "eq",
          "value": false
        },
        {
          "field": "daysSince:xz_private_ok_again",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4,
      "choices": [
        {
          "title": "陪她接完这最后一单",
          "hint": "高额私活 · 离开夜总会",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拿上外套，跟着她走出后门。夜风有点凉，她一路上比平时安静。",
            "e": {},
            "flags": [
              "xz_accepted_final"
            ],
            "nextEvent": "xz_trap"
          },
          "branches": []
        },
        {
          "title": "太晚了，今天真不去了",
          "hint": "拒绝邀约 · 保持正常班次",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她看着你停了两秒，才重新笑起来：「那好吧，路上小心。」说完拎起前台的行李箱，很快消失在路口。",
            "e": {
              "mind": 3
            },
            "flags": [
              "xz_refused",
              "xz_refused_final"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "yu_book",
      "title": "小宇：性癖多样性",
      "body": "这次小宇没有再和你聊书了，而是和你聊起性癖来。\n比起上一次的话题，这次的跨度非常大，你不禁感到奇怪。\n「你有没有什么特殊性癖？」",
      "enabled": true,
      "repeat": false,
      "priority": 141,
      "chance": 100,
      "weight": 8,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:yu_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:yu_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_survived",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_left",
          "op": "eq",
          "value": false
        },
        {
          "field": "actionCount:yu_date",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "没有",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "这些年的职业生涯早已磨灭了你对这方面的兴趣。\n他不好意思地挠了挠头，说：「我还想在你这儿找点共鸣呢。」",
            "e": {
              "mind": 4
            },
            "relations": {
              "npc_mx7j3h5s": 0
            },
            "flags": [
              "yu_book_done"
            ]
          },
          "branches": []
        },
        {
          "title": "有",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你让他把耳朵凑过来，说完后，你们两个人都笑了。\n「我懂你。」他乐不可支地说。",
            "e": {
              "mind": 4
            },
            "relations": {
              "npc_mx7j3h5s": 2
            },
            "flags": [
              "yu_book_done"
            ]
          },
          "branches": []
        },
        {
          "title": "我不想聊这个",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他似乎很尴尬。你还没看清他脸上的表情就走了。",
            "e": {
              "mind": 1
            },
            "flags": [
              "yu_declined"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4,
      "afterActions": [
        "yu_date"
      ]
    },
    {
      "id": "yu_friends",
      "title": "小宇：可以吗",
      "body": "这次你们来到了一家书店，他和你聊了许久的英语和哲学。你只觉得那都是很久以前的事了。\n就在你以为要结束的时候，他突然握住你的手，「要去酒店吗？」",
      "enabled": true,
      "repeat": false,
      "priority": 142,
      "chance": 100,
      "weight": 8,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:yu_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:yu_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_survived",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_left",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_book_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "actionCount:yu_date",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "同意",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你觉得他有点着急，但是也没有办法。\n进入房间，你机敏地意识到，这个房间里有摄像头。",
            "e": {
              "mind": -10
            },
            "relations": {
              "npc_mx7j3h5s": 1
            },
            "flags": [
              "yu_friends_done"
            ]
          },
          "branches": []
        },
        {
          "title": "说想再聊聊书",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他有点意外，但还是同意了，你们一直待到书店关门。",
            "e": {
              "mind": 3
            },
            "flags": [
              "yu_friends_done"
            ]
          },
          "branches": []
        },
        {
          "title": "厌恶地甩开他的手",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他沉默片刻，送你到车站，认真和你说了再见。",
            "e": {
              "mind": 2
            },
            "flags": [
              "yu_declined"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4,
      "afterActions": [
        "yu_date"
      ]
    },
    {
      "id": "fan_quiet",
      "title": "榜一：第一次约会",
      "body": "第一次约会，他刚开始很拘谨，两杯酒下肚就松了下来。\n「之前给别人刷跑车，别的主播马上就来私信，搞得我还怪不舒服的。我就喜欢你这种，不主动，很矜持。」\n又喝了一杯，他话更密了：「妹妹你太美好了，本人比直播间还好看。你去跟头部网红PK，我凭一己之力送你上榜一。」菜没吃几口，饼先画了一桌。",
      "enabled": true,
      "repeat": false,
      "priority": 141,
      "chance": 100,
      "weight": 8,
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
          "field": "flag:fan_family_continue",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:fan_family_resolved",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "seen:fan_family",
          "op": "eq",
          "value": false
        },
        {
          "field": "actionCount:fan_date",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "大哥别聊工作上的事了",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你放下筷子：「今天是和你来约会的，只属于你一个，能不能别提直播间里那些人了？」\n他立马点头：「好好好，不聊她们。」他笑眯眯地点了根烟。",
            "e": {
              "mind": 5
            },
            "relations": {
              "fan": 1
            }
          },
          "branches": []
        },
        {
          "title": "大哥真的吗答应了不许反悔",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你追问一句是不是真的。他脸上的笑淡了点，拍着胸脯说：「像你这样的，我以前都不知道把多少个送上榜一了。你好好的，不闹，这些都会有的。」",
            "e": {
              "mind": -2
            },
            "relations": {
              "fan": -2
            }
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4,
      "afterActions": [
        "fan_date"
      ]
    },
    {
      "id": "fan_reciprocal",
      "title": "榜一：别人的直播间",
      "body": "吃到一半，桌上的手机没调静音，突然外放出一阵女声。\n你问：「在给别的女主播刷礼物呢？」\n「怎么可能呢，哈哈哈哈哈！」他一把把屏幕按灭，反扣在桌上。",
      "enabled": true,
      "repeat": false,
      "priority": 142,
      "chance": 100,
      "weight": 8,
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
          "field": "flag:fan_family_continue",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:fan_family_resolved",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "seen:fan_family",
          "op": "eq",
          "value": false
        },
        {
          "field": "actionCount:fan_date",
          "op": "eq",
          "value": 2
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "趁他走了偷看他的手机",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "趁他去洗手间，你扫了一眼手机——只是个普通视频，不是直播间。\n退回微信时，你看见你们的聊天背景换成了你的照片。你没想过，自己在别人眼里可以这么好看。",
            "e": {
              "mind": 6
            },
            "relations": {
              "fan": 1
            }
          },
          "branches": []
        },
        {
          "title": "直接质问",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他脸色沉了一下，很快又扬起下巴：「怎么可能是别的女人的直播间？我去到哪儿，别人不都知道我是你的榜一？以前还真有别的主播来挖我墙角呢，你可确实得有点防范意识咯。」说完他端起茶杯喝了一口。",
            "e": {
              "mind": 4
            },
            "relations": {
              "fan": -1
            }
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4,
      "afterActions": [
        "fan_date"
      ]
    },
    {
      "id": "gray_ride",
      "title": "灰灰男：不急着回去",
      "body": "吃完饭，他问你要不要绕一圈再回去。车载音响停在一首你们俩都嫌难听的歌上，谁也懒得换。\n你问：「你跟别人吃饭也是这样的吗？」\n他说：「那你呢？你跟别人吃饭也笑这么开心？」\n你说：「看别人给多少钱。」\n他笑到一时间接不上话。",
      "enabled": true,
      "repeat": false,
      "priority": 143,
      "chance": 100,
      "weight": 8,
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
          "field": "flag:gray_account_request",
          "op": "eq",
          "value": false
        },
        {
          "field": "actionCount:gray_date",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "再坐一会儿",
          "hint": "体力 −4",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "车停在路边，他下车买了两瓶水。手机难得没响，他拧开瓶盖递给你，挠了挠头，居然一时不知道说什么了。",
            "e": {
              "energy": -4,
              "mind": 10
            }
          },
          "branches": []
        },
        {
          "title": "到这里就好，我明天还要上班",
          "hint": "体力 +8",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他说好，送你到楼下。你在电梯里收到一条猫咪视频，比他平时发的消息长得多。",
            "e": {
              "energy": 8,
              "mind": 3
            }
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4,
      "afterActions": [
        "gray_date"
      ]
    },
    {
      "id": "loan_overdue_notice",
      "title": "你有一条账单消息",
      "body": "手机接连弹出了三条催收消息。\n「亲爱的客户，您的借款已逾期，请珍惜个人信用。」\n你看了一眼余额，珍惜信用也得有本钱。",
      "enabled": true,
      "repeat": false,
      "priority": 82,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "loanOverdue",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "知道了",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "该还的，还是得还的。",
            "e": {
              "mind": -4
            }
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
      "id": "ring_whiteboard",
      "title": "今晚的白板",
      "body": "试了五间房都没留下来，凌晨三点摘下手环，今天一分台费没挣，还倒贴三十五块手环费。\n这，就是打白板！",
      "enabled": true,
      "repeat": false,
      "priority": 42,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "biz"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "bizLastEmpty",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "明天再战，睡觉！",
          "hint": "体力 +15",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把手环往抽屉里一扔：「行，今儿算我自费给老板走秀了！」倒头就睡。",
            "e": {
              "energy": 15,
              "mind": 4
            }
          },
          "branches": []
        },
        {
          "title": "拉着同白板的姐妹吃夜宵",
          "hint": "−¥25 · 体力 +8",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "同屋两个姐妹也白了板。三人围着烧烤摊一碰杯：「干了！合着咱仨今晚花钱来吹空调的！」",
            "e": {
              "cash": -25,
              "energy": 8,
              "mind": 10
            }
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
      "id": "ring_orange",
      "title": "橙环",
      "body": "班前点名，领班当着休息室众人的面把一只橙手环递给你：「这阵子出勤稳、留房率高，今天起给你调档——橙环，30档！」\n旁边几个还戴着红环的新人齐刷刷看了过来。",
      "enabled": true,
      "repeat": false,
      "priority": 95,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "biz"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "bizShifts",
          "op": "gte",
          "value": 3
        },
        {
          "field": "bizServed",
          "op": "gte",
          "value": 2
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 16
        },
        {
          "field": "ringRank",
          "op": "eq",
          "value": 0
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "接下橙环",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你对着镜子拍了张手环照。这是对你魅力的肯定，也是对你的明码标价。",
            "e": {
              "mind": 8,
              "fame": 2
            },
            "flags": [
              "ring_orange"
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
      "id": "ring_newcomer",
      "title": "新来的顶美",
      "body": "推开休息室门，好几个人正围着个新来的姑娘看发型，有人小声嘀咕：「这条件，怕不是直接要奔橙环去了。」\n角落里，昨天找你抄妆容的新人正对着镜子猛涂同款高光。",
      "enabled": true,
      "repeat": false,
      "priority": 70,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "biz"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "ringRank",
          "op": "gte",
          "value": 1
        },
        {
          "field": "actionCount:ring_briefing",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "凑过去聊两句",
          "hint": "魅力 +1 · 名声 +1",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你顺手递了张吸油纸，聊了两句居然挺投缘，临进房前还互换了口红色号。",
            "e": {
              "charm": 1,
              "fame": 1,
              "mind": 5
            }
          },
          "branches": []
        },
        {
          "title": "懒得凑热闹，补我的妆",
          "hint": "体力 +6",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你对着镜子继续描眼线——小婷仙子早就说过了：「花无百日红，仙与鸡不同。」",
            "e": {
              "energy": 6,
              "mind": 4
            }
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "ring_briefing"
      ]
    },
    {
      "id": "ring_black",
      "title": "今晚换黑环",
      "body": "经理亲自走进休息室，把一只黑手环递到你面前：「以后大包厢试房你不用跟人挤前排了，直接压轴进。」\n全屋瞬间安静了两秒。整个场子能戴黑环的拢共没几个——顶美，就是这块招牌。",
      "enabled": true,
      "repeat": false,
      "priority": 96,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "biz"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "bizShifts",
          "op": "gte",
          "value": 7
        },
        {
          "field": "bizServed",
          "op": "gte",
          "value": 5
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 28
        },
        {
          "field": "ringRank",
          "op": "eq",
          "value": 1
        },
        {
          "field": "charm",
          "op": "gte",
          "value": 28
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "戴上黑环",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "审美是主观的，但是你的顶美是客观的。",
            "e": {
              "fame": 3,
              "mind": 8
            },
            "flags": [
              "ring_black"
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
      "id": "ring_final",
      "title": "镇店之宝",
      "body": "你的精修大图挂在了大厅最显眼的位置，新来的红环悄悄说，自己就是冲着这张招牌照来面试的。\n经理找你谈话：「以后别走场子了，留这儿当咱们的镇店头牌，大桌全优先给你推！」你想起第一天自费买红环那晚，当时只想着别亏了生活费。",
      "enabled": true,
      "repeat": false,
      "priority": 96,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "biz"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "ringRank",
          "op": "gte",
          "value": 2
        },
        {
          "field": "bizShifts",
          "op": "gte",
          "value": 9
        },
        {
          "field": "actionCount:ring_photo",
          "op": "gte",
          "value": 1
        },
        {
          "field": "daysSince:ring_black",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "留下来，这是我的舞台",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "这回你没在群里刷「谢谢老板」，直接把手机推过去：「点位、保底、手环费免不免，白纸黑字写清楚！」",
            "e": {
              "mind": 10
            },
            "end": "ring_star",
            "skip": true,
            "skipReason": "选择结束本轮人生。"
          },
          "branches": []
        },
        {
          "title": "算了，我可不打算钉死在这儿",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「招牌你们挂着，人我先下班了。」你摘下手环塞进包里，转身出了大厅。",
            "e": {
              "mind": 7
            },
            "flags": [
              "ring_final_declined"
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
      "id": "host_help",
      "title": "担当今天不在",
      "body": "阿哲发消息说今天休假，店里换了位help来顶班。他往沙发一靠，随口问：「姐，平时喝点什么？」",
      "enabled": true,
      "repeat": false,
      "priority": 90,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 2
        },
        {
          "field": "hostSpent",
          "op": "gte",
          "value": 500
        },
        {
          "field": "seen:host_duty_meet",
          "op": "eq",
          "value": true
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "「就喝白水，随便聊聊」",
          "hint": "名声 +1",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「姐，今晚不开酒啊？」听说你只喝水，这位help的笑立马淡了一半，没坐五分钟就借口去洗手间溜了。",
            "e": {
              "fame": 1,
              "mind": 6
            }
          },
          "branches": []
        },
        {
          "title": "阿哲不在，那我先回了",
          "hint": "体力 +10",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「不用麻烦了，阿哲不在我先回去了。」你拎包起身，那位help客套送了两步，转身就去招呼开酒的那桌了。",
            "e": {
              "energy": 10,
              "mind": 4
            }
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "host"
      ]
    },
    {
      "id": "gray_absence",
      "title": "灰灰男：今天没有回消息",
      "body": "昨天还在商量下次吃什么，今天发了三条微信，石沉大海。\n直到半夜两点，屏幕才亮了一下：「这两天有事，别太想我。」\n你盯着那行字，想起他平时接电话时躲躲闪闪的样子，心里咯噔了一下。",
      "enabled": true,
      "repeat": false,
      "priority": 132,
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
          "value": 10
        },
        {
          "field": "actionCount:gray_date",
          "op": "gte",
          "value": 4
        },
        {
          "field": "grayAccountReady",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4,
      "dayMessage": true,
      "presentation": "emotion",
      "choices": [
        {
          "title": "等他回来再说",
          "hint": "暂时无法约见，继续自己的生活",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把手机放在一边。明天还是要上班的。",
            "e": {}
          },
          "branches": []
        },
        {
          "title": "不再等他了",
          "hint": "结束灰灰男路线",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没再回那条消息，顺手把对话框左滑删了。",
            "e": {},
            "flags": [
              "gray_declined"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "story_mxd95qah",
      "title": "直播：未成年退款",
      "body": "平台弹来一条未成年人退款通知。昨晚那笔打赏还没捂热，余额已经扣回去了！",
      "enabled": true,
      "repeat": true,
      "priority": 20,
      "chance": 25,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "day",
          "op": "gte",
          "value": 1
        },
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 3
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "randomPool": "action",
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "noticeOnly": true,
      "choices": [
        {
          "title": "知道了",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "余额当场少了一截！你找客服理论，对面秒回：「保护未成年人，人人有责。」\n真是服了！",
            "e": {
              "cash": -35,
              "mind": -4
            }
          },
          "branches": []
        }
      ]
    },
    {
      "id": "story_mxd9akus",
      "title": "直播：争议性问题",
      "body": "在直播时，有条弹幕问了你一个非常有争议性的问题，你的回答是：",
      "enabled": true,
      "repeat": false,
      "priority": 20,
      "chance": 25,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "randomPool": "action",
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "choices": [
        {
          "title": "你自己",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你的高情商回答获得了大家的赞赏，这段日后被制成切片在网路上传播开来，引来不少人气。",
            "e": {
              "online": 6
            }
          },
          "branches": []
        },
        {
          "title": "柳敏敏",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你收获了粉丝送来的礼物，也引来了大批粉丝扬言要开盒你——\n不过大家都是开玩笑的啦，哈哈",
            "e": {
              "online": 3
            }
          },
          "branches": []
        },
        {
          "title": "张元元",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你收获了粉丝送来的礼物，也引来了大批粉丝扬言要开盒你——\n不过大家都是开玩笑的啦，哈哈",
            "e": {
              "online": 3
            }
          },
          "branches": []
        }
      ]
    },
    {
      "id": "story_mxda401n",
      "title": "直播：PK遇到前辈",
      "body": "直播PK时，遇到了高人气的前辈，眼看就要输了，怎么办？",
      "enabled": true,
      "repeat": false,
      "priority": 20,
      "chance": 25,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 5
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "randomPool": "action",
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "choices": [
        {
          "title": "豪迈型拉票",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「哥哥们，咱们一起出征，寸草不生！这把PK很重要，咱们一起把血条上一上啊上一上！」\n礼物特效刷满了你的直播间，虽然还是输了，但是你对直播的信心增加了。",
            "e": {
              "cash": 20,
              "mind": -4,
              "online": 4
            }
          },
          "branches": []
        },
        {
          "title": "卖惨型拉票",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你猝不及防地蹲下，只露出半个身子。\n「哥哥们，现在我也不说什么了，我直接先自罚一个我蹲下吧，我知道真正心软的神看到我现在这个票数也不用我多说什么了，真正的爱是不需要我来求着你给的。」\n礼物特效刷满了你的直播间，但是还是输了，你不禁觉得这波太亏了。",
            "e": {
              "cash": 55,
              "mind": -10,
              "online": 2
            }
          },
          "branches": []
        },
        {
          "title": "虐粉型拉票",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「不是就你们这群粉丝直播的时候一点也不给力就是想看我丢脸是吗，看着我被欺负都不管是吧，这点票都不帮我，你们也就是嘴上说说爱我吧，真的看透你们。」\n礼物特效刷满了你的直播间，你赢了，但是你发现你掉了好几个大哥。",
            "e": {
              "mind": -4,
              "online": -5,
              "cash": 80
            }
          },
          "branches": []
        }
      ]
    },
    {
      "id": "story_mxdcv8v5",
      "title": "匿名账户：追逐热点",
      "body": "刷了两分钟信息流，满屏都在传一个桃色大瓜。\n你盯着热搜词条，手有点痒——要不蹭一把热度？",
      "enabled": true,
      "repeat": false,
      "priority": 20,
      "chance": 25,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "anonAccountActive",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "randomPool": "action",
      "afterActions": [
        "anon_open",
        "anon_update"
      ],
      "choices": [
        {
          "title": "拍模仿秀",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "仿拍发出去确实涨了几个粉，可热评前十全在刷：「我有原片，私！」",
            "e": {
              "cash": 30,
              "mind": -20,
              "energy": -15,
              "online": 3
            }
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "charm",
                  "op": "gte",
                  "value": 30
                }
              ],
              "result": {
                "text": "仿拍直接爆了！涨粉不说，第二天满评论区都是盗图机器人拿你的网名当关键词发小广告——这排面也是没谁了。",
                "e": {
                  "cash": 30,
                  "energy": -20,
                  "mind": -10,
                  "online": 6
                }
              }
            }
          ]
        },
        {
          "title": "买机器人引流",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你掏了二十块钱买了一批水军机器人，满全网评论区刷瓜词给你引流。结果路人骂疯了，评论区全在刷「又是这个广告狗！」，你反倒成了全网群嘲的新梗。",
            "e": {
              "cash": -20,
              "online": -5,
              "mind": -10
            }
          },
          "branches": []
        }
      ]
    },
    {
      "id": "live_fan_private",
      "title": "直播：公屏都在刷「大嫂好」",
      "body": "刚开播，公屏就不对劲了。\n「茶哥今天不刷了？改线下结算了是吧」「主播吃独食了，散户先撤」「大嫂好！祝百年好合！」\n你点开榜单，平时常给你刷礼物的几个老粉，头像全灰了，粉丝团也退了。",
      "enabled": true,
      "repeat": false,
      "priority": 90,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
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
          "field": "actionCount:fan_date",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "randomPool": "action",
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "choices": [
        {
          "title": "承认和榜一私下见面",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你对着镜头直接认了：「见过怎么了？我开播陪你们唠嗑，刷两个小心心还得管到我私生活？」\n公屏一片「捞够了就翻脸」，榜二留了句「打扰了，取关」就退了出去。下播后，人生如茶发来语音：「别理那群穷酸，以后有我就够了。」",
            "e": {
              "online": -12
            },
            "relations": {
              "fan": 2
            }
          },
          "branches": []
        },
        {
          "title": "强调大家都是普通朋友",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你在镜头前陪笑解释，说线下偶遇吃顿饭而已，跟大家都是普通朋友。弹幕刷起一排「懂的都懂」「茶哥花大钱买了个普通朋友」。\n下播后，人生如茶发来消息：「普通朋友？」",
            "e": {
              "online": -5
            },
            "relations": {
              "fan": -2
            }
          },
          "branches": []
        },
        {
          "title": "不再和榜一私下见面",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你当着公屏表态以后不私联，下播后给人生如茶发消息，说还是直播间见吧。「对方正在输入」闪了一会儿，什么也没发过来。之后老粉回来了几个，总榜却空出一截。",
            "e": {
              "online": -3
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
      "id": "live_traffic_drop",
      "title": "直播：平台流量骤降",
      "body": "准点开播半小时，在线人数卡在个位数，只有昨天的零头。\n后台没违规也没黄牌，顶上挂着一行提示：「今日开播状态良好，请坚持创作优质内容。」找客服，对面回了一段复制粘贴的话术，顺手发来好评邀请。",
      "enabled": true,
      "repeat": false,
      "priority": 65,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 10
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "randomPool": "action",
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "choices": [
        {
          "title": "知道了",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你连刷了几遍后台，平台又弹出一行推送：「坚持优质创作，下一个爆款就是你！立即购买『热门助推卡』，解锁更多曝光～」你把手机扣在了桌上。",
            "e": {
              "online": -8,
              "mind": -6
            }
          },
          "branches": []
        }
      ],
      "noticeOnly": true
    },
    {
      "id": "live_old_fans",
      "title": "直播：主播变味了",
      "body": "公屏上忽然飘起几条小作文。一个老粉丝牌连刷：「怀念刚关注你那会儿，在路灯底下唠嗑多真实，现在开口闭口就是PK、上票」「火了就变味了，满脑子都是赚钱，再也不是当初那个单纯的淡村路尾女孩了。」",
      "enabled": true,
      "repeat": false,
      "priority": 60,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 40
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "randomPool": "action",
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "choices": [
        {
          "title": "免费播一场回馈老粉",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你自掏腰包买了八十块钱的福袋和抽奖礼物，关掉PK，老老实实陪大家聊了一场。转盘一停，刚刚骂得最凶的几个ID刷起「还是熟悉的味道」「主播没忘本」。你看了一眼扣款记录。",
            "e": {
              "cash": -80,
              "online": 5
            }
          },
          "branches": []
        },
        {
          "title": "我直播就是为了赚钱",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你放下水杯冲镜头乐了：「我不赚钱难道举着补光灯在这儿做慈善？我在淡村路尾站街的时候，怎么没见你们夸我单纯呢？」\n公屏一片「飘了」，关注数掉了一截。下播后你吐了口气。",
            "e": {
              "online": -10,
              "mind": 5
            }
          },
          "branches": []
        },
        {
          "title": "诚恳地向粉丝道歉",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你对着镜头一遍遍解释，自己没忘本，只是房租水电样样要钱，和以前不一样了。弹幕里有人刷「知错能改就行」「下次别这样了」。\n关掉直播间，你盯着黑掉的屏幕，怎么也想不明白自己到底做错了什么。",
            "e": {
              "mind": -12,
              "online": 2
            }
          },
          "branches": []
        }
      ]
    },
    {
      "id": "director_meet",
      "title": "淡村路尾：有人想记录你",
      "body": "路灯下停着一辆擦得很干净的黑色轿车。穿米色风衣的女人走过来，递给你一杯热美式，语气温和。\n「不好意思打扰你。我姓林，拍独立纪录片的。我想拍一部关于这座城市夜班女性的片子。平时主流视线里很少有人真正听你们说话，我想把你们的处境真实记录下来。」\n她把名片递到你手里，顺便问这几天能不能跟拍一点日常，酬劳按天结。",
      "enabled": true,
      "repeat": false,
      "priority": 68,
      "chance": 75,
      "weight": 1,
      "trigger": "custom",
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
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "可以，只要按天结钱",
          "hint": "+¥50 · 体力 −8 · 名声 +1 · 结识林导",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她立刻转了五十块定金，说绝不白占你时间。临上车前她回过头，很轻地补了一句：「平时上班怎么穿、怎么说话，镜头前就怎么来，不用刻意收拾。」\n车开走后，红姐把那杯热美式拿起来闻了闻：「苦得跟中药似的，这也能喝？」",
            "e": {
              "cash": 50,
              "energy": -8,
              "fame": 1,
              "mind": 2
            },
            "relations": {
              "director": 2
            },
            "flags": [
              "director_met",
              "director_joined"
            ]
          },
          "branches": []
        },
        {
          "title": "先加个微信，回头再说",
          "hint": "名声 +1 · 结识林导",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她扫了你的二维码，没有催你。「什么时候觉得方便、或者想找人聊聊，随时给我发消息。」",
            "e": {
              "fame": 1,
              "mind": 1
            },
            "relations": {
              "director": 1
            },
            "flags": [
              "director_met",
              "director_joined"
            ]
          },
          "branches": []
        },
        {
          "title": "算了，我不想上镜头",
          "hint": "不参与拍摄",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「完全理解，是我冒昧了。」她收起名片，礼貌地道了别，转身坐回副驾驶。车窗升起来很快。",
            "e": {
              "mind": 3
            },
            "flags": [
              "director_declined"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "director_shoot",
      "title": "采访：在这里你可以不用撑着",
      "body": "林导约你在淡村路尾的小饭馆做正式采访。开机前，她替你倒了杯热水，还把桌上的纸巾往你手边推了推。\n聊到平时怎么算房租、怎么应付难缠的客人，你笑着说了两句段子。她没有跟着笑，只是看着你，眼神很软。\n「你说话总爱用玩笑带过去。」她放慢声音，「其实一个人撑着挺累的吧。在我这里不用装没事，什么时候觉得最委屈、最撑不下去，慢慢说就好。」\n摄影机的小红灯一直亮着。",
      "enabled": true,
      "repeat": false,
      "priority": 80,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:director_joined",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:director_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "daysSince:director_meet",
          "op": "gte",
          "value": 2
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true,
      "choices": [
        {
          "title": "顺着她的话，说了些平时不跟人提的事",
          "hint": "+¥90 · 体力 −10 · 名声 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "屋里太安静了。你把刚来淡村路尾时被房东扣押金、半夜发烧不敢休班的事都讲了出来，说到后面嗓子有点发紧。\n她轻轻拍了拍你的手背，没有喊停。摄影师顺势把镜头推近了一截。收工时她爽快结了九十块，说谢谢你的信任。",
            "e": {
              "cash": 90,
              "energy": -10,
              "fame": 2,
              "mind": -6
            },
            "relations": {
              "director": 2
            },
            "flags": [
              "director_shot",
              "director_opened"
            ]
          },
          "branches": []
        },
        {
          "title": "「哪有那么苦，挣到钱就挺高兴的」",
          "hint": "+¥70 · 体力 −8 · 名声 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「委屈肯定有，但挣到钱去吃碗加蛋粉不就缓过来了。」你端起水杯喝了一口。\n她点点头，嘴角维持着礼貌的弧度，很快把话题绕回了「你有没有想过十年后的自己」。录完收工，她结了七十块，没多聊就走了。",
            "e": {
              "cash": 70,
              "energy": -8,
              "fame": 2,
              "mind": 4
            },
            "relations": {
              "director": 1
            },
            "flags": [
              "director_shot"
            ]
          },
          "branches": []
        },
        {
          "title": "感觉不太舒服，今天就到这儿吧",
          "hint": "+¥40 · 退出拍摄",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你起身拿了包，说晚上还要上班。她没拦你，结了四十块误工费，语气依旧客气：「抱歉，也许是我问得太深了。」",
            "e": {
              "cash": 40,
              "mind": 5
            },
            "flags": [
              "director_declined"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "director_cut",
      "title": "粗剪样片：镜头里的陌生人",
      "body": "林导发来一条加密链接，说是粗剪完成了，先让你看看。\n片子只有四十分钟。你坐在床边从头看到尾。\n你笑着聊搬去大商场、跟红姐分着吃猪脚饭、盘算存款的段落全部不见了。留下的只有你揉脚、发呆、算账皱眉的空镜；你随口讲的一句玩笑被切去了后半句，配上了昏暗色调和低沉配乐，剪成了一段麻木认命的独白。\n你发消息问她，为什么把笑的地方全剪了。\n过了半小时，她回了一段语音，语气依旧温和，甚至带着一点惋惜：「纪录片需要情绪的统一。如果留太多轻松的片段，观众会觉得你过得挺好，反而削弱了大家对你们的同情和关注。我这也是为了帮你们发声。」\n（片子即将送往欧洲影展。如果真等它出了名，足够出挑的魅力或许能让你自己站到镜头前面。）",
      "enabled": true,
      "repeat": false,
      "priority": 82,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:director_shot",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:director_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "daysSince:director_shoot",
          "op": "gte",
          "value": 3
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true,
      "choices": [
        {
          "title": "把原片链接和聊天记录存下来，不跟她争了",
          "hint": "+¥80 · 名声 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她随后转来八十块尾款，附了一句「成片字幕里有你的特别鸣谢」。你把她的语音和当初拍片时自己存下的几张花絮照打包放进了一个相册。",
            "e": {
              "cash": 80,
              "fame": 2,
              "mind": -8
            },
            "relations": {
              "director": -2
            },
            "flags": [
              "director_wrapped"
            ]
          },
          "branches": []
        },
        {
          "title": "发消息质问她，要求补足肖像费",
          "hint": "+¥150 · 名声 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你直接说，拍的时候讲好是真实记录，现在把我剪成这样，八十块打发不了。\n那头沉默了一整晚。第二天早上，她没再发语音，只安静地转过来一百五十块，拉黑前留了一句「祝你以后一切顺利」。",
            "e": {
              "cash": 150,
              "fame": 2,
              "mind": -4
            },
            "relations": {
              "director": -3
            },
            "flags": [
              "director_wrapped"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "director_cannes",
      "title": "微信未读：入围戛纳「一种关注」",
      "body": "手机弹出一则影讯推送：林导那部在淡村路尾拍的纪录片，入围了戛纳电影节「一种关注」单元。\n专访里她穿着素雅礼服，对着镜头谈论「凝视的重量」与「对底层女性尊严的守护」。报道配图是你低头数零钱的灰暗侧脸，底下写着一行注脚：片中原型至今仍在城中村的暗巷里挣扎谋生。\n她没有再联系你，倒是剧组制片代发来两百块红包，说算片子入围的答谢，并客气地提醒你不必回复。",
      "enabled": true,
      "repeat": false,
      "priority": 85,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:director_wrapped",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:director_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "daysSince:director_cut",
          "op": "gte",
          "value": 5
        },
        {
          "field": "day",
          "op": "gte",
          "value": 25
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true,
      "choices": [
        {
          "title": "接下海外媒体与品牌的邀请，飞去戛纳首映礼",
          "hint": "魅力 ≥ 32 · 余额 ≥ ¥1,000 · 隐藏结局",
          "availability": "custom",
          "conditions": [
            {
              "field": "charm",
              "op": "gte",
              "value": 32
            },
            {
              "field": "cash",
              "op": "gte",
              "value": 1000
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "你没点开那个两百块的红包。片子发酵后，有海外时尚账号翻出了你现在的公开近照。片中灰暗失语的原型，现实里体面利落，反差大到直接刷屏。你订好了飞南法的机票，品牌方随后发来首映礼邀请函和礼服。\n红毯尽头，林导正在外媒镜头前微笑致意。你踩着高跟鞋走过来时，四周的闪光灯几乎同时转向了你。",
            "e": {
              "fame": 12,
              "mind": 20
            },
            "flags": [
              "director_cannes_done"
            ],
            "end": "cannes",
            "skip": true,
            "skipReason": "受邀飞往戛纳，结束本轮人生。"
          },
          "branches": [],
          "hiddenWhenLocked": true
        },
        {
          "title": "收下两百块，把她剪掉的花絮发到网上",
          "hint": "+¥200 · 名声 +10 · 网络人气 +8 · 解锁成就，继续本局",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你收了红包，顺手把当时留在手机里的花絮和她的语音截图发了出去。没有骂人，只配了一行字：「片子里被剪掉的部分，是我笑得最开心的半小时。另外，我早就不在暗巷里挣扎了。」\n帖子很快转开了。她去南法拿她的奖，你留在这边，把原本属于你的那份关注拿了回来。",
            "e": {
              "cash": 200,
              "fame": 10,
              "online": 8,
              "mind": 12
            },
            "flags": [
              "director_cannes_done",
              "director_cannes_ach"
            ],
            "end": "director_cannes_ach"
          },
          "branches": []
        }
      ]
    },
    {
      "id": "mentor_show",
      "title": "榜一连麦：姐，这波怎么拿结果？",
      "body": "有个百万粉情感 MCN 找上门，想签你做专场直播，主题拟好了：《三句话让男人为你买单》。\n商务在微信里特意叮嘱：「老师，咱说话越狠越有转化率，最好多出点『别共情低能量男』的金句，方便切片投流。」",
      "enabled": true,
      "repeat": false,
      "priority": 79,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:mentor_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_step3",
          "op": "eq",
          "value": true
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 32
        },
        {
          "field": "online",
          "op": "gte",
          "value": 28
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "choices": [
        {
          "title": "接下专场，按我的节奏狠狠切片",
          "hint": "+¥120 · 网络人气 +4 · 名声 +3",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你在镜头前从「怎么要补偿」讲到「怎么筛掉抠门男」，金句频出。当晚切片播放破十万，后台私信里全是来问一对一付费连麦怎么排队的。",
            "e": {
              "cash": 120,
              "online": 4,
              "fame": 3,
              "mind": 4
            },
            "flags": [
              "mentor_show_done"
            ]
          },
          "branches": []
        },
        {
          "title": "不签 MCN，自己开粉丝付费群",
          "hint": "+¥80 · 网络人气 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你回了句「中间商抽成太狠，我自己干」，转头在直播间挂了个粉丝群二维码，一晚上光门槛费就进账几十块。",
            "e": {
              "cash": 80,
              "online": 2,
              "mind": 6
            },
            "flags": [
              "mentor_show_done"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "mentor_crisis",
      "title": "连麦翻车：前任本尊空降弹幕区",
      "body": "你正帮一个姐妹拆解聊天记录，弹幕突然刷出一串实名认证的小号：「我是他前男友，她自己也借了我两万没还。」公屏瞬间炸锅，有人开始倒戈骂你挑拨离间，连榜一大哥的微信也弹了过来。",
      "enabled": true,
      "repeat": false,
      "priority": 78,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:mentor_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_show_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_prog2",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:mentor_show",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "presentation": "twist",
      "choices": [
        {
          "title": "当场调出双方转账记录：真金白银面前少装无辜",
          "hint": "名声 +2 · 网络人气 +4",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你让姐妹把借条和三年转账总额全念了一遍——男方借过两万，却让女方倒贴了五万多房租。弹幕一秒反转：「算账还得看姐，嘴硬男人全现形。」",
            "e": {
              "fame": 2,
              "online": 4,
              "mind": -2
            },
            "flags": [
              "mentor_crisis_done"
            ]
          },
          "branches": []
        },
        {
          "title": "先断麦留证据，转头在粉丝群发复盘长文",
          "hint": "−¥30 · 名声 +1 · 网络人气 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没在公屏上跟疯狗对咬，截完图直接下麦，连夜发了篇「如何识别反咬一口的软饭男」。老粉反而觉得你稳得住。",
            "e": {
              "cash": -30,
              "fame": 1,
              "online": 2,
              "mind": 4
            },
            "flags": [
              "mentor_crisis_done"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "mentor_final",
      "title": "私信爆了：挽回前任陪跑课开班",
      "body": "你的直播切片已经传遍各大情感群。后台每天几百条私信问「怎么挽回前任」「怎么拿捏冷暴力男」「姐，能不能一对一陪跑」。\n助理把课表排到了下个月，报价单分成三档：「七天止损速成班」「三十天挽回前任实战陪跑」「高阶大女主私人订制」。她问你今晚还用不用去街上。",
      "enabled": true,
      "repeat": false,
      "priority": 97,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:mentor_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_show_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_crisis_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_prog4",
          "op": "eq",
          "value": true
        },
        {
          "field": "day",
          "op": "gte",
          "value": 20
        },
        {
          "field": "daysSince:mentor_show",
          "op": "gte",
          "value": 3
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 55
        },
        {
          "field": "online",
          "op": "gte",
          "value": 55
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true,
      "choices": [
        {
          "title": "签下大单，正式开班变现",
          "hint": "结束本局 · 达成 SR 结局",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把原本跑夜班的工牌扔进抽屉，换上西装坐到环形补光灯前。「欢迎来到第一期挽回前任陪跑营，」你对着摄像头笑了一下，「先记住第一条：眼泪换不来结果，学会算账才能。」",
            "e": {
              "mind": 10
            },
            "end": "mentor",
            "skip": true,
            "skipReason": "开班变现，结束本轮人生。"
          },
          "branches": []
        },
        {
          "title": "只接零散咨询，不搞重资产陪跑",
          "hint": "+¥150 · 继续本局",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你划掉了那几张动辄上万的课程报价单：「陪跑太耗精力了，有这工夫我还不如按点播完下班。」关掉电脑，今晚照常出门吹风。",
            "e": {
              "cash": 150,
              "mind": 8
            },
            "flags": [
              "mentor_final_declined"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "fem_show",
      "title": "热搜词条：这女主播也太冲了",
      "body": "你的直播切片被搬到男频论坛挂了一整晚。后台私信塞满了匿名男网友的谩骂，什么「恨嫁」「戾气重」「长这样谁看得上」全刷了出来。\n红姐看了一眼你的手机屏幕，问：「要不要先避避风头，关几天评论？」",
      "enabled": true,
      "repeat": false,
      "priority": 79,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fem_step3",
          "op": "eq",
          "value": true
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 32
        },
        {
          "field": "online",
          "op": "gte",
          "value": 28
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "choices": [
        {
          "title": "把私信挂公屏，顺手展示战力",
          "hint": "+¥75 · 战力 +3 · 名声 +4 · 网络人气 +4",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把最恶心的几条私信全截了图置顶，开播时单手拎起一桶矿泉水：「嘴这么硬，有本事线下别捂着裆跑。」那天直播间挤满了女粉，打赏直接盖过了黑评。",
            "e": {
              "cash": 75,
              "power": 3,
              "fame": 4,
              "online": 4,
              "mind": 4
            },
            "flags": [
              "fem_show_done"
            ]
          },
          "branches": []
        },
        {
          "title": "拉黑一群人，去线下跟红姐加练",
          "hint": "+¥40 · 战力 +4 · 红姐好感 +2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「跟那群下水道耗什么神。」你一键开启全员拉黑，出门陪红姐练了一下午腿法。当晚播起防身术，在线人数反而创新高。",
            "e": {
              "cash": 40,
              "power": 4,
              "mind": 6
            },
            "relations": {
              "hong": 2
            },
            "flags": [
              "fem_show_done"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "fem_crisis",
      "title": "品牌撤单：他们说你「太挑事，不够柔和」",
      "body": "原本谈好的一单日用品推广临时放了鸽子，甲方在微信里客气地劝你：「能不能把『恶心男』改成『部分低素质人士』？粉丝爱看，可金主怕被冲啊。」当晚你的直播间推流也跟着掉了一截。",
      "enabled": true,
      "repeat": false,
      "priority": 78,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fem_show_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fem_prog2",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:fem_show",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "presentation": "danger",
      "choices": [
        {
          "title": "宁可不接，直接把甲方劝退话术念出来",
          "hint": "名声 +3 · 网络人气 +4 · 战力 +1",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你连产品都没拆，对着镜头把甲方的消息一字不漏念了一遍：「想赚女人的钱又嫌女人嘴硬，天底下哪有这么便宜的事。」评论区女粉直接把别的链接刷空了。",
            "e": {
              "fame": 3,
              "online": 4,
              "power": 1,
              "mind": -2
            },
            "flags": [
              "fem_crisis_done"
            ]
          },
          "branches": []
        },
        {
          "title": "先把单退了，找红姐线下吃顿铁锅炖",
          "hint": "−¥45 · 红姐好感 +1",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把手机扣在桌上，跟红姐和小丽在夜宵摊碰了杯啤酒。「网上那群金主爹别伺候了，」红姐夹了块排骨放你碗里，「真有姐妹找你学防身，一样能养活自己。」",
            "e": {
              "cash": -45,
              "mind": 10
            },
            "relations": {
              "hong": 1
            },
            "flags": [
              "fem_crisis_done"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "fem_tech_expose",
      "title": "热帖扒皮：「自然女主播的鼻子是原装的吗？」",
      "body": "有人翻出你早年没做过项目时的旧照，和昨晚直播切片拼在一起挂上了同城热帖。\n评论区瞬间两极反转：「嘴上叫姐妹退医美卡，自己偷偷做全套？」「到底哪个才是真的你？」\n后台私信还在不停闪，等你的只有一句话。",
      "enabled": true,
      "repeat": false,
      "priority": 81,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "tech",
          "op": "gte",
          "value": 3
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "presentation": "twist",
      "choices": [
        {
          "title": "硬掰到底：「花自己的钱折腾自己的脸，轮得到谁教？」",
          "hint": "名声 +2 · 网络人气 +3",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你直接把帖子投上公屏，冷笑了一声：「以前被审美绑架花了冤枉钱怎么了？老娘整没整关男人屁事，花自己钱悦己碍着谁了。」弹幕先愣了两秒，紧接着黑红热度一块往上窜。",
            "e": {
              "fame": 2,
              "online": 3,
              "mind": -4
            },
            "flags": [
              "fem_tech_spun"
            ]
          },
          "branches": []
        },
        {
          "title": "花钱公关删帖，顺便让医美院撤掉旧宣传照",
          "hint": "−¥120 · 名声 +1",
          "availability": "custom",
          "conditions": [
            {
              "field": "cash",
              "op": "gte",
              "value": 120
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "你连夜找中间人砸钱把那几张旧海报和对比帖压了下来。手机总算清静了，就是看着扣款短信心里咯噔了一下。",
            "e": {
              "cash": -120,
              "fame": 1,
              "mind": 3
            },
            "flags": [
              "fem_tech_hushed"
            ]
          },
          "branches": []
        },
        {
          "title": "当场卸妆认账：以前焦虑过，以后真封针",
          "hint": "战力 +1 · 魅力 −2",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拿卸妆湿巾把妆抹掉，指了指鼻梁：「行，以前确实打过几针。当年傻，天天想着怎么更好看才好卖钱，现在清醒了——以后不折腾这张脸了。」真粉反而被这句实话留住了。",
            "e": {
              "charm": -2,
              "power": 1,
              "mind": 8
            },
            "flags": [
              "fem_tech_confessed"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "fem_night_clash",
      "title": "夜班遇熟脸：他刚刚在刷你的直播切片",
      "body": "今晚遇见的男客刚坐定没几分钟，低头刷起短视频。手机公放里突然响起你再熟悉不过的声音——正是昨晚直播间里你骂「妈宝男、团购男听着都耗氧」那段高赞切片。\n他抬起头盯着你的脸愣了三秒，咧嘴笑了：\n「哟，这不是网上骂男人最狠那位女主播吗？怎么，网上骂完，晚上还得下来赚我们钱啊？」",
      "enabled": true,
      "repeat": false,
      "priority": 82,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "seen:fem_show",
          "op": "eq",
          "value": true
        },
        {
          "field": "energy",
          "op": "gte",
          "value": 15
        },
        {
          "field": "mind",
          "op": "gte",
          "value": 16
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 2,
      "cooldown": 4,
      "presentation": "danger",
      "choices": [
        {
          "title": "直接掀桌走人：老娘不赚这口受气钱",
          "hint": "需战力 ≥ 14 · 战力 +2 · 名声 +2 · 今晚休班",
          "availability": "custom",
          "conditions": [
            {
              "field": "power",
              "op": "gte",
              "value": 14
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "你一把按住他的手机屏幕，顺手抄起桌上的矿泉水瓶：「滚。网上骂你是免费做慈善，线下老娘不伺候。」男的被你那股劲吓住，灰溜溜拎包先撤。你今晚没挣到一分钱，气却是顺透了。",
            "e": {
              "power": 2,
              "fame": 2,
              "mind": 10
            },
            "skip": true,
            "skipReason": "当场掀桌拒接，今晚休班。",
            "flags": [
              "fem_night_walkout"
            ]
          },
          "branches": []
        },
        {
          "title": "面不改色反讽：「骂归骂，该收你钱一分不少」",
          "hint": "网络人气 +2 · 今晚收益提高",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「怎么，听两句真话就破防了？」你靠在椅背上点起烟，「网上是免费科普，线下是一口价服务——加钱就接着聊，不加就换下一位。」他脸色青一阵白一阵，反而憋着一口气甩了高价单。",
            "e": {
              "online": 2,
              "mind": -6
            },
            "mult": 1.3,
            "flags": [
              "fem_night_cynical"
            ]
          },
          "branches": []
        },
        {
          "title": "低头装没听见，默默把这班撑完",
          "hint": "正常结算夜班",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你扯了扯嘴角没接话，低头伸手替他倒酒。他得意地晃着手机又把你那段切片循环了一遍。下班走回出租屋时，你把手机里没来得及关的美颜相机卸载了。",
            "e": {
              "mind": -10
            },
            "flags": [
              "fem_night_endured"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "fem_final",
      "title": "平台约谈：请适当软化女性向言论",
      "body": "运营给你发来长长一段整改通知，说接到大量男性用户投诉你「言辞过激、制造对立、不尊重观众审美」，要求你下周起重新开启美颜滤镜，并多播点温和互动。\n与此同时，一群常看你直播的自然女粉丝凑了一笔场地定金，在市区租下了一间带沙袋的独立小拳馆和录音室，问你愿不愿意转战线下带她们练。",
      "enabled": true,
      "repeat": false,
      "priority": 97,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fem_show_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fem_crisis_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fem_prog4",
          "op": "eq",
          "value": true
        },
        {
          "field": "day",
          "op": "gte",
          "value": 20
        },
        {
          "field": "daysSince:fem_show",
          "op": "gte",
          "value": 3
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 55
        },
        {
          "field": "online",
          "op": "gte",
          "value": 55
        },
        {
          "field": "power",
          "op": "gte",
          "value": 20
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true,
      "choices": [
        {
          "title": "不去迎合，直接换场",
          "hint": "战力 ≥ 20 · 达成 SR 结局",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你给运营回了一句「美颜你自己留着用吧」，随后注销了直播后台。三天后，女子防身拳馆的铁门拉开，沙袋旁架着两支收音麦。你脱下高跟鞋换上运动袜：「第一节课先不讲大道理，先学怎么一脚踢碎下三路。」",
            "e": {
              "mind": 12
            },
            "end": "fem",
            "skip": true,
            "skipReason": "创办女子防身馆与播客，结束本轮人生。"
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "tech",
                  "op": "lte",
                  "value": 1
                }
              ],
              "result": {
                "text": "粉丝代表盯着你素净的脸笑了一声：「姐，我们最服的就是你连玻尿酸都没凑过热闹，全靠自己一拳一脚熬到今天。」\n你给运营回了一句「美颜你自己留着用吧」，随后注销了直播后台。三天后，女子防身拳馆的铁门拉开，沙袋旁架着两支收音麦：「第一节课先学怎么一脚踢碎下三路。」",
                "e": {
                  "mind": 15
                },
                "end": "fem",
                "skip": true,
                "skipReason": "以纯天然战力创办女子防身馆与播客，结束本轮人生。"
              }
            },
            {
              "conditions": [
                {
                  "field": "tech",
                  "op": "gte",
                  "value": 3
                }
              ],
              "result": {
                "text": "运营在整改通知最后加了句阴阳怪气的话：「你顶着这张做过医美的脸去开『自然女拳馆』，不怕学员线下穿帮？」\n「老娘当年吃夜班饭花在自己脸上的钱，碍着你哪根骨头了？」你反手把后台注销。三天后拳馆铁门拉开，你套上运动背心站在沙袋前——人设真假随别人嚼，这一拳实打实能打断肋骨。",
                "e": {
                  "mind": 12
                },
                "end": "fem",
                "skip": true,
                "skipReason": "撕掉双标标签转战线下拳馆，结束本轮人生。"
              }
            }
          ]
        },
        {
          "title": "先敷衍着平台，白天照常自己过",
          "hint": "+¥120 · 战力 +2 · 继续本局",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你顺手给平台回了句「收到，正在整改」，转头关掉滤镜参数继续按自己的脾气播。反正流量是自己的，拳头也是自己的。",
            "e": {
              "cash": 120,
              "power": 2,
              "mind": 8
            },
            "flags": [
              "fem_final_declined"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "sub_show",
      "title": "地下策展：你成了城中村赛博圣女",
      "body": "一个独立艺术空间和某暗黑潮牌联名发来邀约，说你在塑料凳和坏路灯底下的抽象直播被海内外青年当成了「当代后现代行为艺术经典」，想请那只塑料凳去展厅C位出展。",
      "enabled": true,
      "repeat": false,
      "priority": 79,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:sub_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:sub_step3",
          "op": "eq",
          "value": true
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 32
        },
        {
          "field": "online",
          "op": "gte",
          "value": 28
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "choices": [
        {
          "title": "把塑料凳打包，认真配合做一场行为艺术",
          "hint": "+¥130 · 名声 +3 · 网络人气 +4",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "展厅开幕那天，一群穿全黑衣服的年轻人围着那只五块钱的塑料凳沉默拍照。你坐在展台角落里啃鸡爪，策展人激动地说：「太对了，就是这个松弛感。」",
            "e": {
              "cash": 130,
              "fame": 3,
              "online": 4,
              "mind": 5
            },
            "flags": [
              "sub_show_done"
            ]
          },
          "branches": []
        },
        {
          "title": "不去城里凑热闹，找小婷仙子开个光",
          "hint": "+¥65 · 名声 +2 · 网络人气 +4",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你回街口请小婷摸了摸你的补光灯和手机壳。小婷淡定地点了点头：「行了，现在连Wi-Fi信号都高级了。」当晚开播热度翻倍。",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 4,
              "mind": 10
            },
            "flags": [
              "sub_show_done"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "sub_crisis",
      "title": "全网打假：城中村生活被质疑摆拍",
      "body": "一条十万赞的吐槽视频说你「住城中村破出租屋全是MCN搭的影棚」，评论区甚至按塑料凳型号给你「扒假」，连房东大爷都拿着手机上来敲门问：「靓女，他们说我这栋楼是摄影基地，是不是要加场租啊？」",
      "enabled": true,
      "repeat": false,
      "priority": 78,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:sub_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:sub_show_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:sub_prog2",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:sub_show",
          "op": "gte",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "stream",
        "indie_content"
      ],
      "presentation": "comedy",
      "choices": [
        {
          "title": "拉着房东一起入镜：现场展示漏水天花板",
          "hint": "−¥20 · 名声 +2 · 网络人气 +4",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把房东大爷请进镜头，顺手拍了墙角起皮的墙纸和电瓶车充电插排：「真要租影棚谁请得起这位收租公。」弹幕笑疯，顺便给大爷也截出一套表情包。",
            "e": {
              "cash": -20,
              "fame": 2,
              "online": 4,
              "mind": 4
            },
            "flags": [
              "sub_crisis_done"
            ]
          },
          "branches": []
        },
        {
          "title": "不解释真假，把质疑弹幕印成塑料凳贴纸",
          "hint": "名声 +2 · 网络人气 +3",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你在直播间一句没辩，把「剧本」「摆拍」截下来打印贴在红塑料凳上，开播默不作声敲了二十分钟电子木鱼。黑粉骂累了，反倒转粉留了下来。",
            "e": {
              "fame": 2,
              "online": 3,
              "mind": 6
            },
            "flags": [
              "sub_crisis_done"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "sub_final",
      "title": "异象突现：淡村路尾二代目显灵",
      "body": "你的抽象直播已经彻底出圈，每天夜里有一群年轻人专程来淡村路尾那盏坏路灯下打卡许愿，连同行的塑料凳都供成了打卡圣地。\n今晚开播前，路灯突然「滋啦」一声闪成紫粉色的霓虹光。小婷不知什么时候站在街角，朝你微微点了点头：「修炼得不错，差不多可以一起飞升了，靴靴。」",
      "enabled": true,
      "repeat": false,
      "priority": 97,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "flag:sub_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:sub_show_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:sub_crisis_done",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:sub_prog4",
          "op": "eq",
          "value": true
        },
        {
          "field": "day",
          "op": "gte",
          "value": 20
        },
        {
          "field": "daysSince:sub_show",
          "op": "gte",
          "value": 3
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 55
        },
        {
          "field": "online",
          "op": "gte",
          "value": 55
        }
      ],
      "system": "normal",
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "dayMessage": true,
      "choices": [
        {
          "title": "踏上塑料凳，原地飞升成圣",
          "hint": "结束本局 · 达成 SR 结局",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你微笑着闭上眼睛，拎起手边的环形补光灯当成光环顶在脑后，连人带塑料凳缓缓离地三寸。街口所有的直播手机在同一秒自动对焦，屏幕里只剩一片神圣的城中村紫光。",
            "e": {
              "mind": 15
            },
            "end": "sub",
            "skip": true,
            "skipReason": "与小婷一同羽化飞升，结束本轮人生。"
          },
          "branches": []
        },
        {
          "title": "红尘里还有几个钱没赚完，晚点再飞",
          "hint": "+¥150 · 继续本局",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你朝小婷摆了摆手：「仙子你先走一步，我这期广告尾款还没结呢。」落地继续开了场直播，弹幕直呼好接地气的神仙。",
            "e": {
              "cash": 150,
              "mind": 10
            },
            "flags": [
              "sub_final_declined"
            ]
          },
          "branches": []
        }
      ]
    },
    {
      "id": "d1_mic_battle",
      "title": "金嗓子 · 谁切了大哥的歌",
      "body": "包厢里买单的包总正闭着眼飙《海阔天空》的高音，旁边喝上头的跟班小刘突然手欠，跑到点歌台啪地一声把歌切成了自己的饶舌，还冲你喊：「小妹，把麦递给我！」\n伴奏瞬间断在半空。包总脸一下拉了下来，手里半杯威士忌往茶几上一墩，斜眼看着你：「小妹，你说说，今晚这麦该谁拿？」",
      "enabled": true,
      "repeat": false,
      "priority": 52,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 1
        },
        {
          "field": "job",
          "op": "eq",
          "value": "ktv"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "立刻切回原曲，顺手把主麦塞回包总手里",
          "hint": "魅力判定 · 成则本班客卡收益 ×1.5 + ¥50 小费",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你夸得太生硬，包总冷哼一声把麦往沙发上一扔：「行了，没意思，唱个歌都跟走流程似的。」一屋子人尴尬到散场。",
            "e": {
              "mind": -8
            },
            "mult": 0.7
          },
          "branches": [
            {
              "conditions": [
                {
                  "field": "charm",
                  "op": "gte",
                  "value": 12
                }
              ],
              "result": {
                "text": "你按下一键重唱，顺手把小刘手里的麦抽回来塞进包总手里，带头鼓掌：「刚才机器卡了！包总刚才那句高音原唱都不如您，接着唱！」包总嘴角压不住地往上翘，当场抽了张现金塞进你手心。",
                "e": {
                  "cash": 50,
                  "energy": -6
                },
                "mult": 1.5
              }
            }
          ]
        },
        {
          "title": "把副麦塞给小刘，起哄让两位摇大话骰决胜负",
          "hint": "酒水提成 +¥60 · 体力 −12",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拎起两个骰盅往桌上一扣：「光唱多没劲，谁赢五局谁霸麦！」两边果然上头摇起了大话骰，你趁机起哄开了半打啤酒，光开瓶提成就多赚了一截。",
            "e": {
              "cash": 60,
              "energy": -12,
              "mind": -4
            }
          },
          "branches": []
        },
        {
          "title": "谁的面子也不给，拎着冰桶退场换台",
          "hint": "今晚休班 · 体力 +15",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「两位老板慢慢玩，我去给隔壁送冰块。」你懒得夹在酒局中间当炮灰，转身出了包厢门，在走廊里吹了半小时风。",
            "e": {
              "energy": 15,
              "mind": 10
            },
            "skip": true,
            "skipReason": "躲开酒局风波，今晚休班。"
          },
          "branches": []
        }
      ]
    },
    {
      "id": "d1_ktv_rules",
      "title": "金嗓子 · 素场还是荤场",
      "body": "交班时，领班拿笔敲着排班本训话：「都给我分清楚，咱是量贩混场，不是路边小黑屋！今晚两间房自己挑：202 是一帮来过生日的大学生，就图热闹；VIP1 是包工头，嫌小妹端酒慢，点名要『会来事、放得开』的。」",
      "enabled": true,
      "repeat": false,
      "priority": 55,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 1
        },
        {
          "field": "job",
          "op": "eq",
          "value": "ktv"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "进 VIP1，陪包工头喝好推酒",
          "hint": "本班必出 SR 客卡 · 体力 −14",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你拎着冰桶推开 VIP1 的门，先替大哥把酒满上：「今天这顿酒我陪您喝痛快。」包工头大手一挥，果盘洋酒直接按顶配点。",
            "e": {
              "energy": -14,
              "mind": -10
            },
            "force": "SR"
          },
          "branches": []
        },
        {
          "title": "去 202 大学生包厢，拍手凑热闹",
          "hint": "不抽客卡 · 领底薪 +¥35 小费 · 体力 −4",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "一屋子大学生光顾着自己抢麦嘶吼，你坐在角落负责开啤酒、在副歌跟着鼓掌，顺便吃了半盘西瓜，安全又省心。",
            "e": {
              "cash": 35,
              "energy": -4,
              "mind": 6
            },
            "noCard": true
          },
          "branches": []
        },
        {
          "title": "说嗓子哑了，留在吧台擦杯子",
          "hint": "不抽客卡 · 仅领底薪 · 体力 +12",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你找借口蹲在吧台后头擦了一晚杯子，底薪照拿，一滴酒也没沾。",
            "e": {
              "energy": 12,
              "mind": 4
            },
            "noCard": true
          },
          "branches": []
        }
      ]
    },
    {
      "id": "d1_neon_gap",
      "title": "天下人间 · 城中村房租翻倍了",
      "body": "天下人间门口的霓虹灯亮得睁不开眼。楼下便利店的关东煮涨了一倍，连领班抽的烟都换了牌子。红姐发语音问你今晚回不回淡村挤一挤，还是干脆在市区拼个隔断。",
      "enabled": true,
      "repeat": false,
      "priority": 45,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "掏 ¥60 跟姐妹拼个近一点的合租隔断",
          "hint": "−¥60 · 体力 +20 · 红姐与小丽好感 +1",
          "availability": "custom",
          "conditions": [
            {
              "field": "cash",
              "op": "gte",
              "value": 60
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "你转了六十块定金。隔断间只有一张床加半面镜子，好在离上班的楼道就五分钟，半夜收工不用再在路边等黑车。",
            "e": {
              "cash": -60,
              "energy": 20,
              "mind": 6
            },
            "relations": {
              "hong": 1,
              "li": 1
            }
          },
          "branches": []
        },
        {
          "title": "不花这冤枉钱，今晚多接一轮硬扛着补差价",
          "hint": "本班客卡收益 ×1.35 · 体力 −12",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "「省一晚是一晚。」你把高跟鞋带子系紧了半圈，决定今晚只要有人点单就硬扛着多陪一轮，把这几天的差价挣回来。",
            "e": {
              "energy": -12,
              "mind": -8
            },
            "mult": 1.35
          },
          "branches": []
        },
        {
          "title": "新地盘第一晚不硬撑，提前回去歇着",
          "hint": "今晚休班 · 体力 +30",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你关掉工作群通知，坐末班公交回老出租屋睡了个踏实觉。",
            "e": {
              "energy": 30,
              "mind": 8
            },
            "skip": true,
            "skipReason": "提前回老地方休息，今晚休班。"
          },
          "branches": []
        }
      ]
    },
    {
      "id": "d1_vip_rumor",
      "title": "天下人间 · 万o广场的入场券",
      "body": "凌晨两点，天下人间门口停着一辆刚从万o广场散场过来的网约车。下来补妆的两个熟面孔正聊天：「那边底薪比这儿高一半，就是挑人，连妆画土了领班都要让你回去重画。」",
      "enabled": true,
      "repeat": false,
      "priority": 50,
      "chance": 100,
      "weight": 1,
      "trigger": "custom",
      "conditions": [
        {
          "field": "district",
          "op": "eq",
          "value": 1
        }
      ],
      "system": "normal",
      "schedule": "normal",
      "maxWait": 3,
      "cooldown": 4,
      "choices": [
        {
          "title": "请她俩喝热豆浆，打听万o那边的妆造门道",
          "hint": "−¥35 · 魅力 +2",
          "availability": "custom",
          "conditions": [
            {
              "field": "cash",
              "op": "gte",
              "value": 35
            }
          ],
          "outcome": "custom",
          "result": {
            "text": "你花了三十五块请她俩吃夜宵，顺便记下了市中心场子流行的妆容路数和手环规矩。",
            "e": {
              "cash": -35,
              "charm": 2,
              "mind": 2
            }
          },
          "branches": []
        },
        {
          "title": "现学现卖改个浓妆，今晚照这标准站灯光底下",
          "hint": "本班必出 R 级客卡 · 体力 −10",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你对着车窗反光把口红涂得更艳了些，站回门口灯光底下。没过多久，还真有个穿西装的熟客顺眼走了过来。",
            "e": {
              "energy": -10,
              "mind": -4
            },
            "force": "R"
          },
          "branches": []
        },
        {
          "title": "少听闲话，今晚接个熟客稳单直接收工",
          "hint": "固定夜间收益 ¥145（不抽客卡） · 体力 −12",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "别人的故事当不得饭吃。你低头回了个老熟客的微信，干完一单固定包场直接打卡下班。",
            "e": {
              "energy": -12
            },
            "fixedNightPay": 145,
            "skipReason": "固定包场单已结算。"
          },
          "branches": []
        }
      ]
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
            "老板顺手给你煎了个溏心蛋！加蛋果然是淡村路尾最高配置。",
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
      "exampleHint": "战力 +2 · 体力 −12",
      "exampleFlavor": "不一定打得过，但不能输在气势。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "红姐说头发是消耗品，尊严不是。",
        "e": {
          "power": 2,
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
          "label": "女权人设下偷偷医美",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你戴着鸭舌帽和黑口罩从医美店后门溜进去。前台小姑娘凑过来压低声音：「姐，我天天看你直播骂人劝姐妹别容貌焦虑呢，今天还是老项目？」你含糊哼了一声，签了匿名隐私协议。",
            "麻药敷在脸上的时候，手机还在后台震个不停——全是粉丝私信问你「自然女到底怎么养出这么紧致的下颌线」。你闭着眼在心里默念：闭嘴，交钱。",
            "医生拿着针剂笑着夸你：「好多小女生拿着你直播截图来照着填呢。」你盯着天花板没接话，等会儿回去还得接着开麦劝退医美。"
          ]
        },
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
            "老板举起镜子：「姐，看看满意不？」你盯着镜子里的人看了半天——这回连亲妈来了都得核对身份证吧！"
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
            "你翻出术前术后对比照，对着屏幕愣了两秒——妈呀，这哪是微调，这是直接换代了！"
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
      "exampleHint": "名声 +1～4 · 网络人气 +2～6 · 体力 −9",
      "exampleFlavor": "互联网有没有记忆不清楚，房东肯定有。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "直播间三个人，你、红姐，以及一个卖减肥药的机器人。",
        "e": {
          "fame": 1,
          "cash": 5,
          "energy": -9,
          "online": 2
        },
        "flags": [
          "stream_started"
        ],
        "indie": 1
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step1",
              "stream_started"
            ]
          }
        }
      ],
      "slot": "main",
      "textPool": [
        {
          "label": "mentor_program:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "刚给一个姐妹改完分手后挽回前任的试探话术，手机就收到她发来的喜报和续费转账。你把截图打码，顺手发进了今晚的直播预告里。",
            "剪辑师问这一期的标题怎么起比较抓人。你说：「就叫『别跟前任讲道理，直接让他花钱买教训』。」"
          ]
        },
        {
          "label": "mentor_consult:账号冲突后的经验",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_blocked",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "连麦观众问：「男朋友让我把社交号全注销了，我是不是该听他的？」你喝了口水：「姐妹，退路和底牌全交出去的那一刻，你在他那儿就已经不值钱了。」"
          ]
        },
        {
          "label": "mentor_consult:经历过牛郎店",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "hostSpent",
              "op": "gte",
              "value": 500
            }
          ],
          "texts": [
            "观众问：「为什么花钱的是我，怕失去的还是我？」你刚在手机上划掉牛郎店的排班群，淡淡回了句：「因为你把消费当成了投资，而人家把你当成季度指标。」"
          ]
        },
        {
          "label": "mentor_consult:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「他每次惹我生气都只会说多喝热水，但我又舍不得分。」你敲了敲桌子：「舍不得是因为沉没成本高，不是因为他值钱。及时止损，下一位。」",
            "「姐，他朋友圈从来不发我，是不是性格内向？」你直接笑了：「他对你内向，对刷抖音可一点不内向。少给他找补，先把房租和存款攥自己手里。」",
            "「他说等明年升职就跟我结婚。」你扫了眼时间：「画饼这种低成本运营话术你也信？听见这种话直接回一句：行，先转两千定金看看诚意。」"
          ]
        },
        {
          "label": "fem_program:战神或逃脱经历",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:xz_survived",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你顺嘴讲了那晚一脚踹翻歹徒的事。「平时总有人劝女生柔弱一点讨人喜欢。要我真柔弱了，现在连骨灰盒都找不着。」公屏瞬间被礼物刷屏。"
          ]
        },
        {
          "label": "fem_conflict:高医美弹幕反讽",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "fem_tech_irony",
          "texts": [
            "你刚对着镜头说完「花钱买罪受的玻尿酸趁早退卡」，弹幕里忽然飘过一条：「姐，你山根在环形灯下怎么透着一道粉光？」你不动声色把补光灯往后挪了两寸。",
            "后台突然弹出一条医美机构回访短信：「亲，恢复期记得忌口，下月复诊送小气泡。」你盯着屏幕停了两秒，面不改色地切回直播间继续批斗容貌焦虑。"
          ]
        },
        {
          "label": "fem_conflict:白昼夜班撕裂",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "day",
              "op": "gte",
              "value": 8
            }
          ],
          "chance": 40,
          "maxUses": 2,
          "key": "fem_night_irony",
          "texts": [
            "刚在直播间喊完「姐妹们少给男人提供情绪价值，不沾男不伺候人」，微信紧接着就弹出一句昨晚男客发来的「妹子今晚几点上班」。你反手把手机扣在桌上，继续练下一组深蹲。",
            "下播关掉环形灯的那一秒，房间突然安静下来。桌上左半边放着刚录完播客的哑铃和护腕，右半边还摊着今晚夜班要用的小包和高跟鞋。"
          ]
        },
        {
          "label": "fem_program:日常",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的来私信问我『脾气这么差将来怎么嫁人』。我回了他四个字：关我屁事。不沾男不伺候人，每天睡醒自己数钱不香吗。」",
            "镜头里的你穿着运动背心，肩膀线条利落干脆。评论区全在刷「姐教教斜方肌怎么练」「今天也退掉了一个想PUA我的男的」。"
          ]
        },
        {
          "label": "fem_consult:自然女无科技加成",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "lte",
              "value": 1
            }
          ],
          "texts": [
            "你对着镜头扯了扯原生短发：「有些男的嘴上喊着要找纯天然，结果连我熬夜黑眼圈都嫌弃。别惯着，花钱买罪受的医美项目趁早退卡，把钱省下来买哑铃和蛋白粉。」弹幕刷满「自然女爽死了」。",
            "有人在公屏问怎么变美才招人喜欢。「美你个头，」你举起水桶做了十个弯举，「练出一拳能把醉汉打趴的胳膊，比什么玻尿酸都管用。」"
          ]
        },
        {
          "label": "fem_consult:日常吐槽恶心男客",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的给那么点钱，坐下先问我为什么不从良，跟我讲了二十分钟稳定压倒一切。」你翻了个白眼，「他那张嘴要是有他头发丝一半少，这世界都清净了。」",
            "「最绝的是四个男的一起进门搞团购。我当时就想，这四个人凑一块儿能凑出半个正常人脑子吗？以后遇到这种直接踹出去，少废话。」",
            "「还有那种三十好几的妈宝男、开口就是世上没有好女人的离异男。说真的，听他们张嘴呼吸我都觉得耗氧，每天多练两组深蹲纯粹是为了心情舒畅。」",
            "你找红姐借了双护腕套上，在镜头前演示怎么一脚踹倒借酒撒泼的男人。「姐妹们记好，能动手绝不跟他讲道理，跑不过再喊姐妹一起上。」"
          ]
        },
        {
          "label": "sub_program:日常",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "粉丝现在已经不叫你主播了，一进门全在刷「拜见二代目仙子」。你把电子木鱼搬上桌，敲一下收一句「天啦噜」。",
            "品牌方寄来一堆奇形怪状的未来风墨镜让你带货。你反手把墨镜戴在红姐的电瓶车后视镜上，链接三秒卖空。"
          ]
        },
        {
          "label": "sub_consult:小婷仙子联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:ting_revealed",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你借来小婷那只传说中的塑料凳摆在镜头正中央，开播第一句先双手合十：「欢迎各位粉丝进入修行现场，今天不努力的难逃一吸惹。」公屏瞬间全是「吸吸仙气」「天啦噜」。",
            "有人在弹幕问主播怎么永远这么人淡如菊。你面无表情地吸溜完最后一口炒粉，用气声说了句：「只是天生就是高级脸，靴靴。」打赏特效当场卡死手机。"
          ]
        },
        {
          "label": "sub_consult:科技翻车联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "texts": [
            "你故意对着手机开十层反向美颜滤镜，人脸识别当场把你识别成了一盏LED灯。弹幕狂欢：「主播已经不是碳基生物了」「建议直接申报非遗」。",
            "你把去医院修图、办快递刷脸失败的截图做成PPT放出来做「赛博人类学讲座」，底下居然真有几个潮牌买手跑来私信问联名。"
          ]
        },
        {
          "label": "sub_consult:日常抽象",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你把昨晚遇到的「永动机民间科学家」和「问自己红头发像不像韩信」的客人语录编成赛博念经音频循环播放，在线人数稳稳停在四位数。",
            "今天你什么整活都没干，就拿手机架着拍淡村路尾那盏一闪一闪的坏路灯，配字「赛博悟道中」。两万人跟着静静盯了半小时。"
          ]
        },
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
            "有人把你的翻白眼截成了表情包，转了一万多次！你本人还没它忙。"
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
            "刚开播就有熟面孔打招呼：「姐，我昨天也在，今天准时签到！」",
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
            "收工刚坐上公交，手机「叮」一声到账！还得是日结踏实啊！",
            "领队问明天还来不来，你说看心情。领完日结走人，谁也管不着谁。"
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
      "exampleHint": "底薪 ¥25 · 客卡抽成 60% · SSR 3%",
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
      "exampleTitle": "前往 天下人间",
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
      "exampleHint": "直播礼物 ¥15～55 · 名声 +1 · 网络人气 +2 · 体力 −8",
      "exampleFlavor": "一人公司，全年无休。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "有人发弹幕问你有没有团队。你说有，前台后台都是我。",
        "e": {
          "cash": 26,
          "fame": 1,
          "energy": -8,
          "online": 2
        },
        "flags": [
          "stream_started"
        ]
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step1",
              "stream_started"
            ]
          }
        }
      ],
      "slot": "main",
      "textPool": [
        {
          "label": "mentor_program:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "刚给一个姐妹改完分手后挽回前任的试探话术，手机就收到她发来的喜报和续费转账。你把截图打码，顺手发进了今晚的直播预告里。",
            "剪辑师问这一期的标题怎么起比较抓人。你说：「就叫『别跟前任讲道理，直接让他花钱买教训』。」"
          ]
        },
        {
          "label": "mentor_consult:账号冲突后的经验",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_blocked",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "连麦观众问：「男朋友让我把社交号全注销了，我是不是该听他的？」你喝了口水：「姐妹，退路和底牌全交出去的那一刻，你在他那儿就已经不值钱了。」"
          ]
        },
        {
          "label": "mentor_consult:经历过牛郎店",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "hostSpent",
              "op": "gte",
              "value": 500
            }
          ],
          "texts": [
            "观众问：「为什么花钱的是我，怕失去的还是我？」你刚在手机上划掉牛郎店的排班群，淡淡回了句：「因为你把消费当成了投资，而人家把你当成季度指标。」"
          ]
        },
        {
          "label": "mentor_consult:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「他每次惹我生气都只会说多喝热水，但我又舍不得分。」你敲了敲桌子：「舍不得是因为沉没成本高，不是因为他值钱。及时止损，下一位。」",
            "「姐，他朋友圈从来不发我，是不是性格内向？」你直接笑了：「他对你内向，对刷抖音可一点不内向。少给他找补，先把房租和存款攥自己手里。」",
            "「他说等明年升职就跟我结婚。」你扫了眼时间：「画饼这种低成本运营话术你也信？听见这种话直接回一句：行，先转两千定金看看诚意。」"
          ]
        },
        {
          "label": "fem_program:战神或逃脱经历",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:xz_survived",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你顺嘴讲了那晚一脚踹翻歹徒的事。「平时总有人劝女生柔弱一点讨人喜欢。要我真柔弱了，现在连骨灰盒都找不着。」公屏瞬间被礼物刷屏。"
          ]
        },
        {
          "label": "fem_conflict:高医美弹幕反讽",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "fem_tech_irony",
          "texts": [
            "你刚对着镜头说完「花钱买罪受的玻尿酸趁早退卡」，弹幕里忽然飘过一条：「姐，你山根在环形灯下怎么透着一道粉光？」你不动声色把补光灯往后挪了两寸。",
            "后台突然弹出一条医美机构回访短信：「亲，恢复期记得忌口，下月复诊送小气泡。」你盯着屏幕停了两秒，面不改色地切回直播间继续批斗容貌焦虑。"
          ]
        },
        {
          "label": "fem_conflict:白昼夜班撕裂",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "day",
              "op": "gte",
              "value": 8
            }
          ],
          "chance": 40,
          "maxUses": 2,
          "key": "fem_night_irony",
          "texts": [
            "刚在直播间喊完「姐妹们少给男人提供情绪价值，不沾男不伺候人」，微信紧接着就弹出一句昨晚男客发来的「妹子今晚几点上班」。你反手把手机扣在桌上，继续练下一组深蹲。",
            "下播关掉环形灯的那一秒，房间突然安静下来。桌上左半边放着刚录完播客的哑铃和护腕，右半边还摊着今晚夜班要用的小包和高跟鞋。"
          ]
        },
        {
          "label": "fem_program:日常",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的来私信问我『脾气这么差将来怎么嫁人』。我回了他四个字：关我屁事。不沾男不伺候人，每天睡醒自己数钱不香吗。」",
            "镜头里的你穿着运动背心，肩膀线条利落干脆。评论区全在刷「姐教教斜方肌怎么练」「今天也退掉了一个想PUA我的男的」。"
          ]
        },
        {
          "label": "fem_consult:自然女无科技加成",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "lte",
              "value": 1
            }
          ],
          "texts": [
            "你对着镜头扯了扯原生短发：「有些男的嘴上喊着要找纯天然，结果连我熬夜黑眼圈都嫌弃。别惯着，花钱买罪受的医美项目趁早退卡，把钱省下来买哑铃和蛋白粉。」弹幕刷满「自然女爽死了」。",
            "有人在公屏问怎么变美才招人喜欢。「美你个头，」你举起水桶做了十个弯举，「练出一拳能把醉汉打趴的胳膊，比什么玻尿酸都管用。」"
          ]
        },
        {
          "label": "fem_consult:日常吐槽恶心男客",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的给那么点钱，坐下先问我为什么不从良，跟我讲了二十分钟稳定压倒一切。」你翻了个白眼，「他那张嘴要是有他头发丝一半少，这世界都清净了。」",
            "「最绝的是四个男的一起进门搞团购。我当时就想，这四个人凑一块儿能凑出半个正常人脑子吗？以后遇到这种直接踹出去，少废话。」",
            "「还有那种三十好几的妈宝男、开口就是世上没有好女人的离异男。说真的，听他们张嘴呼吸我都觉得耗氧，每天多练两组深蹲纯粹是为了心情舒畅。」",
            "你找红姐借了双护腕套上，在镜头前演示怎么一脚踹倒借酒撒泼的男人。「姐妹们记好，能动手绝不跟他讲道理，跑不过再喊姐妹一起上。」"
          ]
        },
        {
          "label": "sub_program:日常",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "粉丝现在已经不叫你主播了，一进门全在刷「拜见二代目仙子」。你把电子木鱼搬上桌，敲一下收一句「天啦噜」。",
            "品牌方寄来一堆奇形怪状的未来风墨镜让你带货。你反手把墨镜戴在红姐的电瓶车后视镜上，链接三秒卖空。"
          ]
        },
        {
          "label": "sub_consult:小婷仙子联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:ting_revealed",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你借来小婷那只传说中的塑料凳摆在镜头正中央，开播第一句先双手合十：「欢迎各位粉丝进入修行现场，今天不努力的难逃一吸惹。」公屏瞬间全是「吸吸仙气」「天啦噜」。",
            "有人在弹幕问主播怎么永远这么人淡如菊。你面无表情地吸溜完最后一口炒粉，用气声说了句：「只是天生就是高级脸，靴靴。」打赏特效当场卡死手机。"
          ]
        },
        {
          "label": "sub_consult:科技翻车联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "texts": [
            "你故意对着手机开十层反向美颜滤镜，人脸识别当场把你识别成了一盏LED灯。弹幕狂欢：「主播已经不是碳基生物了」「建议直接申报非遗」。",
            "你把去医院修图、办快递刷脸失败的截图做成PPT放出来做「赛博人类学讲座」，底下居然真有几个潮牌买手跑来私信问联名。"
          ]
        },
        {
          "label": "sub_consult:日常抽象",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你把昨晚遇到的「永动机民间科学家」和「问自己红头发像不像韩信」的客人语录编成赛博念经音频循环播放，在线人数稳稳停在四位数。",
            "今天你什么整活都没干，就拿手机架着拍淡村路尾那盏一闪一闪的坏路灯，配字「赛博悟道中」。两万人跟着静静盯了半小时。"
          ]
        },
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
            "评论区全在刷：「生产队的驴都不敢这么歇！快更！」",
            "评论区冒出个「主播早期黑历史合集」。完蛋，互联网记忆怎么这么好啊！",
            "有粉丝建议你成立工作室。你看了一眼自己兼任的所有岗位。",
            "还没到点，预告底下已经叠了一百层催播楼，看着怪唬人的。"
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
            "你发现你直播间里的人好像都快互相认识了，已经开始互称大哥。"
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
            "醒来一看天还亮着！不用急着化妆出门的感觉真好！"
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
            "隔壁桌在谈年终奖。你认真地把猪脚饭吃完了。",
            "猪脚饭呀猪脚饭，你是男人的美容院，女人的加油站！"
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
      "exampleHint": "−¥35 · 战力 +3 · 体力 −14",
      "exampleFlavor": "扯头花也需要核心力量。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "教练说你非常适合爆发式运动。",
        "e": {
          "cash": -35,
          "power": 3,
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
            "教练递来毛巾：「姐，你这卧推比上次重了两片！」听着怪带劲的！"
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
      "exampleHint": "−¥70 · 魅力 +3 · 名声 +2",
      "exampleFlavor": "指甲长度超过剩余存款位数。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "你挥手打车，司机以为你在示意航班起飞。",
        "e": {
          "cash": -70,
          "charm": 3,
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
      "hint": "−¥35 · 名声 +2 · 体力 +8 · 姐妹好感 +1",
      "flavor": null,
      "exampleTitle": "姐妹局：喝茶吃瓜",
      "exampleHint": "−¥35 · 名声 +2 · 体力 +8 · 精神 +20",
      "exampleFlavor": "这是一场非正式行业交流会。",
      "group": "人物关系",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "三杯奶茶，四个版本的同一桩八卦。",
        "e": {
          "cash": -35,
          "fame": 2,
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
          "label": "女权人设下偷偷医美",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你戴着鸭舌帽和黑口罩从医美店后门溜进去。前台小姑娘凑过来压低声音：「姐，我天天看你直播骂人劝姐妹别容貌焦虑呢，今天还是老项目？」你含糊哼了一声，签了匿名隐私协议。",
            "麻药敷在脸上的时候，手机还在后台震个不停——全是粉丝私信问你「自然女到底怎么养出这么紧致的下颌线」。你闭着眼在心里默念：闭嘴，交钱。",
            "医生拿着针剂笑着夸你：「好多小女生拿着你直播截图来照着填呢。」你盯着天花板没接话，等会儿回去还得接着开麦劝退医美。"
          ]
        },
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
            "老板举起镜子：「姐，看看满意不？」你盯着镜子里的人看了半天——这回连亲妈来了都得核对身份证吧！"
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
            "你翻出术前术后对比照，对着屏幕愣了两秒——妈呀，这哪是微调，这是直接换代了！"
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
      "exampleHint": "名声 +1～4 · 网络人气 +2～6 · 体力 −9",
      "exampleFlavor": "互联网有没有记忆不清楚，房东肯定有。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "直播间三个人，你、红姐，以及一个卖减肥药的机器人。",
        "e": {
          "fame": 1,
          "cash": 5,
          "energy": -9,
          "online": 2
        },
        "flags": [
          "stream_started"
        ],
        "indie": 1
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step1",
              "stream_started"
            ]
          }
        }
      ],
      "slot": "main",
      "textPool": [
        {
          "label": "mentor_program:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "刚给一个姐妹改完分手后挽回前任的试探话术，手机就收到她发来的喜报和续费转账。你把截图打码，顺手发进了今晚的直播预告里。",
            "剪辑师问这一期的标题怎么起比较抓人。你说：「就叫『别跟前任讲道理，直接让他花钱买教训』。」"
          ]
        },
        {
          "label": "mentor_consult:账号冲突后的经验",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_blocked",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "连麦观众问：「男朋友让我把社交号全注销了，我是不是该听他的？」你喝了口水：「姐妹，退路和底牌全交出去的那一刻，你在他那儿就已经不值钱了。」"
          ]
        },
        {
          "label": "mentor_consult:经历过牛郎店",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "hostSpent",
              "op": "gte",
              "value": 500
            }
          ],
          "texts": [
            "观众问：「为什么花钱的是我，怕失去的还是我？」你刚在手机上划掉牛郎店的排班群，淡淡回了句：「因为你把消费当成了投资，而人家把你当成季度指标。」"
          ]
        },
        {
          "label": "mentor_consult:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「他每次惹我生气都只会说多喝热水，但我又舍不得分。」你敲了敲桌子：「舍不得是因为沉没成本高，不是因为他值钱。及时止损，下一位。」",
            "「姐，他朋友圈从来不发我，是不是性格内向？」你直接笑了：「他对你内向，对刷抖音可一点不内向。少给他找补，先把房租和存款攥自己手里。」",
            "「他说等明年升职就跟我结婚。」你扫了眼时间：「画饼这种低成本运营话术你也信？听见这种话直接回一句：行，先转两千定金看看诚意。」"
          ]
        },
        {
          "label": "fem_program:战神或逃脱经历",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:xz_survived",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你顺嘴讲了那晚一脚踹翻歹徒的事。「平时总有人劝女生柔弱一点讨人喜欢。要我真柔弱了，现在连骨灰盒都找不着。」公屏瞬间被礼物刷屏。"
          ]
        },
        {
          "label": "fem_conflict:高医美弹幕反讽",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "fem_tech_irony",
          "texts": [
            "你刚对着镜头说完「花钱买罪受的玻尿酸趁早退卡」，弹幕里忽然飘过一条：「姐，你山根在环形灯下怎么透着一道粉光？」你不动声色把补光灯往后挪了两寸。",
            "后台突然弹出一条医美机构回访短信：「亲，恢复期记得忌口，下月复诊送小气泡。」你盯着屏幕停了两秒，面不改色地切回直播间继续批斗容貌焦虑。"
          ]
        },
        {
          "label": "fem_conflict:白昼夜班撕裂",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "day",
              "op": "gte",
              "value": 8
            }
          ],
          "chance": 40,
          "maxUses": 2,
          "key": "fem_night_irony",
          "texts": [
            "刚在直播间喊完「姐妹们少给男人提供情绪价值，不沾男不伺候人」，微信紧接着就弹出一句昨晚男客发来的「妹子今晚几点上班」。你反手把手机扣在桌上，继续练下一组深蹲。",
            "下播关掉环形灯的那一秒，房间突然安静下来。桌上左半边放着刚录完播客的哑铃和护腕，右半边还摊着今晚夜班要用的小包和高跟鞋。"
          ]
        },
        {
          "label": "fem_program:日常",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的来私信问我『脾气这么差将来怎么嫁人』。我回了他四个字：关我屁事。不沾男不伺候人，每天睡醒自己数钱不香吗。」",
            "镜头里的你穿着运动背心，肩膀线条利落干脆。评论区全在刷「姐教教斜方肌怎么练」「今天也退掉了一个想PUA我的男的」。"
          ]
        },
        {
          "label": "fem_consult:自然女无科技加成",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "lte",
              "value": 1
            }
          ],
          "texts": [
            "你对着镜头扯了扯原生短发：「有些男的嘴上喊着要找纯天然，结果连我熬夜黑眼圈都嫌弃。别惯着，花钱买罪受的医美项目趁早退卡，把钱省下来买哑铃和蛋白粉。」弹幕刷满「自然女爽死了」。",
            "有人在公屏问怎么变美才招人喜欢。「美你个头，」你举起水桶做了十个弯举，「练出一拳能把醉汉打趴的胳膊，比什么玻尿酸都管用。」"
          ]
        },
        {
          "label": "fem_consult:日常吐槽恶心男客",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的给那么点钱，坐下先问我为什么不从良，跟我讲了二十分钟稳定压倒一切。」你翻了个白眼，「他那张嘴要是有他头发丝一半少，这世界都清净了。」",
            "「最绝的是四个男的一起进门搞团购。我当时就想，这四个人凑一块儿能凑出半个正常人脑子吗？以后遇到这种直接踹出去，少废话。」",
            "「还有那种三十好几的妈宝男、开口就是世上没有好女人的离异男。说真的，听他们张嘴呼吸我都觉得耗氧，每天多练两组深蹲纯粹是为了心情舒畅。」",
            "你找红姐借了双护腕套上，在镜头前演示怎么一脚踹倒借酒撒泼的男人。「姐妹们记好，能动手绝不跟他讲道理，跑不过再喊姐妹一起上。」"
          ]
        },
        {
          "label": "sub_program:日常",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "粉丝现在已经不叫你主播了，一进门全在刷「拜见二代目仙子」。你把电子木鱼搬上桌，敲一下收一句「天啦噜」。",
            "品牌方寄来一堆奇形怪状的未来风墨镜让你带货。你反手把墨镜戴在红姐的电瓶车后视镜上，链接三秒卖空。"
          ]
        },
        {
          "label": "sub_consult:小婷仙子联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:ting_revealed",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你借来小婷那只传说中的塑料凳摆在镜头正中央，开播第一句先双手合十：「欢迎各位粉丝进入修行现场，今天不努力的难逃一吸惹。」公屏瞬间全是「吸吸仙气」「天啦噜」。",
            "有人在弹幕问主播怎么永远这么人淡如菊。你面无表情地吸溜完最后一口炒粉，用气声说了句：「只是天生就是高级脸，靴靴。」打赏特效当场卡死手机。"
          ]
        },
        {
          "label": "sub_consult:科技翻车联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "texts": [
            "你故意对着手机开十层反向美颜滤镜，人脸识别当场把你识别成了一盏LED灯。弹幕狂欢：「主播已经不是碳基生物了」「建议直接申报非遗」。",
            "你把去医院修图、办快递刷脸失败的截图做成PPT放出来做「赛博人类学讲座」，底下居然真有几个潮牌买手跑来私信问联名。"
          ]
        },
        {
          "label": "sub_consult:日常抽象",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你把昨晚遇到的「永动机民间科学家」和「问自己红头发像不像韩信」的客人语录编成赛博念经音频循环播放，在线人数稳稳停在四位数。",
            "今天你什么整活都没干，就拿手机架着拍淡村路尾那盏一闪一闪的坏路灯，配字「赛博悟道中」。两万人跟着静静盯了半小时。"
          ]
        },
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
            "有人把你的翻白眼截成了表情包，转了一万多次！你本人还没它忙。"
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
            "刚开播就有熟面孔打招呼：「姐，我昨天也在，今天准时签到！」",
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
            "收工刚坐上公交，手机「叮」一声到账！还得是日结踏实啊！",
            "领队问明天还来不来，你说看心情。领完日结走人，谁也管不着谁。"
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
      "exampleTitle": "前往 万o广场",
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
      "exampleHint": "直播礼物 ¥15～55 · 名声 +1 · 网络人气 +2 · 体力 −8",
      "exampleFlavor": "一人公司，全年无休。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "有人发弹幕问你有没有团队。你说有，前台后台都是我。",
        "e": {
          "cash": 26,
          "fame": 1,
          "energy": -8,
          "online": 2
        },
        "flags": [
          "stream_started"
        ]
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step1",
              "stream_started"
            ]
          }
        }
      ],
      "slot": "main",
      "textPool": [
        {
          "label": "mentor_program:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "刚给一个姐妹改完分手后挽回前任的试探话术，手机就收到她发来的喜报和续费转账。你把截图打码，顺手发进了今晚的直播预告里。",
            "剪辑师问这一期的标题怎么起比较抓人。你说：「就叫『别跟前任讲道理，直接让他花钱买教训』。」"
          ]
        },
        {
          "label": "mentor_consult:账号冲突后的经验",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_blocked",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "连麦观众问：「男朋友让我把社交号全注销了，我是不是该听他的？」你喝了口水：「姐妹，退路和底牌全交出去的那一刻，你在他那儿就已经不值钱了。」"
          ]
        },
        {
          "label": "mentor_consult:经历过牛郎店",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "hostSpent",
              "op": "gte",
              "value": 500
            }
          ],
          "texts": [
            "观众问：「为什么花钱的是我，怕失去的还是我？」你刚在手机上划掉牛郎店的排班群，淡淡回了句：「因为你把消费当成了投资，而人家把你当成季度指标。」"
          ]
        },
        {
          "label": "mentor_consult:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「他每次惹我生气都只会说多喝热水，但我又舍不得分。」你敲了敲桌子：「舍不得是因为沉没成本高，不是因为他值钱。及时止损，下一位。」",
            "「姐，他朋友圈从来不发我，是不是性格内向？」你直接笑了：「他对你内向，对刷抖音可一点不内向。少给他找补，先把房租和存款攥自己手里。」",
            "「他说等明年升职就跟我结婚。」你扫了眼时间：「画饼这种低成本运营话术你也信？听见这种话直接回一句：行，先转两千定金看看诚意。」"
          ]
        },
        {
          "label": "fem_program:战神或逃脱经历",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:xz_survived",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你顺嘴讲了那晚一脚踹翻歹徒的事。「平时总有人劝女生柔弱一点讨人喜欢。要我真柔弱了，现在连骨灰盒都找不着。」公屏瞬间被礼物刷屏。"
          ]
        },
        {
          "label": "fem_conflict:高医美弹幕反讽",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "fem_tech_irony",
          "texts": [
            "你刚对着镜头说完「花钱买罪受的玻尿酸趁早退卡」，弹幕里忽然飘过一条：「姐，你山根在环形灯下怎么透着一道粉光？」你不动声色把补光灯往后挪了两寸。",
            "后台突然弹出一条医美机构回访短信：「亲，恢复期记得忌口，下月复诊送小气泡。」你盯着屏幕停了两秒，面不改色地切回直播间继续批斗容貌焦虑。"
          ]
        },
        {
          "label": "fem_conflict:白昼夜班撕裂",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "day",
              "op": "gte",
              "value": 8
            }
          ],
          "chance": 40,
          "maxUses": 2,
          "key": "fem_night_irony",
          "texts": [
            "刚在直播间喊完「姐妹们少给男人提供情绪价值，不沾男不伺候人」，微信紧接着就弹出一句昨晚男客发来的「妹子今晚几点上班」。你反手把手机扣在桌上，继续练下一组深蹲。",
            "下播关掉环形灯的那一秒，房间突然安静下来。桌上左半边放着刚录完播客的哑铃和护腕，右半边还摊着今晚夜班要用的小包和高跟鞋。"
          ]
        },
        {
          "label": "fem_program:日常",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的来私信问我『脾气这么差将来怎么嫁人』。我回了他四个字：关我屁事。不沾男不伺候人，每天睡醒自己数钱不香吗。」",
            "镜头里的你穿着运动背心，肩膀线条利落干脆。评论区全在刷「姐教教斜方肌怎么练」「今天也退掉了一个想PUA我的男的」。"
          ]
        },
        {
          "label": "fem_consult:自然女无科技加成",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "lte",
              "value": 1
            }
          ],
          "texts": [
            "你对着镜头扯了扯原生短发：「有些男的嘴上喊着要找纯天然，结果连我熬夜黑眼圈都嫌弃。别惯着，花钱买罪受的医美项目趁早退卡，把钱省下来买哑铃和蛋白粉。」弹幕刷满「自然女爽死了」。",
            "有人在公屏问怎么变美才招人喜欢。「美你个头，」你举起水桶做了十个弯举，「练出一拳能把醉汉打趴的胳膊，比什么玻尿酸都管用。」"
          ]
        },
        {
          "label": "fem_consult:日常吐槽恶心男客",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的给那么点钱，坐下先问我为什么不从良，跟我讲了二十分钟稳定压倒一切。」你翻了个白眼，「他那张嘴要是有他头发丝一半少，这世界都清净了。」",
            "「最绝的是四个男的一起进门搞团购。我当时就想，这四个人凑一块儿能凑出半个正常人脑子吗？以后遇到这种直接踹出去，少废话。」",
            "「还有那种三十好几的妈宝男、开口就是世上没有好女人的离异男。说真的，听他们张嘴呼吸我都觉得耗氧，每天多练两组深蹲纯粹是为了心情舒畅。」",
            "你找红姐借了双护腕套上，在镜头前演示怎么一脚踹倒借酒撒泼的男人。「姐妹们记好，能动手绝不跟他讲道理，跑不过再喊姐妹一起上。」"
          ]
        },
        {
          "label": "sub_program:日常",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "粉丝现在已经不叫你主播了，一进门全在刷「拜见二代目仙子」。你把电子木鱼搬上桌，敲一下收一句「天啦噜」。",
            "品牌方寄来一堆奇形怪状的未来风墨镜让你带货。你反手把墨镜戴在红姐的电瓶车后视镜上，链接三秒卖空。"
          ]
        },
        {
          "label": "sub_consult:小婷仙子联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:ting_revealed",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你借来小婷那只传说中的塑料凳摆在镜头正中央，开播第一句先双手合十：「欢迎各位粉丝进入修行现场，今天不努力的难逃一吸惹。」公屏瞬间全是「吸吸仙气」「天啦噜」。",
            "有人在弹幕问主播怎么永远这么人淡如菊。你面无表情地吸溜完最后一口炒粉，用气声说了句：「只是天生就是高级脸，靴靴。」打赏特效当场卡死手机。"
          ]
        },
        {
          "label": "sub_consult:科技翻车联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "texts": [
            "你故意对着手机开十层反向美颜滤镜，人脸识别当场把你识别成了一盏LED灯。弹幕狂欢：「主播已经不是碳基生物了」「建议直接申报非遗」。",
            "你把去医院修图、办快递刷脸失败的截图做成PPT放出来做「赛博人类学讲座」，底下居然真有几个潮牌买手跑来私信问联名。"
          ]
        },
        {
          "label": "sub_consult:日常抽象",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你把昨晚遇到的「永动机民间科学家」和「问自己红头发像不像韩信」的客人语录编成赛博念经音频循环播放，在线人数稳稳停在四位数。",
            "今天你什么整活都没干，就拿手机架着拍淡村路尾那盏一闪一闪的坏路灯，配字「赛博悟道中」。两万人跟着静静盯了半小时。"
          ]
        },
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
            "评论区全在刷：「生产队的驴都不敢这么歇！快更！」",
            "评论区冒出个「主播早期黑历史合集」。完蛋，互联网记忆怎么这么好啊！",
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
            "评论区有人挑刺：「今天这条没昨天有意思啊。」你回了个「明儿给你整大的」。"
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
            "楼下商场还在放循环神曲。你拉严窗帘，蒙头睡了个回笼觉。"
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
            "技师问力度行不行，你说行！八十五块花了，怎么也得把水果拼盘吃回本。"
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
      "exampleHint": "−¥110 · 战力 +4 · 体力 −12",
      "exampleFlavor": "主打一个体面地有战斗力。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "教练第一次见到做完深蹲还在骂领班的人。",
        "e": {
          "cash": -110,
          "power": 4,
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
            "练完出门拎了两大袋东西，居然一点不喘！",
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
      "exampleHint": "−¥180 · 魅力 +4 · 名声 +3",
      "exampleFlavor": "不买房，先买一个像有房的样子。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "镜子里的你，看着像终于从领工资的人变成了发工资的人。",
        "e": {
          "cash": -180,
          "charm": 4,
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
            "镜子里的你，看着像终于从领工资的人变成了发工资的人。",
            "柜姐问你平时喜欢什么风格。你说喜欢看起来不用看价签的风格。",
            "你拎着两个大纸袋走出专柜，保安主动拉开了玻璃门。"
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
      "slot": "both",
      "hostSpend": true
    },
    {
      "id": "network",
      "district": 2,
      "enabled": true,
      "title": null,
      "hint": "−¥60 · 名声 +2 · 体力 +10 · 姐妹好感 +1",
      "flavor": null,
      "exampleTitle": "去商场姐妹局",
      "exampleHint": "−¥60 · 名声 +2 · 体力 +10 · 精神 +20",
      "exampleFlavor": "合影九张，实际消费两杯柠檬水。",
      "group": "人物关系",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "你们的朋友圈看起来已经实现财务自由。",
        "e": {
          "cash": -60,
          "fame": 2,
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
            "小丽吐槽完客人的奇葩要求，顺手点开评价软件：「这家甜品太齁了，下次咱换一家！」"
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
          "label": "女权人设下偷偷医美",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你戴着鸭舌帽和黑口罩从医美店后门溜进去。前台小姑娘凑过来压低声音：「姐，我天天看你直播骂人劝姐妹别容貌焦虑呢，今天还是老项目？」你含糊哼了一声，签了匿名隐私协议。",
            "麻药敷在脸上的时候，手机还在后台震个不停——全是粉丝私信问你「自然女到底怎么养出这么紧致的下颌线」。你闭着眼在心里默念：闭嘴，交钱。",
            "医生拿着针剂笑着夸你：「好多小女生拿着你直播截图来照着填呢。」你盯着天花板没接话，等会儿回去还得接着开麦劝退医美。"
          ]
        },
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
            "老板举起镜子：「姐，看看满意不？」你盯着镜子里的人看了半天——这回连亲妈来了都得核对身份证吧！"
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
            "你翻出术前术后对比照，对着屏幕愣了两秒——妈呀，这哪是微调，这是直接换代了！"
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
      "exampleHint": "名声 +1～4 · 网络人气 +2～6 · 体力 −9",
      "exampleFlavor": "互联网有没有记忆不清楚，房东肯定有。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "直播间三个人，你、红姐，以及一个卖减肥药的机器人。",
        "e": {
          "fame": 1,
          "cash": 5,
          "energy": -9,
          "online": 2
        },
        "flags": [
          "stream_started"
        ],
        "indie": 1
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step1",
              "stream_started"
            ]
          }
        }
      ],
      "slot": "main",
      "textPool": [
        {
          "label": "mentor_program:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "刚给一个姐妹改完分手后挽回前任的试探话术，手机就收到她发来的喜报和续费转账。你把截图打码，顺手发进了今晚的直播预告里。",
            "剪辑师问这一期的标题怎么起比较抓人。你说：「就叫『别跟前任讲道理，直接让他花钱买教训』。」"
          ]
        },
        {
          "label": "mentor_consult:账号冲突后的经验",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_blocked",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "连麦观众问：「男朋友让我把社交号全注销了，我是不是该听他的？」你喝了口水：「姐妹，退路和底牌全交出去的那一刻，你在他那儿就已经不值钱了。」"
          ]
        },
        {
          "label": "mentor_consult:经历过牛郎店",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "hostSpent",
              "op": "gte",
              "value": 500
            }
          ],
          "texts": [
            "观众问：「为什么花钱的是我，怕失去的还是我？」你刚在手机上划掉牛郎店的排班群，淡淡回了句：「因为你把消费当成了投资，而人家把你当成季度指标。」"
          ]
        },
        {
          "label": "mentor_consult:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「他每次惹我生气都只会说多喝热水，但我又舍不得分。」你敲了敲桌子：「舍不得是因为沉没成本高，不是因为他值钱。及时止损，下一位。」",
            "「姐，他朋友圈从来不发我，是不是性格内向？」你直接笑了：「他对你内向，对刷抖音可一点不内向。少给他找补，先把房租和存款攥自己手里。」",
            "「他说等明年升职就跟我结婚。」你扫了眼时间：「画饼这种低成本运营话术你也信？听见这种话直接回一句：行，先转两千定金看看诚意。」"
          ]
        },
        {
          "label": "fem_program:战神或逃脱经历",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:xz_survived",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你顺嘴讲了那晚一脚踹翻歹徒的事。「平时总有人劝女生柔弱一点讨人喜欢。要我真柔弱了，现在连骨灰盒都找不着。」公屏瞬间被礼物刷屏。"
          ]
        },
        {
          "label": "fem_conflict:高医美弹幕反讽",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "fem_tech_irony",
          "texts": [
            "你刚对着镜头说完「花钱买罪受的玻尿酸趁早退卡」，弹幕里忽然飘过一条：「姐，你山根在环形灯下怎么透着一道粉光？」你不动声色把补光灯往后挪了两寸。",
            "后台突然弹出一条医美机构回访短信：「亲，恢复期记得忌口，下月复诊送小气泡。」你盯着屏幕停了两秒，面不改色地切回直播间继续批斗容貌焦虑。"
          ]
        },
        {
          "label": "fem_conflict:白昼夜班撕裂",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "day",
              "op": "gte",
              "value": 8
            }
          ],
          "chance": 40,
          "maxUses": 2,
          "key": "fem_night_irony",
          "texts": [
            "刚在直播间喊完「姐妹们少给男人提供情绪价值，不沾男不伺候人」，微信紧接着就弹出一句昨晚男客发来的「妹子今晚几点上班」。你反手把手机扣在桌上，继续练下一组深蹲。",
            "下播关掉环形灯的那一秒，房间突然安静下来。桌上左半边放着刚录完播客的哑铃和护腕，右半边还摊着今晚夜班要用的小包和高跟鞋。"
          ]
        },
        {
          "label": "fem_program:日常",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的来私信问我『脾气这么差将来怎么嫁人』。我回了他四个字：关我屁事。不沾男不伺候人，每天睡醒自己数钱不香吗。」",
            "镜头里的你穿着运动背心，肩膀线条利落干脆。评论区全在刷「姐教教斜方肌怎么练」「今天也退掉了一个想PUA我的男的」。"
          ]
        },
        {
          "label": "fem_consult:自然女无科技加成",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "lte",
              "value": 1
            }
          ],
          "texts": [
            "你对着镜头扯了扯原生短发：「有些男的嘴上喊着要找纯天然，结果连我熬夜黑眼圈都嫌弃。别惯着，花钱买罪受的医美项目趁早退卡，把钱省下来买哑铃和蛋白粉。」弹幕刷满「自然女爽死了」。",
            "有人在公屏问怎么变美才招人喜欢。「美你个头，」你举起水桶做了十个弯举，「练出一拳能把醉汉打趴的胳膊，比什么玻尿酸都管用。」"
          ]
        },
        {
          "label": "fem_consult:日常吐槽恶心男客",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的给那么点钱，坐下先问我为什么不从良，跟我讲了二十分钟稳定压倒一切。」你翻了个白眼，「他那张嘴要是有他头发丝一半少，这世界都清净了。」",
            "「最绝的是四个男的一起进门搞团购。我当时就想，这四个人凑一块儿能凑出半个正常人脑子吗？以后遇到这种直接踹出去，少废话。」",
            "「还有那种三十好几的妈宝男、开口就是世上没有好女人的离异男。说真的，听他们张嘴呼吸我都觉得耗氧，每天多练两组深蹲纯粹是为了心情舒畅。」",
            "你找红姐借了双护腕套上，在镜头前演示怎么一脚踹倒借酒撒泼的男人。「姐妹们记好，能动手绝不跟他讲道理，跑不过再喊姐妹一起上。」"
          ]
        },
        {
          "label": "sub_program:日常",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "粉丝现在已经不叫你主播了，一进门全在刷「拜见二代目仙子」。你把电子木鱼搬上桌，敲一下收一句「天啦噜」。",
            "品牌方寄来一堆奇形怪状的未来风墨镜让你带货。你反手把墨镜戴在红姐的电瓶车后视镜上，链接三秒卖空。"
          ]
        },
        {
          "label": "sub_consult:小婷仙子联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:ting_revealed",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你借来小婷那只传说中的塑料凳摆在镜头正中央，开播第一句先双手合十：「欢迎各位粉丝进入修行现场，今天不努力的难逃一吸惹。」公屏瞬间全是「吸吸仙气」「天啦噜」。",
            "有人在弹幕问主播怎么永远这么人淡如菊。你面无表情地吸溜完最后一口炒粉，用气声说了句：「只是天生就是高级脸，靴靴。」打赏特效当场卡死手机。"
          ]
        },
        {
          "label": "sub_consult:科技翻车联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "texts": [
            "你故意对着手机开十层反向美颜滤镜，人脸识别当场把你识别成了一盏LED灯。弹幕狂欢：「主播已经不是碳基生物了」「建议直接申报非遗」。",
            "你把去医院修图、办快递刷脸失败的截图做成PPT放出来做「赛博人类学讲座」，底下居然真有几个潮牌买手跑来私信问联名。"
          ]
        },
        {
          "label": "sub_consult:日常抽象",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你把昨晚遇到的「永动机民间科学家」和「问自己红头发像不像韩信」的客人语录编成赛博念经音频循环播放，在线人数稳稳停在四位数。",
            "今天你什么整活都没干，就拿手机架着拍淡村路尾那盏一闪一闪的坏路灯，配字「赛博悟道中」。两万人跟着静静盯了半小时。"
          ]
        },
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
            "有人把你的翻白眼截成了表情包，转了一万多次！你本人还没它忙。"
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
            "刚开播就有熟面孔打招呼：「姐，我昨天也在，今天准时签到！」",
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
            "收工刚坐上公交，手机「叮」一声到账！还得是日结踏实啊！",
            "领队问明天还来不来，你说看心情。领完日结走人，谁也管不着谁。"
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
      "hint": "新人红环 · 入场费另计 · 有接待才结算班费",
      "flavor": "门店新人的第一个账单，是自己的入场费。",
      "exampleTitle": "入职：万o商务KTV",
      "exampleHint": "底薪 ¥112 · 客卡抽成 33% · SSR 14%",
      "exampleFlavor": "有班上了，未必有自由。",
      "group": "工作",
      "conditions": [],
      "availability": "legacy",
      "outcome": "custom",
      "result": {
        "text": "领班递来红色手环。你把它戴好，想起工资还没发，门票已经买了。",
        "e": {
          "fame": 1
        },
        "job": "biz"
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
      "exampleHint": "直播礼物 ¥15～55 · 名声 +1 · 网络人气 +2 · 体力 −8",
      "exampleFlavor": "一人公司，全年无休。",
      "group": "个体成长",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "有人发弹幕问你有没有团队。你说有，前台后台都是我。",
        "e": {
          "cash": 26,
          "fame": 1,
          "energy": -8,
          "online": 2
        },
        "flags": [
          "stream_started"
        ]
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 65,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": -2
            },
            "flags": [
              "mentor_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 30,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": -1
            },
            "flags": [
              "mentor_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 45,
              "power": 2,
              "fame": 2,
              "online": 3,
              "energy": -10,
              "mind": 2
            },
            "flags": [
              "fem_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 20,
              "power": 1,
              "fame": 1,
              "online": 2,
              "energy": -9,
              "mind": 2
            },
            "flags": [
              "fem_step1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog3",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog4",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_prog1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 55,
              "fame": 2,
              "online": 3,
              "energy": -9,
              "mind": 3
            },
            "flags": [
              "sub_prog1",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step2",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step3",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_step1",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step2",
              "stream_started"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "result": {
            "text": "",
            "e": {
              "cash": 25,
              "fame": 1,
              "online": 2,
              "energy": -8,
              "mind": 3
            },
            "flags": [
              "sub_step1",
              "stream_started"
            ]
          }
        }
      ],
      "slot": "main",
      "textPool": [
        {
          "label": "mentor_program:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:mentor_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "刚给一个姐妹改完分手后挽回前任的试探话术，手机就收到她发来的喜报和续费转账。你把截图打码，顺手发进了今晚的直播预告里。",
            "剪辑师问这一期的标题怎么起比较抓人。你说：「就叫『别跟前任讲道理，直接让他花钱买教训』。」"
          ]
        },
        {
          "label": "mentor_consult:账号冲突后的经验",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:gray_blocked",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "连麦观众问：「男朋友让我把社交号全注销了，我是不是该听他的？」你喝了口水：「姐妹，退路和底牌全交出去的那一刻，你在他那儿就已经不值钱了。」"
          ]
        },
        {
          "label": "mentor_consult:经历过牛郎店",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "hostSpent",
              "op": "gte",
              "value": 500
            }
          ],
          "texts": [
            "观众问：「为什么花钱的是我，怕失去的还是我？」你刚在手机上划掉牛郎店的排班群，淡淡回了句：「因为你把消费当成了投资，而人家把你当成季度指标。」"
          ]
        },
        {
          "label": "mentor_consult:日常",
          "conditions": [
            {
              "field": "flag:mentor_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「他每次惹我生气都只会说多喝热水，但我又舍不得分。」你敲了敲桌子：「舍不得是因为沉没成本高，不是因为他值钱。及时止损，下一位。」",
            "「姐，他朋友圈从来不发我，是不是性格内向？」你直接笑了：「他对你内向，对刷抖音可一点不内向。少给他找补，先把房租和存款攥自己手里。」",
            "「他说等明年升职就跟我结婚。」你扫了眼时间：「画饼这种低成本运营话术你也信？听见这种话直接回一句：行，先转两千定金看看诚意。」"
          ]
        },
        {
          "label": "fem_program:战神或逃脱经历",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:xz_survived",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你顺嘴讲了那晚一脚踹翻歹徒的事。「平时总有人劝女生柔弱一点讨人喜欢。要我真柔弱了，现在连骨灰盒都找不着。」公屏瞬间被礼物刷屏。"
          ]
        },
        {
          "label": "fem_conflict:高医美弹幕反讽",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "chance": 45,
          "maxUses": 2,
          "key": "fem_tech_irony",
          "texts": [
            "你刚对着镜头说完「花钱买罪受的玻尿酸趁早退卡」，弹幕里忽然飘过一条：「姐，你山根在环形灯下怎么透着一道粉光？」你不动声色把补光灯往后挪了两寸。",
            "后台突然弹出一条医美机构回访短信：「亲，恢复期记得忌口，下月复诊送小气泡。」你盯着屏幕停了两秒，面不改色地切回直播间继续批斗容貌焦虑。"
          ]
        },
        {
          "label": "fem_conflict:白昼夜班撕裂",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "day",
              "op": "gte",
              "value": 8
            }
          ],
          "chance": 40,
          "maxUses": 2,
          "key": "fem_night_irony",
          "texts": [
            "刚在直播间喊完「姐妹们少给男人提供情绪价值，不沾男不伺候人」，微信紧接着就弹出一句昨晚男客发来的「妹子今晚几点上班」。你反手把手机扣在桌上，继续练下一组深蹲。",
            "下播关掉环形灯的那一秒，房间突然安静下来。桌上左半边放着刚录完播客的哑铃和护腕，右半边还摊着今晚夜班要用的小包和高跟鞋。"
          ]
        },
        {
          "label": "fem_program:日常",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fem_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的来私信问我『脾气这么差将来怎么嫁人』。我回了他四个字：关我屁事。不沾男不伺候人，每天睡醒自己数钱不香吗。」",
            "镜头里的你穿着运动背心，肩膀线条利落干脆。评论区全在刷「姐教教斜方肌怎么练」「今天也退掉了一个想PUA我的男的」。"
          ]
        },
        {
          "label": "fem_consult:自然女无科技加成",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "lte",
              "value": 1
            }
          ],
          "texts": [
            "你对着镜头扯了扯原生短发：「有些男的嘴上喊着要找纯天然，结果连我熬夜黑眼圈都嫌弃。别惯着，花钱买罪受的医美项目趁早退卡，把钱省下来买哑铃和蛋白粉。」弹幕刷满「自然女爽死了」。",
            "有人在公屏问怎么变美才招人喜欢。「美你个头，」你举起水桶做了十个弯举，「练出一拳能把醉汉打趴的胳膊，比什么玻尿酸都管用。」"
          ]
        },
        {
          "label": "fem_consult:日常吐槽恶心男客",
          "conditions": [
            {
              "field": "flag:fem_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "「有个男的给那么点钱，坐下先问我为什么不从良，跟我讲了二十分钟稳定压倒一切。」你翻了个白眼，「他那张嘴要是有他头发丝一半少，这世界都清净了。」",
            "「最绝的是四个男的一起进门搞团购。我当时就想，这四个人凑一块儿能凑出半个正常人脑子吗？以后遇到这种直接踹出去，少废话。」",
            "「还有那种三十好几的妈宝男、开口就是世上没有好女人的离异男。说真的，听他们张嘴呼吸我都觉得耗氧，每天多练两组深蹲纯粹是为了心情舒畅。」",
            "你找红姐借了双护腕套上，在镜头前演示怎么一脚踹倒借酒撒泼的男人。「姐妹们记好，能动手绝不跟他讲道理，跑不过再喊姐妹一起上。」"
          ]
        },
        {
          "label": "sub_program:日常",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:sub_show_done",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "粉丝现在已经不叫你主播了，一进门全在刷「拜见二代目仙子」。你把电子木鱼搬上桌，敲一下收一句「天啦噜」。",
            "品牌方寄来一堆奇形怪状的未来风墨镜让你带货。你反手把墨镜戴在红姐的电瓶车后视镜上，链接三秒卖空。"
          ]
        },
        {
          "label": "sub_consult:小婷仙子联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:ting_revealed",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你借来小婷那只传说中的塑料凳摆在镜头正中央，开播第一句先双手合十：「欢迎各位粉丝进入修行现场，今天不努力的难逃一吸惹。」公屏瞬间全是「吸吸仙气」「天啦噜」。",
            "有人在弹幕问主播怎么永远这么人淡如菊。你面无表情地吸溜完最后一口炒粉，用气声说了句：「只是天生就是高级脸，靴靴。」打赏特效当场卡死手机。"
          ]
        },
        {
          "label": "sub_consult:科技翻车联动",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            },
            {
              "field": "tech",
              "op": "gte",
              "value": 3
            }
          ],
          "texts": [
            "你故意对着手机开十层反向美颜滤镜，人脸识别当场把你识别成了一盏LED灯。弹幕狂欢：「主播已经不是碳基生物了」「建议直接申报非遗」。",
            "你把去医院修图、办快递刷脸失败的截图做成PPT放出来做「赛博人类学讲座」，底下居然真有几个潮牌买手跑来私信问联名。"
          ]
        },
        {
          "label": "sub_consult:日常抽象",
          "conditions": [
            {
              "field": "flag:sub_open",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "你把昨晚遇到的「永动机民间科学家」和「问自己红头发像不像韩信」的客人语录编成赛博念经音频循环播放，在线人数稳稳停在四位数。",
            "今天你什么整活都没干，就拿手机架着拍淡村路尾那盏一闪一闪的坏路灯，配字「赛博悟道中」。两万人跟着静静盯了半小时。"
          ]
        },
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
            "评论区全在刷：「生产队的驴都不敢这么歇！快更！」",
            "评论区冒出个「主播早期黑历史合集」。完蛋，互联网记忆怎么这么好啊！",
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
            "评论区有人挑刺：「今天这条没昨天有意思啊。」你回了个「明儿给你整大的」。"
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
      "flavor": "发微信邀请灰灰男吃一餐",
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
            "text": "他来得比你早，杯里的冰已经化得差不多了。\n「账号我都注销了。」你把手机屏幕亮给他看。\n他扫了一眼，把自己的手机也反扣在桌上：「行，那以后就好好过日子。」",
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
            "text": "吃到一半，你掏出手机想拍菜，他突然伸手挡住了镜头。\n「别拍我。」\n手收回去后，他语气平了下来，问起你的直播账号和匿名账号：「要是想跟我好好处下去，就把号关了吧。我干这行，不方便。」\n说完他没再解释，低头继续夹菜。",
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
            "text": "吃到一半，你掏出手机想拍菜，他突然伸手挡住了镜头。\n「别拍我。」\n手收回去后，他语气平了下来，问起你的直播账号：「要是想跟我好好处下去，就把号关了吧。我干这行，不方便。」\n说完他没再解释，低头继续夹菜。",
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
            "text": "吃到一半，你掏出手机想拍菜，他突然伸手挡住了镜头。\n「别拍我。」\n手收回去后，他语气平了下来，问起你的匿名账号：「要是想跟我好好处下去，就把号关了吧。我干这行，不方便。」\n说完他没再解释，低头继续夹菜。",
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
          "label": "第一次私下见面",
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "他说他会看手相，但是接过你的手后，又说其实只是想摸摸你的手罢了。你一边笑一边捶他。",
            "他一边接电话一边摸着你的手，你没法集中注意力去听他的通话内容。",
            "他顺手给你指了几家常去的店：「带你来，肯定得去最好的地方。」"
          ]
        },
        {
          "label": "第二次见面·无账号冲突",
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "eq",
              "value": 1
            },
            {
              "field": "activeAccounts",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "他给你说了几个地方，并且告诫你平常别去那边，但是其实你早就知道了。",
            "他半开玩笑地和你说，如果有天被抓了，他会打电话给你，然后和你商量了一套暗号。比如：煎饼果子两个肠加一个蛋。"
          ]
        },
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
            "灰灰男盯着你看了两秒，忽然叹了口气：「说真的，你留在这地方，实在太屈才了。」",
            "他接完电话回来，问你有没有想过出远门。你问多远，还会回来吗？他露出了一个复杂的微笑。"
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
            "你们坐了整整一晚上，他居然一个电话都没接。手机就这么安安静静躺在桌上。"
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
            "他问你如果有一天他消失了你会想他吗，你反问对方会想你吗，他点了点头。",
            "他拿出一串钥匙在你眼前晃了晃，说如果下次再和你见面，他会把其中最重要的一串交给你。"
          ]
        },
        {
          "label": "初识",
          "conditions": [],
          "texts": [
            "你们吃了顿饭。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。",
            "他给你翻了半天相册，全是猫。问起别的事，全是一句「不方便说」。",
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
            "text": "他来得比你早，杯里的冰已经化得差不多了。\n「账号我都注销了。」你把手机屏幕亮给他看。\n他扫了一眼，把自己的手机也反扣在桌上：「行，那以后就好好过日子。」",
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
            "text": "吃到一半，你掏出手机想拍菜，他突然伸手挡住了镜头。\n「别拍我。」\n手收回去后，他语气平了下来，问起你的直播账号和匿名账号：「要是想跟我好好处下去，就把号关了吧。我干这行，不方便。」\n说完他没再解释，低头继续夹菜。",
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
            "text": "吃到一半，你掏出手机想拍菜，他突然伸手挡住了镜头。\n「别拍我。」\n手收回去后，他语气平了下来，问起你的直播账号：「要是想跟我好好处下去，就把号关了吧。我干这行，不方便。」\n说完他没再解释，低头继续夹菜。",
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
            "text": "吃到一半，你掏出手机想拍菜，他突然伸手挡住了镜头。\n「别拍我。」\n手收回去后，他语气平了下来，问起你的匿名账号：「要是想跟我好好处下去，就把号关了吧。我干这行，不方便。」\n说完他没再解释，低头继续夹菜。",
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
          "label": "第一次私下见面",
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "你担心约在这种地方，他会看不上，但是目前看来，他好像吃得挺开心的。",
            "你絮絮叨叨说着这馆子虽不如他常去的体面，味道绝对没得挑。他笑着夹了筷子菜：「我当然相信你啦！」"
          ]
        },
        {
          "label": "第二次见面·无账号冲突",
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "eq",
              "value": 1
            },
            {
              "field": "activeAccounts",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "这回你们没约什么正经地方，在便利店门口喝饮料。他接完电话回来，问你刚才讲到哪儿了。你以为他根本没听，原来他一直记着。",
            "他给你说了几个地方，并且告诫你平常别去那边，但是其实你早就知道了。",
            "他半开玩笑地和你说，如果有天被抓了，他会打电话给你，然后和你商量了一套暗号。比如：煎饼果子两个肠加一个蛋。"
          ]
        },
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
            "灰灰男盯着你看了两秒，忽然叹了口气：「说真的，你留在这地方，实在太屈才了。」",
            "他接完电话回来，问你有没有想过出远门。你问多远，还会回来吗？他露出了一个复杂的微笑。"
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
            "你们坐了整整一晚上，他居然一个电话都没接。手机就这么安安静静躺在桌上。"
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
            "他问你如果有一天他消失了你会想他吗，你反问对方会想你吗，他点了点头。",
            "他拿出一串钥匙在你眼前晃了晃，说如果下次再和你见面，他会把其中最重要的一串交给你。"
          ]
        },
        {
          "label": "初识",
          "conditions": [],
          "texts": [
            "你们吃了顿饭。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。",
            "他给你翻了半天相册，全是猫。问起别的事，全是一句「不方便说」。",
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
            "text": "他来得比你早，杯里的冰已经化得差不多了。\n「账号我都注销了。」你把手机屏幕亮给他看。\n他扫了一眼，把自己的手机也反扣在桌上：「行，那以后就好好过日子。」",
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
            "text": "吃到一半，你掏出手机想拍菜，他突然伸手挡住了镜头。\n「别拍我。」\n手收回去后，他语气平了下来，问起你的直播账号和匿名账号：「要是想跟我好好处下去，就把号关了吧。我干这行，不方便。」\n说完他没再解释，低头继续夹菜。",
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
            "text": "吃到一半，你掏出手机想拍菜，他突然伸手挡住了镜头。\n「别拍我。」\n手收回去后，他语气平了下来，问起你的直播账号：「要是想跟我好好处下去，就把号关了吧。我干这行，不方便。」\n说完他没再解释，低头继续夹菜。",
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
            "text": "吃到一半，你掏出手机想拍菜，他突然伸手挡住了镜头。\n「别拍我。」\n手收回去后，他语气平了下来，问起你的匿名账号：「要是想跟我好好处下去，就把号关了吧。我干这行，不方便。」\n说完他没再解释，低头继续夹菜。",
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
          "label": "第一次私下见面",
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "看完你的点单后，他笑了，说你点的都是小孩菜。",
            "他和你说了很多他在国外的见闻，还给你看他的相册，但是不许你自己乱翻。"
          ]
        },
        {
          "label": "第二次见面·无账号冲突",
          "conditions": [
            {
              "field": "actionCount:gray_date",
              "op": "eq",
              "value": 1
            },
            {
              "field": "activeAccounts",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "这回你们没约什么正经地方，在便利店门口喝饮料。他接完电话回来，问你刚才讲到哪儿了。你以为他根本没听，原来他一直记着。",
            "他给你说了几个地方，并且告诫你平常别去那边，但是其实你早就知道了。",
            "他半开玩笑地和你说，如果有天被抓了，他会打电话给你，然后和你商量了一套暗号。比如：煎饼果子两个肠加一个蛋。"
          ]
        },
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
            "灰灰男盯着你看了两秒，忽然叹了口气：「说真的，你留在这地方，实在太屈才了。」",
            "他接完电话回来，问你有没有想过出远门。你问多远，还会回来吗？他露出了一个复杂的微笑。"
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
            "你们坐了整整一晚上，他居然一个电话都没接。手机就这么安安静静躺在桌上。"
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
            "他问你如果有一天他消失了你会想他吗，你反问对方会想你吗，他点了点头。",
            "他拿出一串钥匙在你眼前晃了晃，说如果下次再和你见面，他会把其中最重要的一串交给你。"
          ]
        },
        {
          "label": "初识",
          "conditions": [],
          "texts": [
            "你们吃了顿饭。他接了三个电话，每个电话的开头都是「这事不能在电话里说」。",
            "他给你翻了半天相册，全是猫。问起别的事，全是一句「不方便说」。",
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
            "红姐带了一包五香瓜子。你们从今晚客流瞎唠到五年后干嘛，嗑完一地瓜子皮，谁也没聊出个准数。"
          ]
        }
      ]
    }
  ],
  "customActions": [
    {
      "id": "fan_date",
      "title": "榜一大哥：见个面",
      "hint": "−¥35 · 好感 +1（上限10） · 体力 −8",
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
        "text": "你坐在回去的出租车上，透过车窗一看，发现他仍然在原地望着你，看到你的视线，还向你挥了挥手。",
        "e": {
          "cash": -35,
          "energy": -8,
          "mind": 4
        },
        "relations": {
          "fan": 1
        }
      },
      "branches": [
        {
          "conditions": [
            {
              "field": "flag:fan_family_resolved",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fan_reconnect_first",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fan_reconnect_second",
              "op": "eq",
              "value": false
            }
          ],
          "result": {
            "text": "你坐在回去的出租车上，透过车窗一看，发现他仍然在原地望着你，看到你的视线，还向你挥了挥手。",
            "e": {
              "cash": -35,
              "energy": -8,
              "mind": 4
            },
            "relations": {
              "fan": 1
            },
            "flags": [
              "fan_reconnect_second"
            ]
          }
        },
        {
          "conditions": [
            {
              "field": "flag:fan_family_resolved",
              "op": "eq",
              "value": true
            },
            {
              "field": "flag:fan_reconnect_first",
              "op": "eq",
              "value": false
            }
          ],
          "result": {
            "text": "你坐在回去的出租车上，透过车窗一看，发现他仍然在原地望着你，看到你的视线，还向你挥了挥手。",
            "e": {
              "cash": -35,
              "energy": -8,
              "mind": 4
            },
            "relations": {
              "fan": 1
            },
            "flags": [
              "fan_reconnect_first"
            ]
          }
        }
      ],
      "slot": "both",
      "textPool": [
        {
          "label": "初次私下见面",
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
              "field": "flag:fan_family_continue",
              "op": "eq",
              "value": false
            },
            {
              "field": "flag:fan_family_resolved",
              "op": "eq",
              "value": false
            },
            {
              "field": "flag:live_closed",
              "op": "eq",
              "value": false
            },
            {
              "field": "seen:fan_family",
              "op": "eq",
              "value": false
            },
            {
              "field": "actionCount:fan_date",
              "op": "eq",
              "value": 0
            }
          ],
          "texts": [
            "他说你想去哪吃都可以，吃什么都行。就像以前在直播间，你想要看什么特效，他都给你刷。",
            "他给你带了一大束花：「你不用向别人要，我能给你的我都会给你。」",
            "他没能给你拍出好看的照片，竟然着急得哭了。还是你哄好了他。"
          ]
        },
        {
          "label": "第二次私下见面",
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
              "field": "flag:fan_family_continue",
              "op": "eq",
              "value": false
            },
            {
              "field": "flag:fan_family_resolved",
              "op": "eq",
              "value": false
            },
            {
              "field": "flag:live_closed",
              "op": "eq",
              "value": false
            },
            {
              "field": "seen:fan_family",
              "op": "eq",
              "value": false
            },
            {
              "field": "actionCount:fan_date",
              "op": "eq",
              "value": 1
            }
          ],
          "texts": [
            "你在路上给他发消息，说今天想吃上次没点的那个菜。他回得很快。你把手机放回包里，觉得有人在等你。",
            "他去排了几个小时的队给你抢到了限量玩偶，他说你是小朋友，他得照顾着你。"
          ]
        },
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
            "他问你最近睡得好不好。你还没开口，他先接了一句：「我睡得不好，每晚都想到你。」",
            "你们坐在一起。他讲自己最近很忙，你看了一眼他反扣在桌上的手机。",
            "他叫你别想太多。你心想，这句话如果能恢复精神值就好了。",
            "他主动说回去狠狠教育了女儿。你没接话，只摇了摇头。"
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
            "走的时候，他送你上了出租车，你说别送了，赶紧回家照顾老婆孩子吧。他摇了摇头。",
            "他递来一条项链，小声说：「你戴着比我家那位好看多了。」",
            "他主动和你说他在准备离婚的事了。你说那是你的事。"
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
            "你看他的手机，发现他把和你吃饭的照片发给另一位直播间的粉丝了。",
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
            "点菜时，他顺口嘱咐服务员把你不爱吃的那样去掉。",
            "他讲起年轻时候的事，说到一半突然卡了壳，不好意思地挠了挠头。",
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
        "text": "你随便起了个网名注册好小号。同一部手机里切着两个号，谁也不知道背后是同一个人。",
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
      ],
      "textPool": []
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
        "text": "你点了确认注销。头像、榜单、未读消息一下全清空了，手机安静了不少。",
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
            "你们聊起刚认识的时候。阿杰说那会儿你还不怎么会骂人。",
            "阿杰掏出一个小挂件，你不用问都知道他要炫耀他对象了。"
          ]
        }
      ]
    },
    {
      "id": "model_practice",
      "title": "米娜：一起练习造型",
      "hint": "精神 +8 · 关系改善",
      "flavor": "她希望试试自己喜欢的妆容、穿搭和仪态。",
      "group": "人物关系",
      "slot": "both",
      "enabled": true,
      "showConditions": [
        {
          "field": "flag:model_style_ready",
          "op": "eq",
          "value": true
        }
      ],
      "conditions": [],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "米娜问你女孩子平时应该怎么坐。你示范了一个很优雅的坐姿。五分钟后，你们俩都瘫在沙发上玩手机。她问：「所以刚才为什么要那么坐？」你说：「因为刚才有人看。」",
        "e": {
          "mind": 8
        },
        "relations": {
          "model": 2
        }
      },
      "branches": [],
      "textPool": [
        {
          "label": "米娜的练习",
          "conditions": [],
          "texts": [
            "米娜问你女孩子平时应该怎么坐。你示范了一个很优雅的坐姿。五分钟后，你们俩都瘫在沙发上玩手机。她问：「所以刚才为什么要那么坐？」你说：「因为刚才有人看。」",
            "连试了三个造型，拍完翻相册，她偏偏挑中了那张偷拍她笑场的花絮：「就这张最好看！」",
            "你们对着镜子练了半天表情，最后双双笑垮了脸。米娜揉着腮帮子说：「哎呀，看来也不用时刻端着嘛！」"
          ]
        }
      ],
      "presentation": "emotion"
    },
    {
      "id": "yu_date",
      "title": "小宇：出去走走",
      "hint": "−¥25 · 体力 −5 · 好感 +2",
      "flavor": "他约你在学校附近见面，不是来店里找你。",
      "group": "人物关系",
      "slot": "both",
      "enabled": true,
      "showConditions": [
        {
          "field": "flag:yu_met",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:yu_declined",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_survived",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:yu_left",
          "op": "eq",
          "value": false
        },
        {
          "field": "daysSince:event_mx7jq49h",
          "op": "gte",
          "value": 1
        }
      ],
      "conditions": [
        {
          "field": "cash",
          "op": "gte",
          "value": 25
        },
        {
          "field": "energy",
          "op": "gte",
          "value": 5
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你们绕着学校外面走了一圈。路边的书店还开着，他问你要不要进去看看。",
        "e": {
          "cash": -25,
          "energy": -5,
          "mind": 5
        },
        "relations": {
          "npc_mx7j3h5s": 2
        }
      },
      "branches": [],
      "textPool": [
        {
          "label": "熟悉以后",
          "conditions": [
            {
              "field": "actionCount:yu_date",
              "op": "gte",
              "value": 2
            }
          ],
          "texts": [
            "你们经过学校的围墙。他说自己已经很久没有觉得周末是周末了。你说，你也是。",
            "他把你送到公交站。你上了车才发现，刚才那些话，你跟谁都没说过。"
          ]
        }
      ]
    },
    {
      "id": "ring_briefing",
      "title": "带新人熟悉门店",
      "hint": "+¥50 · 名声 +2 · 体力 −8",
      "flavor": "领班让你带新人认认包厢、讲讲试房规矩。",
      "group": "工作",
      "slot": "main",
      "enabled": true,
      "showConditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "biz"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "ringRank",
          "op": "gte",
          "value": 1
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
        "text": "新人问下班以后是不是还能算自己的时间。你把这个问题原封不动地转给了领班。",
        "e": {
          "cash": 50,
          "fame": 2,
          "energy": -8,
          "mind": 2
        }
      },
      "branches": [],
      "textPool": [
        {
          "label": "日常",
          "conditions": [],
          "texts": [
            "你带新人认完包厢和休息区，顺口提醒了一句：「试房往中间站，别缩边角，打白板最亏！」",
            "领班说你讲得太实在。新人说她就想听点实在的。"
          ]
        }
      ]
    },
    {
      "id": "ring_photo",
      "title": "参加门店宣传拍摄",
      "hint": "+¥100 · 名声 +3 · 体力 −12",
      "flavor": "领班说要拍新一批上墙照和选房图。",
      "group": "工作",
      "slot": "main",
      "enabled": true,
      "showConditions": [
        {
          "field": "job",
          "op": "eq",
          "value": "biz"
        },
        {
          "field": "closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "ringRank",
          "op": "gte",
          "value": 2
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
        "text": "摄影师叫你笑得自然一点。你说你平时就是自然地不笑。最后一张照片竟然最受大家喜欢。",
        "e": {
          "cash": 100,
          "fame": 3,
          "energy": -12,
          "mind": 3
        }
      },
      "branches": [],
      "textPool": [
        {
          "label": "日常",
          "conditions": [],
          "texts": [
            "摄影师连拍二十张，刚发进选房群五分钟，底下全在问：「戴黑环那个今晚在不在？」",
            "门店把你的照片挂上墙。你路过三次，每次都觉得照片上的人应该有份更好的合同。"
          ]
        }
      ]
    },
    {
      "id": "mentor_start",
      "title": "试试情感算账连麦",
      "hint": "名声 +1 · 网络人气 +2 · 体力 −5",
      "flavor": "她把谈恋爱称为「拿结果」和「止损」。",
      "group": "个体成长",
      "slot": "main",
      "enabled": true,
      "showConditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "seen:live_route_fork",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:sub_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 15
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 3
        }
      ],
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 5
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "连麦女生在麦里哭得上气不接下气。你等她喘匀了，直接问：「先别哭，他半年给你花过五百块没有？」公屏一愣，接着刷满「姐，嘴真狠，爱听」。",
        "e": {
          "fame": 1,
          "online": 2,
          "energy": -5,
          "mind": 3
        },
        "flags": [
          "mentor_open"
        ]
      },
      "branches": []
    },
    {
      "id": "fem_start",
      "title": "试播纯素颜吐槽局",
      "hint": "战力 +1 · 名声 +1 · 网络人气 +2 · 体力 −5",
      "flavor": "关掉十级磨皮，顺便教两招防身。",
      "group": "个体成长",
      "slot": "main",
      "enabled": true,
      "showConditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "seen:live_route_fork",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:sub_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 15
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 3
        }
      ],
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 5
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你把美颜和瘦脸全部拉到零，穿着宽大旧T恤坐到镜头前。「今天不卖笑，就聊聊这周碰见的奇葩男。」评论区刚有人刷「怎么不化妆」，被你一句「关你屁事」直接拉黑，点赞瞬间破千。",
        "e": {
          "power": 1,
          "fame": 1,
          "online": 2,
          "energy": -5,
          "mind": 4
        },
        "flags": [
          "fem_open"
        ]
      },
      "branches": []
    },
    {
      "id": "sub_start",
      "title": "试播城中村抽象整活",
      "hint": "名声 +1 · 网络人气 +2 · 体力 −5",
      "flavor": "既然都被剪成鬼畜了，不如彻底发疯。",
      "group": "个体成长",
      "slot": "main",
      "enabled": true,
      "showConditions": [
        {
          "field": "liveAccountActive",
          "op": "eq",
          "value": 1
        },
        {
          "field": "seen:live_route_fork",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:mentor_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "flag:sub_open",
          "op": "eq",
          "value": false
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 15
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 3
        }
      ],
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 5
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "你把直播间名字改成了「淡村路尾当代艺术驻留地」，背景音循环放着城中村收废品喇叭混音。刚播十分钟，在线人数翻了三倍，弹幕齐刷「精神状态领先我十年」。",
        "e": {
          "fame": 1,
          "online": 2,
          "energy": -5,
          "mind": 5
        },
        "flags": [
          "sub_open"
        ]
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
      "desc": "高级场所的神秘熟客，据说做灰产，手机永远响个不停。",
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
      "desc": "淡村路尾的保护神，人淡如菊，安静如鸡。",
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
      "name": "小宇",
      "desc": "已经成年的研究生。英语流利，看上去对未来很有把握。",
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
    },
    {
      "id": "host_duty",
      "name": "阿哲",
      "desc": "牛郎店的熟人，自称很擅长记住客人的喜好。",
      "role": "牛郎担当",
      "min": 0,
      "max": 10,
      "meetFlag": "",
      "meetEvents": [
        "host_duty_meet"
      ]
    },
    {
      "id": "host_regular",
      "name": "小满",
      "desc": "牛郎店的常客，喜欢研究担当的消息究竟是什么意思。",
      "role": "地雷妹",
      "min": 0,
      "max": 10,
      "meetFlag": "",
      "meetEvents": [
        "host_regular_meet"
      ]
    },
    {
      "id": "director",
      "name": "林导",
      "desc": "穿着得体、语气温和的独立纪录片女导演，总说想让更多人看见淡村路尾。",
      "min": 0,
      "max": 10,
      "role": "纪录片导演",
      "meetFlag": "director_met",
      "meetEvents": [
        "director_meet"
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
      "kind": "ending",
      "rarity": "R"
    },
    {
      "id": "married",
      "name": "灰灰男 · 公主拿到大结果",
      "desc": "你结束了夜班生涯，和灰灰男结了婚。姐妹群里恭喜刷了半宿。\n两年后，他替你办好了出国手续。去机场前一天，你绕回当初相遇的那家店门口，门上贴着招租，早已人去楼空。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [],
      "originalCondition": "s=>s.forcedEnd==='married'",
      "hint": "高级场所初遇，至少4次约会、好感10、认识至少6天；处理账号取舍，经历短暂失联，再决定是否结婚。",
      "kind": "ending",
      "rarity": "SR"
    },
    {
      "id": "gray_spy",
      "name": "特务J",
      "kind": "ending",
      "desc": "你跟着灰灰男出了国。在他的精心包装下，你换了名字，也换了职业。\n你仍然时常想起故国的那些人，他们永远都不会知道，他们曾经认识、关照过的那个女孩，为了他们的幸福生活，做出了多么大的贡献和牺牲！\n祖国啊祖国，何日能够回到你怀抱！",
      "hint": "完成灰灰男关系线，并拥有至少55点魅力。",
      "enabled": true,
      "trigger": "linked",
      "conditions": [],
      "rarity": "SSR"
    },
    {
      "id": "fan_sponsor",
      "name": "榜一大哥 · 主播暂时不播了",
      "desc": "你关掉直播间，结束了这段夜班生涯。\n你相信他这次是认真的，也相信自己能摆平他家那摊事。只是关播前，后台冒出一条留言，对方自称是上一个被他玩完抛弃的主播。\n现在你只能祈祷自己不会是下一个。",
      "hint": "直播间遇见榜一大哥后保持联系，解决家庭售后风波并再次约会确认心意（第20天起、好感10、网络人气≥30）。",
      "enabled": true,
      "trigger": "linked",
      "conditions": [],
      "kind": "ending",
      "rarity": "SR"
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
      "kind": "ending",
      "rarity": "N"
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
      "kind": "ending",
      "rarity": "N"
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
      ],
      "rarity": "SR"
    },
    {
      "id": "mama",
      "name": "妈妈桑 · 今晚我来排班",
      "kind": "ending",
      "desc": "你终于从领班的排班表里消失了。\n新的招牌亮起来的时候，红姐在你旁边站了很久。小丽把姐妹群的名字改成了「老板娘和她的朋友们」。\n有人问你以前是做什么的。\n你想了一下，说：「以前？以前我也在等下班。」",
      "hint": "以个体户身份，多组织姐妹局（至少4次），红姐好感≥5，认识红姐和小丽，存款≥800。收到创业邀约后自主选择。",
      "enabled": true,
      "trigger": "linked",
      "conditions": [],
      "rarity": "R"
    },
    {
      "id": "indie_brand",
      "name": "一人公司 · 董事长本人",
      "desc": "你有账号、有自己印的小名片，还有一份偶尔到账的直播收入。公司只有一个员工，连年终大会都不用订包厢。",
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
      "kind": "ending",
      "rarity": "R"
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
      "desc": "你对着账本算了三遍。现金、姐妹的欠条、平台的利息，原来是三种不同的数字。你把明天的第一件事改成了还钱。",
      "enabled": true,
      "trigger": "custom",
      "conditions": [
        {
          "field": "netWorth",
          "op": "lt",
          "value": 0
        }
      ],
      "hint": "结局时现金减去未偿债务为负。",
      "kind": "ending",
      "rarity": "N"
    },
    {
      "id": "host",
      "name": "今夜我是真正的公主",
      "desc": "香槟塔属于你，账单也属于你。但是只要相信自己幸福过，不就足够了吗？",
      "enabled": true,
      "trigger": "linked",
      "conditions": [],
      "hint": "第23天起，在万o广场累计牛郎店消费满1000元，完成小满的香槟塔剧情至少2天后，存款≥888；自费开塔并庆祝。",
      "kind": "ending",
      "rarity": "R"
    },
    {
      "id": "viral",
      "name": "主播是大家永远的家人",
      "desc": "直播比站街来钱快多了，你也渐渐真的爱上了直播间的「家人们」。他们听你唠嗑、唱歌、带货，守着你的每一场PK。你发自内心地相信，这样的好日子能一直过下去。",
      "enabled": true,
      "trigger": "legacy",
      "conditions": [
        {
          "field": "online",
          "op": "gte",
          "value": 80
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 70
        },
        {
          "field": "liveUpdates",
          "op": "gte",
          "value": 18
        },
        {
          "field": "seen:live_milestone40",
          "op": "eq",
          "value": true
        }
      ],
      "originalCondition": "s=>has(s,'viral')&&s.fame>=26&&(has(s,'merch')||has(s,'signed')||has(s,'indie_viral'))",
      "hint": "持续经营普通直播，完成老主播阶段（名声40），累计至少18次直播/更新，名声≥70、网络人气≥80；走红并取得合作标记，且账号未关闭。",
      "kind": "ending",
      "rarity": "SR"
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
      "kind": "ending",
      "rarity": "R"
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
      "kind": "ending",
      "rarity": "N"
    },
    {
      "id": "model_friend",
      "name": "东欧名模的私人形象顾问",
      "desc": "你陪米娜练穿搭、拍照片，也听她认真说起以后的打算。能聊到一块儿去，就是好姐妹。",
      "hint": "结识米娜，陪她练习，并留意她的近况。",
      "enabled": true,
      "kind": "achievement",
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:model_story_complete",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "xz_counter_hero",
      "name": "文能姐妹局，武能抓通缉犯",
      "desc": "你一脚高跟鞋踹翻歹徒，还顺手把通缉犯绑了个结实。姐妹们终于见识到红姐防身课的含金量！",
      "hint": "高战力时留意小支的特殊邀约。",
      "enabled": true,
      "kind": "achievement",
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:xz_reported",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "cannes",
      "name": "一种关注",
      "kind": "ending",
      "rarity": "SR",
      "desc": "南法的海风吹动礼服裙摆。外国记者把话筒递到你面前，林导站在两步之外，脸上的笑容维持得很勉强。\n记者问你，看到自己出现在银幕上是什么感受。\n你对着镜头停顿了一秒，平静地说：「拍得很动人。只是片子里那个人不是我。」\n闪光灯再次亮成一片。",
      "hint": "在淡村路尾配合拍摄后，同时拥有出挑的形象与体面的积蓄，在消息传来时亲自改写镜头里的结局。",
      "enabled": true,
      "trigger": "linked",
      "conditions": []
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
      "kind": "ending",
      "rarity": "N"
    },
    {
      "id": "loan_free",
      "name": "无债一身轻",
      "desc": "你终于还清了欠条。姐妹翻了翻聊天记录，给你发来一句：「行啊，还记得呢。」",
      "hint": "累计偿还至少300元借款本金，且债务清零。",
      "enabled": true,
      "trigger": "custom",
      "conditions": [
        {
          "field": "loanPaid",
          "op": "gte",
          "value": 300
        },
        {
          "field": "debtBalance",
          "op": "eq",
          "value": 0
        }
      ],
      "kind": "achievement"
    },
    {
      "id": "ring_star",
      "name": "镇店之宝",
      "desc": "门店有了你的海报，你也有了自己的位置。手环的颜色变了，你仍然记得第一天的入场费。",
      "hint": "在万o商务KTV完成两次手环晋升，获得长期形象代表邀约。",
      "enabled": true,
      "trigger": "linked",
      "conditions": [],
      "kind": "ending",
      "rarity": "SR"
    },
    {
      "id": "mentor",
      "name": "大女主商学院",
      "desc": "你的「挽回前任付费陪跑营」一期接一期地开，微信置顶里全是来学怎么向上社交、怎么向男人拿结果的学员。\n偶尔还有当年的老客人刷到你的直播间，在弹幕里发一句「好久不见」，你眼皮都没抬，顺手踢出直播间：「别影响我讲大女主心态。」",
      "hint": "从普通直播转向情感算账连麦，完成专场与中盘风波（第20天起），名声≥55、网络人气≥55，开班变现。",
      "enabled": true,
      "trigger": "linked",
      "conditions": [],
      "kind": "ending",
      "rarity": "SR"
    },
    {
      "id": "host_tower_smash_achievement",
      "name": "公主的塔由公主做主",
      "kind": "achievement",
      "desc": "你花钱买了一座香槟塔，也亲手把它砸了个稀碎。账单照付，但这回玩得痛快。",
      "hint": "在自己的香槟仪式上，战力达到32，留意特殊选项。",
      "enabled": true,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:host_tower_smashed",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "director_cannes_ach",
      "name": "一种关注",
      "kind": "achievement",
      "desc": "林导靠你的背影入围了戛纳「一种关注」，你把她剪掉的笑声发到了网上。苦难归她拿奖，热度归你变现。",
      "hint": "完成淡村路尾纪录片拍摄，在片子入围戛纳后用自己的方式回应。",
      "enabled": true,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:director_cannes_ach",
          "op": "eq",
          "value": true
        }
      ]
    },
    {
      "id": "fem",
      "name": "不讨喜的大女人",
      "desc": "你彻底戒掉了男凝镜头和虚假微笑。白天的女子防身馆里回响着沙袋撞击声和女生的笑骂声，晚上的独立播客专门用来把烂男人挂上耻辱柱。\n偶尔有人在街上认出你，说你本人看起来不好惹极了。你点点头：「那就对了。」",
      "hint": "从普通直播转向自然女防身吐槽路线，扛过品牌撤单风波（第20天起），战力≥20、名声≥55、网络人气≥55。",
      "enabled": true,
      "trigger": "linked",
      "conditions": [],
      "kind": "ending",
      "rarity": "SR"
    },
    {
      "id": "sub",
      "name": "飞升成圣",
      "desc": "从那晚之后，淡村路尾的路灯彻底成了赛博朝圣地。有人说看见你和小婷一前一后踩着塑料凳飞过了立交桥，只留下一句随风飘散的「不努力难逃一吸惹」。\n后来全网流传起一条新玄学：夜班前拜一拜你的鬼畜切片，今晚客卡保底出 SR。",
      "hint": "从普通直播转向城中村抽象整活，完成地下策展与打假风波（第20天起），名声≥55、网络人气≥55，飞升成圣。",
      "enabled": true,
      "trigger": "linked",
      "conditions": [],
      "kind": "ending",
      "rarity": "SR"
    },
    {
      "id": "fem_natural_hero",
      "name": "原厂战神",
      "desc": "从始至终没动过深度医美，全靠练战力和毒舌脱口秀硬刚完女权博主主线。镜子里每一寸肌肉都是自己练出来的。",
      "enabled": true,
      "trigger": "custom",
      "conditions": [
        {
          "field": "flag:fem_open",
          "op": "eq",
          "value": true
        },
        {
          "field": "seen:fem_final",
          "op": "eq",
          "value": true
        },
        {
          "field": "tech",
          "op": "lte",
          "value": 1
        },
        {
          "field": "power",
          "op": "gte",
          "value": 20
        }
      ],
      "hint": "开启女权博主路线并走到终局约谈，全程保持科技值 ≤ 1 且战力 ≥ 20。",
      "kind": "achievement"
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
      "body": "隔壁阳台一字排开晾着七件同款豹纹睡衣。原来整栋楼都在同一家拼多多买的！",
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
      "body": "你认真算了一遍存款利息。按完计算器一看，离躺平也就差个零吧！",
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
      "body": "你关掉陌生人消息提醒，把手机正放在桌上。半天过去，屏幕一次也没亮。",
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
    },
    {
      "id": "slice_director_set",
      "title": "热美式",
      "body": "林导走后，小丽把她落在塑料凳上的外带杯拿起来看了一眼价签，说这一杯够在巷口吃三碗加蛋粉。",
      "enabled": true,
      "chance": 100,
      "weight": 2,
      "conditions": [
        {
          "field": "flag:director_joined",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:director_declined",
          "op": "eq",
          "value": false
        }
      ]
    },
    {
      "id": "slice_director_cannes",
      "title": "剪掉的那半小时",
      "body": "红姐把你的帖子转发到了姐妹群，只回了一句：「早说这种文化人最会挑角度拍。」",
      "enabled": true,
      "chance": 100,
      "weight": 3,
      "conditions": [
        {
          "field": "flag:director_cannes_ach",
          "op": "eq",
          "value": true
        }
      ]
    }
  ]
};
