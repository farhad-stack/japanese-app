// KikuJP — Minna no Nihongo N5 Grammar Data (Part 2: Lessons 14–25)
window.KIKU_GRAMMAR_DATA = window.KIKU_GRAMMAR_DATA || {};

Object.assign(window.KIKU_GRAMMAR_DATA, {
  14: {
    title: "Lesson 14 — て-Form Requests & Ongoing Actions (〜てください / 〜ています)",
    points: [
      {
        pattern: "Verb (て-form) + ください (Please Do...)",
        explanation: "Use the て-form + ください to make a polite request or give gentle instructions.",
        examples: [
          { jp: "ちょっと まって ください。", romaji: "Chotto matte kudasai.", en: "Please wait a moment." },
          { jp: "ここに なまえを かいて ください。", romaji: "Koko ni namae o kaite kudasai.", en: "Please write your name here." },
          { jp: "ゆっくり はなして ください。", romaji: "Yukkuri hanashite kudasai.", en: "Please speak slowly." }
        ]
      },
      {
        pattern: "Verb (て-form) + います (Action in Progress)",
        explanation: "Indicates an action currently happening right now (equivalent to '-ing').",
        examples: [
          { jp: "ミラーさんは いま でんわを かけて います。", romaji: "Miraa-san wa ima denwa o kakete imasu.", en: "Mr. Miller is making a phone call right now." },
          { jp: "あめが ふって います。", romaji: "Ame ga futte imasu.", en: "It is raining." }
        ]
      },
      {
        pattern: "Verb (ます-stem) + ましょうか (Shall I...?)",
        explanation: "Used when offering your help to someone.",
        examples: [
          { jp: "にもつを もちましょうか。", romaji: "Nimotsu o mochimashou ka.", en: "Shall I carry your luggage?" },
          { jp: "えきまで むかえに いきましょうか。", romaji: "Eki made mukae ni ikimashou ka.", en: "Shall I go to the station to pick you up?" }
        ]
      }
    ],
    drills: [
      {
        prompt: "すみませんが、しおを ___ ください。(Excuse me, please pass the salt.)",
        options: ["とって", "とります", "とった", "とらない"],
        answer: "とって",
        hint: "て-form of とります (Group 1)."
      },
      {
        prompt: "いま なにを ___ いますか。(What are you doing now?)",
        options: ["して", "します", "した", "しろ"],
        answer: "して",
        hint: "て-form of します."
      },
      {
        prompt: "かさ、かしましょうか。— ええ、___ 。(Yes, please do.)",
        options: ["おねがいします", "いいえ、けっこうです", "すみません", "どうぞ"],
        answer: "おねがいします",
        hint: "Polite way to accept an offer of help."
      }
    ]
  },

  15: {
    title: "Lesson 15 — Permission, Prohibition & States (〜てもいいです / 〜てはいけません)",
    points: [
      {
        pattern: "Verb (て-form) + も いいです (May / Allowed to...)",
        explanation: "Used to grant or ask for permission.",
        examples: [
          { jp: "しゃしんを とっても いいですか。", romaji: "Shashin o tottemo ii desu ka.", en: "May I take a photo?" },
          { jp: "ええ、とっても いいですよ。", romaji: "Ee, tottemo ii desu yo.", en: "Yes, you may take photos." }
        ]
      },
      {
        pattern: "Verb (て-form) + は いけません (Must Not / Prohibited)",
        explanation: "Expresses rules, prohibitions, or things that must not be done.",
        examples: [
          { jp: "ここで たばこを すっては いけません。", romaji: "Koko de tabako o sutte wa ikemasen.", en: "You must not smoke here." },
          { jp: "びじゅつかんの なかで しゃしんを とっては いけません。", romaji: "Bijutsukan no naka de shashin o totte wa ikemasen.", en: "You must not take photos inside the museum." }
        ]
      },
      {
        pattern: "Verb (て-form) + います (Resulting State / Occupation / Residence)",
        explanation: "Also describes a continuing state such as being married, knowing someone, living somewhere, or holding a job.",
        examples: [
          { jp: "わたしは けっこんして います。", romaji: "Watashi wa kekkon shite imasu.", en: "I am married." },
          { jp: "おおさかに すんで います。", romaji: "Oosaka ni sunde imasu.", en: "I live in Osaka." }
        ]
      }
    ],
    drills: [
      {
        prompt: "ここに すわっても ___ か。(May I sit here?)",
        options: ["いいです", "いけません", "あります", "います"],
        answer: "いいです",
        hint: "Asking for permission: 〜てもいいですか."
      },
      {
        prompt: "このへやに はいっては ___ 。(You must not enter this room.)",
        options: ["いけません", "いいです", "ください", "います"],
        answer: "いけません",
        hint: "Expresses prohibition."
      },
      {
        prompt: "ミラーさんは IMCで ___ います。(Mr. Miller works at IMC.)",
        options: ["はたらいて", "はたらきます", "はたらいた", "はたらく"],
        answer: "はたらいて",
        hint: "て-form of はたらきます."
      }
    ]
  },

  16: {
    title: "Lesson 16 — Joining Actions & Descriptions (〜て、〜 / 〜てから)",
    points: [
      {
        pattern: "V1 (て-form)、V2 (て-form)、V3 (Sequential Actions)",
        explanation: "Links multiple actions in chronological order. The tense of the whole sentence is determined by the final verb.",
        examples: [
          { jp: "あさ おきて、ジョギングを して、シャワーを あびます。", romaji: "Asa okite, jogingu o shite, shawaa o abimasu.", en: "In the morning I wake up, go jogging, and take a shower." },
          { jp: "きのう としょかんへ いって、ほんを かりました。", romaji: "Kinou toshokan e itte, hon o karimashita.", en: "Yesterday I went to the library and borrowed a book." }
        ]
      },
      {
        pattern: "V1 (て-form) + から、V2 (After Doing V1, Do V2)",
        explanation: "Emphasizes that V2 happens only after V1 is completely finished.",
        examples: [
          { jp: "しごとが おわってから、のみに いきます。", romaji: "Shigoto ga owatte kara, nomi ni ikimasu.", en: "After work finishes, I'll go for a drink." },
          { jp: "てを あらってから、ごはんを たべます。", romaji: "Te o aratte kara, gohan o tabemasu.", en: "After washing my hands, I eat a meal." }
        ]
      },
      {
        pattern: "Connecting Adjectives & Nouns (〜くて / 〜で)",
        explanation: "い-adjectives drop い and add くて; な-adjectives and Nouns add で to connect two descriptions.",
        examples: [
          { jp: "このパソコンは かるくて、べんりです。", romaji: "Kono pasokon wa karukute, benri desu.", en: "This laptop is light and convenient." },
          { jp: "ミラーさんは わかくて、げんきです。", romaji: "Miraa-san wa wakakute, genki desu.", en: "Mr. Miller is young and energetic." }
        ]
      }
    ],
    drills: [
      {
        prompt: "ごはんを ___ から、くすりを のみます。(After eating a meal, I take medicine.)",
        options: ["たべて", "たべます", "たべた", "たべる"],
        answer: "たべて",
        hint: "て-form before から."
      },
      {
        prompt: "ならは ___ 、きれいな まちです。(Nara is a quiet and pretty town.)",
        options: ["しずかで", "しずかくて", "しずかに", "しずかな"],
        answer: "しずかで",
        hint: "な-adjective connective form takes で."
      },
      {
        prompt: "このカメラは ___ 、いいです。(This camera is small and good.)",
        options: ["ちいさくて", "ちいさいで", "ちいさな", "ちいさい"],
        answer: "ちいさくて",
        hint: "い-adjective connective form replaces い with くて."
      }
    ]
  },

  17: {
    title: "Lesson 17 — ない-Form & Obligations (〜ないでください / 〜なければなりません)",
    points: [
      {
        pattern: "Verb (ない-form) + で ください (Please Don't...)",
        explanation: "Use the negative plain form (ない-form) + でください to ask someone not to do something.",
        examples: [
          { jp: "ここで しゃしんを とらないで ください。", romaji: "Koko de shashin o toranaide kudasai.", en: "Please do not take photos here." },
          { jp: "しんぱいしないで ください。", romaji: "Shinpai shinaide kudasai.", en: "Please don't worry." }
        ]
      },
      {
        pattern: "Verb (ない-form, drop い) + ければ なりません (Must / Have to...)",
        explanation: "Expresses obligation or duty regardless of personal desire.",
        examples: [
          { jp: "くすりを のまなければ なりません。", romaji: "Kusuri o nomanakereba narimasen.", en: "I have to take medicine." },
          { jp: "あした ろくじに おきなければ なりません。", romaji: "Ashita roku-ji ni okinakereba narimasen.", en: "I must wake up at 6 o'clock tomorrow." }
        ]
      },
      {
        pattern: "Verb (ない-form, drop い) + くても いいです (Don't Have to...)",
        explanation: "Indicates that an action is unnecessary.",
        examples: [
          { jp: "あしたは こなくても いいです。", romaji: "Ashita wa konakutemo ii desu.", en: "You don't have to come tomorrow." },
          { jp: "くつを ぬがなくても いいです。", romaji: "Kutsu o nuganakutemo ii desu.", en: "You don't need to take off your shoes." }
        ]
      }
    ],
    drills: [
      {
        prompt: "パスポートを ___ で ください。(Please don't forget your passport.)",
        options: ["わすれない", "わすれます", "わすれて", "わすれた"],
        answer: "わすれない",
        hint: "ない-form of わすれます."
      },
      {
        prompt: "まいにち にほんごを べんきょう ___ なりません。(I must study Japanese every day.)",
        options: ["しなければ", "しないで", "しなくても", "しては"],
        answer: "しなければ",
        hint: "Obligation pattern: 〜なければなりません."
      },
      {
        prompt: "にちようびですから、はやく ___ いいです。(Because it's Sunday, I don't have to wake up early.)",
        options: ["おきなくても", "おきなければ", "おきないで", "おきては"],
        answer: "おきなくても",
        hint: "Means 'don't have to'."
      }
    ]
  },

  18: {
    title: "Lesson 18 — Dictionary Form, Abilities & Hobbies (〜ことが できます / しゅみ)",
    points: [
      {
        pattern: "Noun / Verb (Dictionary Form) + ことが できます (Can / Able to)",
        explanation: "Expresses ability or possibility. Notice that dictionary-form verbs are nominalized with こと.",
        examples: [
          { jp: "ミラーさんは かんじを よむことが できます。", romaji: "Miraa-san wa kanji o yomu koto ga dekimasu.", en: "Mr. Miller can read kanji." },
          { jp: "カードで はらうことが できますか。", romaji: "Kaado de harau koto ga dekimasu ka.", en: "Can I pay by card?" }
        ]
      },
      {
        pattern: "わたしの しゅみは Noun / Verb (Dictionary Form) + ことです",
        explanation: "Used to state your hobby or pastime.",
        examples: [
          { jp: "わたしの しゅみは おんがくを きくことです。", romaji: "Watashi no shumi wa ongaku o kiku koto desu.", en: "My hobby is listening to music." },
          { jp: "しゅみは りょこうです。", romaji: "Shumi wa ryokou desu.", en: "My hobby is traveling." }
        ]
      },
      {
        pattern: "Verb (Dictionary Form) / Noun の + まえに (Before Doing...)",
        explanation: "Always uses the dictionary form even when the main clause is in the past tense.",
        examples: [
          { jp: "ねる まえに、ほんを よみます。", romaji: "Neru mae ni, hon o yomimasu.", en: "Before going to bed, I read a book." },
          { jp: "しょくじの まえに、てを あらいます。", romaji: "Shokuji no mae ni, te o araimasu.", en: "Before a meal, I wash my hands." }
        ]
      }
    ],
    drills: [
      {
        prompt: "わたしは ピアノを ___ ことが できます。(I can play the piano.)",
        options: ["ひく", "ひきます", "ひいて", "ひいた"],
        answer: "ひく",
        hint: "Dictionary form before ことができます."
      },
      {
        prompt: "にほんへ ___ まえに、にほんごを べんきょうしました。(Before coming to Japan, I studied Japanese.)",
        options: ["くる", "きた", "きて", "きます"],
        answer: "くる",
        hint: "Always dictionary form before まえに."
      },
      {
        prompt: "わたしの しゅみは しゃしんを ___ ことです。(My hobby is taking photos.)",
        options: ["とる", "とって", "とります", "とった"],
        answer: "とる",
        hint: "Dictionary form of とります."
      }
    ]
  },

  19: {
    title: "Lesson 19 — Past Experiences & Listing Actions (〜たことが あります / 〜たり〜たり)",
    points: [
      {
        pattern: "Verb (た-form) + ことが あります (Have Experienced...)",
        explanation: "Used to talk about past experiences. ありません means 'have never...'.",
        examples: [
          { jp: "ふじさんに のぼったことが あります。", romaji: "Fujisan ni nobotta koto ga arimasu.", en: "I have climbed Mt. Fuji." },
          { jp: "すしを たべたことが ありません。", romaji: "Sushi o tabeta koto ga arimasen.", en: "I have never eaten sushi." }
        ]
      },
      {
        pattern: "V1 (た-form) + り、V2 (た-form) + り します (Do Things Like V1 and V2)",
        explanation: "Gives representative examples of actions without implying an exact order or complete list.",
        examples: [
          { jp: "にちようびは テニスを したり、えいがを みたり します。", romaji: "Nichiyoubi wa tenisu o shitari, eiga o mitari shimasu.", en: "On Sundays I do things like play tennis and watch movies." }
        ]
      },
      {
        pattern: "い-Adj (〜く) / な-Adj (〜に) / Noun (〜に) + なります (Become)",
        explanation: "Describes a change in state or condition.",
        examples: [
          { jp: "さむく なりましたね。", romaji: "Samuku narimashita ne.", en: "It has gotten cold, hasn't it?" },
          { jp: "げんきに なりました。", romaji: "Genki ni narimashita.", en: "I got well / recovered." }
        ]
      }
    ],
    drills: [
      {
        prompt: "ほっかいどうへ ___ ことが あります。(I have been to Hokkaido.)",
        options: ["いった", "いく", "いって", "いきます"],
        answer: "いった",
        hint: "た-form of いきます."
      },
      {
        prompt: "はるに なると、あたたかく ___ 。(When spring comes, it becomes warm.)",
        options: ["なります", "します", "あります", "います"],
        answer: "なります",
        hint: "Verb meaning 'to become'."
      },
      {
        prompt: "やすみの ひは ほんを ___ 、おんがくを きいたり します。(On days off I read books, listen to music, etc.)",
        options: ["よんだり", "よんで", "よむ", "よみます"],
        answer: "よんだり",
        hint: "た-form + り."
      }
    ]
  },

  20: {
    title: "Lesson 20 — Polite Style vs. Plain Style (ふつうけい)",
    points: [
      {
        pattern: "Plain Form Verbs (Dictionary / ない / た / なかった)",
        explanation: "Used with close friends, family, and inside grammatical clauses (like 〜と思います or 〜と言いました).",
        examples: [
          { jp: "あした とうきょうへ いく？ — うん、いく。", romaji: "Ashita Toukyou e iku? — Un, iku.", en: "Going to Tokyo tomorrow? — Yeah, I'm going." },
          { jp: "きのう テレビを みた？ — ううん、みなかった。", romaji: "Kinou terebi o mita? — Uun, minakatta.", en: "Did you watch TV yesterday? — No, I didn't." }
        ]
      },
      {
        pattern: "Plain Adjectives & Nouns (Drop です / Use だ in Statements)",
        explanation: "In casual conversation, drop です after い-adjectives. For な-adjectives and nouns, drop です in questions and use だ (or nothing) in statements.",
        examples: [
          { jp: "このラーメン、おいしいね！", romaji: "Kono raamen, oishii ne!", en: "This ramen is delicious, isn't it!" },
          { jp: "きょうは ひま？ — うん、ひまだよ。", romaji: "Kyou wa hima? — Un, hima da yo.", en: "Are you free today? — Yeah, I'm free." }
        ]
      }
    ],
    drills: [
      {
        prompt: "Casual: あした かいしゃへ ___ ？(Are you going to the company tomorrow?)",
        options: ["いく", "いきます", "いくだ", "いき"],
        answer: "いく",
        hint: "Plain dictionary form of いきます."
      },
      {
        prompt: "Casual past negative: きのう べんきょう ___ 。(Yesterday I didn't study.)",
        options: ["しなかった", "しませんでした", "しない", "した"],
        answer: "しなかった",
        hint: "Plain past negative of します."
      },
      {
        prompt: "Casual question with noun: きょうは あめ ___ ？(Is it rainy today?)",
        options: ["（nothing）", "だ", "です", "な"],
        answer: "（nothing）",
        hint: "In plain questions, drop だ after nouns and な-adjectives."
      }
    ]
  },

  21: {
    title: "Lesson 21 — Opinions, Quotes & Tags (〜と おもいます / 〜と いいます / 〜でしょう)",
    points: [
      {
        pattern: "Plain Form + と おもいます (I Think That...)",
        explanation: "Expresses your opinion or guess. Nouns and な-adjectives require だ before と.",
        examples: [
          { jp: "あしたは あめが ふると おもいます。", romaji: "Ashita wa ame ga furu to omoimasu.", en: "I think it will rain tomorrow." },
          { jp: "ミラーさんは もう かえったと おもいます。", romaji: "Miraa-san wa mou kaetta to omoimasu.", en: "I think Mr. Miller already went home." }
        ]
      },
      {
        pattern: "Quote / Plain Form + と いいました (Said That...)",
        explanation: "Used for both direct quotes (「...」と言いました) and indirect reports.",
        examples: [
          { jp: "せんせいは 「あした テストが あります」と いいました。", romaji: "Sensei wa 'Ashita tesuto ga arimasu' to iimashita.", en: "The teacher said, 'There is a test tomorrow.'" },
          { jp: "やまださんは らいしゅう おおさかへ いくと いいました。", romaji: "Yamada-san wa raishuu Oosaka e iku to iimashita.", en: "Mr. Yamada said he is going to Osaka next week." }
        ]
      },
      {
        pattern: "Plain Form + でしょう？ (Right? / Isn't it?)",
        explanation: "Used with rising intonation to confirm something the listener probably agrees with.",
        examples: [
          { jp: "あした パーティーに いくでしょう？", romaji: "Ashita paatii ni iku deshou?", en: "You're going to the party tomorrow, right?" }
        ]
      }
    ],
    drills: [
      {
        prompt: "にほんごは おもしろい ___ おもいます。(I think Japanese is interesting.)",
        options: ["と", "を", "に", "が"],
        answer: "と",
        hint: "Quotation/thought particle before おもいます."
      },
      {
        prompt: "サントスさんは げんき ___ と おもいます。(I think Mr. Santos is doing well.)",
        options: ["だ", "です", "な", "の"],
        answer: "だ",
        hint: "Plain form of な-adjective requires だ before と."
      },
      {
        prompt: "ほっかいどうは さむい ___ ？(Hokkaido is cold, isn't it?)",
        options: ["でしょう", "ます", "だ", "か"],
        answer: "でしょう",
        hint: "Tag question seeking agreement."
      }
    ]
  },

  22: {
    title: "Lesson 22 — Noun Modification with Clauses (Plain Clause + Noun)",
    points: [
      {
        pattern: "Plain Form Clause + Noun (Modifying a Noun with a Sentence)",
        explanation: "In Japanese, descriptive clauses come BEFORE the noun they modify, using plain forms (no は inside the modifying clause—use が instead).",
        examples: [
          { jp: "これは わたしが とった しゃしんです。", romaji: "Kore wa watashi ga totta shashin desu.", en: "This is a photo that I took." },
          { jp: "あそこで ほんを よんでいる ひとは ミラーさんです。", romaji: "Asoko de hon o yonde iru hito wa Miraa-san desu.", en: "The person reading a book over there is Mr. Miller." },
          { jp: "あした いく ところは きょうとです。", romaji: "Ashita iku tokoro wa Kyouto desu.", en: "The place I am going tomorrow is Kyoto." }
        ]
      }
    ],
    drills: [
      {
        prompt: "これは きのう ___ ほんです。(This is the book I bought yesterday.)",
        options: ["かった", "かいます", "かって", "かうだ"],
        answer: "かった",
        hint: "Plain past form modifying ほん."
      },
      {
        prompt: "わたし ___ つくった りょうりを たべて ください。(Please eat the food I made.)",
        options: ["が", "は", "を", "へ"],
        answer: "が",
        hint: "Subject inside a noun-modifying clause takes が, not は."
      },
      {
        prompt: "めがねを ___ いる ひとは だれですか。(Who is the person wearing glasses?)",
        options: ["かけて", "かけます", "かけた", "かける"],
        answer: "かけて",
        hint: "て-form before いる."
      }
    ]
  },

  23: {
    title: "Lesson 23 — When & Conditional Results (〜とき / 〜と)",
    points: [
      {
        pattern: "Clause (Plain) / Adj / Noun の + とき (When...)",
        explanation: "Connects a time condition ('when...') to the main action. Note: Dictionary form before とき means 'before/at the time of', while た-form means 'after'.",
        examples: [
          { jp: "としょかんへ いく とき、カードを もって いきます。", romaji: "Toshokan e iku toki, kaado o motte ikimasu.", en: "When I go to the library, I take my card." },
          { jp: "ひまな とき、テレビを みます。", romaji: "Hima na toki, terebi o mimasu.", en: "When I am free, I watch TV." },
          { jp: "こどもの とき、よく かわで およぎました。", romaji: "Kodomo no toki, yoku kawa de oyogimashita.", en: "When I was a child, I often swam in the river." }
        ]
      },
      {
        pattern: "Verb (Dictionary Form) + と (Whenever / If... Inevitably)",
        explanation: "Used for natural results, directions, and machine operations.",
        examples: [
          { jp: "このボタンを おすと、おつりが でます。", romaji: "Kono botan o osu to, otsuri ga demasu.", en: "When you press this button, change comes out." },
          { jp: "みぎへ まがると、えきが あります。", romaji: "Migi e magaru to, eki ga arimasu.", en: "If you turn right, there is the station." }
        ]
      }
    ],
    drills: [
      {
        prompt: "がくせい ___ とき、よく りょこうしました。(When I was a student, I traveled often.)",
        options: ["の", "な", "だ", "に"],
        answer: "の",
        hint: "Nouns take の before とき."
      },
      {
        prompt: "ねむい ___ 、コーヒーを のみます。(When I am sleepy, I drink coffee.)",
        options: ["とき", "から", "まで", "より"],
        answer: "とき",
        hint: "Means 'when'."
      },
      {
        prompt: "まっすぐ ___ と、左に ぎんこうが あります。(If you go straight, there is a bank on the left.)",
        options: ["いく", "いって", "いった", "いきます"],
        answer: "いく",
        hint: "Dictionary form before と."
      }
    ]
  },

  24: {
    title: "Lesson 24 — Giving & Receiving Favors (くれます / 〜てあげます / 〜てもらいます / 〜てくれます)",
    points: [
      {
        pattern: "Person は わたしに Noun を くれます (Someone Gives to Me / My Family)",
        explanation: "Unlike あげます, くれます is used when someone gives something to YOU (or your in-group).",
        examples: [
          { jp: "さとうさんは わたしに クリスマスカードを くれました。", romaji: "Satou-san wa watashi ni kurisumasu-kaado o kuremashita.", en: "Ms. Sato gave me a Christmas card." }
        ]
      },
      {
        pattern: "Verb (て-form) + あげます / もらいます / くれます (Doing a Favor)",
        explanation: "てあげます = do a favor for someone; てもらいます = have someone do a favor; てくれます = someone kindly does a favor for me.",
        examples: [
          { jp: "わたしは おばあさんに にもつを もって あげました。", romaji: "Watashi wa obaasan ni nimotsu o motte agemashita.", en: "I carried the luggage for the elderly woman." },
          { jp: "やまださんに かんじを おしえて もらいました。", romaji: "Yamada-san ni kanji o oshiete moraimashita.", en: "I had Ms. Yamada teach me kanji." },
          { jp: "ミラーさんが くるまで おくって くれました。", romaji: "Miraa-san ga kuruma de okutte kuremashita.", en: "Mr. Miller kindly drove me (saw me off by car)." }
        ]
      }
    ],
    drills: [
      {
        prompt: "ともだちが わたしに ほんを ___ 。(My friend gave me a book.)",
        options: ["くれました", "あげました", "もらいました", "しました"],
        answer: "くれました",
        hint: "Used when someone gives something to you."
      },
      {
        prompt: "せんせいに レポートを なおして ___ 。(I had the teacher correct my report.)",
        options: ["もらいました", "くれました", "あげました", "いました"],
        answer: "もらいました",
        hint: "Giver is marked with に when using 〜てもらいます."
      },
      {
        prompt: "ははが わたしに セーターを おくって ___ 。(My mother sent me a sweater.)",
        options: ["くれました", "あげました", "もらいました", "いきました"],
        answer: "くれました",
        hint: "Subject (ははが) did a favor for the speaker."
      }
    ]
  },

  25: {
    title: "Lesson 25 — Conditionals: If & Even If (〜たら / 〜ても)",
    points: [
      {
        pattern: "Verb (た-form) / い-Adj (〜かった) / な-Adj・Noun (〜だった) + ら (If / When)",
        explanation: "Expresses a hypothetical condition ('if...') or an action that will happen once a future event occurs ('when...').",
        examples: [
          { jp: "おかねが あったら、りょこうします。", romaji: "Okane ga attara, ryokou shimasu.", en: "If I have money, I will travel." },
          { jp: "えきに ついたら、でんわを ください。", romaji: "Eki ni tsuitara, denwa o kudasai.", en: "When you arrive at the station, please call me." },
          { jp: "やすかったら、かいます。", romaji: "Yasukattara, kaimasu.", en: "If it is cheap, I will buy it." }
        ]
      },
      {
        pattern: "Verb (て-form) / い-Adj (〜くて) / な-Adj・Noun (〜で) + も (Even If)",
        explanation: "Used when an expected result does not happen despite the condition.",
        examples: [
          { jp: "あめが ふっても、いきます。", romaji: "Ame ga futtemo, ikimasu.", en: "Even if it rains, I will go." },
          { jp: "たかくても、かいたいです。", romaji: "Takakutemo, kaitai desu.", en: "Even if it is expensive, I want to buy it." }
        ]
      }
    ],
    drills: [
      {
        prompt: "じかんが ___ 、えいがを みに いきます。(If I have time, I will go watch a movie.)",
        options: ["あったら", "あっても", "あると", "あって"],
        answer: "あったら",
        hint: "Conditional 'if': た-form + ら."
      },
      {
        prompt: "にちようび ___ 、はたらかなければ なりません。(Even if it is Sunday, I have to work.)",
        options: ["でも", "だったら", "なら", "と"],
        answer: "でも",
        hint: "Noun + でも means 'even if'."
      },
      {
        prompt: "にほんへ ___ 、なにを したいですか。(When/If you go to Japan, what do you want to do?)",
        options: ["いったら", "いっても", "いって", "いく"],
        answer: "いったら",
        hint: "た-form いった + ら."
      }
    ]
  }
});
