paragraphs = ->(*texts) { texts.join("\n\n") }

list = lambda do |items|
  rows = items.map do |item|
    item.is_a?(Array) ? "<li>#{item.first}#{list.call(item.drop(1))}</li>" : "<li>#{item}</li>"
  end
  "<ul>#{rows.join}</ul>"
end

sections = lambda do |groups|
  groups.map do |group|
    note = group[:note] ? "<p><em>#{group[:note]}</em></p>" : ""
    "<h3>#{group[:title]}</h3>#{note}#{list.call(group[:items])}"
  end.join
end

course_translations = {
  "tieng-anh-mam-non" => {
    "zh-Hans": {
      title: "幼儿英语",
      summary: "Joy English 课程通过故事、歌曲和真实互动，帮助 4–12 岁儿童轻松接触英语。",
      intro_title: "Joy English 课程",
      description: paragraphs.call(
        "Joy English 是来自台湾的知名少儿英语课程，拥有 40 多年的发展历史，并已在多个国家开展教学。在越南，该课程由 ASTRA 外语与信息技术中心开设，专为 4–12 岁儿童设计。",
        "课程通过讲故事、唱歌、互动活动和真实交流，让孩子自然而然地接触英语。每节课都为孩子提供适合其年龄的听、说、读、写练习机会。",
        "学习 Joy English，孩子不仅能全面发展语言能力，还能从小增强自信、培养交流反应和英语思维，为未来打下坚实基础。"
      )
    },
    "zh-Hant": {
      title: "幼兒英語",
      summary: "Joy English 課程透過故事、歌曲和真實互動，幫助 4–12 歲兒童輕鬆接觸英語。",
      intro_title: "Joy English 課程",
      description: paragraphs.call(
        "Joy English 是來自台灣的知名兒童英語課程，擁有 40 多年的發展歷史，並已在多個國家開展教學。在越南，該課程由 ASTRA 外語與資訊中心開設，專為 4–12 歲兒童設計。",
        "課程透過說故事、唱歌、互動活動和真實交流，讓孩子自然而然地接觸英語。每堂課都為孩子提供適合其年齡的聽、說、讀、寫練習機會。",
        "學習 Joy English，孩子不僅能全面發展語言能力，還能從小增強自信、培養溝通反應和英語思維，為未來打下堅實基礎。"
      )
    }
  },
  "tieng-anh-thieu-nhi" => {
    "zh-Hans": {
      title: "少儿英语",
      summary: "Joy 少儿课程将童话故事融入教学，均衡发展听、说、读、写四项技能。",
      intro_title: "Joy 少儿英语课程",
      description: paragraphs.call(
        "针对 6 至 12 岁的学生，Joy English 不仅注重语言知识，还将童话故事和创意内容融入课堂，激发孩子学习英语的兴趣。这种方式让孩子边学边探索，发展想象力，自然地扩充词汇量。",
        "教材编排科学，帮助孩子均衡发展听、说、读、写四项技能，在学习和日常生活中自信地用英语交流。学生通过真实情境、角色扮演和小组活动进行练习，获得生动而高效的学习体验。",
        "除面授课程外，Joy English 还配有 E-learning 在线学习平台，让孩子随时随地复习和练习。完成课程后，学生可达到相当于初中的水平，TOEIC 目标成绩为 225–549 分，为进入更高阶段的学习打下坚实基础。"
      )
    },
    "zh-Hant": {
      title: "兒童英語",
      summary: "Joy 兒童課程將童話故事融入教學，均衡發展聽、說、讀、寫四項技能。",
      intro_title: "Joy 兒童英語課程",
      description: paragraphs.call(
        "針對 6 至 12 歲的學生，Joy English 不僅注重語言知識，還將童話故事和創意內容融入課堂，激發孩子學習英語的興趣。這種方式讓孩子邊學邊探索，發展想像力，自然地擴充詞彙量。",
        "教材編排科學，幫助孩子均衡發展聽、說、讀、寫四項技能，在學習和日常生活中自信地用英語溝通。學生透過真實情境、角色扮演和小組活動進行練習，獲得生動而高效的學習體驗。",
        "除實體課程外，Joy English 還配有 E-learning 線上學習平台，讓孩子隨時隨地複習和練習。完成課程後，學生可達到相當於國中的程度，TOEIC 目標成績為 225–549 分，為進入更高階段的學習打下堅實基礎。"
      )
    }
  },
  "tieng-anh-thieu-nien" => {
    "zh-Hans": {
      title: "青少年英语",
      summary: "备考 KET、PET 并衔接 IELTS，结合文化知识与软技能，适合 12–16 岁学生。",
      intro_title: "青少年英语课程",
      description: paragraphs.call(
        "12–16 岁的青少年可能是所有学员中课业压力最大的群体。他们既要完成学校的功课，又要提升英语，以应对 KET、PET 乃至 IELTS 考试，为高中毕业后的规划做好充分准备。",
        "Astra 致力于为学员创造扎实巩固知识的环境，同时融入国内外的社会文化知识，帮助他们开阔视野，树立长远目标和远大梦想，为未来打好基础。此外，我们还在课程中融入培养软技能的活动。Astra 始终希望营造轻松、活跃而高效的学习环境，让青少年感到学英语是一种乐趣，而不是压力。"
      )
    },
    "zh-Hant": {
      title: "青少年英語",
      summary: "準備 KET、PET 並銜接 IELTS，結合文化知識與軟實力，適合 12–16 歲學生。",
      intro_title: "青少年英語課程",
      description: paragraphs.call(
        "12–16 歲的青少年可能是所有學員中課業壓力最大的族群。他們既要完成學校的功課，又要提升英語，以應對 KET、PET 乃至 IELTS 考試，為高中畢業後的規劃做好充分準備。",
        "Astra 致力於為學員創造扎實鞏固知識的環境，同時融入國內外的社會文化知識，幫助他們開闊視野，樹立長遠目標和遠大夢想，為未來打好基礎。此外，我們還在課程中融入培養軟實力的活動。Astra 始終希望營造輕鬆、活躍而高效的學習環境，讓青少年感到學英語是一種樂趣，而不是壓力。"
      )
    }
  },
  "ielts" => {
    "zh-Hans": {
      title: "IELTS 雅思",
      summary: "个性化雅思备考路线，练习紧贴真题，教师雅思成绩 7.5 分以上。",
      intro_title: "释放您的英语潜能",
      description: paragraphs.call(
        "Astra 自豪地推出特色雅思培训路线，营造充满活力与启发的学习环境。课程由专业、高水平且具有多年雅思教学经验的教师授课。怀着对高效教与学的热忱，Astra 致力于充分发挥每位学员在雅思各项技能上的优势，并改善其薄弱环节。",
        "Astra 的雅思课程注重核心要素，帮助学员发展思维、知识和雅思技能。整个学习路线中的每节课都有明确目标，练习始终紧贴雅思考试形式。此外，通过互动活动和项目作业，学员将提升词汇、语法和交流能力。",
        "Astra 结合雅思主题开展项目式课程，帮助学员锻炼研究能力、公开演讲能力和分析思维。学员可以将雅思知识应用于真实情境，提高应用能力，更自信地交流和表达观点。",
        "凭借轻松、活跃且充满启发的学习环境，Astra 致力于为您带来最佳的学习体验。我们相信，学习不仅是为了在考试中取得高分，也是为了探索和发展自我。"
      )
    },
    "zh-Hant": {
      title: "IELTS 雅思",
      summary: "個人化雅思備考路線，練習緊貼考題，教師雅思成績 7.5 分以上。",
      intro_title: "釋放您的英語潛能",
      description: paragraphs.call(
        "Astra 自豪地推出特色雅思培訓路線，營造充滿活力與啟發的學習環境。課程由專業、高水準且具有多年雅思教學經驗的教師授課。懷著對高效教與學的熱忱，Astra 致力於充分發揮每位學員在雅思各項技能上的優勢，並改善其薄弱環節。",
        "Astra 的雅思課程注重核心要素，幫助學員發展思維、知識和雅思技能。整個學習路線中的每堂課都有明確目標，練習始終緊貼雅思考試形式。此外，透過互動活動和專題作業，學員將提升詞彙、文法和溝通能力。",
        "Astra 結合雅思主題開展專題式課程，幫助學員鍛鍊研究能力、公開演講能力和分析思維。學員可以將雅思知識應用於真實情境，提高應用能力，更自信地溝通和表達觀點。",
        "憑藉輕鬆、活躍且充滿啟發的學習環境，Astra 致力於為您帶來最佳的學習體驗。我們相信，學習不僅是為了在考試中取得高分，也是為了探索和發展自我。"
      )
    }
  },
  "aptis-esol" => {
    "zh-Hans": {
      title: "APTIS ESOL",
      summary: "APTIS ESOL 证书备考课程，涵盖 B1、B2、C1 级别。",
      intro_title: "APTIS ESOL",
      description: paragraphs.call(
        "Aptis ESOL 全面评估英语听、说、读、写四项技能，适合从 A1 到 C2 的各个级别。在 Astra，这项考试帮助学习者准确了解自己目前的水平，并清晰地跟踪学习进展。",
        "Aptis ESOL 获得国内外许多机构、学校和雇主的认可，是需要英语证书用于留学、求职或办理移民的人士的理想选择。",
        "Astra 的 Aptis ESOL 考试时间灵活，报名手续快捷，费用合理。在经验丰富的教师团队支持下，学习者将获得细致指导，在最短时间内取得最佳成绩。"
      )
    },
    "zh-Hant": {
      title: "APTIS ESOL",
      summary: "APTIS ESOL 證書備考課程，涵蓋 B1、B2、C1 級別。",
      intro_title: "APTIS ESOL",
      description: paragraphs.call(
        "Aptis ESOL 全面評估英語聽、說、讀、寫四項技能，適合從 A1 到 C2 的各個級別。在 Astra，這項考試幫助學習者準確了解自己目前的程度，並清楚地追蹤學習進展。",
        "Aptis ESOL 獲得國內外許多機構、學校和雇主的認可，是需要英語證書用於留學、求職或辦理移民的人士的理想選擇。",
        "Astra 的 Aptis ESOL 考試時間靈活，報名手續快捷，費用合理。在經驗豐富的教師團隊支持下，學習者將獲得細緻指導，在最短時間內取得最佳成績。"
      )
    }
  },
  "aptis-esol-online" => {
    en: {
      description: "Written commitment on results, with cash rewards for high scores. Request a consultation to get an exact quote for your shared class."
    },
    "zh-Hans": {
      title: "仅 12 节在线课攻克 APTIS ESOL B1/B2/C1",
      summary: "ASTRA Center 独家学习路线，适合英语基础薄弱、但因毕业或工作急需英语证书的学员。",
      description: "书面承诺学习成果，取得高分可获现金奖励。欢迎登记咨询，获取适合您的拼班准确报价。"
    },
    "zh-Hant": {
      title: "僅 12 堂線上課攻克 APTIS ESOL B1/B2/C1",
      summary: "ASTRA Center 獨家學習路線，適合英語基礎薄弱、但因畢業或工作急需英語證書的學員。",
      description: "書面承諾學習成果，取得高分可獲現金獎勵。歡迎登記諮詢，取得適合您的併班準確報價。"
    }
  },
  "tieng-trung-tre-em" => {
    "zh-Hans": {
      title: "少儿中文",
      summary: "Smart Chinese 课程，面向 4–12 岁儿童，按年龄分级教学。",
      intro_title: "Smart Chinese 少儿中文",
      description: paragraphs.call(
        "Smart Chinese 是 ASTRA 中心专为 4–12 岁儿童开设的中文课程。课程设计科学，按照不同年龄和接受能力划分级别，帮助孩子从小自然、高效地接触中文。",
        "通过游戏、歌曲、讲故事、绘画和多媒体互动等生动的学习活动，孩子的听、说、读、写能力得到全面发展。每节课都能激发兴趣和好奇心，并帮助孩子建立用中文交流的自信。",
        "凭借经验丰富的教师团队、现代化的教学方法和友好的学习环境，Smart Chinese 不仅传授语言知识，还帮助孩子锻炼思维和语言反应，培养对学习的持久热爱。"
      )
    },
    "zh-Hant": {
      title: "兒童中文",
      summary: "Smart Chinese 課程，面向 4–12 歲兒童，按年齡分級教學。",
      intro_title: "Smart Chinese 兒童中文",
      description: paragraphs.call(
        "Smart Chinese 是 ASTRA 中心專為 4–12 歲兒童開設的中文課程。課程設計科學，按照不同年齡和接受能力劃分級別，幫助孩子從小自然、高效地接觸中文。",
        "透過遊戲、歌曲、說故事、繪畫和多媒體互動等生動的學習活動，孩子的聽、說、讀、寫能力得到全面發展。每堂課都能激發興趣和好奇心，並幫助孩子建立用中文溝通的自信。",
        "憑藉經驗豐富的教師團隊、現代化的教學方法和友善的學習環境，Smart Chinese 不僅傳授語言知識，還幫助孩子鍛鍊思維和語言反應，培養對學習的持久熱愛。"
      )
    }
  },
  "tin-hoc-thieu-nhi" => {
    en: {
      description: "Children learn to use a computer safely, touch type with ten fingers, write simple documents and create their own games and animations in Scratch, building logical thinking and creativity."
    },
    "zh-Hans": {
      title: "少儿电脑课",
      summary: "通过游戏和故事认识电脑、学习正确打字，并用 Scratch 进行积木式编程。",
      description: "孩子学习安全使用电脑、十指打字、编辑简单文档，并用 Scratch 自己制作游戏和动画，锻炼逻辑思维和创造力。"
    },
    "zh-Hant": {
      title: "兒童電腦課",
      summary: "透過遊戲和故事認識電腦、學習正確打字，並用 Scratch 進行積木式程式設計。",
      description: "孩子學習安全使用電腦、十指打字、編輯簡單文件，並用 Scratch 自己製作遊戲和動畫，鍛鍊邏輯思維和創造力。"
    }
  }
}

