export const questions = [
  { id: "w1", type: "word", word: "deadline", sentence: "The deadline for the report is Friday.", options: ["締め切り", "会議", "請求書", "採用"], answer: 0, explanation: "deadline = 締め切り。meet a deadline で「締め切りを守る」。" },
  { id: "g1", type: "grammar", sentence: "Please submit your report ____ Friday.", options: ["of", "by", "from", "with"], answer: 1, explanation: "by Friday = 金曜日までに。期限を表すときは by。" },
  { id: "w2", type: "word", word: "purchase", sentence: "You can purchase tickets online.", options: ["延期する", "購入する", "修理する", "配達する"], answer: 1, explanation: "purchase = 購入する。buy よりフォーマルな表現。" },
  { id: "g2", type: "grammar", sentence: "The new printer is ____ than the old one.", options: ["fast", "fastest", "faster", "fastly"], answer: 2, explanation: "than がある比較の文。fast の比較級は faster。" },
  { id: "w3", type: "word", word: "available", sentence: "The meeting room is available now.", options: ["高価な", "複雑な", "利用できる", "満足した"], answer: 2, explanation: "available = 利用できる・入手できる。人なら「手が空いている」。" },
  { id: "g3", type: "grammar", sentence: "All employees must ____ an ID card.", options: ["wears", "wearing", "wore", "wear"], answer: 3, explanation: "must などの助動詞の直後は動詞の原形。must wear が正解。" },
  { id: "w4", type: "word", word: "invoice", sentence: "Please send the invoice by email.", options: ["請求書", "履歴書", "議事録", "時刻表"], answer: 0, explanation: "invoice = 請求書。send an invoice で「請求書を送る」。" },
  { id: "g4", type: "grammar", sentence: "Thank you for ____ our store.", options: ["visit", "visited", "visits", "visiting"], answer: 3, explanation: "前置詞 for の後に動詞を置くなら -ing 形。for visiting が正解。" },
  { id: "w5", type: "word", word: "confirm", sentence: "Please confirm your reservation.", options: ["取り消す", "確認する", "募集する", "比較する"], answer: 1, explanation: "confirm = 確認する。confirm a reservation で「予約を確認する」。" },
  { id: "g5", type: "grammar", sentence: "The documents ____ sent yesterday.", options: ["was", "is", "were", "be"], answer: 2, explanation: "documents は複数、yesterday は過去。受け身の were sent が正解。" },
  { id: "w6", type: "word", word: "annual", sentence: "Our annual meeting is in June.", options: ["毎週の", "一時的な", "毎月の", "年に一度の"], answer: 3, explanation: "annual = 年に一度の・年間の。annual meeting は年次会議。" },
  { id: "g6", type: "grammar", sentence: "She is responsible ____ training new staff.", options: ["for", "to", "at", "with"], answer: 0, explanation: "be responsible for ～ = ～を担当している・～に責任がある。" },
  { id: "w7", type: "word", word: "postpone", sentence: "We need to postpone the meeting.", options: ["参加する", "承認する", "延期する", "完了する"], answer: 2, explanation: "postpone = 延期する。postpone a meeting で「会議を延期する」。" },
  { id: "g7", type: "grammar", sentence: "Please contact us if you ____ any questions.", options: ["has", "have", "having", "to have"], answer: 1, explanation: "you に対応する現在形は have。if you have any questions は定番表現。" },
  { id: "w8", type: "word", word: "applicant", sentence: "Each applicant must submit a resume.", options: ["応募者", "管理者", "顧客", "配達員"], answer: 0, explanation: "applicant = 応募者・申請者。apply（応募する）とセットで覚える。" },
  { id: "g8", type: "grammar", sentence: "This software is easy ____.", options: ["use", "using", "used", "to use"], answer: 3, explanation: "easy to use = 使いやすい。形容詞の後に to + 動詞の原形を置く。" },
  { id: "w9", type: "word", word: "shipment", sentence: "Your shipment will arrive tomorrow.", options: ["契約", "研修", "出荷品", "割引"], answer: 2, explanation: "shipment = 出荷・出荷品。物流や配送に関する場面で使う。" },
  { id: "g9", type: "grammar", sentence: "We have worked here ____ 2020.", options: ["for", "during", "until", "since"], answer: 3, explanation: "2020年という起点には since。for は for six years のような期間に使う。" },
  { id: "w10", type: "word", word: "efficient", sentence: "This is a more efficient process.", options: ["効率的な", "正確な", "十分な", "慎重な"], answer: 0, explanation: "efficient = 効率的な。時間や労力を無駄にしないこと。" },
  { id: "g10", type: "grammar", sentence: "The manager spoke ____ during the meeting.", options: ["clear", "clearly", "clearness", "clearest"], answer: 1, explanation: "動詞 spoke を修飾するのは副詞 clearly（明確に）。" },
  { id: "w11", type: "word", word: "refund", sentence: "You can request a full refund.", options: ["保証", "返金", "交換", "見積もり"], answer: 1, explanation: "refund = 返金。a full refund は「全額返金」。" },
  { id: "g11", type: "grammar", sentence: "Customers are asked ____ their receipts.", options: ["keep", "keeping", "to keep", "kept"], answer: 2, explanation: "be asked to + 動詞の原形 = ～するよう求められる。to keep が正解。" },
  { id: "w12", type: "word", word: "requirement", sentence: "Experience is a requirement for this job.", options: ["報酬", "約束", "予定", "必要条件"], answer: 3, explanation: "requirement = 必要条件・要件。require（必要とする）の名詞形。" },
  { id: "g12", type: "grammar", sentence: "Please wait here ____ the manager arrives.", options: ["until", "during", "for", "of"], answer: 0, explanation: "until + 主語 + 動詞 = ～するまで。ここでは「マネージャーが到着するまで」。" },
];

