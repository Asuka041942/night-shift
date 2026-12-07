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
          "result": "“我不是看不起你啊，我先把这话说前头。我绝对没有看不起你的意思。我是心疼。心疼和看不起是两码事，你别一听就急。你说你年纪轻轻的，干点啥不好？你哪怕去超市收银呢，去饭店端盘子呢，去学个美甲、学个烘焙、学个护理，哪个不能干？工资低点怕啥？稳定啊。稳定压倒一切，懂不懂？你们年轻人就是心浮气躁，总想一步登天。哪有那么多一步登天？都是一步一个脚印走出来的。我当年下岗的时候，兜里就剩几十块钱，上有老下有小，我不也熬过来了？人这一辈子，谁没个难处？难处不可怕，走错路才可怕。路走错了，你越努力越麻烦。你今天觉得来钱快，明天呢？后天呢？十年后呢？你想过没有？你父母要是知道了，心里什么滋味？你亲戚逢年过节问你干什么工作，你怎么说？你总不能一辈子躲着吧？人活一张脸，树活一张皮。名声这个东西，平时看不见，真到用的时候就值钱了。你现在觉得无所谓，等你以后想正经找个对象、想成个家、想让孩子上个好学校，你就知道厉害了。我不是吓唬你，我是给你打预防针。还有啊，你别老看那些短视频。整天这个独立那个自由的，把你们年轻人脑子都看坏了。自由是啥？自由不是想干啥就干啥，自由是能管住自己。你别不爱听，我说话直。我说话直是因为我把你当自己人。外人谁跟你说这些？外人只会捧着你，说你好听的，然后看你笑话。我不一样，我图啥？我啥也不图。我跟你非亲非故，我坐这儿跟你费唾沫星子，我图啥？我就是看你跟我侄女差不多大，我心里过不去。”\n这小费来得太不容易了。",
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
          "result": "你用你流利的英语，言辞拒绝了对方！",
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
      "body": "今天你又见到了小婷。原来，这是这条街上所有同行的保护神。",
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
      "originalCondition": "s=>s.district===JOBS[j].tier&&s.day>=day&&s.day-s.arrived>=({foot:3,hair:5,ktv:2,club:2,biz:4}[j])&&s.day-s.lastOffer>=3&&s.fame>=([2,6,12][s.district])&&!has(s,'offer_'+j)&&s.job!==j",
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
      "cooldown": 4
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
      "originalCondition": "s=>s.district===JOBS[j].tier&&s.day>=day&&s.day-s.arrived>=({foot:3,hair:5,ktv:2,club:2,biz:4}[j])&&s.day-s.lastOffer>=3&&s.fame>=([2,6,12][s.district])&&!has(s,'offer_'+j)&&s.job!==j",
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
            "text": "你们聊了聊天，原来他上岸是因为找到对象了，你一边为他高兴，一边假装埋怨他怎么不和你说。\n至少他现在看上去真的很幸福。",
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
          "hint": "−¥35 · 体力 +18 · 名声 +2",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他来到了火锅店，身边还带着另一位男士，原来他带着对象来见你了。\n你和他开着玩笑，说自己可是阿杰的娘家人，如果对方对阿杰不好，你可是有手段的。\n大家都笑了。",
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
          "hint": "名声 +1",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她沉默了片刻，说「出去见世面也好，别忘了吃饭」。",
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
            "text": "你翻唱了仙子的出道曲，竟一鸣惊人，引发共鸣无数，直播间顿时挤满了你的同行。",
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
          "hint": "体力 +10",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你不想被人发现自己的工作场所，紧急下播。",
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
          "title": "从容接待",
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
          "hint": "名声 +1 · 体力 −9",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "领班说你学习能力很强，并安排你明天写会议纪要。",
            "e": {
              "fame": 1,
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
          "hint": "魅力 ≥ 9：名声 +3；否则 +1",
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
      "body": "你去进不了大门了，屏幕说「未能识别」。\n你意识到你已经不是原先那个自己了。",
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
          "hint": "名声 +3 · 触发走红线",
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
          "hint": "−¥168 · 魅力 +6 · 科技 +2",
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
          "hint": "名声 +2",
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
            "text": "对方回复：没关系的姐，姐可以先包一套大三元存在我们这里，下次姐有空来喝，我们送馄饨呀。",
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
          "hint": "名声 +2",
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
      "body": "望着街上来往的车辆，你忽然很想走进车流，这样明天就不用上班了。\n也许你的精神状态已经到了岌岌可危的地步。",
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
          "hint": "名声 +1 · 红姐关系改善",
          "availability": "legacy",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "红姐回复：连我卖假睫毛的都没这么敢吹。",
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
      "body": "散场前，小支找到你，说今晚外面另有一份工作。她说完又补了一句：「不想去就算了，你今天脸色也不太好。」\n她把你落在休息室的外套递过来。",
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
            "text": "你答应了小支。",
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
      "body": "灰灰男今天没穿平时的衣服。他说想结束这段不着调的生活，也想和你认真过日子。\n他拿出一枚戒指。\n「今天这个不是正式的，等你跟了我，我们去国外搞一场大的仪式，好吗？」\n",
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
          "value": 6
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
          "value": 2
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
                "text": "他看了你一会儿，把戒指盒合上。\n「其实，我想问很久了，你这么有本事，有没有想过换个领域施展？我正好要出国。」",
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
            "text": "他很震惊，「你这样的还是第一次见。」然后转身离去。你保住了一个观众和自己的边界。",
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
      "body": "那天的事情过后，人生如茶又来找你。\n「我已经和家里人摊牌了，我实在是忘不了你，我做不到，身边的朋友都说也许这一次我是动了真感情。」\n「不如你别上班了，我养你，你要什么我都会给你的。」\n「家里的事，宽限我几天，但是我一天都等不下去了，我今天就想娶你。」",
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
          "value": 22
        },
        {
          "field": "daysSince:fan_meet",
          "op": "gte",
          "value": 8
        },
        {
          "field": "flag:fan_family_resolved",
          "op": "eq",
          "value": true
        },
        {
          "field": "daysSince:fan_daughter",
          "op": "gte",
          "value": 3
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "actionCount:fan_date",
          "op": "gte",
          "value": 6
        },
        {
          "field": "flag:fan_reconnect_first",
          "op": "eq",
          "value": true
        },
        {
          "field": "flag:fan_reconnect_second",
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
            "text": "你关掉直播间，置顶公告换成了「主播暂时不播了」。他给了你一笔生活费。尽管肯定得不到他的家庭的祝福，但是自己生活如人饮水，冷暖自知。",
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
            "text": "你说你还想过自己的日子。榜一沉默了一会儿，又问：「如果没有我那档子事，你还会拒绝我吗？」\n你说你不喜欢被人欺骗的感觉。",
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
      "body": "这个大学生一看就是典型的老学霸，似乎还不太懂怎么和女生打交道。\n他本来想和你聊一聊自己正在看的书。你问他为什么不回学校跟同学聊。\n他说：「他们都不懂。」",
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
            "text": "你说自己没想到毕业了还要听这些学习的事。他似乎很惊讶你读过书。",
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
            "text": "你答应先听他讲讲接下来的安排，和他离开了门店。",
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
            "text": "你告诉他，喜欢和他相处并不意味着要立刻改变自己的生活。他没有再说服你。",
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
            "text": "「酒怎么是这个颜色？」\n你意识到他在酒里加了东西。你当场质问了他。\n在你强大的精神力量面前，他的脆弱无所遁形。这个曾经的高材生哭着向你坦白，原来他犯下了一起谋杀案，现在想要带着你一起自杀，但是听完你的话后，他意识到这么做太自私了。\n你报了警，把他绳之以法。\n但你的心灵也受到了极大的创伤。",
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
      "body": "灰灰男把手机扣在桌上，说自己不久就要出国。\n「这次可能不是旅游。那边有一份很特别的工作，挺适合你。愿不愿意一起去？」",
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
      "body": "你们正在商量下次去哪里吃饭。他的手机亮了，消息发来，备注是「宝贝女儿」。\n你们都沉默了。",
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
          "value": 6
        },
        {
          "field": "daysSince:fan_meet",
          "op": "gte",
          "value": 3
        },
        {
          "field": "flag:live_closed",
          "op": "eq",
          "value": false
        },
        {
          "field": "actionCount:fan_date",
          "op": "gte",
          "value": 3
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
            "text": "他说会把事情说清楚，请你再给一点时间。这次约会不欢而散。你把他之前送的小熊玩偶狠狠摔在墙上。",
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
            "text": "你说以后别再来找你。回去之后便拉黑了他。\n尽管有点伤心，但是及时止损总是好的。",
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
          "hint": "战力 ≥12：减轻身心损耗，但榜一好感 −6；否则好感 −4、休班",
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
                "text": "你一把推开她，工作人员及时赶来，扶着你往外走。一边走，你和对方一边对骂。对骂中，你竟感到十分畅快，尽管眼泪仍然控制不住地落了下来。",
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
            "text": "你请工作人员陪你离开，一路上的人都在对你指指点点，你感到恶心。榜一发了一长串语音，你一条都没点开。",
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
    },
    {
      "id": "host_duty_meet",
      "title": "牛郎担当：今天还是老位置？",
      "body": "你刚坐下，阿哲就把上次喝的饮料端过来了。\n「以后要不就找我？省得每次重新认识。」\n他问你最近是不是很累。你居然不太想回答一句职业性的「还好」。",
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
          "title": "以后就找你吧",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他把备注改成了你的名字，不是「某某姐」。你看见自己的名字在他手机屏幕上，觉得这个小动作很有意思。",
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
          "title": "不用这么客气，今天随便坐坐",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们聊了几句最近的工作。原来换到桌子的另一边，也还是会遇见打工人。",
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
      "body": "二十多岁的小满在你旁边坐下，把担当的聊天记录递给你。\n「你觉得这句话是营业，还是真的？」\n你一眼认出了自己平时用的语气，却不忍心立刻告诉她。",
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
          "title": "解释给她听",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "她仍然很执着，「就算他不是真的喜欢我，但是我花了钱啊！？他装也要装像样吧，怎么可以用套话搪塞消费者？」",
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
            "text": "她说好啊好啊，要不要带彼此的担当一起，来个四人约会呢？",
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
      "body": "阿哲和小满发来消息，说今晚还是给你留老位置。小满像什么也没发生过一样，问你今天要不要也开一个香槟塔。\n阿哲把酒单翻到最后一页：「今天也让我们的公主风光一下？」\n你看着价格。原来自己也可以站在那个位置。",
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
          "value": 24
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
          "title": "今晚不开塔，继续自己的生活",
          "hint": "不再收到本局邀约",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你合上酒单。小满问你是不是不高兴。你说没有，今天想早点回去。",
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
      "body": "你开播刚两分钟，一个熟悉的昵称就出现了。对方说昨天没赶上直播，今天特意定了闹钟。你第一次发现，自己好像真的有观众。",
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
          "title": "给老粉一个专属称呼",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们约好了下次见面的时间，弹幕开始讨论粉丝名。",
            "e": {
              "online": 2,
              "mind": 3
            }
          },
          "branches": []
        },
        {
          "title": "笑着说下次别设闹钟了",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "对方发来一排哈哈哈，你决定按自己的节奏下播。",
            "e": {
              "mind": 6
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
      "body": "有人把你的鬼畜视频发进了一个情感讨论群。\n一条评论问：「姐，怎么判断一个人是真的喜欢我？」\n下面有一百多个人排队等答案，你突然发现自己平时听来的故事也能成为节目。",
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
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "评论区开始考古，你又多了几个新观众。",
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
            "text": "你决定把今晚的注意力留给生活。",
            "e": {
              "mind": 8
            }
          },
          "branches": []
        },
        {
          "title": "开个情感连麦栏目",
          "hint": "开启情感导师路线",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你说自己不是心理医生，只能讲点个人经历。弹幕却热情地喊起了老师。",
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
        }
      ],
      "presentation": "comedy",
      "afterActions": [
        "stream",
        "indie_content"
      ]
    },
    {
      "id": "live_milestone26",
      "title": "直播 · 同行主播发来连麦",
      "body": "一位小有名气的主播邀请你连麦。他准备了采访提纲，你准备了一碗晚饭。对方问你成功的秘诀是什么。",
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
          "title": "认真聊聊一路以来的生活",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "直播间出现不少新面孔。你发现自己已经有了可以讲的故事。",
            "e": {
              "online": 4,
              "fame": 2,
              "energy": -5
            }
          },
          "branches": []
        },
        {
          "title": "聊完就下播，不卷时长",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你准点结束连麦。今晚的空闲时间比热度更重要。",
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
          "title": "换个内容方向，试试新的节目",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "效果不一定好，但至少你没有只剩下重复自己。",
            "e": {
              "online": 3,
              "fame": 2,
              "energy": -6
            }
          },
          "branches": []
        },
        {
          "title": "把直播当工作，不当人生",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你关掉热榜，决定不为数字透支今天。",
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
      "body": "你发现有个人似乎对你产生了幻想，一直在网上说自己是你现实中的对象，说自己多么多么爱你，为你做了多少事，可事实上压根不存在。",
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
          "title": "回一条友善的消息",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你试着和对方沟通，希望让对方撤下那些幻想发言。对方立刻表明抱歉，并全部删除了。看来不是什么坏人？",
            "e": {
              "mind": 6
            }
          },
          "branches": []
        },
        {
          "title": "做挂条挂出对方",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你感到了被冒犯，于是迅速做了一张挂条，其中对方各种过激的幻想言论迅速在网上扩散开来，给你的账号引流不少。",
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
      "body": "你偶然发现一群观众在讨论你的内容。他们认真分析发布时间，还试图猜测你平时是什么样的人。你看了半天，没有认出讨论中的那个自己。",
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
          "title": "明确自己的互动边界",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你发出一条简短说明。账号仍是账号，生活还是生活。请不要骚扰主播的线下生活。",
            "e": {
              "mind": 5
            }
          },
          "branches": []
        },
        {
          "title": "先不看这些讨论",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把链接收进收藏夹，没有再点开。",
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
      "body": "那个人设已经拥有了自己的梗和固定观众。有人以为你是另一个城市的人，有人说你一定和自己想象的一模一样。你开始意识到匿名也是一种公众身份。",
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
          "title": "保持两个身份的边界",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把提醒重新整理了一遍，决定不让两个生活互相吞掉。",
            "e": {
              "mind": 5
            }
          },
          "branches": []
        },
        {
          "title": "给自己一点休息时间",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你关了通知，发现安静也是一种收入以外的收获。",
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
      "id": "anon_milestone40",
      "title": "匿名账号 · 观众有了自己的剧本",
      "body": "一部分观众希望你永远按他们想象的方式出现。你试着换个风格，评论区却开始争论哪个版本才是真正的你。",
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
          "title": "保留自己的决定权",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没有解释所有问题。你知道账号不是一份永久合同。",
            "e": {
              "mind": 8
            }
          },
          "branches": []
        },
        {
          "title": "今天先不看评论",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把手机扣在桌上。至少今晚，你不需要向谁证明自己。",
            "e": {
              "mind": 10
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
      "body": "米娜说自己想尝试一种更符合心意的打扮，但总觉得镜头里的自己不够自在。\n「你能陪我练练吗？」\n她掏出三张存下来的造型照片，问你哪张更适合她。",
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
            "text": "你们拍了几张照片。她选了自己最喜欢的一张，笑得比初遇时轻松。",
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
            "text": "她想了想，说原来可以不先问别人像不像。你们约好了有空再一起练习。",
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
      "body": "散场以后，米娜告诉你，她正在考虑性别肯定手术。她已经为这件事准备了一段时间，也想听听专业医生的意见。\n她说自己有期待，也有一些还没有想明白的事。\n「我只是想跟你说说。」",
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
          "title": "陪她整理想向医生咨询的问题",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你听她讲了很久。哪些问题重要，哪些决定还需要时间，都由她自己想清楚。她谢谢你没有替她做决定。",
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
          "title": "认真听她说完，尊重她自己的决定",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们没有急着给未来下结论。她说有些事情终于可以和朋友说出来了。\n你很高兴自己能为米娜做点什么。",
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
      "body": "那晚的工作顺利结束。小支先把约好的那份报酬递给你，然后拎着两碗宵夜回来。\n你说她这样做生意，宵夜迟早吃掉利润。她说：「那是我的问题。你先吃。」",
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
            "text": "她笑着说下次见。你发现这笔钱真的比自己预期的多一些。",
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
            "text": "她说过几天可能会请个长假。你以为她又在抱怨工作，没问下去。",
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
            "text": "这些年的职业生涯早已磨灭了你对这方面的兴趣。\n他不好意思地挠了挠头，说「我还想在你这儿找点共鸣呢」",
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
      "body": "第一次线下约会，他表现得小心翼翼，反而让你有点拘束。不过喝了两杯后，他很快就放松了。\n「之前一给别人刷跑车，别的主播马上就主动来私信了，搞得我还怪不舒服的，我就喜欢你这种，不主动，很矜持。」\n之后他又说什么，妹妹你太美好了，你比直播间里还好看。你去和头部网红PK吧，我可以凭一己之力送你当榜单第一之类的话，给你画了好多饼。",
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
            "text": "「我今天是和你来约会的，只属于你一个，能不能别聊直播间里其他人了。」你嗔怒道。\n大哥立马点头，「好好好，不聊那些。」他笑眯眯地抽了根烟。",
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
            "text": "你问他说的可都是真的，他拍着胸脯说：「像你这样的，我以前都不知道把多少个送上榜一了。你好好的，不闹，这些都会有的。」",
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
      "body": "你们吃饭的时候，他的手机突然传出了其他女人的声音。\n「你在给别的女主播刷礼物吗？」你问。\n「怎么可能呢，哈哈哈哈哈」他马上把手机关掉了。",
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
            "text": "原来只是别的视频，不是直播间。\n但是你意外发现，他把你的照片换成了你们聊天页面背景。你从没有发现自己在别人的眼里是这么美丽。",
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
            "text": "「怎么可能是别的女人的直播间？我去到哪里，别人也知道我是你的榜一啊。以前还真的有别的主播来你这边挖我墙角呢，你可确实得有点防范意识咯。」他得意洋洋地说道。",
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
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们在路边停下来，他买了两瓶水。你终于发现这个人不接电话的时候，也会因为不知道该说什么而安静。",
            "e": {
              "mind": 6
            }
          },
          "branches": []
        },
        {
          "title": "到这里就好，我明天还要上班",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "他说好，送你到楼下。你在电梯里收到一条猫咪视频，比他平时发的消息长得多。",
            "e": {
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
      "body": "你收工回家，把手环摘下。工资单上没有接待收入，只有一笔入场费。\n这，就是白板。",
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
          "title": "明天再去，别和自己较劲",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把它丢进抽屉。今晚不是对自己价值的评判。",
            "e": {
              "mind": 5
            }
          },
          "branches": []
        },
        {
          "title": "跟同事一起吃顿便饭",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你们对着彼此的账本叹气，最后还是笑了。",
            "e": {
              "mind": 8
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
      "body": "领班给你拿来了橙色手环，这是你的身份标识，对应档位：30",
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
      "body": "你走进休息室，发现几个人围着新同事看她的发型。\n其中一个正在找你昨天分享的妆容。\n你才意识到，有些人在学你，有些人正在取代你。",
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
          "title": "互相交流一下心得",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你和她交换了两支口红的色号。原来竞争也不必是唯一的关系。",
            "e": {
              "mind": 6,
              "fame": 1
            }
          },
          "branches": []
        },
        {
          "title": "今天只做好自己的班",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你没有跟别人比较。因为小婷仙子说过：「花无百日红，仙与鸡不同」",
            "e": {
              "mind": 3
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
      "body": "黑环，等级中最高一级，是顶美的象征。是这里地位的象征。",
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
      "body": "你的照片挂在大厅。来上班的新人说她就是看着这张照片来的。\n领班让你留在门店做一位长期的形象代表。你想起第一次买手环那天，自己只想把当天的生活费赚出来。",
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
            "text": "这次你没有在员工群里说谢谢老板，而是请领班把职责和报酬写清楚。",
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
          "title": "我的生活不只在这里",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你把照片留在墙上，自己先下班。",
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
      "id": "mentor_show",
      "title": "人间清醒，特邀嘉宾",
      "body": "一个网络节目邀请你参加辩论。标题已经替你写好了：《醒醒吧，恋爱脑》。\n主持人说最好讲个简单有力的道理。你反问他，可是人的生活怎么会这么简单。",
      "enabled": true,
      "repeat": false,
      "priority": 92,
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
          "field": "actionCount:mentor_consult",
          "op": "gte",
          "value": 2
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 26
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "接受邀约，但不替观众下结论",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "节目剪出来比你想的更温和，居然还有人转发。",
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
          "title": "不去，留在自己的直播间",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你在下次直播里聊了为什么不喜欢这个节目标题。",
            "e": {
              "online": 2,
              "mind": 6
            },
            "flags": [
              "mentor_show_done"
            ]
          },
          "branches": []
        }
      ],
      "schedule": "story",
      "maxWait": 3,
      "cooldown": 4,
      "afterActions": [
        "mentor_consult"
      ]
    },
    {
      "id": "mentor_final",
      "title": "老师，你的人生有答案吗？",
      "body": "观众把你的节目叫作人间清醒。有人请你做一档长期情感栏目。\n录制前，工作人员问你自己有没有按照节目里的道理生活。\n你笑了一声，发现这大概是最难回答的问题。",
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
          "field": "actionCount:mentor_program",
          "op": "gte",
          "value": 2
        },
        {
          "field": "fame",
          "op": "gte",
          "value": 40
        },
        {
          "field": "online",
          "op": "gte",
          "value": 30
        }
      ],
      "system": "normal",
      "choices": [
        {
          "title": "接下节目，开始新的工作",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "助理说今天的主题是如何放下一个人。你说等一下，等我回完这条消息。",
            "e": {
              "mind": 10
            },
            "end": "mentor",
            "skip": true,
            "skipReason": "选择结束本轮人生。"
          },
          "branches": []
        },
        {
          "title": "不想再替别人解释人生",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你暂时不签约，把录音棚还给下一位嘉宾。",
            "e": {
              "mind": 8
            },
            "flags": [
              "mentor_final_declined"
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
      "body": "阿哲发消息说今天休息，店里安排另一位同事来招呼你。\n对方问你平时喝什么。",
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
          "title": "随便聊聊，今天是来放松的",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "这位help似乎心思并不在你身上，听到你只喝水后更是意兴阑珊，没聊几句就借故走了。",
            "e": {
              "mind": 5
            }
          },
          "branches": []
        },
        {
          "title": "早点回家吧",
          "hint": "",
          "availability": "custom",
          "conditions": [],
          "outcome": "custom",
          "result": {
            "text": "你聊了几句，发现没什么意思，借故走了。",
            "e": {
              "mind": 3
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
      "body": "昨天他还问你下次想吃什么。今天你发的消息却一直没有回音。\n直到深夜，他才发来短短一句：「这两天有事，别太想我。」\n你联想到他平常避而不谈的工作，心里不禁有点担心。",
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
            "text": "你没有再发消息。这次是你决定不等了。",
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
      "body": "平台发来一条未成年人退款通知。你看了一眼余额，今天的收入又少了一笔！",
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
            "text": "平台已完成退款，这笔收入被扣回。\n怎么这样啊！",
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
      "body": "你正刷着信息流，忽然意识到最近大家都在刷一个桃色新闻。\n你打算蹭一蹭这个热点。",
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
            "text": "你的仿拍引来了几个粉丝，但是大部分人还是在你的评论区下面刷「我有原片，私」",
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
                "text": "你的仿拍大获成功，引来了许多粉丝。甚至有许多机器人开始以你的名字为关键词发送垃圾信息。",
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
            "text": "你花了一大笔钱，让机器人带着桃色新闻的关键词到各种评论区给你的账户引流，结果反而招致了许多人的反感，甚至变成了一个梗。",
            "e": {
              "cash": -20,
              "online": -5,
              "mind": -10
            }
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
            "有粉丝建议你成立工作室。你看了一眼自己兼任的所有岗位。",
            "还没开播，你就看到无数条弹幕在催促，你感到荣幸的同时也感到压力。"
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
      "exampleHint": "−¥180 · 魅力 +4 · 名声 +3",
      "exampleFlavor": "不买房，先买一个像有房的样子。",
      "group": "养成",
      "conditions": [],
      "availability": "legacy",
      "outcome": "legacy",
      "result": {
        "text": "镜子里的你像终于从发工资的人变成发工资的人。",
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
            "text": "他来得比你早，杯里的冰已经化得差不多了。\n他如约而至。你告诉他，那些账号已经关掉了。\n他看了一眼手机，把手机扣在桌上。\n「那以后就好好过日子吧。」",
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
            "text": "你们吃完饭，还在路边坐了一会儿。他把自己的外套借给你，问你今天是不是特别冷。\n吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号和匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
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
            "text": "你们吃完饭，还在路边坐了一会儿。他把自己的外套借给你，问你今天是不是特别冷。\n吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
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
            "text": "你们吃完饭，还在路边坐了一会儿。他把自己的外套借给你，问你今天是不是特别冷。\n吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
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
            "他说他会看手相，但是接过你的手后，又说其实只是想摸摸你的手罢了。你一边笑一边锤他。",
            "他一边接电话一边摸着你的手，你没法集中注意力去听他的通话内容。",
            "他告诉你这里哪几家店是他吃过的觉得不错的。“带你肯定要去最好的地方。”"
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
            "灰灰男看着你，他说你留在这里实在是屈才了。",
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
            "他问你如果有一天他消失了你会想他吗，你反问对方会想你吗，他点了点头。",
            "他拿出一串钥匙在你眼前晃了晃，说如果下次再和你见面，他会把其中最重要的一串交给你。"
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
            "text": "他来得比你早，杯里的冰已经化得差不多了。\n他如约而至。你告诉他，那些账号已经关掉了。\n他看了一眼手机，把手机扣在桌上。\n「那以后就好好过日子吧。」",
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
            "text": "你们吃完饭，还在路边坐了一会儿。他把自己的外套借给你，问你今天是不是特别冷。\n吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号和匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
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
            "text": "你们吃完饭，还在路边坐了一会儿。他把自己的外套借给你，问你今天是不是特别冷。\n吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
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
            "text": "你们吃完饭，还在路边坐了一会儿。他把自己的外套借给你，问你今天是不是特别冷。\n吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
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
            "你絮絮叨叨地说着这里虽然比不上他平常吃的那些，但是绝对好吃。他说我当然相信你啦。"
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
            "灰灰男看着你，他说你留在这里实在是屈才了。",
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
            "他问你如果有一天他消失了你会想他吗，你反问对方会想你吗，他点了点头。",
            "他拿出一串钥匙在你眼前晃了晃，说如果下次再和你见面，他会把其中最重要的一串交给你。"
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
            "text": "他来得比你早，杯里的冰已经化得差不多了。\n他如约而至。你告诉他，那些账号已经关掉了。\n他看了一眼手机，把手机扣在桌上。\n「那以后就好好过日子吧。」",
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
            "text": "你们吃完饭，还在路边坐了一会儿。他把自己的外套借给你，问你今天是不是特别冷。\n吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号和匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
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
            "text": "你们吃完饭，还在路边坐了一会儿。他把自己的外套借给你，问你今天是不是特别冷。\n吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的直播账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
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
            "text": "你们吃完饭，还在路边坐了一会儿。他把自己的外套借给你，问你今天是不是特别冷。\n吃饭时，你拿出手机。他伸手挡了一下镜头。\n「别拍我。」\n过了一会儿，他问起你的匿名账号。\n「你要是想跟我好好处下去，就关掉吧。我的工作不太方便。」\n他没有再解释。你看着手机，一时没说话。",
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
            "灰灰男看着你，他说你留在这里实在是屈才了。",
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
            "他问你如果有一天他消失了你会想他吗，你反问对方会想你吗，他点了点头。",
            "他拿出一串钥匙在你眼前晃了晃，说如果下次再和你见面，他会把其中最重要的一串交给你。"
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
            "他给你带了一大束花，“你不用向别人要，我能给你的我都会给你。”",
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
            "他问你最近睡得好不好。你还没来得及开口，他先说了我睡得不好，每晚上都想到你。",
            "你们坐在一起。他讲自己最近很忙，你看了一眼他反扣在桌上的手机。",
            "他叫你别想太多。你心想，这句话如果能恢复精神值就好了。",
            "他主动说他狠狠教育了自己女儿，但是你只是摇了摇头。"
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
            "他送给你一条项链，然后小心地说：“你戴着比我家那位戴着好看多了。”",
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
            "她试了两个造型，最后选了第三个。你帮她拍照，她发现自己最喜欢的是那张没有摆好姿势的照片。",
            "你们对着镜子试了半天表情。米娜说，原来不是非得时刻端着。"
          ]
        }
      ],
      "presentation": "emotion"
    },
    {
      "id": "yu_date",
      "title": "小宇：出去走走",
      "hint": "−¥25 · 好感 +2 · 精神 +5",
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
      "flavor": "领班让你分享排班、休息和日常礼仪。",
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
            "你带新人熟悉更衣室和休息区。她记住的第一件事是，困了记得请假。",
            "领班说你讲得太实在。新人说她就想听点实在的。"
          ]
        }
      ]
    },
    {
      "id": "ring_photo",
      "title": "参加门店宣传拍摄",
      "hint": "+¥100 · 名声 +3 · 体力 −12",
      "flavor": "领班说大厅要换一批形象照片。",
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
            "摄影师让你站到灯下。拍完才发现大家都在问那只黑手环。",
            "门店把你的照片挂上墙。你路过三次，每次都觉得照片上的人应该有份更好的合同。"
          ]
        }
      ]
    },
    {
      "id": "mentor_start",
      "title": "试做情感连麦",
      "hint": "名声 +1 · 网络人气 +2 · 体力 −5",
      "flavor": "有人想听听你的生活经验。",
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
        "text": "你开了一次没有脚本的连麦。连线结束，你把栏目名写成了「我也不知道」。",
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
      "id": "mentor_consult",
      "title": "做一期情感栏目",
      "hint": "+¥65 · 名声 +2 · 网络人气 +2 · 体力 −8",
      "flavor": "节目收入，分享个人经历而非专业咨询。",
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
          "field": "flag:mentor_open",
          "op": "eq",
          "value": true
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
        "text": "一位听众问该不该删除前任。你说先把自己的通讯录翻一翻。你们同时笑了。",
        "e": {
          "cash": 65,
          "fame": 2,
          "online": 2,
          "energy": -8,
          "mind": -2
        }
      },
      "branches": [],
      "textPool": [
        {
          "label": "账号冲突后的经验",
          "conditions": [
            {
              "field": "flag:gray_blocked",
              "op": "eq",
              "value": true
            }
          ],
          "texts": [
            "听众问，为了爱情关闭自己的账号值不值得。你把麦克风往远处挪了挪，告诉她，答案应该由她自己决定。"
          ]
        },
        {
          "label": "经历过牛郎店",
          "conditions": [
            {
              "field": "hostSpent",
              "op": "gte",
              "value": 500
            }
          ],
          "texts": [
            "听众问为什么花钱的人反而害怕失去对方。你看了一眼牛郎店的新消息，开始认真谈起这件事。"
          ]
        },
        {
          "label": "日常",
          "conditions": [],
          "texts": [
            "连线观众问怎么获得安全感。你们聊到最后，发现她最需要的是一个能好好休息的星期天。",
            "有人问如何辨别爱情。你说自己如果真懂，节目就该收费两倍。弹幕刷起了哈哈哈。",
            "有人说她准备把所有积蓄花在一个只回消息的人身上。你停了好一会儿，问她有没有留够房租。"
          ]
        }
      ]
    },
    {
      "id": "mentor_program",
      "title": "录制情感专栏",
      "hint": "+¥100 · 名声 +3 · 网络人气 +3 · 体力 −10",
      "flavor": "有观众愿意支持你持续更新。",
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
      "conditions": [
        {
          "field": "energy",
          "op": "gte",
          "value": 10
        }
      ],
      "availability": "custom",
      "outcome": "custom",
      "result": {
        "text": "制片人问你这一期的金句是什么。你说：「我也曾经搞砸过。」他愣了一下，最后把这句话留在了片头。",
        "e": {
          "cash": 100,
          "fame": 3,
          "online": 3,
          "energy": -10,
          "mind": -3
        }
      },
      "branches": [],
      "textPool": [
        {
          "label": "日常",
          "conditions": [],
          "texts": [
            "你刚录完一期如何面对失恋的视频，手机就收到一条熟悉的消息。你想了想，没有立刻点开。",
            "剪辑师建议把你的犹豫剪掉。你坚持保留那几秒空白。"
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
      "desc": "你结束了夜班生涯，和灰灰男结婚。姐妹们在群里刷屏恭喜。\n两年后，他为你办好了出国的手续。去机场前一天，你回到你们当初相遇的地方，发现已经人去楼空，你不禁感慨万分。",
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
      "desc": "你关掉直播间，结束这段夜班生涯。\n你相信这是一段你值得托付的关系，也相信自己能处理好他的家庭关系。但关掉直播间前，有人留言，自称是上一个被他玩完抛弃的主播。\n现在你只能祈祷自己不会是下一个。",
      "hint": "直播间遇见爱",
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
      "hint": "第24天起，在万o广场累计牛郎店消费满1000元，完成小满的香槟塔剧情至少2天后，存款≥888；自费开塔并庆祝。",
      "kind": "ending",
      "rarity": "R"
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
      "desc": "你陪米娜尝试她自己喜欢的造型，也见证她认真考虑未来。你们的友情并不需要谁来定义对方。",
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
      "desc": "你在危险遭遇中成功自保并求助警方，姐妹们终于见识到长期锻炼的回报。",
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
      "name": "人间清醒",
      "desc": "你的栏目叫《人间清醒》。每天都有观众向你咨询人生，而下播后，你也在等一个人的消息。",
      "hint": "普通直播转向情感栏目，积累节目经验和网络人气。",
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
      "desc": "你花钱买了一座香槟塔，也亲手结束了这场庆祝。你决定以后多把钱花在自己身上。",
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