contact_line = lambda do |send_label, call_label|
  "<p>📩 #{send_label}<a href=\"mailto:hr@astra.edu.vn\">hr@astra.edu.vn</a><br>📞 #{call_label}<a href=\"tel:0909911922\">0909.911.922</a></p>"
end

post_translations = {
  "joy-english-thang-9" => {
    en: {
      title: "Joy English in September",
      excerpt: "Ages 3 to 6 are the golden time for children to start discovering English."
    },
    "zh-Hans": { title: "九月 Joy English", excerpt: "3 至 6 岁是孩子接触英语的黄金时期。" },
    "zh-Hant": { title: "九月 Joy English", excerpt: "3 至 6 歲是孩子接觸英語的黃金時期。" }
  },
  "recap-tuan-1-smc-2024" => {
    en: { title: "SMC 2024 – Week 1 Recap" },
    "zh-Hans": { title: "SMC 2024 第一周回顾" },
    "zh-Hant": { title: "SMC 2024 第一週回顧" }
  },
  "giao-vien-ban-ngu-toan-thoi-gian" => {
    "zh-Hans": {
      title: "全职外籍教师（英语母语）",
      excerpt: "按照 Astra 中心的标准，为儿童、青少年及其他课程备课并讲授以交流为导向的课程。",
      body: sections.call([
        { title: "职位描述", items: [
          "按照 Astra 中心的标准，为儿童、青少年及其他课程备课并讲授以交流为导向的课程",
          "调整和改进教学方法，让学生享受学习过程",
          "与教研部合作完成教育相关工作，包括但不限于教学资料、课程大纲和课外活动",
          "对学生完成的作业给予积极且有建设性的反馈",
          "协助学生的分班测试和班级安排",
          "参加课程说明会、会议和分享活动",
          "协助市场推广和宣传活动",
          "与学生和同事保持良好关系"
        ] },
        { title: "职位要求", items: [
          "英语水平：母语或接近母语",
          "本科及以上学历",
          "持有 CELTA/TESOL/TEFL 或同等证书",
          "热爱儿童和青少年教学工作",
          "应聘者须持有越南签证",
          "无犯罪记录"
        ] },
        { title: "福利", note: "（仅供参考，视具体条件和情况而定）", items: [
          "少儿班级配有助教协助",
          "协助办理签证和工作许可证",
          "每年进行绩效评估，并考虑加薪和奖励，以肯定教师的贡献",
          "搬迁补助：单程机票（适用于在越南境外且承诺至少工作 1 年的应聘者）",
          "提供住宿（合租公寓）",
          "免费越南语课程",
          "医疗保险（适用于 1 年期合同）",
          "年终奖金"
        ] }
      ])
    },
    "zh-Hant": {
      title: "全職外籍教師（英語母語）",
      excerpt: "依照 Astra 中心的標準，為兒童、青少年及其他課程備課並教授以溝通為導向的課程。",
      body: sections.call([
        { title: "職務說明", items: [
          "依照 Astra 中心的標準，為兒童、青少年及其他課程備課並教授以溝通為導向的課程",
          "調整和改進教學方法，讓學生享受學習過程",
          "與教研部合作完成教育相關工作，包括但不限於教學資料、課程大綱和課外活動",
          "對學生完成的作業給予積極且有建設性的回饋",
          "協助學生的分班測驗和班級安排",
          "參加課程說明會、會議和分享活動",
          "協助行銷和宣傳活動",
          "與學生和同事保持良好關係"
        ] },
        { title: "應徵條件", items: [
          "英語程度：母語或接近母語",
          "大學以上學歷",
          "持有 CELTA/TESOL/TEFL 或同等證書",
          "熱愛兒童和青少年教學工作",
          "應徵者須持有越南簽證",
          "無犯罪紀錄"
        ] },
        { title: "福利", note: "（僅供參考，視具體條件和情況而定）", items: [
          "兒童班級配有助教協助",
          "協助辦理簽證和工作許可證",
          "每年進行績效評估，並考慮加薪和獎勵，以肯定教師的貢獻",
          "搬遷補助：單程機票（適用於在越南境外且承諾至少工作 1 年的應徵者）",
          "提供住宿（合租公寓）",
          "免費越南語課程",
          "醫療保險（適用於 1 年期合約）",
          "年終獎金"
        ] }
      ])
    }
  },
  "tro-giang-lop-thieu-nhi" => {
    "zh-Hans": {
      title: "助教（Kids 少儿班）",
      excerpt: "成为学员的学习伙伴，在学习中给予支持。",
      body: sections.call([
        { title: "职位描述", items: [
          "成为学员的学习伙伴，在学习中给予支持",
          "准备教具，协助英语教师教学",
          "接送学员进出教室、上下课",
          "协助学员并维持课堂秩序",
          "批改作业和试卷，登记班级成绩",
          "密切关注、更新并跟踪班上每位学员的学习情况",
          "确保学员在上课和课间休息时的安全",
          "与教师配合并提供协助，保证教学质量",
          "与教务部员工配合，协助组织期中和期末考试",
          "负责学员的课后辅导和复习"
        ] },
        { title: "职位要求", items: [
          "专业：英语语言、英语师范专业的学生，或其他专业但热爱英语教学并有能力担任英语助教者",
          "电脑：能使用基本的办公软件",
          [ "技能：", "信息传达能力", "有说服力的沟通能力" ],
          "外语：英语交流流利，发音准确",
          "有儿童和青少年家教经验者优先"
        ] }
      ])
    },
    "zh-Hant": {
      title: "助教（Kids 兒童班）",
      excerpt: "成為學員的學習夥伴，在學習中給予支持。",
      body: sections.call([
        { title: "職務說明", items: [
          "成為學員的學習夥伴，在學習中給予支持",
          "準備教具，協助英語教師教學",
          "接送學員進出教室、上下課",
          "協助學員並維持課堂秩序",
          "批改作業和試卷，登記班級成績",
          "密切關注、更新並追蹤班上每位學員的學習情況",
          "確保學員在上課和下課休息時的安全",
          "與教師配合並提供協助，確保教學品質",
          "與教務部員工配合，協助舉辦期中和期末考試",
          "負責學員的課後輔導和複習"
        ] },
        { title: "應徵條件", items: [
          "科系：英語語言、英語師範科系的學生，或其他科系但熱愛英語教學並有能力擔任英語助教者",
          "電腦：能使用基本的辦公軟體",
          [ "技能：", "資訊傳達能力", "有說服力的溝通能力" ],
          "外語：英語溝通流利，發音準確",
          "有兒童和青少年家教經驗者優先"
        ] }
      ])
    }
  },
  "giao-vien-ielts" => {
    "zh-Hans": {
      title: "雅思（IELTS）教师",
      excerpt: "了解各年龄段学员的心理，并针对不同水平采用合适的教学方法。",
      body: sections.call([
        { title: "职位描述", items: [
          "了解各年龄段学员的心理，并针对不同水平采用合适的教学方法",
          "熟练掌握雅思考试各项技能，并具有相关教学经验",
          "按照中心的规范和规定保持教学标准",
          "按照中心的规定提交学员能力评估报告",
          "与中心配合，提升学员的学习体验",
          "乐于参加中心的讨论会、听课、培训、研讨会及其他活动",
          "经常了解雅思考试的命题趋势和变化"
        ] },
        { title: "应聘要求", items: [
          "英语语言或英语师范专业本科毕业",
          "至少 1 年雅思教学经验",
          "发音准确",
          "雅思考试成绩至少 7.5 分",
          "工作日晚上和周末有时间授课",
          "充满活力与热情"
        ] }
      ])
    },
    "zh-Hant": {
      title: "雅思（IELTS）教師",
      excerpt: "了解各年齡層學員的心理，並針對不同程度採用合適的教學方法。",
      body: sections.call([
        { title: "職務說明", items: [
          "了解各年齡層學員的心理，並針對不同程度採用合適的教學方法",
          "熟練掌握雅思考試各項技能，並具有相關教學經驗",
          "依照中心的規範和規定維持教學標準",
          "依照中心的規定提交學員能力評估報告",
          "與中心配合，提升學員的學習體驗",
          "樂於參加中心的討論會、觀課、培訓、研討會及其他活動",
          "經常了解雅思考試的命題趨勢和變化"
        ] },
        { title: "應徵條件", items: [
          "英語語言或英語師範科系大學畢業",
          "至少 1 年雅思教學經驗",
          "發音準確",
          "雅思考試成績至少 7.5 分",
          "平日晚上和週末有時間授課",
          "充滿活力與熱情"
        ] }
      ])
    }
  },
  "astra-tuyen-dung" => {
    "zh-Hans": {
      title: "ASTRA 招聘",
      excerpt: "ASTRA 外语与信息技术中心诚聘英才。",
      body: "<h3>📌 招聘职位</h3>" \
            "#{list.call([ "外籍教师", "英语教师（越南籍）", "中文教师", "助教" ])}" \
            "<p>👉 专业、活跃的工作环境，发展机会多。</p>" \
            "#{contact_line.call("简历投递：", "联系电话：")}" \
            "<p>✨ 今天就来应聘，加入 ASTRA 团队！</p>"
    },
    "zh-Hant": {
      title: "ASTRA 人才招募",
      excerpt: "ASTRA 外語與資訊中心誠徵人才。",
      body: "<h3>📌 招募職位</h3>" \
            "#{list.call([ "外籍教師", "英語教師（越南籍）", "中文教師", "助教" ])}" \
            "<p>👉 專業、活躍的工作環境，發展機會多。</p>" \
            "#{contact_line.call("履歷寄送：", "聯絡電話：")}" \
            "<p>✨ 今天就來應徵，加入 ASTRA 團隊！</p>"
    }
  }
}

fill_missing = lambda do |record, translations|
  translations.each do |locale, attributes|
    translation = record.translations.find { |item| item.locale == locale.to_s } ||
                  record.translations.build(locale: locale.to_s)
    attributes.each { |name, value| translation[name] = value if translation[name].blank? }
  end
  record.save!
end

{ Course => course_translations, Post => post_translations }.each do |model, records|
  records.each do |slug, translations|
    record = model.includes(:translations).find_by(slug: slug)
    fill_missing.call(record, translations) if record
  end
end

puts "Course translations: #{CourseTranslation.group(:locale).count}"
puts "Post translations: #{PostTranslation.group(:locale).count}"
