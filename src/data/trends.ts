import type { Genre, Spice, TrendReport, ResearchData } from '../types';

// ============================================================
// Dynamic Trend Report System
// ============================================================

const TREND_SNIPPETS = [
    "2025-2026年はAI音楽の進化が加速。Suno V5/Studio 1.2の登場でプロレベルの品質が手軽に。",
    "グローバルではラテン・アフロビーツの融合トレンドが継続。Bad Bunnyの影響でレゲトン × R&B が主流に。",
    "日本市場ではボカロ系デジタルロックとシティポップのリバイバルが二大潮流。",
    "TikTokドリブンの「15秒フック」設計が楽曲制作の新常識に。イントロ3秒以内のインパクトが重要。",
    "Audio-to-Audio（参照音源アップロード）がText-to-Audioより高品質な結果を生む傾向。",
    "ストリーミング文化の成熟により、ジャンル横断的なフュージョン楽曲が再生数を伸ばしている。",
    "Spotify Discover WeeklyのアルゴリズムがAI生成楽曲を自然にレコメンドする事例が増加。",
    "ハイパーポップ → ポストハイパーポップへの移行。ノイズとメロディの共存がトレンド。",
    "Drum & Bass、Jungle系のリバイバルが欧州から全世界に波及中。",
    "K-POPのプロダクション手法（レイヤード・ボーカル、ダンスブレイク）がグローバルスタンダードに。",
    "インディー・フォークとエレクトロニカの融合「フォークトロニカ」が北欧発で人気上昇。",
    "アフロビーツ × ダンスホール × ラテンの三位一体フュージョンが新しいグローバルサウンドを形成。",
    "Lo-fi Hip Hop の派生として Lo-fi Jazz, Lo-fi Soul が成長。作業用BGM市場が拡大。",
    "メタルコアとエレクトロニックの融合「エレクトロニコア」がゲーム・アニメ文化と結びつき成長。",
    "レトロフューチャリズム（80s Synthwave × 現代プロダクション）の人気が根強く持続。",
    "ボサノバ × エレクトロの「エレクトロ・ボサノバ」がカフェ・ラウンジシーンで再注目。",
    "サイケデリック・リバイバルがインディーロックシーンで活発化。ドリームポップとの融合も。",
    "トラップ × クラシックのジャンルマッシュアップが若年層のクロスオーバー市場を開拓。",
    "ゴスペル × ソウルの温かみあるサウンドが、癒し系コンテンツ需要と相まって急成長。",
    "Sunoのプロンプトでは英語タグが最も精度が高い。具体的な楽器名やBPM指定が効果的。",
    "V5ではブレスやビブラートなどのボーカル細部の制御精度が劇的に向上。",
    "Suno Studio 1.2のWarp Markers機能でタイミング微調整が可能に。",
    "日本語と英語を混ぜた歌詞がV5で自然に歌い上げられるようになった。",
    "プロンプトに季節感や時間帯の描写を入れるとAIの解釈精度が上がる傾向。",
    "レゲエ × テクノ、ジャズ × ドリル等の極端なジャンル融合がV5の表現力で実用レベルに。",
];

const LYRICS_SNIPPETS = [
    "「Hyper-Reality（超現実）」と「Introspection（内省）」が二大歌詞潮流。",
    "SNS疲れへの共感や微細な感情の描写が「共感型」歌詞として支持を拡大。",
    "具体的な情景描写（匂い・気温・色・質感）がAI生成の品質を劇的に向上させる。",
    "日英バイリンガル歌詞がグローバル × ドメスティックの両市場にリーチ可能。",
    "ストーリーテリング型の歌詞構成が動画コンテンツとの相性が良く再生数に貢献。",
    "一人称の告白体歌詞が感情の伝達力を最大化。V5のボーカル表現力と好相性。",
    "社会的メッセージをパーソナルな体験に落とし込む手法が若年層に響く。",
    "夜・都市・孤独のモチーフが国境を超えて共感を集め続けるユニバーサルテーマ。",
    "ノスタルジアを新しい音像で包む＝「ニュー・ノスタルジア」が歌詞トレンドに。",
    "「自己肯定」「セルフケア」関連の歌詞テーマがZ世代のウェルネス意識と共鳴。",
    "環境問題・気候変動をポエティックに描くアプローチが欧米インディーで台頭。",
    "恋愛の複雑さをSF・ファンタジー的メタファーで表現する「SF恋愛詞」が人気。",
    "方言やスラングを意図的に取り入れた歌詞がオーセンティシティを演出。",
    "コーラスの歌詞は短く反復可能なフレーズが効果的。TikTokでの拡散性を考慮。",
    "Sunoでは歌詞にFXタグ（[Whisper], [Building], [Drop]等）を埋め込むと劇的に変化。",
    "「問いかけ」で始まるサビが感情的フックとして機能しやすい傾向。",
    "抽象的すぎる歌詞よりも「見える・聞こえる・触れる」描写がAI品質を上げる。",
    "日本語歌詞では「ひらがな多め」にすると柔らかい印象、「カタカナ」で未来感を演出。",
    "英語フレーズを効果的に差し込むポイント：サビの冒頭、ブリッジ、アウトロ。",
    "「沈黙」「間」「余白」を歌詞に書き込む（[Pause], [Silence]）とV5が劇的に活用。",
];