// Original TOEIC-style vocabulary; no official test questions are reproduced.
const extraWords = [
  ['negotiate','交渉する','配達する','印刷する','修理する'],
  ['revenue','収益','費用','在庫','負債'],['appointment','予約','請求書','倉庫','退職'],
  ['accommodate','収容する','削減する','翻訳する','解雇する'],['implement','実施する','延期する','推測する','借用する'],
  ['colleague','同僚','競合他社','取締役','応募者'],['itinerary','旅程','予算','見積書','契約'],
  ['eligible','資格がある','壊れやすい','一時的な','不十分な'],['inventory','在庫','売上','報酬','広告'],
  ['merger','合併','競争','倒産','値引き'],['mandatory','義務的な','任意の','効率的な','緊急の'],
  ['reimburse','払い戻す','採用する','出荷する','比較する'],['venue','開催場所','交通費','招待状','手荷物'],
  ['estimate','見積もり','領収書','締め切り','履歴書'],['renovate','改装する','輸出する','選考する','予約する'],
  ['subsidiary','子会社','顧客','供給業者','株主'],['prospective','見込みのある','過去の','不足している','違法な'],
  ['commute','通勤する','退職する','契約する','研修する'],['authorize','許可する','キャンセルする','確保する','整理する'],
  ['warranty','保証','手数料','発注','税金'],['expenditure','支出','収益','預金','投資家'],
  ['consecutive','連続した','別々の','例外的な','季節限定の'],['facilitate','促進する','拒否する','妨害する','撤回する'],
  ['comprehensive','包括的な','競争力のある','控えめな','実用的な'],['feasible','実行可能な','不満な','不可欠な','曖昧な'],
  ['agenda','議題','備品','領収書','乗車券'],['overdue','期限を過ぎた','支払い済みの','新品の','年に一度の'],
  ['procurement','調達','昇進','出席','売却'],['substantial','かなりの','わずかな','一時的な','定期的な'],
  ['tentative','暫定的な','確定した','必須の','過剰な'],['expedite','迅速に進める','買収する','辞職する','延期する'],
  ['allocate','割り当てる','取り戻す','収穫する','輸送する'],['retain','保持する','代用する','輸入する','終了する'],
  ['discrepancy','不一致','合意','証拠','許可'],['pertinent','関連する','余分な','目立たない','危険な'],
  ['lucrative','利益の上がる','非公開の','損失の多い','手頃な'],['obsolete','時代遅れの','最先端の','高価な','快適な'],
  ['incentive','奨励金','罰金','保険料','送料'],['adverse','不利な','適切な','安価な','豊富な'],
  ['liaison','連絡役','顧問弁護士','債権者','退職者'],['contingency','不測の事態','定期点検','確定事項','標準規格'],
  ['orientation','新人研修','転職','昇給','休暇'],['remittance','送金','申請','出張','撤回'],
  ['inquire','問い合わせる','供給する','節約する','賃借する'],['deduct','差し引く','上乗せする','投資する','延長する'],
  ['assessment','評価','修理','配送','申込み'],['capacity','収容能力','負債','消費者','支店'],
  ['consent','同意','違反','苦情','遅延'],['designate','指定する','諦める','更新する','発展する'],
  ['enroll','登録する','割引する','輸出する','分析する'],['fluctuate','変動する','停止する','固定する','一致する'],
  ['inaugurate','正式に開始する','削除する','解雇する','編集する'],['lease','賃貸借契約','雇用契約','保証書','推薦状'],
  ['maintenance','保守点検','市場調査','経費削減','人材採用'],['notify','通知する','提案する','買い取る','移転する'],
  ['outstanding','未払いの','支払い済みの','失効した','無料の'],['premises','敷地','利益','販売計画','在庫品'],
  ['quota','割当量','支払額','納期','職位'],['relocate','移転する','解任する','推薦する','配置する'],
  ['supervise','監督する','参加する','完了する','検討する'],['transaction','取引','契約違反','身分証明','職務経歴'],
  ['undertake','引き受ける','辞退する','貸し出す','分離する'],['vacancy','空き','満室','廃業','繁忙期'],
  ['withdraw','撤回する','実行する','強化する','承認する'],['yield','産出する','消費する','雇用する','延期する'],
  ['affordable','手頃な価格の','高額な','利用不可の','耐久性のある'],['brochure','パンフレット','予算案','請求書','成績表'],
  ['courteous','礼儀正しい','無礼な','不注意な','率直すぎる'],['disruption','混乱','改善','安定','保護'],
  ['extension','延長','削減','交代','承認'],['freight','貨物','旅客','荷造り代','事務所'],
  ['implement','実施する','中止する','廃棄する','合意する'],['headquarters','本社','支店','作業所','食堂'],
  ['inspection','検査','採用','宣伝','講演'],['jointly','共同で','別々に','突然','定期的に'],
  ['acknowledge','受領を認める','依頼する','予測する','推奨する'],['leverage','活用する','解散する','延期する','減少する'],
  ['mutual','相互の','一方的な','不明な','個別の'],['obligation','義務','特典','希望','資格'],
  ['patron','常連客','配達員','管理者','応募者'],['quarterly','四半期ごとの','毎日の','年に一度の','隔週の'],
  ['reliable','信頼できる','疑わしい','高価な','創造的な'],['surplus','余剰','不足','債務','損益分岐点'],
  ['thorough','徹底的な','表面的な','一時的な','不正確な'],['unanimous','全員一致の','多数決の','秘密の','不公平な'],
  ['versatile','多用途の','単一機能の','希少な','伝統的な'],['waive','免除する','請求する','貯金する','輸送する'],
  ['discontinue','中止する','拡大する','承認する','更新する'],['portfolio','作品集','日報','仕様書','身分証'],
];
const seen = new Set(questions.map(q=>q.word).filter(Boolean));
for (const [word, meaning, ...distractors] of extraWords) {
  if (seen.has(word)) continue;
  seen.add(word);
  questions.push({ id: `v-${word}`, type: 'word', word, sentence: '', options: [meaning,...distractors], answer: 0, explanation: `${word} = ${meaning}。ビジネス・日常のTOEIC頻出語彙。` });
}

