// 78 张完整塔罗牌数据
export const tarotCards = [
  // 大阿卡纳 (0-21)
  {
    id: 0,
    name: "The Fool",
    chineseName: "愚人",
    arcana: "major",
    element: "风",
    image: "🃏",
    upright: {
      keywords: "新的开始、冒险、天真、自由、潜力",
      meaning: "愚人牌象征着一个新的旅程即将开始。你站在悬崖边缘，准备踏入未知，心中充满期待和兴奋。这是一张代表无限潜力的牌，鼓励你跟随内心的指引，勇敢迈出第一步。"
    },
    reversed: {
      keywords: "鲁莽、冒险、愚蠢、犹豫不决、风险",
      meaning: "逆位的愚人警告你不要过于冲动行事。你可能正在忽视潜在的危险，或者因为恐惧而不敢前进。在做出决定之前，请三思而后行。"
    }
  },
  {
    id: 1,
    name: "The Magician",
    chineseName: "魔术师",
    arcana: "major",
    element: "风",
    image: "✨",
    upright: {
      keywords: "创造力、技能、意志力、显化、能力",
      meaning: "魔术师代表你拥有实现目标所需的一切工具和资源。这张牌象征着创造力、技能和意志力的结合。你能够将想法转化为现实，现在是采取行动的最佳时机。"
    },
    reversed: {
      keywords: "欺骗、操纵、缺乏技能、未开发的潜力",
      meaning: "逆位的魔术师可能表示你在浪费自己的天赋，或者试图通过不正当手段达成目的。需要诚实面对自己，专注于提升技能而非走捷径。"
    }
  },
  {
    id: 2,
    name: "The High Priestess",
    chineseName: "女祭司",
    arcana: "major",
    element: "水",
    image: "🌙",
    upright: {
      keywords: "直觉、神秘、智慧、潜意识、内在声音",
      meaning: "女祭司是直觉和内在智慧的象征。她邀请你倾听内心的声音，信任你的直觉。答案不在外界，而在你的内心深处。"
    },
    reversed: {
      keywords: "压抑直觉、缺乏智慧、表面化、秘密",
      meaning: "逆位的女祭司表示你可能在忽视自己的直觉，或者过于理性而忽略了内在的指引。学会信任你的第六感。"
    }
  },
  {
    id: 3,
    name: "The Empress",
    chineseName: "皇后",
    arcana: "major",
    element: "土",
    image: "👑",
    upright: {
      keywords: "丰饶、养育、创造力、自然、母性",
      meaning: "皇后是丰饶和创造力的化身。她代表母性的爱、自然的恩赐和生活的富足。享受生活中的美好，培养你的创造力。"
    },
    reversed: {
      keywords: "依赖、创造力受阻、缺乏成长、过度保护",
      meaning: "逆位的皇后可能表示创造力受阻，或者你在过度依赖他人。需要重新连接自己的创造力和内在的丰饶。"
    }
  },
  {
    id: 4,
    name: "The Emperor",
    chineseName: "皇帝",
    arcana: "major",
    element: "火",
    image: "🏛️",
    upright: {
      keywords: "权威、结构、控制、父亲形象、稳定",
      meaning: "皇帝代表权威、结构和稳定的力量。他象征着理性的思维、纪律和领导力。展现你的领导能力，以成熟和负责任的态度面对挑战。"
    },
    reversed: {
      keywords: "专制、缺乏控制、混乱、过度严厉",
      meaning: "逆位的皇帝可能表示你过于专制或缺乏自控力。需要找到平衡，既要有纪律又不要过于僵化。"
    }
  },
  {
    id: 5,
    name: "The Hierophant",
    chineseName: "教皇",
    arcana: "major",
    element: "土",
    image: "📿",
    upright: {
      keywords: "传统、信仰、精神指导、学习、仪式",
      meaning: "教皇代表传统的精神价值和信仰体系。这张牌鼓励你寻求精神指导，学习古老的智慧，或加入一个有共同信仰的群体。"
    },
    reversed: {
      keywords: "反叛、挑战传统、新的信仰、个人道路",
      meaning: "逆位的教皇表示你可能在挑战传统观念，或者寻找属于自己的精神道路。这是探索个人信仰的好时机。"
    }
  },
  {
    id: 6,
    name: "The Lovers",
    chineseName: "恋人",
    arcana: "major",
    element: "风",
    image: "💕",
    upright: {
      keywords: "爱、和谐、选择、关系、价值观",
      meaning: "恋人牌象征着爱、和谐与重要的选择。它代表深刻的连接、伙伴关系和价值观的契合。跟随你的真心做出决定。"
    },
    reversed: {
      keywords: "不和谐、价值观冲突、分离、错误的选择",
      meaning: "逆位的恋人表示关系中可能存在不和谐，或者你面临价值观的冲突。需要诚实地面对自己的感受和价值观。"
    }
  },
  {
    id: 7,
    name: "The Chariot",
    chineseName: "战车",
    arcana: "major",
    element: "水",
    image: "🏇",
    upright: {
      keywords: "胜利、意志力、决心、控制、前进",
      meaning: "战车象征着通过意志力取得胜利。它代表决心、自律和克服障碍的能力。保持平衡，控制前进的方向，胜利就在前方。"
    },
    reversed: {
      keywords: "缺乏控制、攻击性、失败、失去方向",
      meaning: "逆位的战车表示你可能失去了控制，或者在朝着错误的方向前进。需要重新调整方向，控制冲动。"
    }
  },
  {
    id: 8,
    name: "Strength",
    chineseName: "力量",
    arcana: "major",
    element: "火",
    image: "🦁",
    upright: {
      keywords: "勇气、耐心、同情心、内在力量、坚韧",
      meaning: "力量牌代表内在的勇气和坚韧。它不是关于蛮力，而是关于以温柔和耐心面对挑战。相信你有足够的内在力量克服任何障碍。"
    },
    reversed: {
      keywords: "自我怀疑、软弱、缺乏信心、恐惧",
      meaning: "逆位的力量表示你可能在怀疑自己的能力，或者感到内心软弱。需要重新连接你的内在力量。"
    }
  },
  {
    id: 9,
    name: "The Hermit",
    chineseName: "隐士",
    arcana: "major",
    element: "土",
    image: "🏔️",
    upright: {
      keywords: "内省、孤独、智慧、寻找、引导",
      meaning: "隐士代表内省和寻求内在智慧的时期。他邀请你暂时远离喧嚣，进行深度的自我反思。有时候，答案只能在寂静中找到。"
    },
    reversed: {
      keywords: "孤立、退缩、拒绝建议、过度独处",
      meaning: "逆位的隐士表示你可能过于孤立自己，或者拒绝了有益的建议。需要找到独处与社交的平衡。"
    }
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    chineseName: "命运之轮",
    arcana: "major",
    element: "火",
    image: "🎡",
    upright: {
      keywords: "改变、命运、周期、转折点、机遇",
      meaning: "命运之轮象征着生命的周期和不可避免的改变。它代表命运的转折、新的机遇和人生的起伏。拥抱改变，相信宇宙的指引。"
    },
    reversed: {
      keywords: "阻力、延迟、不好的变化、抗拒改变",
      meaning: "逆位的命运之轮表示你可能在抗拒必要的改变，或者遭遇意外的挫折。接受变化是生活的一部分。"
    }
  },
  {
    id: 11,
    name: "Justice",
    chineseName: "正义",
    arcana: "major",
    element: "风",
    image: "⚖️",
    upright: {
      keywords: "公正、公平、真理、因果、责任",
      meaning: "正义牌代表公平、真理和因果报应。它象征着客观的判断和公正的决策。对自己的行为负责，以诚实和公正的态度面对一切。"
    },
    reversed: {
      keywords: "不公、偏见、不负责、法律纠纷",
      meaning: "逆位的正义表示可能存在不公正的情况，或者你在逃避责任。需要诚实面对自己，寻求真正的公平。"
    }
  },
  {
    id: 12,
    name: "The Hanged Man",
    chineseName: "倒吊人",
    arcana: "major",
    element: "水",
    image: "🙃",
    upright: {
      keywords: "牺牲、等待、新视角、放下、开悟",
      meaning: "倒吊人代表自愿的牺牲和等待的时期。他邀请你从不同的角度看待事物，放下执念。有时候，暂停是为了更好地前进。"
    },
    reversed: {
      keywords: "无谓的牺牲、拖延、抗拒、停滞",
      meaning: "逆位的倒吊人表示你可能在做无谓的牺牲，或者在拖延必要的决定。需要审视你的牺牲是否值得。"
    }
  },
  {
    id: 13,
    name: "Death",
    chineseName: "死神",
    arcana: "major",
    element: "水",
    image: "💀",
    upright: {
      keywords: "结束、转变、重生、放下、蜕变",
      meaning: "死神牌象征着重大的结束和转变。它不代表肉体的死亡，而是旧模式的终结和新生的开始。每一次结束都是新开始的契机。"
    },
    reversed: {
      keywords: "抗拒改变、停滞、无法放手、恐惧",
      meaning: "逆位的死神表示你在抗拒必要的结束，或者害怕改变。需要接受结束是自然的过程，只有放下旧的和才能迎接新的。"
    }
  },
  {
    id: 14,
    name: "Temperance",
    chineseName: "节制",
    arcana: "major",
    element: "火",
    image: "🏺",
    upright: {
      keywords: "平衡、和谐、耐心、适度、治愈",
      meaning: "节制牌代表平衡、和谐与适度。它象征着找到中庸之道，以耐心和智慧面对生活。治愈和成长需要时间和节制。"
    },
    reversed: {
      keywords: "失衡、过度、缺乏耐心、冲突",
      meaning: "逆位的节制表示你的生活可能失去了平衡，或者在某个方面过度了。需要重新调整，找到适度。"
    }
  },
  {
    id: 15,
    name: "The Devil",
    chineseName: "恶魔",
    arcana: "major",
    element: "土",
    image: "😈",
    upright: {
      keywords: "束缚、诱惑、物质主义、上瘾、阴影",
      meaning: "恶魔牌象征着束缚、诱惑和物质主义的陷阱。它代表我们内心的阴影和上瘾的模式。认识到束缚，才能寻求解脱。"
    },
    reversed: {
      keywords: "解脱、觉醒、打破束缚、恢复力量",
      meaning: "逆位的恶魔表示你正在打破束缚，从负面模式中解脱出来。这是重获自由、恢复个人力量的时刻。"
    }
  },
  {
    id: 16,
    name: "The Tower",
    chineseName: "高塔",
    arcana: "major",
    element: "火",
    image: "🗼",
    upright: {
      keywords: "突变、灾难、觉醒、崩溃、启示",
      meaning: "高塔代表着突如其来的变化和颠覆。它象征着旧有结构的崩溃和虚假信念的破灭。在废墟中重建更真实的生活。"
    },
    reversed: {
      keywords: "避免灾难、延迟改变、恐惧、抗拒",
      meaning: "逆位的高塔表示你可能在避免必要的改变，或者灾难被延迟了。主动改变好过被动接受。"
    }
  },
  {
    id: 17,
    name: "The Star",
    chineseName: "星星",
    arcana: "major",
    element: "水",
    image: "⭐",
    upright: {
      keywords: "希望、灵感、平静、治愈、信念",
      meaning: "星星牌象征着希望与重生。它代表你正在经历一段平静的时期，内心的创伤正在愈合。未来充满光明。"
    },
    reversed: {
      keywords: "绝望、缺乏信心、沮丧、失去希望",
      meaning: "逆位的星星表示你可能感到绝望或失去了信心。需要重新点燃内心的希望，相信困难只是暂时的。"
    }
  },
  {
    id: 18,
    name: "The Moon",
    chineseName: "月亮",
    arcana: "major",
    element: "水",
    image: "🌕",
    upright: {
      keywords: "幻觉、恐惧、潜意识、直觉、迷惑",
      meaning: "月亮牌代表潜意识的领域、直觉和幻觉。它象征着迷惑、恐惧和未知的领域。面对内心的恐惧，穿越迷雾找到真相。"
    },
    reversed: {
      keywords: "清晰、真相揭露、恐惧消散、理解",
      meaning: "逆位的月亮表示迷雾正在消散，真相即将揭晓。你的恐惧开始减轻，内心变得更加清晰。"
    }
  },
  {
    id: 19,
    name: "The Sun",
    chineseName: "太阳",
    arcana: "major",
    element: "火",
    image: "☀️",
    upright: {
      keywords: "快乐、成功、活力、温暖、积极",
      meaning: "太阳牌是塔罗牌中最积极的牌之一。它象征着快乐、成功和充满活力。享受当下的美好，保持积极乐观的态度。"
    },
    reversed: {
      keywords: "暂时的阴霾、缺乏成功、悲观、延迟",
      meaning: "逆位的太阳表示你可能暂时感到阴霾，或者成功被延迟了。记住，太阳始终在那里，光明终将重现。"
    }
  },
  {
    id: 20,
    name: "Judgement",
    chineseName: "审判",
    arcana: "major",
    element: "火",
    image: "🎺",
    upright: {
      keywords: "觉醒、重生、召唤、宽恕、目的",
      meaning: "审判牌象征着觉醒和重生。它代表听到内心的召唤，从过去中解脱出来。宽恕自己和他人，拥抱新的目的。"
    },
    reversed: {
      keywords: "自我怀疑、拒绝召唤、未解决的过去",
      meaning: "逆位的审判表示你可能在拒绝内心的召唤，或者被过去的愧疚所困扰。需要面对未解决的问题。"
    }
  },
  {
    id: 21,
    name: "The World",
    chineseName: "世界",
    arcana: "major",
    element: "土",
    image: "🌍",
    upright: {
      keywords: "完成、成就、旅行、整合、圆满",
      meaning: "世界牌代表完成和圆满。它象征着一个周期的结束和目标的达成。你达到了一个重要里程碑，准备开始新的旅程。"
    },
    reversed: {
      keywords: "未完成、缺乏结束、延迟、不满足",
      meaning: "逆位的世界表示某个周期尚未完全结束，或者你感到不满足。需要完成未完成的事情，才能真正迈向新的开始。"
    }
  },
  // 权杖牌组 (1-10)
  { id: 22, name: "Ace of Wands", chineseName: "权杖首牌", arcana: "minor", suit: "wands", element: "火", image: "🔥", upright: { keywords: "新的开始、激情、创造力、潜力", meaning: "权杖首牌代表新的开始和无限潜力。它象征着创造力的迸发、新的机会和热情的点燃。抓住这个机会，让它成长。" }, reversed: { keywords: "延迟、创造力受阻、缺乏激情", meaning: "逆位的权杖首牌表示你的计划可能被延迟，或者创造力受阻。需要重新点燃内心的火焰。" } },
  { id: 23, name: "Two of Wands", chineseName: "权杖二", arcana: "minor", suit: "wands", element: "火", image: "🔥🔥", upright: { keywords: "规划、决定、远见、掌控", meaning: "权杖二代表规划和远见。你站在高处，眺望远方，思考未来的方向。评估你的选择，制定长远的计划。" }, reversed: { keywords: "犹豫不决、缺乏计划、恐惧未知", meaning: "逆位的权杖二表示你可能犹豫不决，或者缺乏清晰的计划。需要鼓起勇气，做出决定。" } },
  { id: 24, name: "Three of Wands", chineseName: "权杖三", arcana: "minor", suit: "wands", element: "火", image: "🔥🔥🔥", upright: { keywords: "扩张、远见、进步、领导力", meaning: "权杖三象征着扩张和进步。你的努力开始见效，视野正在扩大。继续前进，你的计划将取得更大的成功。" }, reversed: { keywords: "挫折、延迟、缺乏远见", meaning: "逆位的权杖三表示可能遇到挫折或延迟。重新评估你的计划，保持耐心。" } },
  { id: 25, name: "Four of Wands", chineseName: "权杖四", arcana: "minor", suit: "wands", element: "火", image: "🎉", upright: { keywords: "庆祝、和谐、家庭、稳定、成就", meaning: "权杖四代表庆祝和和谐。它象征着稳定的基础、家庭的欢乐和阶段性的成就。享受成功和周围人的支持。" }, reversed: { keywords: "不稳定、家庭冲突、庆祝延迟", meaning: "逆位的权杖四表示可能缺乏稳定性，或者家庭关系出现冲突。努力营造和谐的氛围。" } },
  { id: 26, name: "Five of Wands", chineseName: "权杖五", arcana: "minor", suit: "wands", element: "火", image: "⚔️", upright: { keywords: "竞争、冲突、挑战、多样性", meaning: "权杖五象征着竞争和冲突。你可能面临多个选择或对手的竞争。将竞争视为成长的机会。" }, reversed: { keywords: "避免冲突、结束竞争、内在冲突", meaning: "逆位的权杖五表示你可能在避免冲突，或者竞争即将结束。找到和平解决问题的方法。" } },
  { id: 27, name: "Six of Wands", chineseName: "权杖六", arcana: "minor", suit: "wands", element: "火", image: "🏆", upright: { keywords: "胜利、成功、认可、自信", meaning: "权杖六代表胜利和成功。你的努力得到了认可，这是一个值得骄傲的时刻。享受你的成就。" }, reversed: { keywords: "失败、缺乏认可、骄傲、挫折", meaning: "逆位的权杖六表示可能遭遇失败，或者没有得到应有的认可。保持谦逊，从挫折中学习。" } },
  { id: 28, name: "Seven of Wands", chineseName: "权杖七", arcana: "minor", suit: "wands", element: "火", image: "🛡️", upright: { keywords: "防御、坚持、勇气、挑战", meaning: "权杖七象征着防御和坚持。你可能面临多个挑战，但你有能力应对。坚持自己的立场，勇敢地面对困难。" }, reversed: { keywords: "放弃、屈服、缺乏信心", meaning: "逆位的权杖七表示你可能想要放弃，或者缺乏坚持的信心。重新找回勇气。" } },
  { id: 29, name: "Eight of Wands", chineseName: "权杖八", arcana: "minor", suit: "wands", element: "火", image: "⚡", upright: { keywords: "速度、行动、进展、消息", meaning: "权杖八代表快速的行动和进展。事情正在迅速发展，消息即将到来。抓住这个机会，迅速行动。" }, reversed: { keywords: "延迟、挫折、急躁、沟通问题", meaning: "逆位的权杖八表示可能遇到延迟或挫折。保持耐心，确保信息准确传达。" } },
  { id: 30, name: "Nine of Wands", chineseName: "权杖九", arcana: "minor", suit: "wands", element: "火", image: "💪", upright: { keywords: "韧性、坚持、接近成功、警惕", meaning: "权杖九象征着韧性和坚持。你已经经历了很多，成功近在咫尺。保持警惕，不要松懈。" }, reversed: { keywords: "疲惫、放弃、偏执、失败", meaning: "逆位的权杖九表示你可能感到疲惫，想要放弃。需要休息和恢复，但不要完全放弃。" } },
  { id: 31, name: "Ten of Wands", chineseName: "权杖十", arcana: "minor", suit: "wands", element: "火", image: "🏋️", upright: { keywords: "负担、责任、压力、完成", meaning: "权杖十代表沉重的负担和责任。你可能承担了太多，感到压力山大。考虑是否真的需要承担所有责任。" }, reversed: { keywords: "卸下负担、委托、崩溃、压力过大", meaning: "逆位的权杖十表示你可能需要卸下一些负担，或者已经接近崩溃边缘。寻求帮助，不要独自承担所有。" } },
  // 圣杯牌组 (1-10)
  { id: 32, name: "Ace of Cups", chineseName: "圣杯首牌", arcana: "minor", suit: "cups", element: "水", image: "💧", upright: { keywords: "新的感情、爱、直觉、灵性", meaning: "圣杯首牌代表新的感情开始和情感的满溢。它象征着爱、直觉和灵性的觉醒。开放心灵，接受新感情。" }, reversed: { keywords: "情感阻塞、空虚、压抑", meaning: "逆位的圣杯首牌表示情感可能被阻塞，或者感到内心空虚。打开心扉，允许情感自然流动。" } },
  { id: 33, name: "Two of Cups", chineseName: "圣杯二", arcana: "minor", suit: "cups", element: "水", image: "💕", upright: { keywords: "伙伴关系、吸引、和谐、平等", meaning: "圣杯二象征着和谐的伙伴关系。它代表平等的吸引、深刻的连接和相互尊重。珍惜这份连接。" }, reversed: { keywords: "不平衡、冲突、分离、不和谐", meaning: "逆位的圣杯二表示关系可能不平衡，或者出现冲突。努力恢复平衡，坦诚沟通。" } },
  { id: 34, name: "Three of Cups", chineseName: "圣杯三", arcana: "minor", suit: "cups", element: "水", image: "🥂", upright: { keywords: "友谊、庆祝、社群、欢乐", meaning: "圣杯三代表友谊和庆祝。它象征着与朋友共度的欢乐时光、社群的支持。享受友情，分享快乐。" }, reversed: { keywords: "孤立、过度社交、八卦、冲突", meaning: "逆位的圣杯三表示可能感到孤立，或者过度社交导致疲惫。找到健康的社交平衡。" } },
  { id: 35, name: "Four of Cups", chineseName: "圣杯四", arcana: "minor", suit: "cups", element: "水", image: "🤔", upright: { keywords: "不满、沉思、错过机会、内省", meaning: "圣杯四象征着不满和内省。你可能对现状感到不满意，忽略了眼前的机会。深入思考自己的真正需求。" }, reversed: { keywords: "觉醒、接受机会、新的视角", meaning: "逆位的圣杯四表示你开始觉醒，愿意接受新的机会。抓住出现的机会。" } },
  { id: 36, name: "Five of Cups", chineseName: "圣杯五", arcana: "minor", suit: "cups", element: "水", image: "😢", upright: { keywords: "悲伤、损失、遗憾、失望", meaning: "圣杯五代表悲伤和损失。你可能专注于失去的东西，忽略了仍然拥有的美好。允许自己悲伤，但也要看到希望。" }, reversed: { keywords: "恢复、接受、放下、前进", meaning: "逆位的圣杯五表示你正在从悲伤中恢复，学会接受和放下。让过去成为过去。" } },
  { id: 37, name: "Six of Cups", chineseName: "圣杯六", arcana: "minor", suit: "cups", element: "水", image: "🧸", upright: { keywords: "怀旧、童年、回忆、纯真", meaning: "圣杯六象征着怀旧和美好的回忆。它代表童年的纯真、过去的记忆。从过去汲取温暖，活在当下。" }, reversed: { keywords: "困在过去、无法前进、不成熟", meaning: "逆位的圣杯六表示你可能过于沉迷于过去，无法前进。放下过去，拥抱现在。" } },
  { id: 38, name: "Seven of Cups", chineseName: "圣杯七", arcana: "minor", suit: "cups", element: "水", image: "🌈", upright: { keywords: "选择、幻想、幻觉、梦想", meaning: "圣杯七代表众多选择和幻想。你可能面临多个选项，但其中很多只是幻觉。区分现实和幻想，做出明智的选择。" }, reversed: { keywords: "清晰、决心、现实、聚焦", meaning: "逆位的圣杯七表示迷雾正在消散，你开始看清真相。聚焦于真正重要的事。" } },
  { id: 39, name: "Eight of Cups", chineseName: "圣杯八", arcana: "minor", suit: "cups", element: "水", image: "🚶", upright: { keywords: "离开、放弃、寻找、转变", meaning: "圣杯八象征着自愿离开和寻找更深层的意义。你可能意识到某些事物不再满足你，决定离开。相信你的直觉。" }, reversed: { keywords: "恐惧改变、犹豫、返回、停滞", meaning: "逆位的圣杯八表示你可能害怕改变，或者犹豫是否要离开。诚实地评估自己的处境。" } },
  { id: 40, name: "Nine of Cups", chineseName: "圣杯九", arcana: "minor", suit: "cups", element: "水", image: "😌", upright: { keywords: "满足、幸福、享受、愿望成真", meaning: "圣杯九代表满足和幸福。你的愿望成真，生活充满欢乐。感恩你所拥有的，分享你的快乐。" }, reversed: { keywords: "不满足、贪婪、失望、物质主义", meaning: "逆位的圣杯九表示你可能感到不满足，或者过于贪婪。学会感恩，找到真正的满足感。" } },
  { id: 41, name: "Ten of Cups", chineseName: "圣杯十", arcana: "minor", suit: "cups", element: "水", image: "👨‍👩‍👧‍👦", upright: { keywords: "家庭幸福、和谐、爱、圆满", meaning: "圣杯十是情感的圆满和家庭的幸福。它代表和谐的关系、无条件的爱。珍惜你爱的人，共同创造美好。" }, reversed: { keywords: "家庭冲突、不和谐、分离、失望", meaning: "逆位的圣杯十表示家庭可能出现冲突，或者关系不和谐。努力修复关系，重建和谐。" } },
  // 宝剑牌组 (1-10)
  { id: 42, name: "Ace of Swords", chineseName: "宝剑首牌", arcana: "minor", suit: "swords", element: "风", image: "⚔️", upright: { keywords: "清晰、真理、突破、智力、正义", meaning: "宝剑首牌代表清晰的思维和真理的突破。它象征着智力的力量、新的想法。用清晰的思维切割迷雾。" }, reversed: { keywords: "混乱、思维不清、不公、延迟", meaning: "逆位的宝剑首牌表示思维可能混乱，或者真理被掩盖。努力理清思路，寻求真相。" } },
  { id: 43, name: "Two of Swords", chineseName: "宝剑二", arcana: "minor", suit: "swords", element: "风", image: "⚖️", upright: { keywords: "僵局、犹豫、平衡、逃避", meaning: "宝剑二象征着僵局和犹豫不决。你可能面临困难的选择。平衡对立面，做出决定。" }, reversed: { keywords: "做出决定、打破僵局、真相揭露", meaning: "逆位的宝剑二表示你准备好做出决定，打破僵局。放下犹豫，勇敢面对。" } },
  { id: 44, name: "Three of Swords", chineseName: "宝剑三", arcana: "minor", suit: "swords", element: "风", image: "💔", upright: { keywords: "心碎、悲伤、痛苦、分离", meaning: "宝剑三代表心碎和痛苦。你可能经历分离、背叛或深刻的悲伤。允许自己感受痛苦，这是治愈的必要过程。" }, reversed: { keywords: "治愈、宽恕、恢复、放下", meaning: "逆位的宝剑三表示你正在从痛苦中恢复，学会宽恕和放下。释放痛苦，重建内心。" } },
  { id: 45, name: "Four of Swords", chineseName: "宝剑四", arcana: "minor", suit: "swords", element: "风", image: "🛌", upright: { keywords: "休息、恢复、沉思、暂停", meaning: "宝剑四象征着休息和恢复。它代表需要暂停、放松和沉思的时期。给自己时间恢复精力，不要急于行动。" }, reversed: { keywords: "恢复活动、疲惫、需要休息", meaning: "逆位的宝剑四表示你可能准备恢复活动，或者仍然感到疲惫。确保你已经充分休息。" } },
  { id: 46, name: "Five of Swords", chineseName: "宝剑五", arcana: "minor", suit: "swords", element: "风", image: "🗡️", upright: { keywords: "冲突、失败、胜利、背叛", meaning: "宝剑五代表冲突和失败。它象征着痛苦的胜利或失败的苦涩。考虑是否值得为胜利付出代价。" }, reversed: { keywords: "和解、放下、修复关系", meaning: "逆位的宝剑五表示你可能想要和解，或者放下争斗。修复关系比胜利更重要。" } },
  { id: 47, name: "Six of Swords", chineseName: "宝剑六", arcana: "minor", suit: "swords", element: "风", image: "🚣", upright: { keywords: "过渡、改变、疗愈、旅程", meaning: "宝剑六象征着过渡和改变。它代表离开困难时期，前往更平静的水域。这是一个疗愈的旅程。" }, reversed: { keywords: "无法离开、停滞、抗拒改变", meaning: "逆位的宝剑六表示你可能无法离开困境，或者抗拒改变。接受改变是必要的。" } },
  { id: 48, name: "Seven of Swords", chineseName: "宝剑七", arcana: "minor", suit: "swords", element: "风", image: "🦊", upright: { keywords: "策略、欺骗、秘密、机智", meaning: "宝剑七代表策略和机智。它可能象征着需要巧妙的计划，或者警告欺骗的存在。保持警惕，谨慎行事。" }, reversed: { keywords: "坦白、回归、被发现", meaning: "逆位的宝剑七表示秘密可能被揭露，或者你选择坦白。诚实是最好的策略。" } },
  { id: 49, name: "Eight of Swords", chineseName: "宝剑八", arcana: "minor", suit: "swords", element: "风", image: "👁️", upright: { keywords: "束缚、限制、无力感、被困", meaning: "宝剑八象征着束缚和限制。你可能感到被困住，但束缚往往是自我强加的。认识到你有力量解脱。" }, reversed: { keywords: "解脱、自由、新的视角", meaning: "逆位的宝剑八表示你开始看到解脱的可能。认识到你比想象中更有力量。" } },
  { id: 50, name: "Nine of Swords", chineseName: "宝剑九", arcana: "minor", suit: "swords", element: "风", image: "😰", upright: { keywords: "焦虑、恐惧、噩梦、担忧", meaning: "宝剑九代表焦虑和恐惧。你可能被担忧所困扰，夜不能寐。大多数恐惧都源于想象，而非现实。" }, reversed: { keywords: "恐惧减轻、恢复平静、寻求帮助", meaning: "逆位的宝剑九表示焦虑开始减轻。寻求帮助，你不必独自面对恐惧。" } },
  { id: 51, name: "Ten of Swords", chineseName: "宝剑十", arcana: "minor", suit: "swords", element: "风", image: "🗡️🗡️", upright: { keywords: "结束、背叛、失败、谷底", meaning: "宝剑十代表痛苦的结束和背叛。你可能感到被击垮，到达了谷底。但这也是结束，新的开始即将到来。" }, reversed: { keywords: "恢复、重生、最坏的时刻过去", meaning: "逆位的宝剑十表示最坏的时刻已经过去。开始恢复，迎接新的开始。" } },
  // 星币牌组 (1-10)
  { id: 52, name: "Ace of Pentacles", chineseName: "星币首牌", arcana: "minor", suit: "pentacles", element: "土", image: "🪙", upright: { keywords: "新的财务机会、繁荣、安全", meaning: "星币首牌代表新的财务机会和物质上的开始。它象征着繁荣、安全和实际的机会。抓住这个创造丰盛的机会。" }, reversed: { keywords: "错失机会、财务损失、贪婪", meaning: "逆位的星币首牌表示可能错失机会，或者面临财务损失。谨慎对待金钱和投资。" } },
  { id: 53, name: "Two of Pentacles", chineseName: "星币二", arcana: "minor", suit: "pentacles", element: "土", image: "🪙🪙", upright: { keywords: "平衡、适应、多任务、时间管理", meaning: "星币二象征着平衡和适应。你可能需要同时处理多个任务。找到平衡，灵活应对变化。" }, reversed: { keywords: "失衡、压力、财务混乱", meaning: "逆位的星币二表示生活可能失去平衡，或者感到压力过大。优先处理重要事项。" } },
  { id: 54, name: "Three of Pentacles", chineseName: "星币三", arcana: "minor", suit: "pentacles", element: "土", image: "👷", upright: { keywords: "团队合作、技能、学习、专业", meaning: "星币三代表团队合作和专业技能。它象征着通过协作和学习达成目标。与他人合作，提升你的技能。" }, reversed: { keywords: "缺乏合作、技能不足、冲突", meaning: "逆位的星币三表示可能存在团队冲突，或者技能不足。寻求合作，继续学习。" } },
  { id: 55, name: "Four of Pentacles", chineseName: "星币四", arcana: "minor", suit: "pentacles", element: "土", image: "💰", upright: { keywords: "节约、安全、控制、占有", meaning: "星币四象征着节约和安全。它代表对财务的控制和保守的态度。但也要小心过度占有和吝啬。" }, reversed: { keywords: "挥霍、财务风险、放手", meaning: "逆位的星币四表示可能挥霍金钱，或者承担财务风险。学会适度放手。" } },
  { id: 56, name: "Five of Pentacles", chineseName: "星币五", arcana: "minor", suit: "pentacles", element: "土", image: "🥶", upright: { keywords: "贫困、损失、孤立、困难", meaning: "星币五代表贫困和损失。你可能经历财务困难或感到被孤立。但请记住，帮助是可得的，不要独自承受。" }, reversed: { keywords: "恢复、帮助、改善", meaning: "逆位的星币五表示情况开始改善。接受帮助，走出困境。" } },
  { id: 57, name: "Six of Pentacles", chineseName: "星币六", arcana: "minor", suit: "pentacles", element: "土", image: "🤲", upright: { keywords: "给予、接受、慷慨、分享", meaning: "星币六象征着给予和接受。它代表慷慨、慈善和资源的分享。无论是给予还是接受，都是一种祝福。" }, reversed: { keywords: "不平衡的给予、债务、自私", meaning: "逆位的星币六表示给予和接受可能不平衡。避免债务陷阱，保持平衡。" } },
  { id: 58, name: "Seven of Pentacles", chineseName: "星币七", arcana: "minor", suit: "pentacles", element: "土", image: "🌱", upright: { keywords: "耐心、投资、等待收获、评估", meaning: "星币七代表耐心和长期投资。它象征着等待收获的时刻。评估你的进展，保持耐心。" }, reversed: { keywords: "不耐烦、缺乏进展、浪费", meaning: "逆位的星币七表示你可能过于不耐烦，或者感到缺乏进展。重新评估你的策略。" } },
  { id: 59, name: "Eight of Pentacles", chineseName: "星币八", arcana: "minor", suit: "pentacles", element: "土", image: "🔨", upright: { keywords: "技能、工艺、专注、细节", meaning: "星币八象征着技能和专业。它代表专注于工艺、注重细节。通过持续的努力提升你的技能。" }, reversed: { keywords: "缺乏专注、平庸、走捷径", meaning: "逆位的星币八表示你可能缺乏专注，或者试图走捷径。专注于提升技能，不要满足于平庸。" } },
  { id: 60, name: "Nine of Pentacles", chineseName: "星币九", arcana: "minor", suit: "pentacles", element: "土", image: "💎", upright: { keywords: "丰盛、独立、享受、成就", meaning: "星币九代表丰盛和独立。它象征着通过努力获得的成就和舒适的生活。享受你的成功，感恩所拥有的。" }, reversed: { keywords: "财务损失、依赖、不满足", meaning: "逆位的星币九表示可能面临财务损失，或者感到不满足。重新评估你的优先事项。" } },
  { id: 61, name: "Ten of Pentacles", chineseName: "星币十", arcana: "minor", suit: "pentacles", element: "土", image: "🏰", upright: { keywords: "财富、遗产、家庭、长期成功", meaning: "星币十是物质成就的顶峰。它代表财富、家庭遗产和长期成功。享受丰盛，为未来奠定基础。" }, reversed: { keywords: "家庭冲突、财务失败、遗产问题", meaning: "逆位的星币十表示可能出现家庭冲突或财务问题。谨慎处理家庭和财务事务。" } },
  // 宫廷牌组
  { id: 62, name: "Page of Wands", chineseName: "权杖侍从", arcana: "minor", suit: "wands", element: "火", image: "🔥👦", upright: { keywords: "探索、热情、新想法、冒险", meaning: "权杖侍从代表探索和新想法。它象征着年轻的活力、热情和冒险精神。拥抱新的可能性，保持好奇心。" }, reversed: { keywords: "冲动、缺乏方向、拖延", meaning: "逆位的权杖侍从表示可能过于冲动，或者缺乏方向。找到焦点，不要三心二意。" } },
  { id: 63, name: "Knight of Wands", chineseName: "权杖骑士", arcana: "minor", suit: "wands", element: "火", image: "🔥🐴", upright: { keywords: "行动、冒险、能量、激情", meaning: "权杖骑士代表行动和冒险。它象征着充满激情的能量和快速的行动。勇敢追求你的目标，但也要保持耐心。" }, reversed: { keywords: "鲁莽、急躁、挫折、延迟", meaning: "逆位的权杖骑士表示可能过于鲁莽，或者遇到挫折。放慢脚步，三思而后行。" } },
  { id: 64, name: "Queen of Wands", chineseName: "权杖皇后", arcana: "minor", suit: "wands", element: "火", image: "🔥👸", upright: { keywords: "自信、独立、热情、魅力", meaning: "权杖皇后代表自信和独立。她象征着热情、魅力和领导力。展现你的力量，影响他人。" }, reversed: { keywords: "嫉妒、控制、缺乏自信", meaning: "逆位的权杖皇后表示可能过于控制，或者缺乏自信。找到内在的力量，不要依赖外界认可。" } },
  { id: 65, name: "King of Wands", chineseName: "权杖国王", arcana: "minor", suit: "wands", element: "火", image: "🔥🤴", upright: { keywords: "领导力、远见、决心、魅力", meaning: "权杖国王代表领导力和远见。他象征着成熟的火元素能量、决心和魅力。运用你的领导力，激励他人。" }, reversed: { keywords: "专制、冲动、缺乏控制", meaning: "逆位的权杖国王表示可能过于专制，或者冲动行事。学会倾听他人，控制冲动。" } },
  { id: 66, name: "Page of Cups", chineseName: "圣杯侍从", arcana: "minor", suit: "cups", element: "水", image: "💧👦", upright: { keywords: "敏感、好奇、新感情、直觉", meaning: "圣杯侍从代表敏感和好奇。它象征着新的感情机会、直觉和创造力。保持开放的心，探索情感世界。" }, reversed: { keywords: "情绪化、不成熟、依赖", meaning: "逆位的圣杯侍从表示可能过于情绪化，或者不成熟。学会管理情绪，保持独立。" } },
  { id: 67, name: "Knight of Cups", chineseName: "圣杯骑士", arcana: "minor", suit: "cups", element: "水", image: "💧🐴", upright: { keywords: "浪漫、魅力、想象力、追求", meaning: "圣杯骑士代表浪漫和魅力。他象征着想象力、理想主义和情感的追求。跟随你的心，追求美好。" }, reversed: { keywords: "不切实际、情绪化、欺骗", meaning: "逆位的圣杯骑士表示可能不切实际，或者过于情绪化。保持现实，警惕欺骗。" } },
  { id: 68, name: "Queen of Cups", chineseName: "圣杯皇后", arcana: "minor", suit: "cups", element: "水", image: "💧👸", upright: { keywords: "同情、直觉、养育、智慧", meaning: "圣杯皇后代表同情和直觉。她象征着情感的深度、养育和智慧。信任你的直觉，照顾他人。" }, reversed: { keywords: "依赖、情绪化、边界问题", meaning: "逆位的圣杯皇后表示可能过于依赖，或者情绪化。建立健康的边界，照顾自己。" } },
  { id: 69, name: "King of Cups", chineseName: "圣杯国王", arcana: "minor", suit: "cups", element: "水", image: "💧🤴", upright: { keywords: "情感平衡、智慧、同情、控制", meaning: "圣杯国王代表情感平衡和智慧。他象征着成熟的水元素能量、同情和自我控制。以智慧和同情心领导。" }, reversed: { keywords: "情绪失控、操纵、冷漠", meaning: "逆位的圣杯国王表示可能情绪失控，或者冷漠。学会平衡情感和理性。" } },
  { id: 70, name: "Page of Swords", chineseName: "宝剑侍从", arcana: "minor", suit: "swords", element: "风", image: "⚔️👦", upright: { keywords: "好奇、警惕、新想法、沟通", meaning: "宝剑侍从代表好奇和警惕。它象征着新的想法、沟通和观察力。保持警惕，收集信息。" }, reversed: { keywords: "八卦、欺骗、缺乏计划", meaning: "逆位的宝剑侍从表示可能陷入八卦，或者缺乏计划。谨慎言行，制定计划。" } },
  { id: 71, name: "Knight of Swords", chineseName: "宝剑骑士", arcana: "minor", suit: "swords", element: "风", image: "⚔️🐴", upright: { keywords: "行动、果断、快速、直接", meaning: "宝剑骑士代表行动和果断。他象征着快速的思维、直接和决心。迅速行动，但也要考虑后果。" }, reversed: { keywords: "冲动、攻击性、混乱", meaning: "逆位的宝剑骑士表示可能过于冲动，或者具有攻击性。冷静思考，避免冲突。" } },
  { id: 72, name: "Queen of Swords", chineseName: "宝剑皇后", arcana: "minor", suit: "swords", element: "风", image: "⚔️👸", upright: { keywords: "独立、清晰、直接、智慧", meaning: "宝剑皇后代表独立和清晰。她象征着清晰的思维、直接和智慧。以清晰的思维做出决定。" }, reversed: { keywords: "冷酷、孤立、批判", meaning: "逆位的宝剑皇后表示可能过于冷酷，或者孤立。学会同情，不要过于批判。" } },
  { id: 73, name: "King of Swords", chineseName: "宝剑国王", arcana: "minor", suit: "swords", element: "风", image: "⚔️🤴", upright: { keywords: "权威、清晰、公正、理性", meaning: "宝剑国王代表权威和清晰。他象征着理性的思维、公正和权威。以公正和理性领导。" }, reversed: { keywords: "专制、不公、操纵", meaning: "逆位的宝剑国王表示可能过于专制，或者不公正。避免操纵，保持公正。" } },
  { id: 74, name: "Page of Pentacles", chineseName: "星币侍从", arcana: "minor", suit: "pentacles", element: "土", image: "🪙👦", upright: { keywords: "学习、勤奋、新机会、务实", meaning: "星币侍从代表学习和勤奋。它象征着新的学习机会、务实和专注。努力学习，为未来奠定基础。" }, reversed: { keywords: "懒惰、浪费、缺乏进展", meaning: "逆位的星币侍从表示可能懒惰，或者浪费机会。找到动力，专注于目标。" } },
  { id: 75, name: "Knight of Pentacles", chineseName: "星币骑士", arcana: "minor", suit: "pentacles", element: "土", image: "🪙🐴", upright: { keywords: "勤奋、可靠、耐心、稳定", meaning: "星币骑士代表勤奋和可靠。他象征着耐心、稳定和务实的方法。持续努力，稳步前进。" }, reversed: { keywords: "固执、无聊、停滞", meaning: "逆位的星币骑士表示可能过于固执，或者感到停滞。尝试新方法，保持灵活。" } },
  { id: 76, name: "Queen of Pentacles", chineseName: "星币皇后", arcana: "minor", suit: "pentacles", element: "土", image: "🪙👸", upright: { keywords: "养育、丰盛、务实、安全", meaning: "星币皇后代表养育和丰盛。她象征着务实、安全和照顾他人。创造安全和丰盛的环境。" }, reversed: { keywords: "财务依赖、缺乏安全感、工作狂", meaning: "逆位的星币皇后表示可能财务依赖，或者缺乏安全感。找到平衡，不要成为工作狂。" } },
  { id: 77, name: "King of Pentacles", chineseName: "星币国王", arcana: "minor", suit: "pentacles", element: "土", image: "🪙🤴", upright: { keywords: "成功、安全、领导力、丰盛", meaning: "星币国王代表成功和安全。他象征着物质成就、领导力和丰盛。享受成功，分享你的丰盛。" }, reversed: { keywords: "贪婪、物质主义、财务问题", meaning: "逆位的星币国王表示可能过于贪婪，或者面临财务问题。避免物质主义，找到真正的价值。" } }
];