export function generateTrendReport(researchData?: ResearchData): TrendReport {
    // Pick 3-4 random trend snippets
    const shuffledTrends = [...TREND_SNIPPETS].sort(() => Math.random() - 0.5);
    const shuffledLyrics = [...LYRICS_SNIPPETS].sort(() => Math.random() - 0.5);

    let trendContent = shuffledTrends.slice(0, 3).join(' ');
    let lyricsContent = shuffledLyrics.slice(0, 3).join(' ');

    // Integrate live research data if available
    if (researchData) {
        if (researchData.billboardTrends.length > 0) {
            const topSongs = researchData.billboardTrends.slice(0, 5).join('」「');
            trendContent += ` 📈 現在のBillboard Hot 100上位曲：「${topSongs}」。これらの楽曲スタイルが今のメインストリームを反映。`;
        }
        if (researchData.sunoUpdates.length > 0) {
            const latestUpdate = researchData.sunoUpdates[0];
            trendContent += ` 🆕 Suno最新情報：${latestUpdate}`;
        }
        if (researchData.redditTips.length > 0) {
            // Extract a random insight from Reddit
            const randomTip = researchData.redditTips[Math.floor(Math.random() * researchData.redditTips.length)];
            const tipPreview = randomTip.slice(0, 150);
            lyricsContent += ` 💡 コミュニティの声: ${tipPreview}...`;
        }
    }

    const titles = [
        "🔥 最新音楽トレンド概況",
        "📊 今週の音楽シーン分析",
        "🎵 グローバル音楽トレンドレポート",
        "🌍 ワールドミュージックトレンド",
        "⚡ リアルタイム音楽動向",
    ];

    const lyricsTitles = [
        "📝 歌詞テーマ・トレンド分析",
        "✍️ 歌詞クリエイティブ最前線",
        "💬 リリックトレンド & Tips",
        "🎤 ボーカル表現 & 歌詞戦略",
    ];

    return {
        title: titles[Math.floor(Math.random() * titles.length)],
        content: trendContent,
        lyricsTitle: lyricsTitles[Math.floor(Math.random() * lyricsTitles.length)],
        lyricsContent: lyricsContent,
    };
}

// Legacy static export for backwards compat (no longer used in App.tsx)
export const TREND_REPORT: TrendReport = generateTrendReport();

// ============================================================
// Suno V5 Genre Fusion Pool (500+ combinations)
// ============================================================