const grammarSets = [
  ['The conference will begin ____ 9 a.m.', ['at','on','in','of'],0,'時刻には at。at 9 a.m. = 午前9時に。'],
  ['The interview is scheduled ____ Monday.', ['at','on','in','to'],1,'曜日には on。on Monday = 月曜日に。'],
  ['The company was founded ____ 1998.', ['at','on','in','to'],2,'年や月には in。in 1998 = 1998年に。'],
  ['We look forward to ____ from you.', ['hear','heard','hears','hearing'],3,'look forward to の to は前置詞。その後は -ing形。'],
  ['The package should ____ tomorrow.', ['arrive','arrives','arrived','arriving'],0,'should の後は動詞の原形 arrive。'],
  ['Ms. Lee has ____ the contract.', ['sign','signed','signing','signs'],1,'現在完了は has/have + 過去分詞。signed が正解。'],
  ['The office ____ cleaned every evening.', ['are','were','is','be'],2,'単数主語 office の受け身現在形は is cleaned。'],
  ['Please speak more ____.', ['slow','slowness','slower','slowly'],3,'動詞 speak を修飾する副詞 slowly。more slowly = よりゆっくり。'],
  ['____ the rain, the event continued.', ['Despite','Although','Because','Unless'],0,'Despite + 名詞で「〜にもかかわらず」。'],
  ['____ it was raining, the event continued.', ['Despite','Although','During','In spite'],1,'Although + 主語・動詞で「〜だけれども」。'],
  ['The seminar was canceled ____ the storm.', ['because','although','because of','even if'],2,'because of の後は名詞。because of the storm。'],
  ['You will miss the train ____ you leave now.', ['if','because','despite','unless'],3,'unless = 〜しない限り。今出なければ乗り遅れる。'],
  ['The employee ____ won the award is here.', ['who','which','whose','whom'],0,'人を先行詞とする主格の関係代名詞 who。'],
  ['The machine ____ we ordered has arrived.', ['who','that','whose','whom'],1,'物を先行詞とする目的格 that。'],
  ['The woman ____ desk is near the window is the director.', ['who','whom','whose','which'],2,'所有を表す関係代名詞 whose。「机が窓際の女性」。'],
  ['The committee selected the ____ solution of all.', ['good','better','well','best'],3,'the のある最上級。good の最上級 best。'],
  ['The task is ____ difficult than expected.', ['more','most','much','many'],0,'difficult の比較級は more difficult。'],
  ['This product is as ____ as that one.', ['reliably','reliable','reliability','rely'],1,'as + 形容詞原級 + as。reliable = 信頼できる。'],
  ['There are ____ chairs in this room than in that one.', ['less','little','fewer','much'],2,'数えられる複数名詞 chairs の比較は fewer。'],
  ['We need ____ information before deciding.', ['many','few','several','more'],3,'不可算名詞 information に more は使える。'],
  ['Each of the applicants ____ a test.', ['takes','take','taking','have taken'],0,'Each of + 複数名詞 は単数扱い。takes。'],
  ['Neither of the reports ____ complete.', ['are','is','be','were'],1,'Neither of は基本的に単数扱い。is が適切。'],
  ['The number of visitors ____ increased.', ['have','are','has','were'],2,'The number of の主語は number。has increased。'],
  ['A number of visitors ____ waiting outside.', ['is','has','was','are'],3,'A number of = 多くの。複数主語として are。'],
  ['The manager asked me ____ the file.', ['to review','reviewing','reviewed','review'],0,'ask + 人 + to不定詞。「人に〜するよう頼む」。'],
  ['We recommend ____ in advance.', ['book','booking','to book','booked'],1,'recommend は目的語に動名詞を取る。booking。'],
  ['She decided ____ the offer.', ['accept','accepting','to accept','accepted'],2,'decide to + 動詞原形。「〜することを決める」。'],
  ['Please avoid ____ during the presentation.', ['talk','to talk','talked','talking'],3,'avoid の後は動名詞。avoid talking。'],
  ['I am interested in ____ the team.', ['joining','join','to join','joined'],0,'前置詞 in の後は動名詞。interested in joining。'],
  ['The equipment needs to be ____.', ['replace','replaced','replacing','replacement'],1,'受け身の不定詞 to be + 過去分詞 replaced。'],
  ['The ____ documents are on your desk.', ['attach','attaching','attached','attachment'],2,'過去分詞 attached が documents を修飾。「添付の書類」。'],
  ['We are ____ with the results.', ['satisfy','satisfying','satisfaction','satisfied'],3,'感情を抱く人には satisfied。「満足している」。'],
  ['The presentation was very ____.', ['informative','inform','information','informatively'],0,'be動詞の補語には形容詞 informative。「有益な」。'],
  ['Please complete the form ____.', ['accurate','accurately','accuracy','accurateness'],1,'動詞 complete を修飾する副詞 accurately。'],
  ['The new software is ____ available.', ['wide','width','widely','widen'],2,'available を修飾する副詞 widely。「広く」。'],
  ['The train is ____ to arrive at noon.', ['schedule','scheduling','schedules','scheduled'],3,'be scheduled to = 〜する予定である。'],
  ['____ employees attended the workshop.', ['Several','Much','Every','Each'],0,'Several + 複数名詞。「数人の従業員」。'],
  ['There is ____ time left.', ['few','little','many','several'],1,'不可算名詞 time に little。「ほとんど時間がない」。'],
  ['The store sells ____ furniture.', ['many','a few','high-quality','an'],2,'furniture は不可算名詞。形容詞 high-quality で修飾できる。'],
  ['Please bring ____ umbrella.', ['a','some','few','an'],3,'母音で始まる単数可算名詞 umbrella には an。'],
  ['She works ____ the sales department.', ['in','on','at to','for to'],0,'部署に所属することは work in the department。'],
  ['The company is searching ____ a new supplier.', ['at','for','after','up'],1,'search for = 〜を探す。'],
  ['Please fill ____ this application form.', ['on','at','out','by'],2,'fill out = 書類に記入する。'],
  ['The meeting has been put ____.', ['in','on','to','off'],3,'put off = 延期する。受け身は been put off。'],
  ['The price includes ____ and handling.', ['shipping','ship','shipped','ships'],0,'shipping and handling = 発送および取扱い。名詞のshipping。'],
  ['All tickets ____ sold out last week.', ['was','were','is','be'],1,'複数 tickets の過去受け身は were sold out。'],
  ['The report must be submitted ____ delay.', ['in spite','in order','without','because'],2,'without delay = 遅滞なく。定型句。'],
  ['Thank you for your ____.', ['cooperate','cooperative','cooperatively','cooperation'],3,'所有格 your の後は名詞。cooperation = 協力。'],
  ['Please accept our sincere ____.', ['apologies','apologize','apologetic','apologetically'],0,'所有格 our の後は名詞。apologies = お詫び。'],
  ['We appreciate your ____ response.', ['promptly','prompt','promptness','prompting'],1,'名詞 response を修飾する形容詞 prompt。'],
  ['The factory will be closed ____ the holiday.', ['while','when','during','until to'],2,'during + 名詞。「休暇の間」。'],
  ['The director called ____ I was away.', ['during','despite','because of','while'],3,'while + 主語・動詞。「私が不在の間に」。'],
  ['____ you have questions, please contact us.', ['If','Despite','During','Because of'],0,'If + 主語・動詞。「質問があれば」。'],
  ['We will start ____ everyone arrives.', ['as soon','as soon as','as well','so soon'],1,'as soon as = 〜するとすぐに。'],
  ['The project is both exciting ____ challenging.', ['or','but','and','nor'],2,'both A and B = AとBの両方。'],
  ['You can pay either in cash ____ by card.', ['and','but','nor','or'],3,'either A or B = AかBのどちらか。'],
  ['Not only the staff ____ the manager attended.', ['but also','and also','or else','nor'],0,'not only A but also B = AだけでなくBも。'],
  ['The training is open to ____ who are interested.', ['that','those','this','these one'],1,'those who = 〜する人々。'],
  ['Please contact ____ if you need assistance.', ['we','our','us','ours'],2,'contact の目的語なので目的格 us。'],
  ['The final decision is ____.', ['our','us','we','ours'],3,'所有代名詞 ours = 私たちのもの。'],
  ['She completed the project by ____.', ['herself','her','hers','she'],0,'by herself = 彼女ひとりで。再帰代名詞。'],
  ['The employees introduced ____ to the guests.', ['their','themselves','themself','theirs'],1,'主語 employees に対応する再帰代名詞 themselves。'],
  ['The invoice was sent ____ email.', ['on','at','by','from'],2,'by email = 電子メールで。手段を表すby。'],
  ['We are committed ____ customer service.', ['improve','improved','to improve','to improving'],3,'be committed to の to は前置詞。to improving。'],
  ['The store is ____ renovated.', ['being','be','been','have'],0,'is being + 過去分詞で進行形の受け身。'],
  ['The order ____ already been shipped.', ['have','has','is','was'],1,'単数 order の現在完了受け身は has been shipped。'],
  ['By next month, we will have ____ the project.', ['complete','completing','completed','completion'],2,'未来完了は will have + 過去分詞。'],
  ['Had I known earlier, I ____ have helped.', ['will','can','shall','would'],3,'仮定法過去完了。Had I known = If I had known。'],
  ['The instructions are easy to ____.', ['follow','following','followed','follows'],0,'to不定詞は to + 動詞の原形。'],
  ['The office is within walking ____ of the station.', ['distant','distance','distances','distantly'],1,'within walking distance = 歩ける距離内に。'],
  ['The position requires excellent ____ skills.', ['communicate','communicatively','communication','communicates'],2,'communication skills = コミュニケーション能力。'],
  ['The bus leaves every ____ minutes.', ['fifteenth','fifth','fiftyth','fifteen'],3,'every + 数字 + 複数名詞。every fifteen minutes = 15分ごと。'],
  ['He has lived here ____ ten years.', ['for','since','during of','from of'],0,'期間 ten years には for。'],
  ['The sooner you apply, the ____ your chances.', ['good','better','best','well'],1,'the 比較級, the 比較級。「早いほど可能性が高い」。'],
  ['We have ____ received your payment.', ['yet','ever of','already','still of'],2,'肯定文の現在完了に already。「すでに受領した」。'],
  ['Has the technician arrived ____?', ['already of','still of','yet of','yet'],3,'疑問文のyet = もう。文末に置く。'],
  ['There are ____ than twenty participants.', ['more','much','many','most'],0,'more than + 数字 = 〜より多い。'],
  ['The promotion is valid ____ the end of June.', ['during','until','for','on'],1,'until + 終点。「6月末まで有効」。'],
  ['Visitors must sign in ____ entering the building.', ['prior','ahead','before','until to'],2,'before + 動名詞。「入館する前に」。'],
  ['This offer is available for a ____ time.', ['limit','limiting','limitation','limited'],3,'limited time = 限られた期間。過去分詞の形容詞用法。'],
  ['The new policy will take ____ next month.', ['effect','affect','effective','effectively'],0,'take effect = 発効する・効力を生じる。'],
  ['The company is known ____ its service.', ['of','for','by to','at to'],1,'be known for = 〜で知られている。'],
  ['Please reply at your earliest ____.', ['convenient','conveniently','convenience','convene'],2,'at your earliest convenience = ご都合がつき次第。'],
  ['The team succeeded in ____ costs.', ['reduce','reduced','to reduce','reducing'],3,'succeed in + 動名詞。コスト削減に成功した。'],
  ['The staff are capable of ____ complex tasks.', ['handling','handle','handled','handles'],0,'be capable of + 動名詞。「〜する能力がある」。'],
  ['The building is equipped ____ modern facilities.', ['by','with','of','on'],1,'be equipped with = 〜を備えている。'],
  ['Applications must be received no ____ than Friday.', ['late','latest','later','lately'],2,'no later than = 遅くとも〜までに。'],
  ['The memo is intended ____ all employees.', ['to','with','by','for'],3,'be intended for = 〜向けである。'],
];
for (const [i,[sentence,options,answer,explanation]] of grammarSets.entries()) {
  questions.push({id:`grammar-extra-${i}`,type:'grammar',sentence,options,answer,explanation});
}

