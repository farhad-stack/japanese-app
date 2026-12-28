// KikuJP — Minna no Nihongo N5 Grammar Data (Part 1: Lessons 1–13)
window.KIKU_GRAMMAR_DATA = window.KIKU_GRAMMAR_DATA || {};

Object.assign(window.KIKU_GRAMMAR_DATA, {
  1: {
    title: "Lesson 1 — Introductions & Identity (です / は / も / の)",
    points: [
      {
        pattern: "N1 は N2 です (N1 is N2)",
        explanation: "Use は (pronounced 'wa') to mark the topic of the sentence, and です at the end to make it polite.",
        examples: [
          { jp: "わたしは マイク・ミラーです。", romaji: "Watashi wa Maiku Miraa desu.", en: "I am Mike Miller." },
          { jp: "サントスさんは エンジニアです。", romaji: "Santosu-san wa enjinia desu.", en: "Mr. Santos is an engineer." },
          { jp: "わたしは がくせいです。", romaji: "Watashi wa gakusei desu.", en: "I am a student." }
        ]
      },
      {
        pattern: "N1 は N2 じゃありません (N1 is not N2)",
        explanation: "The polite negative form of です is じゃありません (or ではありません in formal writing).",
        examples: [
          { jp: "サントスさんは がくせいじゃありません。", romaji: "Santosu-san wa gakusei ja arimasen.", en: "Mr. Santos is not a student." },
          { jp: "わたしは せんせいじゃありません。", romaji: "Watashi wa sensei ja arimasen.", en: "I am not a teacher." }
        ]
      },
      {
        pattern: "N1 の N2 (Possession / Affiliation) & N も (Also / Too)",
        explanation: "の connects two nouns (N1 modifies or owns N2). も replaces は when the same statement applies to another topic.",
        examples: [
          { jp: "ミラーさんは IMCの しゃいんです。", romaji: "Miraa-san wa IMC no shain desu.", en: "Mr. Miller is an IMC employee." },
          { jp: "ミラーさんは かいしゃいんです。グプタさんも かいしゃいんです。", romaji: "Miraa-san wa kaishain desu. Guputa-san mo kaishain desu.", en: "Mr. Miller is a company employee. Mr. Gupta is also a company employee." }
        ]
      }
    ],
    drills: [
      {
        prompt: "わたし ___ がくせいです。(I am a student.)",
        options: ["は", "の", "も", "か"],
        answer: "は",
        hint: "Topic marker pronounced 'wa'."
      },
      {
        prompt: "ミラーさんは IMC ___ しゃいんです。(Mr. Miller is an employee of IMC.)",
        options: ["は", "も", "の", "を"],
        answer: "の",
        hint: "Connects company name and employee."
      },
      {
        prompt: "A: わたしは がくせいです。 B: わたし ___ がくせいです。(I am also a student.)",
        options: ["は", "も", "の", "に"],
        answer: "も",
        hint: "Means 'also' or 'too'."
      }
    ]
  },

  2: {
    title: "Lesson 2 — Demonstratives (これ / それ / あれ & この / その / あの)",
    points: [
      {
        pattern: "これ / それ / あれ は N です (This / That is N)",
        explanation: "これ is near the speaker, それ is near the listener, and あれ is far from both.",
        examples: [
          { jp: "これは じしょです。", romaji: "Kore wa jisho desu.", en: "This is a dictionary." },
          { jp: "それは わたしのかさです。", romaji: "Sore wa watashi no kasa desu.", en: "That is my umbrella." },
          { jp: "あれは せんせいのくるまです。", romaji: "Are wa sensei no kuruma desu.", en: "That (over there) is the teacher's car." }
        ]
      },
      {
        pattern: "この / その / あの + Noun (This / That [Noun])",
        explanation: "Unlike これ/それ/あれ, この/その/あの must always be followed directly by a noun.",
        examples: [
          { jp: "このほんは わたしのです。", romaji: "Kono hon wa watashi no desu.", en: "This book is mine." },
          { jp: "あのかたは どなたですか。", romaji: "Ano kata wa donata desu ka.", en: "Who is that person over there?" }
        ]
      }
    ],
    drills: [
      {
        prompt: "___ は なんですか。(What is this?)",
        options: ["これ", "この", "どの", "だれ"],
        answer: "これ",
        hint: "Stands alone before は without a noun."
      },
      {
        prompt: "___ ほんは わたしのです。(This book is mine.)",
        options: ["これ", "それ", "この", "あれ"],
        answer: "この",
        hint: "Directly modifies the noun ほん (book)."
      },
      {
        prompt: "それは だれ ___ かばんですか。(Whose bag is that?)",
        options: ["は", "の", "も", "を"],
        answer: "の",
        hint: "Shows ownership between だれ (who) and かばん (bag)."
      }
    ]
  },

  3: {
    title: "Lesson 3 — Locations & Places (ここ / そこ / あそこ)",
    points: [
      {
        pattern: "ここ / そこ / あそこ は Place です",
        explanation: "ここ (here), そこ (there), あそこ (over there) refer to places. Polite forms are こちら / そちら / あちら.",
        examples: [
          { jp: "ここは しょくどうです。", romaji: "Koko wa shokudou desu.", en: "Here is the cafeteria." },
          { jp: "おてあらいは あそこです。", romaji: "Otearai wa asoko desu.", en: "The restroom is over there." },
          { jp: "エレベーターは そちらです。", romaji: "Erebeetaa wa sochira desu.", en: "The elevator is that way." }
        ]
      },
      {
        pattern: "N1 (Country/Company) の N2 (Product)",
        explanation: "Use の to show where a product was made or which brand made it.",
        examples: [
          { jp: "これは にほんの くるまです。", romaji: "Kore wa Nihon no kuruma desu.", en: "This is a Japanese car." },
          { jp: "そのとけいは どこの とけいですか。", romaji: "Sono tokei wa doko no tokei desu ka.", en: "Where was that watch made?" }
        ]
      }
    ],
    drills: [
      {
        prompt: "うけつけは ___ ですか。(Where is the reception desk?)",
        options: ["どこ", "どれ", "だれ", "なん"],
        answer: "どこ",
        hint: "Question word for place."
      },
      {
        prompt: "これは ドイツ ___ くるまです。(This is a German car.)",
        options: ["は", "の", "に", "で"],
        answer: "の",
        hint: "Links country of origin and product."
      },
      {
        prompt: "___ は きょうしつです。(Here is the classroom.)",
        options: ["ここ", "これ", "この", "どれ"],
        answer: "ここ",
        hint: "Means 'here' (place)."
      }
    ]
  },

  4: {
    title: "Lesson 4 — Time & Verb Tenses (〜ます / 〜ました / 〜に)",
    points: [
      {
        pattern: "いま 〜じ 〜ふんです (Current Time)",
        explanation: "Use じ (o'clock) and ふん/ぷん (minutes) with です to state the time.",
        examples: [
          { jp: "いま よじ ごふんです。", romaji: "Ima yo-ji go-fun desu.", en: "It is 4:05 now." },
          { jp: "とうきょうは いま ごご しちじです。", romaji: "Toukyou wa ima gogo shichi-ji desu.", en: "It is 7:00 PM in Tokyo now." }
        ]
      },
      {
        pattern: "Time に Verb (Action at a Specific Time)",
        explanation: "Put particle に after exact times (hours, days of the week, dates). Do NOT use に with きょう, あした, or まいにち.",
        examples: [
          { jp: "まいあさ ろくじに おきます。", romaji: "Maiasa roku-ji ni okimasu.", en: "I wake up at 6 o'clock every morning." },
          { jp: "きのう じゅういちじに ねました。", romaji: "Kinou juuichi-ji ni nemashita.", en: "I went to bed at 11 o'clock yesterday." }
        ]
      },
      {
        pattern: "N1 から N2 まで (From N1 to N2)",
        explanation: "から marks the starting time or place, and まで marks the ending time or place.",
        examples: [
          { jp: "くじから ごじまで はたらきます。", romaji: "Ku-ji kara go-ji made hatarakimasu.", en: "I work from 9:00 to 5:00." },
          { jp: "ひるやすみは じゅうにじから いちじまでです。", romaji: "Hiruyasumi wa juuni-ji kara ichi-ji made desu.", en: "Lunch break is from 12:00 to 1:00." }
        ]
      }
    ],
    drills: [
      {
        prompt: "まいにち しちじ ___ おきます。(I wake up at 7 o'clock every day.)",
        options: ["に", "を", "で", "へ"],
        answer: "に",
        hint: "Marks specific time of action."
      },
      {
        prompt: "ぎんこうは くじ ___ さんじまでです。(The bank is open from 9 to 3.)",
        options: ["から", "まで", "に", "と"],
        answer: "から",
        hint: "Means 'from'."
      },
      {
        prompt: "きのう べんきょう ___ 。(Yesterday I studied.)",
        options: ["しました", "します", "しません", "しましょう"],
        answer: "しました",
        hint: "Past affirmative polite form."
      }
    ]
  },

  5: {
    title: "Lesson 5 — Movement & Travel (いきます / きます / かえります)",
    points: [
      {
        pattern: "Place へ いきます / きます / かえります",
        explanation: "Particle へ (pronounced 'e') marks the destination of movement verbs (go, come, return).",
        examples: [
          { jp: "きょうとへ いきます。", romaji: "Kyouto e ikimasu.", en: "I am going to Kyoto." },
          { jp: "にほんへ きました。", romaji: "Nihon e kimashita.", en: "I came to Japan." },
          { jp: "うちへ かえります。", romaji: "Uchi e kaerimasu.", en: "I will go home." }
        ]
      },
      {
        pattern: "Vehicle で いきます (By Means of Transport)",
        explanation: "Use で after a vehicle or mode of transport. Exception: あるいて (on foot) takes NO particle.",
        examples: [
          { jp: "でんしゃで かいしゃへ いきます。", romaji: "Densha de kaisha e ikimasu.", en: "I go to the company by train." },
          { jp: "えきから あるいて かえりました。", romaji: "Eki kara aruite kaerimashita.", en: "I walked home from the station." }
        ]
      },
      {
        pattern: "Person と Verb (Doing Something Together With Someone)",
        explanation: "Use と after a person to mean 'with'. Use ひとりで for 'alone' (no と).",
        examples: [
          { jp: "ともだちと にほんへ きました。", romaji: "Tomodachi to Nihon e kimashita.", en: "I came to Japan with a friend." },
          { jp: "ひとりで とうきょうへ いきます。", romaji: "Hitori de Toukyou e ikimasu.", en: "I will go to Tokyo alone." }
        ]
      }
    ],
    drills: [
      {
        prompt: "あした おおさか ___ いきます。(Tomorrow I will go to Osaka.)",
        options: ["へ", "で", "を", "と"],
        answer: "へ",
        hint: "Destination marker pronounced 'e'."
      },
      {
        prompt: "ちかてつ ___ がっこうへ いきます。(I go to school by subway.)",
        options: ["で", "へ", "に", "を"],
        answer: "で",
        hint: "Marks means of transportation."
      },
      {
        prompt: "かぞく ___ にほんへ きました。(I came to Japan with my family.)",
        options: ["と", "で", "へ", "を"],
        answer: "と",
        hint: "Means 'together with'."
      }
    ]
  },

  6: {
    title: "Lesson 6 — Transitive Verbs & Places of Action (を / で / ませんか)",
    points: [
      {
        pattern: "Noun を Transitive Verb (Direct Object)",
        explanation: "Particle を (pronounced 'o') marks the direct object of an action verb.",
        examples: [
          { jp: "ジュースを のみます。", romaji: "Juusu o nomimasu.", en: "I drink juice." },
          { jp: "まいにち にほんごを べんきょうします。", romaji: "Mainichi Nihongo o benkyou shimasu.", en: "I study Japanese every day." }
        ]
      },
      {
        pattern: "Place で Verb (Location Where an Action Happens)",
        explanation: "Use で after a place to show where an activity takes place.",
        examples: [
          { jp: "えきで しんぶんを かいます。", romaji: "Eki de shinbun o kaimasu.", en: "I buy a newspaper at the station." },
          { jp: "レストランで ひるごはんを たべます。", romaji: "Resutoran de hirugohan o tabemasu.", en: "I eat lunch at a restaurant." }
        ]
      },
      {
        pattern: "Vませんか / Vましょう (Inviting & Suggesting)",
        explanation: "Vませんか politely invites someone ('Won't you...?'). Vましょう means 'Let's...'.",
        examples: [
          { jp: "いっしょに おちゃを のみませんか。", romaji: "Issho ni ocha o nomimasen ka.", en: "Won't you drink tea together?" },
          { jp: "ええ、のみましょう。", romaji: "Ee, nomimashou.", en: "Yes, let's drink!" }
        ]
      }
    ],
    drills: [
      {
        prompt: "まいあさ パン ___ たべます。(I eat bread every morning.)",
        options: ["を", "で", "に", "へ"],
        answer: "を",
        hint: "Direct object marker."
      },
      {
        prompt: "としょかん ___ ほんを よみます。(I read books at the library.)",
        options: ["で", "を", "へ", "と"],
        answer: "で",
        hint: "Location where an action happens."
      },
      {
        prompt: "いっしょに えいがを ___ 。(Won't you watch a movie together?)",
        options: ["みませんか", "みます", "みました", "みません"],
        answer: "みませんか",
        hint: "Polite invitation form."
      }
    ]
  },

  7: {
    title: "Lesson 7 — Tools, Giving & Receiving (で / あげます / もらいます)",
    points: [
      {
        pattern: "Tool / Language で Verb (By Means of / In Language)",
        explanation: "Use で to indicate the tool, method, or language used to do something.",
        examples: [
          { jp: "はしで ごはんを たべます。", romaji: "Hashi de gohan o tabemasu.", en: "I eat rice with chopsticks." },
          { jp: "にほんごで レポートを かきます。", romaji: "Nihongo de repooto o kakimasu.", en: "I write a report in Japanese." }
        ]
      },
      {
        pattern: "Person に あげます / もらいます (Give To / Receive From)",
        explanation: "に marks the recipient with あげます (give) and the giver with もらいます (receive).",
        examples: [
          { jp: "やまださんに はなを あげました。", romaji: "Yamada-san ni hana o agemashita.", en: "I gave flowers to Ms. Yamada." },
          { jp: "きむらさんに ほんを もらいました。", romaji: "Kimura-san ni hon o moraimashita.", en: "I received a book from Ms. Kimura." }
        ]
      }
    ],
    drills: [
      {
        prompt: "スプーン ___ カレーを たべます。(I eat curry with a spoon.)",
        options: ["で", "を", "に", "と"],
        answer: "で",
        hint: "Marks the tool used."
      },
      {
        prompt: "ともだち ___ プレゼントを あげました。(I gave a present to my friend.)",
        options: ["に", "を", "で", "から"],
        answer: "に",
        hint: "Marks the recipient of giving."
      },
      {
        prompt: "もう ひるごはんを たべましたか。— はい、___ たべました。(Yes, I already ate.)",
        options: ["もう", "まだ", "これから", "いつも"],
        answer: "もう",
        hint: "Means 'already'."
      }
    ]
  },

  8: {
    title: "Lesson 8 — い-Adjectives & な-Adjectives",
    points: [
      {
        pattern: "な-Adjective + な + Noun / い-Adjective + Noun",
        explanation: "な-adjectives keep な before a noun (e.g., しずかなまち), while い-adjectives connect directly (e.g., おおきいうち).",
        examples: [
          { jp: "ならは しずかな まちです。", romaji: "Nara wa shizuka na machi desu.", en: "Nara is a quiet town." },
          { jp: "ふじさんは たかい やまです。", romaji: "Fujisan wa takai yama desu.", en: "Mt. Fuji is a tall mountain." }
        ]
      },
      {
        pattern: "Adjective Negatives (〜じゃありません / 〜くないです)",
        explanation: "な-adjectives become 〜じゃありません. い-adjectives drop the final い and add 〜くないです (いい → よくないです).",
        examples: [
          { jp: "このじしょは よくないです。", romaji: "Kono jisho wa yokunai desu.", en: "This dictionary is not good." },
          { jp: "きのうは ひまじゃありませんでした。", romaji: "Kinou wa hima ja arimasendeshita.", en: "Yesterday I was not free." }
        ]
      }
    ],
    drills: [
      {
        prompt: "さくらは きれいな ___ です。(Cherry blossoms are pretty flowers.)",
        options: ["はな", "なはな", "いはな", "のはな"],
        answer: "はな",
        hint: "な is already placed before the noun."
      },
      {
        prompt: "このへやは あまり ___ 。(This room is not very big.)",
        options: ["おおきくないです", "おおきいじゃないです", "おおきなです", "おおきかったです"],
        answer: "おおきくないです",
        hint: "Negative form of the い-adjective おおきい."
      },
      {
        prompt: "とうきょうは どんな まちですか。— ___ まちです。(It's a lively city.)",
        options: ["にぎやかな", "にぎやか", "にぎやかい", "にぎやかの"],
        answer: "にぎやかな",
        hint: "な-adjective modifying a noun."
      }
    ]
  },

  9: {
    title: "Lesson 9 — Likes, Abilities & Reasons (が すきです / が わかります / から)",
    points: [
      {
        pattern: "Noun が すきです / きらいです / じょうずです / へたです",
        explanation: "Use particle が (not を) before adjectives of preference and skill.",
        examples: [
          { jp: "わたしは イタリアりょうりが すきです。", romaji: "Watashi wa Itaria-ryouri ga suki desu.", en: "I like Italian food." },
          { jp: "サントスさんは サッカーが じょうずです。", romaji: "Santosu-san wa sakkaa ga jouzu desu.", en: "Mr. Santos is good at soccer." }
        ]
      },
      {
        pattern: "Noun が わかります / あります (Understand / Have)",
        explanation: "Both わかります (understand) and あります (have) mark their object with particle が.",
        examples: [
          { jp: "わたしは ひらがなが わかります。", romaji: "Watashi wa hiragana ga wakarimasu.", en: "I understand hiragana." },
          { jp: "きょうは やくそくが あります。", romaji: "Kyou wa yakusoku ga arimasu.", en: "I have an appointment today." }
        ]
      },
      {
        pattern: "Reason から、Result (Because...)",
        explanation: "Place から after a clause to state the reason for the main statement.",
        examples: [
          { jp: "じかんが ありませんから、しんぶんを よみません。", romaji: "Jikan ga arimasen kara, shinbun o yomimasen.", en: "Because I don't have time, I don't read the newspaper." }
        ]
      }
    ],
    drills: [
      {
        prompt: "わたしは にほんの おんがく ___ すきです。(I like Japanese music.)",
        options: ["が", "を", "に", "で"],
        answer: "が",
        hint: "Used before すきです."
      },
      {
        prompt: "おかねが ありません ___ 、なにも かいません。(Because I have no money, I won't buy anything.)",
        options: ["から", "まで", "へ", "を"],
        answer: "から",
        hint: "Connects reason to result."
      },
      {
        prompt: "かんじが ___ わかります。(I understand kanji a little.)",
        options: ["すこし", "あまり", "ぜんぜん", "とても"],
        answer: "すこし",
        hint: "Used with affirmative verbs to mean 'a little'."
      }
    ]
  },

  10: {
    title: "Lesson 10 — Existence & Positions (います / あります)",
    points: [
      {
        pattern: "Living Thing が います / Non-Living Thing が あります",
        explanation: "Use います for people and animals; use あります for objects, plants, and places.",
        examples: [
          { jp: "あそこに おとこのひとが います。", romaji: "Asoko ni otoko no hito ga imasu.", en: "There is a man over there." },
          { jp: "つくえの うえに しゃしんが あります。", romaji: "Tsukue no ue ni shashin ga arimasu.", en: "There is a photo on the desk." }
        ]
      },
      {
        pattern: "Place に Noun が います / あります",
        explanation: "Particle に marks the exact location where something or someone exists.",
        examples: [
          { jp: "へやに ねこが います。", romaji: "Heya ni neko ga imasu.", en: "There is a cat in the room." },
          { jp: "ぎんこうは ゆうびんきょくの となりに あります。", romaji: "Ginkou wa yuubinkyoku no tonari ni arimasu.", en: "The bank is next to the post office." }
        ]
      }
    ],
    drills: [
      {
        prompt: "こうえんに いぬが ___ 。(There is a dog in the park.)",
        options: ["います", "あります", "します", "いきます"],
        answer: "います",
        hint: "Used for living animals and people."
      },
      {
        prompt: "かばんの なか ___ かぎが あります。(There is a key inside the bag.)",
        options: ["に", "で", "を", "へ"],
        answer: "に",
        hint: "Marks location of existence."
      },
      {
        prompt: "テーブルの したに ねこが ___ 。(There is a cat under the table.)",
        options: ["います", "あります", "です", "なります"],
        answer: "います",
        hint: "Cats are living beings."
      }
    ]
  },

  11: {
    title: "Lesson 11 — Counters & Duration (ひとつ / 〜にん / 〜じかん)",
    points: [
      {
        pattern: "Counting Objects & People (ひとつ, ふたつ... / ひとり, ふたり...)",
        explanation: "Place counters directly before the verb without adding a particle after the counter.",
        examples: [
          { jp: "りんごを よっつ かいました。", romaji: "Ringo o yottsu kaimashita.", en: "I bought four apples." },
          { jp: "かぞくは よにんです。", romaji: "Kazoku wa yo-nin desu.", en: "There are four people in my family." }
        ]
      },
      {
        pattern: "Duration + Verb & Frequency (〜に 〜かい)",
        explanation: "Duration words (いちじかん, いっしゅうかん) take no に. Frequency uses Period に Count かい.",
        examples: [
          { jp: "まいにち にじかん にほんごを べんきょうします。", romaji: "Mainichi ni-jikan Nihongo o benkyou shimasu.", en: "I study Japanese for 2 hours every day." },
          { jp: "いっしゅうかんに にかい テニスを します。", romaji: "Isshuukan ni ni-kai tenisu o shimasu.", en: "I play tennis twice a week." }
        ]
      }
    ],
    drills: [
      {
        prompt: "みかんを ___ かいました。(I bought three mandarin oranges.)",
        options: ["みっつ", "さんにん", "さんまい", "さんぼん"],
        answer: "みっつ",
        hint: "General counter for round/small objects."
      },
      {
        prompt: "いっかげつ ___ いっかい えいがを みます。(I watch a movie once a month.)",
        options: ["に", "を", "で", "へ"],
        answer: "に",
        hint: "Marks the time period in frequency expressions."
      },
      {
        prompt: "おおさかまで しんかんせんで にじかん半 ___ 。(It takes 2.5 hours to Osaka by bullet train.)",
        options: ["かかります", "あります", "います", "します"],
        answer: "かかります",
        hint: "Verb meaning 'takes (time/money)'."
      }
    ]
  },

  12: {
    title: "Lesson 12 — Past Adjectives & Comparisons (〜より / いちばん)",
    points: [
      {
        pattern: "Past Tense of Nouns & Adjectives",
        explanation: "Noun/な-Adj: 〜でした / 〜じゃありませんでした. い-Adj: drop い → 〜かったです / 〜くなかったです.",
        examples: [
          { jp: "きのうは あめでした。", romaji: "Kinou wa ame deshita.", en: "Yesterday was rainy." },
          { jp: "パーティーは とても たのしかったです。", romaji: "Paatii wa totemo tanoshikatta desu.", en: "The party was very fun." }
        ]
      },
      {
        pattern: "N1 は N2 より Adjective です (Comparison) & いちばん (Superlative)",
        explanation: "より means 'than'. Use N1 と N2 と どちらが〜ですか to ask between two items.",
        examples: [
          { jp: "くるまは じてんしゃより はやいです。", romaji: "Kuruma wa jitensha yori hayai desu.", en: "A car is faster than a bicycle." },
          { jp: "きせつで なつが いちばん すきです。", romaji: "Kisetsu de natsu ga ichiban suki desu.", en: "Among seasons, I like summer the best." }
        ]
      }
    ],
    drills: [
      {
        prompt: "きのうの しけんは ___ 。(Yesterday's exam was difficult.)",
        options: ["むずかしかったです", "むずかしいでした", "むずかしくないです", "むずかしなでした"],
        answer: "むずかしかったです",
        hint: "Past affirmative form of むずかしい."
      },
      {
        prompt: "ひこうきは でんしゃ ___ はやいです。(An airplane is faster than a train.)",
        options: ["より", "から", "まで", "ほど"],
        answer: "より",
        hint: "Means 'than'."
      },
      {
        prompt: "スポーツで なにが ___ おもしろいですか。(What is the most interesting among sports?)",
        options: ["いちばん", "とても", "より", "どちら"],
        answer: "いちばん",
        hint: "Superlative word meaning 'number one / most'."
      }
    ]
  },

  13: {
    title: "Lesson 13 — Desires & Purpose (〜が ほしいです / 〜たいです / 〜に いきます)",
    points: [
      {
        pattern: "Noun が ほしいです (Want Something)",
        explanation: "Use が before ほしいです to express wanting an object.",
        examples: [
          { jp: "わたしは あたらしい パソコンが ほしいです。", romaji: "Watashi wa atarashii pasokon ga hoshii desu.", en: "I want a new computer." },
          { jp: "いま なにが いちばん ほしいですか。", romaji: "Ima nani ga ichiban hoshii desu ka.", en: "What do you want most right now?" }
        ]
      },
      {
        pattern: "Verb (ます-stem) + たいです (Want to Do Something)",
        explanation: "Replace ます with たいです. The object can be marked with が or を.",
        examples: [
          { jp: "にほんへ いきたいです。", romaji: "Nihon e ikitai desu.", en: "I want to go to Japan." },
          { jp: "てんぷらを たべたいです。", romaji: "Tenpura o tabetai desu.", en: "I want to eat tempura." }
        ]
      },
      {
        pattern: "Place へ Verb (ます-stem) / Noun に いきます (Go in Order to...)",
        explanation: "Use particle に after a verb stem or action noun to express the purpose of going somewhere.",
        examples: [
          { jp: "こうべへ インドりょうりを たべに いきます。", romaji: "Koube e Indo-ryouri o tabe ni ikimasu.", en: "I am going to Kobe to eat Indian food." },
          { jp: "にほんへ けいざいの べんきょうに きました。", romaji: "Nihon e keizai no benkyou ni kimashita.", en: "I came to Japan to study economics." }
        ]
      }
    ],
    drills: [
      {
        prompt: "わたしは くるま ___ ほしいです。(I want a car.)",
        options: ["が", "に", "で", "へ"],
        answer: "が",
        hint: "Used before ほしいです."
      },
      {
        prompt: "みずを ___ です。(I want to drink water.)",
        options: ["のみたい", "のみます", "のむたい", "のんでたい"],
        answer: "のみたい",
        hint: "ます-stem のみ + たい."
      },
      {
        prompt: "デパートへ くつを ___ いきます。(I am going to the department store to buy shoes.)",
        options: ["かいに", "かって", "かうに", "かいます"],
        answer: "かいに",
        hint: "Purpose marker に attached to verb stem かい."
      }
    ]
  }
});