export const SUNO_GENRE_FUSIONS: string[] = [
    "acoustic chicago blues", "cape verdean", "afro-jazz", "ambient house", "16-bit",
    "arabic reggae", "saxophone afro house", "portuguese breakbeat", "korean pacific reggae",
    "hypnagogic pacific reggae", "koto gnawa", "new orleans grunge", "instrumental bluegrass",
    "cajun griot", "choral celtic", "dakar afro-cuban jazz", "dark goa trance",
    "prog avant-garde jazz", "reggaeton wave", "sertanejo southern rock",
    "soulful bubblegum dance", "symphonic disco", "dreamy swing", "garage tango",
    "grunge cumbia", "classical cumbia", "hindi jungle", "acoustic chicago blues algorave",
    "afro-funk", "ambient dub techno", "arabic pop", "saxophone drum and bass",
    "portuguese barbershop", "russian dembow", "hypnagogic goa trance", "koto g-funk",
    "new orleans dembow", "bluegrass", "cajun algorave", "choral big band",
    "cumbia metal", "dark electropop", "prog ambient noise wall", "reggae dirty south",
    "sertanejo emo", "soulful boogie", "symphonic cloud rap", "dreamy soul",
    "garage grunge", "bedroom pop", "choral afro-jazz", "hindi dream pop",
    "afro-cuban jazz griot", "ambient dub boogie", "arabic mariachi", "saxophone tuareg",
    "portuguese acoustic rock", "urdu rumba", "hypnagogic garage", "koto drill and bass",
    "new orleans cloud rap", "big band new jack swing", "cajun afrikaner folk",
    "choral bedroom pop", "cumbia acoustic blues", "dark drum and bass", "prog afrobeat",
    "reggae", "sertanejo chillstep", "soulful acoustic texas blues", "symphonic city pop",
    "dreamy shoegaze", "electro-chanson", "grunge americana", "bubblegum bass symphonic metal",
    "hindi doo-wop", "acoustic carnatic", "afro-cuban jazz doo-wop", "ambient dub bedroom pop",
    "arabic egyptian", "slushwave roots reggae", "portuguese 16-bit", "urdu jazz wave",
    "hypnagogic electropop", "koto dembow", "new orleans chillwave", "swing",
    "big band grunge", "cajun acid rock", "choral ambient techno", "cumbia",
    "dark dance", "prog afro-jazz", "reggae cumbia", "saxophone shoegaze",
    "soulful acid trance", "symphonic boom bap", "dreamy pacific reggae",
    "electro-bossa nova", "grunge american primitivism", "ambient dub bachata",
    "hindi chanson", "acoustic blues slushwave", "afro-cuban jazz crunk", "alternative rock",
    "arabic classical", "mandarin trance", "urdu house", "hypnagogic ambient trance",
    "koto coptic", "new orleans carnatic", "tuareg synthwave", "big band cumbia",
    "cajun", "choral ambient noise wall", "crunk swamp blues", "dark coptic",
    "prog afro-funk", "rap dirty south", "saxophone opera", "soulful acid house",
    "symphonic bluegrass", "dreamy house", "electro-alternative r&b", "grunge afro-cuban jazz",
    "drumstep soul", "hindi carnatic", "tuareg motown", "acoustic blues mariachi",
    "afro-cuban jazz", "alternative r&b griot", "arabic ambient techno", "mandarin math rock",
    "urdu electropop", "hypnagogic algorave", "koto boom bap", "new orleans cajun",
    "big band boogie", "cabaret wave", "choral alt-country", "crunk punk",
    "dark chillstep", "prog acoustic texas blues", "rap bedroom pop", "saxophone gnawa",
    "soul dembow", "symphonic algorave", "dreamy grime", "electro-acid house",
    "grunge african folk", "delta blues house", "hindi bubblegum dance", "trap k-pop",
    "acoustic blues glitch hop", "afro trap r&b", "alternative r&b dembow", "arabic afrobeat",
    "mandarin house", "urdu drill", "hyphy egyptian", "koto alt-pop",
    "new orleans alternative r&b", "big band ambient house", "cabaret rock", "choral 16-bit",
    "crunk goa trance", "dark blues popcore", "rap", "saxophone g-funk",
    "soul", "symphonic afro-cuban jazz", "dreamy fife and drum blues", "egyptian swing",
    "grunge liquid drum and bass house", "hindi ambient house", "trap g-funk", "acoustic ambient trance",
    "afro trap algorave", "alternative r&b", "arabic acid house", "mandarin hawaiian",
    "urdu coptic", "hyphy bluegrass", "klezmer pop", "new jack swing big band",
    "big band alt-country", "cabaret americana", "chillwave wave", "crunk calypso",
    "dark alternative rock", "pop synthpop", "raga jazz", "saxophone edm",
    "slushwave new jack swing", "swing synthpop", "dreamy drum and bass", "egyptian flamenco",
    "griot shoegaze", "arabic african folk", "hindi alt-country", "trap",
    "acoustic afropiano", "afro trap", "alt-pop afropiano", "arabic 16-bit",
    "mandarin drum and bass", "urdu acid jazz", "hyphy alternative r&b", "klezmer",
    "new jack swing", "bengali swamp blues", "cabaret", "chillwave swing",
    "country jazz", "dark alt-pop", "pop g-funk", "raga egyptian",
    "saxophone bossa nova", "slushwave dancehall", "swing sertanejo", "dreamy dembow",
    "egyptian", "griot reggae", "liverpool big band", "hindi afrobeat",
    "trance", "acoustic acid rock", "afro house rock", "alt-country surf rock",
    "appalachian folk flamenco", "mandarin disco", "spanish samba", "hyphy",
    "kawaii future bass polka", "motown", "bengali surf rock", "bubblegum dance chanson",
    "chillwave samba", "country afro-cuban jazz", "dark acid jazz", "pop bossa nova",
    "raga edm", "saxophone barbershop", "slushwave chillstep", "swing samba",
    "dreamy chillwave", "edm swamp blues", "griot indie", "dance drill",
    "hindi african folk", "tokyo southern rock", "acid trance", "afro house drill and bass",
    "alt-country dubstep", "appalachian folk cloud rap", "mandarin delta blues", "spanish pop",
    "hyper-southern rock", "kawaii future bass afropiano", "metal grunge", "bengali surf",
    "bubblegum dance", "chillwave caribbean", "country dancehall", "dark acid house",
    "pop", "raga algorave", "saxophone alt-country", "slushwave acid house",
    "swing roots reggae", "dreamy bubblegum dance", "edm jungle", "griot",
    "illbient egyptian", "hindi acoustic rock", "tokyo samba", "acid techno psybient",
    "afro house dembow", "alt-country disco", "appalachian folk anti-folk", "mandarin cumbia",
    "spanish merengue", "hyper-motown", "kawaii future bass afro-cuban jazz", "merengue",
    "bengali psybient", "bubblegum bass grime", "chillwave egyptian", "coptic grunge",
    "dance pop breakbeat", "polka emo", "raga acid breaks", "saxophone 2-step",
    "ska liquid drum and bass", "swing grime", "dreamy boom bap", "edm grime",
    "grime tango", "dubstep rock", "hindi acid rock", "tokyo norteño",
    "acid techno avant-garde jazz", "afro house acoustic blues", "alt-country 2-step", "anti-folk wave",
    "mandarin american primitivism", "spanish mariachi", "hyper-jungle", "kawaii future bass math rock ambient noise wall",
    "bengali math rock", "breakstep synthwave", "chillwave bubblegum bass", "coptic flamenco",
    "dance pop", "polka", "raga", "samba soul",
    "ska coptic", "swing bedroom pop", "dreamy afro-jazz", "edm g-funk",
    "grime synthpop", "tuareg", "harpischord symphonic metal", "tokyo liquid drum and bass",
    "acid techno", "afro house", "algorave psybient", "anti-folk drumstep",
    "tokyo grunge", "mandarin afrobeat", "spanish funk", "hyper-indie",
    "k-pop acoustic texas blues", "math rock", "bengali grunge", "bubblegum bass",
    "chillsynth mento", "coptic afro-rock", "dancehall synthwave", "piano klezmer",
    "r&b gospel", "samba dirty south", "ska", "swamp blues r&b",
    "dreamy acoustic rock", "edm disco", "grime surf rock", "electro-classical",
    "harpischord gospel", "acid rock p-funk", "afrikaner folk tango", "algorave hawaiian",
    "anti-folk big band", "tokyo drumstep", "mandarin acid trance", "spanish ambient trance",
    "hyper-grime", "k-pop", "mariachi", "bengali electropop",
    "breakstep samba", "chillsynth", "coptic", "dancehall new wave",
    "piano country", "punk polka", "samba country", "sitar southern rock",
    "swamp blues boogie", "dreamy acid house", "edm breakbeat", "grime reggaeton",
    "urdu shoegaze", "future egyptian", "acid rock city pop", "afrikaner folk pacific reggae",
    "algorave garage", "anti-folk", "tokyo city pop", "korean fife and drum blues",
    "spanish acoustic rock", "hyper-egyptian", "jungle ambient noise wall", "lo-fi trap",
    "bengali egyptian", "breakbeat wave", "chillstep chillwave", "cloud rap symphonic metal",
    "dancehall flamenco", "piano chillstep", "punk electropop", "samba boom bap",
    "sitar sertanejo", "swamp blues", "dream pop g-funk", "edm anti-folk",
    "grime reggae", "havana glitch hop", "future chillwave", "acid jazz crunk",
    "afrikaner folk drill", "algorave acid jazz", "americana soul", "tokyo afro-jazz",
    "korean opera", "russian techno", "hyper-dance", "jungle afrobeat",
    "lo-fi synthpop", "bengali drill", "breakbeat trance", "chillstep",
    "cloud rap slushwave", "dancehall country", "piano cape verdean", "punk acid trance",
    "samba bachata", "sitar rumba", "surf wave", "dream pop appalachian folk",
    "edm", "grime norteño", "havana funk", "french ska",
    "acid house boom bap", "afrikaner folk", "algorave", "americana jungle",
    "tokyo afro-funk", "korean drumstep", "russian samba", "hyper-crunk",
    "jungle", "lo-fi roots reggae", "bengali cape verdean", "breakbeat coptic",
    "chanson soul", "cloud rap", "dancehall city pop", "piano caribbean",
    "psychedelic swing", "samba afropiano", "sitar goa trance", "surf slushwave",
    "dream pop", "dubstepcore", "grime calypso", "havana electropop",
    "french shoegaze", "acid house african folk math rock", "afroswing new wave", "american primitivism illbient",
    "tokyo acid trance", "korean cabaret", "russian salsa", "hyper-blues rock",
    "jazz soul", "lo-fi pacific reggae", "bengali barbershop", "breakbeat balkan brass band",
    "chanson funk", "classical wave", "dancehall acoustic texas blues", "piano afroswing",
    "psychedelic psybient", "samba", "sitar glitch hop", "surf rock boogie",
    "doo-wop pop", "dubstep samba", "grime avant-garde jazz", "havana chillstep",
    "french samba", "acid breaks alt-country", "african folk drill", "afroswing k-pop",
    "american primitivism bedroom pop", "tokyo acid breaks", "korean americana", "russian roots reggae",
    "hyper-afrobeat", "jazz sertanejo", "lo-fi cloud rap", "bengali american primitivism",
    "bossa nova merengue", "chanson alt-pop", "classical surf", "dancehall",
    "piano afro-rock", "psychedelic motown", "salsa polka", "sitar fife and drum blues",
    "surf rock", "doo-wop drumstep", "dubstep kawaii future bass", "grime 2-step",
    "havana cajun", "french psybient", "accordion tango", "african folk",
    "afroswing", "american primitivism 2-step", "techno norteño", "korean algorave",
    "russian k-pop", "hyper-acid house", "jazz future bass", "lo-fi bubblegum bass",
    "bengali afroswing", "bossa nova", "chanson", "classical grime",
    "dancecore", "piano african folk", "psychedelic house", "salsa",
    "sitar drum and bass", "surf raga", "doo-wop classical", "dubstep",
    "grime", "havana bubblegum bass", "french grunge", "accordion rap",
    "acoustic texas blues chillstep", "afropiano blues rock", "ambient trance mento", "techno bossa nova",
    "korean afrobeat", "russian grunge", "hyper-2-step", "jazz",
    "lo-fi ambient dub", "bengali acoustic chicago blues", "boom bap p-funk", "celtic tango",
    "classical folk", "dance southern rock", "pacific reggae ska", "psychedelic hawaiian",
    "rumba wave", "sitar delta blues", "surf grunge", "disco cloud rap",
    "drumstep chillsynth", "gospel wave", "havana bedroom pop", "french glitch hop",
    "accordion jungle", "acoustic texas blues afrobeat", "afropiano", "ambient trance jungle",
    "techno big band", "korean afro-funk", "russian grime", "house symphonic metal",
    "j-pop chillsynth", "lo-fi afro-cuban jazz", "bedroom pop ska", "boom bap celtic",
    "celtic cloud rap", "classical dirty south", "dance illbient", "pacific reggae samba",
    "psychedelic dream pop", "rumba cape verdean", "sitar cumbia", "surf flamenco",
    "disco classical", "drum and bass swing", "gospel shoegaze", "havana 2-step",
    "french dubstep", "accordion hawaiian", "acoustic texas blues", "afrobeat swing",
    "ambient trance folk", "techno balkan brass band", "korean acid trance", "russian glitch hop",
    "house reggae", "j-pop blues", "lo-fi afro house", "bedroom pop samba",
    "boogie celtic", "celtic", "classical caribbean", "dance",
    "pacific reggae afrobeat", "psychedelic cabaret", "rumba", "sitar cape verdean",
    "surf classical", "disco chillsynth", "drum and bass goa trance", "gospel dream pop",
    "havana american primitivism", "french dembow", "accordion drill", "acoustic slushwave",
    "afrobeat rockabilly", "ambient trance chanson", "techno afrobeat", "japanese swing",
    "russian flamenco", "hip hop dubstep", "j-pop acid jazz", "liquid drum and bass slushwave",
    "bedroom pop new jack swing", "boogie caribbean", "carnatic glitch hop", "classical boom bap",
    "dakar raga", "p-funk samba", "psychedelic acid trance", "roots reggae house",
    "sitar bubblegum dance", "surf acoustic blues", "disco chillstep", "drum and bass acoustic rock",
    "gospel disco", "harpischord klezmer", "french big band", "synthwave trance",
    "accordion delta blues", "acoustic rockabilly", "afrobeat new jack swing", "ambient trance alternative rock",
    "tango trance", "japanese surf rock", "russian dubstep", "hip hop techno",
    "j-pop acid breaks", "liquid drum and bass rockabilly", "bedroom pop", "boogie",
    "carnatic acid trance", "classical", "dakar new wave", "synthwave chillsynth",
    "synthwave cumbia", "p-funk mariachi", "psybient new wave", "roots reggae flamenco",
    "sitar bubblegum bass", "surf", "synthwave", "tango reggae",
    "disco alternative r&b", "drill sertanejo", "gospel acid breaks", "harpischord hip hop",
    "french afro-rock", "tabla bedroom pop", "accordion ambient techno", "acoustic rock chillsynth",
    "afrobeat griot", "ambient techno mento", "synthwave country", "japanese surf",
    "russian celtic", "hip hop", "indie grunge", "liquid drum and bass new jack swing",
    "p-funk jazz", "tango boogie", "barbershop breakbeat", "blues rock american primitivism",
    "carnatic", "city pop symphonic metal", "dakar math rock", "tango",
    "psybient griot", "roots reggae avant-garde jazz", "sitar bossa nova", "southern rock ska",
    "synthpop trance", "dirty south boom bap", "drill raga", "goa trance afro-cuban jazz",
    "harpischord g-funk", "fife and drum blues p-funk", "accordion afro trap", "acoustic rock afro-jazz",
    "afrobeat garage", "ambient techno hyphy", "tabla dream pop", "japanese shoegaze",
    "russian cumbia", "hawaiian r&b", "indie g-funk", "liquid drum and bass blues",
    "p-funk cloud rap", "synthwave dancehall", "barbershop balkan brass band", "blues rock afropiano",
    "caribbean", "city pop psybient", "dakar j-pop", "tabla jazz",
    "tango slushwave", "prog swamp blues", "rockabilly tango", "sitar blues",
    "southern rock calypso", "synthpop hawaiian", "tabla breakbeat", "dirty south balkan brass band",
    "drill chillwave", "goa trance", "harpischord drill", "flamenco hip hop",
    "japanese merengue", "accordion african folk", "acoustic rock", "afrobeat disco",
    "ambient techno chanson", "balkan brass band raga", "russian appalachian folk", "hawaiian merengue",
    "indie", "liquid drum and bass bluegrass", "p-funk", "lo-fi swing",
    "blues rock", "cape verdean acoustic rock", "city pop classical", "dakar house",
    "dirty south", "tabla hawaiian", "mariachi indie", "prog shoegaze",
    "rockabilly raga", "sitar alternative r&b", "southern rock", "synthpop coptic",
    "new orleans afrobeat", "drill cajun", "gnawa wave", "harpischord drill and bass",
    "fife and drum blues acid breaks", "japanese jungle", "hyper-house", "accordion 16-bit",
    "acoustic raga", "afrobeat", "ambient techno afroswing", "balkan brass band classical",
    "russian ambient techno", "hawaiian electropop", "illbient wave", "liquid drum and bass",
    "norteño wave", "tabla kawaii future bass", "tabla new jack swing", "house surf",
    "blues folk", "cape verdean", "city pop breakbeat", "dakar gospel",
    "dembow punk", "pacific reggae", "hyper-roots reggae", "prog rockabilly",
    "rockabilly country", "sitar afro-jazz", "soulful soul", "synthpop",
    "new wave delta blues", "house", "drill bubblegum dance", "gnawa funk",
    "harpischord doo-wop", "electropop grunge", "japanese dancehall", "2-step surf",
    "acoustic grime", "afro-rock bachata", "ambient techno", "bachata",
    "hyphy balkan brass band", "russian afrikaner folk", "havana trap", "illbient cumbia",
    "koto tuareg", "norteño pop", "hyper-afrikaner folk", "blues cumbia",
    "calypso surf", "choral reggae", "dakar future bass", "dembow balkan brass band",
    "piano acid techno", "prog dubstep", "rockabilly", "sitar afro-funk",
    "soulful ska", "symphonic opera", "house roots reggae", "hip hop roots reggae",
    "drill breakbeat", "gnawa bubblegum bass", "harpischord boogie", "electronic math rock",
    "japanese chanson", "2-step country", "acoustic funk", "afro-rock ambient dub",
    "ambient noise wall chanson", "avant-garde jazz rap", "portuguese surf rock", "havana techno",
    "illbient alternative rock", "koto trap", "new wave acid trance", "blues afro house",
    "calypso opera", "choral folk", "dakar flamenco", "dembow",
    "piano coptic", "prog drum and bass", "rock liquid drum and bass", "shoegaze psybient",
    "soulful reggaeton", "symphonic metal", "drill and bass gnawa", "gnawa afrobeat",
    "harpischord anti-folk", "electronic grunge", "japanese boogie", "2-step",
    "acoustic electropop", "afro-rock", "ambient house p-funk", "avant-garde jazz illbient",
    "portuguese southern rock", "havana synthwave", "illbient afrikaner folk", "koto swing",
    "new wave", "bluegrass rock", "calypso bachata", "choral drill and bass",
    "dakar drumstep", "dark salsa", "prog dance pop", "prog dream pop",
    "rock dance", "shoegaze cumbia", "soulful folk", "symphonic merengue",
    "drill and bass balkan brass band", "gnawa", "harpischord ambient house", "electronic disco",
    "japanese americana", "16-bit roots reggae", "acoustic classical", "afro-jazz drill",
    "ambient house electropop", "avant-garde jazz griot", "portuguese dancehall", "havana grime",
    "illbient", "koto surf", "new orleans trance", "bluegrass punk",
    "calypso afroswing", "choral country", "dakar boom bap", "dark reggaeton",
    "prog southern rock", "prog disco", "rock balkan brass band", "shoegaze boom bap",
    "soulful city pop", "symphonic mento", "drill", "glitch hop swing",
    "harpischord acid jazz", "electro-techno", "japanese ambient house", "16-bit celtic",
    "acoustic chicago blues reggaeton", "afro-jazz carnatic", "ambient house cajun", "avant-garde jazz",
    "portuguese chillsynth", "french acoustic chicago blues", "hypnagogic swamp blues", "koto polka",
    "new orleans samba", "bluegrass k-pop", "cajun synthpop", "choral chillsynth",
    "dakar ambient dub", "dark merengue", "psychedelic tango", "prog breakbeat",
    "rock americana", "shoegaze afro-funk", "soulful chillsynth", "symphonic mariachi",
    "dreamy trance", "glitch hop acoustic texas blues", "grunge new jack swing", "electro-new wave",
    "japanese algorave", "16-bit", "acoustic chicago blues motown", "afro-jazz blues rock",
    "ambient house breakstep", "avant-garde jazz disco", "portuguese chillstep", "funk bedroom pop",
    "hypnagogic shoegaze", "koto house", "new orleans house", "bluegrass bubblegum bass",
    "cajun new wave", "choral chanson", "dakar afrobeat", "dark jazz",
    "reggae k-pop", "prog big band", "rock", "shoegaze afro-cuban jazz",
    "soulful cabaret", "symphonic doo-wop", "dreamy tango", "glitch hop 2-step",
    "grunge funk", "electro-jungle", "hindi southern rock"
];