// Preserve difficulty metadata and advanced vocabulary added on main during development.
const upstreamQuestions = [
  {
    "id": "w1",
    "difficulty": 1,
    "type": "word",
    "word": "deadline",
    "sentence": "The deadline for the report is Friday.",
    "options": [
      "締め切り",
      "会議",
      "請求書",
      "採用"
    ],
    "answer": 0,
    "explanation": "deadline = 締め切り。meet a deadline で「締め切りを守る」。"
  },
  {
    "id": "g1",
    "difficulty": 1,
    "type": "grammar",
    "sentence": "Please submit your report ____ Friday.",
    "options": [
      "of",
      "by",
      "from",
      "with"
    ],
    "answer": 1,
    "explanation": "by Friday = 金曜日までに。期限を表すときは by。"
  },
  {
    "id": "w2",
    "difficulty": 1,
    "type": "word",
    "word": "purchase",
    "sentence": "You can purchase tickets online.",
    "options": [
      "延期する",
      "購入する",
      "修理する",
      "配達する"
    ],
    "answer": 1,
    "explanation": "purchase = 購入する。buy よりフォーマルな表現。"
  },
  {
    "id": "g2",
    "difficulty": 1,
    "type": "grammar",
    "sentence": "The new printer is ____ than the old one.",
    "options": [
      "fast",
      "fastest",
      "faster",
      "fastly"
    ],
    "answer": 2,
    "explanation": "than がある比較の文。fast の比較級は faster。"
  },
  {
    "id": "w3",
    "difficulty": 1,
    "type": "word",
    "word": "available",
    "sentence": "The meeting room is available now.",
    "options": [
      "高価な",
      "複雑な",
      "利用できる",
      "満足した"
    ],
    "answer": 2,
    "explanation": "available = 利用できる・入手できる。人なら「手が空いている」。"
  },
  {
    "id": "g3",
    "difficulty": 1,
    "type": "grammar",
    "sentence": "All employees must ____ an ID card.",
    "options": [
      "wears",
      "wearing",
      "wore",
      "wear"
    ],
    "answer": 3,
    "explanation": "must などの助動詞の直後は動詞の原形。must wear が正解。"
  },
  {
    "id": "w4",
    "difficulty": 2,
    "type": "word",
    "word": "invoice",
    "sentence": "Please send the invoice by email.",
    "options": [
      "請求書",
      "履歴書",
      "議事録",
      "時刻表"
    ],
    "answer": 0,
    "explanation": "invoice = 請求書。send an invoice で「請求書を送る」。"
  },
  {
    "id": "g4",
    "difficulty": 1,
    "type": "grammar",
    "sentence": "Thank you for ____ our store.",
    "options": [
      "visit",
      "visited",
      "visits",
      "visiting"
    ],
    "answer": 3,
    "explanation": "前置詞 for の後に動詞を置くなら -ing 形。for visiting が正解。"
  },
  {
    "id": "w5",
    "difficulty": 1,
    "type": "word",
    "word": "confirm",
    "sentence": "Please confirm your reservation.",
    "options": [
      "取り消す",
      "確認する",
      "募集する",
      "比較する"
    ],
    "answer": 1,
    "explanation": "confirm = 確認する。confirm a reservation で「予約を確認する」。"
  },
  {
    "id": "g5",
    "difficulty": 2,
    "type": "grammar",
    "sentence": "The documents ____ sent yesterday.",
    "options": [
      "was",
      "is",
      "were",
      "be"
    ],
    "answer": 2,
    "explanation": "documents は複数、yesterday は過去。受け身の were sent が正解。"
  },
  {
    "id": "w6",
    "difficulty": 2,
    "type": "word",
    "word": "annual",
    "sentence": "Our annual meeting is in June.",
    "options": [
      "毎週の",
      "一時的な",
      "毎月の",
      "年に一度の"
    ],
    "answer": 3,
    "explanation": "annual = 年に一度の・年間の。annual meeting は年次会議。"
  },
  {
    "id": "g6",
    "difficulty": 2,
    "type": "grammar",
    "sentence": "She is responsible ____ training new staff.",
    "options": [
      "for",
      "to",
      "at",
      "with"
    ],
    "answer": 0,
    "explanation": "be responsible for ～ = ～を担当している・～に責任がある。"
  },
  {
    "id": "w7",
    "difficulty": 2,
    "type": "word",
    "word": "postpone",
    "sentence": "We need to postpone the meeting.",
    "options": [
      "参加する",
      "承認する",
      "延期する",
      "完了する"
    ],
    "answer": 2,
    "explanation": "postpone = 延期する。postpone a meeting で「会議を延期する」。"
  },
  {
    "id": "g7",
    "difficulty": 1,
    "type": "grammar",
    "sentence": "Please contact us if you ____ any questions.",
    "options": [
      "has",
      "have",
      "having",
      "had"
    ],
    "answer": 1,
    "explanation": "you に対応する現在形は have。if you have any questions は定番表現。"
  },
  {
    "id": "w8",
    "difficulty": 2,
    "type": "word",
    "word": "applicant",
    "sentence": "Each applicant must submit a resume.",
    "options": [
      "応募者",
      "管理者",
      "顧客",
      "配達員"
    ],
    "answer": 0,
    "explanation": "applicant = 応募者・申請者。apply（応募する）とセットで覚える。"
  },
  {
    "id": "g8",
    "difficulty": 2,
    "type": "grammar",
    "sentence": "This software is easy ____.",
    "options": [
      "use",
      "using",
      "used",
      "to use"
    ],
    "answer": 3,
    "explanation": "easy to use = 使いやすい。形容詞の後に to + 動詞の原形を置く。"
  },
  {
    "id": "w9",
    "difficulty": 2,
    "type": "word",
    "word": "shipment",
    "sentence": "Your shipment will arrive tomorrow.",
    "options": [
      "契約",
      "研修",
      "出荷品",
      "割引"
    ],
    "answer": 2,
    "explanation": "shipment = 出荷・出荷品。物流や配送に関する場面で使う。"
  },
  {
    "id": "g9",
    "difficulty": 2,
    "type": "grammar",
    "sentence": "We have worked here ____ 2020.",
    "options": [
      "for",
      "during",
      "until",
      "since"
    ],
    "answer": 3,
    "explanation": "2020年という起点には since。for は for six years のような期間に使う。"
  },
  {
    "id": "w10",
    "difficulty": 2,
    "type": "word",
    "word": "efficient",
    "sentence": "This is a more efficient process.",
    "options": [
      "効率的な",
      "正確な",
      "十分な",
      "慎重な"
    ],
    "answer": 0,
    "explanation": "efficient = 効率的な。時間や労力を無駄にしないこと。"
  },
  {
    "id": "g10",
    "difficulty": 2,
    "type": "grammar",
    "sentence": "The manager spoke ____ during the meeting.",
    "options": [
      "clear",
      "clearly",
      "clearness",
      "clearest"
    ],
    "answer": 1,
    "explanation": "動詞 spoke を修飾するのは副詞 clearly（明確に）。"
  },
  {
    "id": "w11",
    "difficulty": 2,
    "type": "word",
    "word": "refund",
    "sentence": "You can request a full refund.",
    "options": [
      "保証",
      "返金",
      "交換",
      "見積もり"
    ],
    "answer": 1,
    "explanation": "refund = 返金。a full refund は「全額返金」。"
  },
  {
    "id": "g11",
    "difficulty": 2,
    "type": "grammar",
    "sentence": "Customers are asked ____ their receipts.",
    "options": [
      "keep",
      "keeping",
      "to keep",
      "kept"
    ],
    "answer": 2,
    "explanation": "be asked to + 動詞の原形 = ～するよう求められる。to keep が正解。"
  },
  {
    "id": "w12",
    "difficulty": 2,
    "type": "word",
    "word": "requirement",
    "sentence": "Experience is a requirement for this job.",
    "options": [
      "報酬",
      "約束",
      "予定",
      "必要条件"
    ],
    "answer": 3,
    "explanation": "requirement = 必要条件・要件。require（必要とする）の名詞形。"
  },
  {
    "id": "g12",
    "difficulty": 2,
    "type": "grammar",
    "sentence": "Please wait here ____ the manager arrives.",
    "options": [
      "until",
      "during",
      "for",
      "of"
    ],
    "answer": 0,
    "explanation": "until + 主語 + 動詞 = ～するまで。ここでは「マネージャーが到着するまで」。"
  },
  {
    "id": "w13",
    "difficulty": 3,
    "type": "word",
    "word": "contingency",
    "sentence": "We need a contingency plan.",
    "options": [
      "緊急事態",
      "出席者",
      "売上高",
      "福利厚生"
    ],
    "answer": 0,
    "explanation": "contingency = 不測の事態。contingency plan は緊急時対応計画。"
  },
  {
    "id": "w14",
    "difficulty": 3,
    "type": "word",
    "word": "remuneration",
    "sentence": "The position offers competitive remuneration.",
    "options": [
      "退職",
      "報酬",
      "合併",
      "査定"
    ],
    "answer": 1,
    "explanation": "remuneration = 労働への報酬。給与や手当を含む表現。"
  },
  {
    "id": "w15",
    "difficulty": 3,
    "type": "word",
    "word": "procurement",
    "sentence": "She works in the procurement department.",
    "options": [
      "広報",
      "会計",
      "調達",
      "研修"
    ],
    "answer": 2,
    "explanation": "procurement = 物品・サービスの調達。"
  },
  {
    "id": "w16",
    "difficulty": 3,
    "type": "word",
    "word": "discrepancy",
    "sentence": "There is a discrepancy between the two reports.",
    "options": [
      "承認",
      "契約更新",
      "納期",
      "不一致"
    ],
    "answer": 3,
    "explanation": "discrepancy = 数値や情報の不一致・食い違い。"
  }
];
for (const upstream of upstreamQuestions) {
  const existing=questions.find(q=>q.id===upstream.id || (upstream.word && q.word===upstream.word));
  if(existing) {existing.difficulty=upstream.difficulty;if(upstream.word && !/^w[0-9]+$/.test(existing.id)) {existing.id=upstream.id;existing.sentence=upstream.sentence;}}
  else questions.push(upstream);
}
const advancedWords=new Set('accommodate subsidiary prospective reimburse expenditure consecutive facilitate comprehensive feasible procurement tentative expedite allocate discrepancy pertinent lucrative obsolete adverse liaison contingency remittance inaugurate unanimous remuneration'.split(' '));
const beginnerWords=new Set('appointment colleague itinerary agenda commute warranty venue estimate overdue enroll lease notify reliable affordable brochure extension freight jointly mutual'.split(' '));
for(const question of questions) {
  if(!question.difficulty)question.difficulty=question.type==='word'?(advancedWords.has(question.word)?3:beginnerWords.has(question.word)?1:2):(/Had I known|will have|Neither of|The number of|A number of|sooner|Not only/.test(question.sentence)?3:2);
}