// ============================================================
// Structured Genre Categories (for theme-based selection)
// ============================================================

export const TOP_GENRES_GLOBAL: Genre[] = [
    { name: "モダン・シンセポップ", tags: ["Synth Pop", "Dance Pop", "Upbeat", "Modern Production"], description: "洗練された電子音とキャッチーなメロディが特徴の、世界的な主流スタイル。" },
    { name: "コンテンポラリー R&B", tags: ["Contemporary R&B", "Neo-Soul", "Smooth", "Groovy"], description: "感情豊かなボーカルとグルーヴィーなビートを重視したR&B。" },
    { name: "インディー/オルタナティブ", tags: ["Indie Rock", "Dream Pop", "Lo-fi", "Chill"], description: "リラックスした雰囲気と「本物感」があり、ストリーミングで人気。" },
    { name: "レトロ・リバイバル", tags: ["80s Pop", "Synthwave", "Retro", "Nostalgic"], description: "80-90年代の懐かしいサウンドを現代風に再解釈。" },
    { name: "ラテンフュージョン", tags: ["Reggaeton", "Latin Pop", "Dembow", "Tropical"], description: "レゲトンやデンボウを軸にした、グローバルで最もストリーミングされるスタイル。" },
    { name: "アフロビーツ", tags: ["Afrobeats", "Afro-funk", "Dancehall", "Groovy"], description: "西アフリカ発のグルーヴが世界市場を席巻。ダンスホールとの融合も。" },
    { name: "ヒップホップ/トラップ", tags: ["Hip Hop", "Trap", "808 Bass", "Dark", "Hard-hitting"], description: "重低音と硬質なビートが特徴。現代音楽の最大勢力の一つ。" },
    { name: "EDM/ダンスミュージック", tags: ["EDM", "House", "Future Bass", "Drop", "Festival"], description: "フェスティバル向けの高揚感あるダンスミュージック。" },
    { name: "フォークトロニカ", tags: ["Folk", "Electronic", "Acoustic", "Ambient", "Organic"], description: "フォーク楽器とエレクトロニクスの融合。北欧発の新ジャンル。" },
    { name: "ドラムンベース", tags: ["Drum and Bass", "Liquid DnB", "Jungle", "Fast", "Breakbeat"], description: "高速BPMと複雑なリズムパターン。欧州からのリバイバルが世界に波及。" },
    { name: "サイケデリック・ポップ", tags: ["Psychedelic", "Dream Pop", "Shoegaze", "Reverb", "Ethereal"], description: "残響と幻想的な音像を特徴とするドリーミーなサウンド。" },
    { name: "ネオソウル/ジャズ", tags: ["Neo-Soul", "Jazz", "Smooth", "Live Instruments", "Warm"], description: "生楽器の温かみとソウルフルなボーカルが融合した大人のサウンド。" },
];

export const TOP_GENRES_JAPAN: Genre[] = [
    { name: "J-Pop/アニメロック", tags: ["J-Pop", "Anime Rock", "High Energy", "Fast Tempo"], description: "アニメOPのような疾走感と複雑な展開を持つハイエナジーなロック。" },
    { name: "ネオ・シティポップ", tags: ["City Pop", "Funk", "80s Japanese Pop", "Mellow"], description: "都会的で洗練された、80年代日本のファンクやAORの影響を受けたサウンド。" },
    { name: "デジタルロック/ボカロ系", tags: ["Digital Rock", "Vocaloid Style", "Hyperkinetic", "Complex Bass"], description: "高速BPMと複雑なベースラインが特徴の、ネット発のロックサウンド。" },
    { name: "エモーショナル・バラード", tags: ["J-Ballad", "Piano", "Strings", "Emotional", "Slow Tempo"], description: "メロディの強さと歌詞のメッセージ性を重視した、心に響くバラード。" },
    { name: "ジャパニーズR&B", tags: ["Japanese R&B", "Smooth", "Urban", "Groovy", "Night"], description: "都会の夜を彩る洗練されたR&Bサウンド。海外R&Bからの影響と日本独自の感性。" },
    { name: "邦楽ロック", tags: ["Japanese Rock", "Band Sound", "Guitar Driven", "Emotional"], description: "ギターリフとエモーショナルなボーカルが中心の、日本のロックバンドサウンド。" },
    { name: "和テイスト・フュージョン", tags: ["Japanese Traditional", "Koto", "Shamisen", "Fusion", "Oriental"], description: "和楽器と現代音楽の融合。琴・三味線・尺八をモダンサウンドに統合。" },
    { name: "チルウェイブ/ローファイ", tags: ["Chillwave", "Lo-fi", "Ambient", "Relaxing", "Tape"], description: "ローファイの温かみとチルアウトの心地よさ。作業用・リラックス用BGMとして人気。" },
    { name: "ハイパーポップ", tags: ["Hyperpop", "Glitch", "Autotune", "Experimental", "Fast"], description: "過剰なエフェクトとポップの極端な拡張。ネット文化と密接に結びつく。" },
    { name: "アコースティック・ソウル", tags: ["Acoustic", "Soul", "Guitar", "Warm", "Intimate"], description: "アコースティックギターの温かみとソウルフルな歌声の親密なサウンド。" },
];

// ============================================================
// Expanded Spices (15+)
// ============================================================

export const SPICES: Spice[] = [
    { name: "80s ゲートリバーブ", description: "ドラムに強力な残響を加え、80年代のパワフルな空気感を演出する。", promptAddition: "80s Gated Reverb Drums" },
    { name: "和楽器フュージョン", description: "琴や尺八などの伝統楽器をブレンドし、オリエンタルな響きを加える。", promptAddition: "Koto breakdown, Traditional Japanese Instruments" },
    { name: "グリッチ・エフェクト", description: "デジタルノイズや音飛びを意図的に入れ、近未来的な不安定さを出す。", promptAddition: "Glitchy effects, Stutter edits" },
    { name: "ジャズフュージョン展開", description: "楽曲の途中で複雑なコード進行やソロを挟み、聴き手を驚かせる。", promptAddition: "Jazz Fusion Solo, Complex Harmony" },
    { name: "ローファイ・テクスチャ", description: "レコードのノイズや籠もった音質を加え、温かみと哀愁を演出する。", promptAddition: "Lo-fi texture, Vinyl crackle, Warm tape saturation" },
    { name: "トラップビート・ドロップ", description: "サビや間奏で重低音の効いたヒップホップビートに切り替える。", promptAddition: "Trap Beat, 808 Bass" },
    { name: "フィールドレコーディング", description: "雨音・波の音・都市の喧騒などの環境音を織り交ぜ、臨場感を演出。", promptAddition: "Field Recording, Rain sounds, Urban ambience" },
    { name: "ポリリズム構造", description: "複数の異なるリズムを重ね合わせ、聴き手の知覚を刺激する複雑な構造。", promptAddition: "Polyrhythmic, Complex Time Signature, Odd Meter" },
    { name: "ボイスチョップ", description: "ボーカルのフラグメントを刻んでリズミカルに再構成。EDM的な効果。", promptAddition: "Vocal Chops, Chopped Vocals, Stutter Vocal" },
    { name: "ストリングス・スウェル", description: "ストリングスの壮大なうねりで感情的なクライマックスを作り出す。", promptAddition: "Orchestral Strings, String Swell, Cinematic" },
    { name: "マイクロトーナル", description: "西洋音階にない微分音を取り入れ、中東・東南アジア的な異国情緒を加える。", promptAddition: "Microtonal, Quarter Tones, Middle Eastern Scale" },
    { name: "サイレンス・ドロップ", description: "曲中に突然の無音を挿入し、その後の展開の衝撃を最大化する。", promptAddition: "Silence Break, Dramatic Pause, Drop after silence" },
    { name: "アナログシンセ・ウォームパッド", description: "温かみのあるアナログシンセサイザーのパッドでレトロフューチャー感を出す。", promptAddition: "Analog Synth Pad, Warm Synth, Moog Bass" },
    { name: "ゴスペルコーラス", description: "壮大なゴスペル風コーラスで曲に精神的な高揚感と力強さを加える。", promptAddition: "Gospel Choir, Powerful Chorus, Harmonized Vocals" },
    { name: "ブレイクビーツ", description: "刻まれたドラムループで攻撃的なグルーヴを生み出すブレイクビーツスタイル。", promptAddition: "Breakbeat, Chopped Drums, Funky Break" },
    { name: "リバースリバーブ", description: "逆再生のリバーブで幻想的な「吸い込まれる」ような音響効果を演出。", promptAddition: "Reverse Reverb, Ghost Notes, Ethereal FX" },
    { name: "アフリカンパーカッション", description: "ジェンベやカリンバなどのアフリカン打楽器で原始的なグルーヴを加える。", promptAddition: "Djembe, Kalimba, African Percussion, Tribal Rhythm" },
];

// ============================================================
// Expanded Moods (18+)
// ============================================================

export const MOODS = [
    "Energetic (元気)", "Melancholic (切ない)", "Chill (落ち着いた)", "Dark (暗い)",
    "Uplifting (高揚感)", "Romantic (ロマンチック)", "Aggressive (攻撃的)", "Dreamy (夢心地)",
    "Nostalgic (懐かしい)", "Euphoric (陶酔的)", "Mysterious (神秘的)", "Bittersweet (甘く切ない)",
    "Empowering (力を与える)", "Playful (遊び心)", "Cinematic (映画的)", "Peaceful (穏やか)",
    "Rebellious (反逆的)", "Sensual (官能的)", "Epic (壮大)", "Lonely (孤独)",
];

// ============================================================
// Expanded Vocal Textures (16+)
// ============================================================

export const VOCAL_TEXTURES = [
    "Raw Vocals (生々しい)", "Breath-heavy (ブレス多め)", "Powerful Belting (力強い)",
    "Whisper (ささやき)", "Autotune (ケロケロボイス)", "Choir (合唱)",
    "Spoken Word (語り)", "Falsetto (裏声)", "Gentle Vibrato (優しいビブラート)",
    "Raspy (ハスキー)", "Layered Harmony (重ねハーモニー)", "Vocal Fry (ボーカルフライ)",
    "Operatic (オペラ的)", "Nasal (鼻声)", "Warm Baritone (温かいバリトン)",
    "Ethereal (空気感)", "Call and Response (掛け合い)", "Distorted (歪み)",
];
