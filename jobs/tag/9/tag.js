(function () {
var TAG_SURE = 80;
var TAG_BRANDS = ['Adidas', 'Asics', 'Ashaway', 'Babolat', 'Diadem', 'Dunlop', 'Ektelon', 'Fila', 'Fischer', 'Franklin', 'Gamma', 'Gearbox', 'Head', 'Hydrogen', 'Hyperice', 'Joma', 'Joola', 'K-Swiss', 'Kirschbaum', 'Lacoste', 'Lotto', 'Lululemon', 'Luxilon', 'Mizuno', 'New Balance', 'Nike', 'Onix', 'Paddletek', 'Penn', 'Prince', 'Pro Kennex', 'ProKennex', 'Puma', 'Reebok', 'Selkirk', 'Signum Pro', 'Skechers', 'Slinger', 'Solinco', 'Tecnifibre', 'Tourna', 'Under Armour', 'Volkl', 'Wilson', 'Yonex'];
var TAG_COLORS = ['Black', 'White', 'Navy', 'Blue', 'Royal Blue', 'Royal', 'Light Blue', 'Dark Blue', 'Sky Blue', 'Baby Blue', 'Red', 'Dark Red', 'Green', 'Dark Green', 'Light Green', 'Lime', 'Lime Green', 'Yellow', 'Neon Yellow', 'Neon Green', 'Neon Pink', 'Neon Orange', 'Orange', 'Pink', 'Hot Pink', 'Light Pink', 'Purple', 'Violet', 'Lavender', 'Lilac', 'Grey', 'Light Grey', 'Dark Grey', 'Heather Grey', 'Charcoal', 'Silver', 'Gold', 'Brown', 'Tan', 'Beige', 'Khaki', 'Cream', 'Ivory', 'Natural', 'Teal', 'Turquoise', 'Aqua', 'Mint', 'Coral', 'Peach', 'Maroon', 'Burgundy', 'Magenta', 'Olive', 'Clear', 'Rose', 'Fuchsia', 'Cyan', 'Bronze', 'Multicolor', 'Off White', 'Volt', 'Indigo', 'Plum', 'Wine', 'Mustard', 'Sand', 'Stone', 'Slate', 'Anthracite'];
var TAG_SHORT = {blk: 'Black', bk: 'Black', blck: 'Black', wht: 'White', wh: 'White', wt: 'White', whi: 'White', nvy: 'Navy', nav: 'Navy', blu: 'Blue', bl: 'Blue', gry: 'Grey', gra: 'Grey', gray: 'Grey', grey: 'Grey', gy: 'Grey', grn: 'Green', gn: 'Green', ylw: 'Yellow', yel: 'Yellow', org: 'Orange', orng: 'Orange', orn: 'Orange', pnk: 'Pink', pk: 'Pink', prp: 'Purple', pur: 'Purple', ppl: 'Purple', slv: 'Silver', sil: 'Silver', brn: 'Brown', gld: 'Gold', ryl: 'Royal', roy: 'Royal', trq: 'Turquoise', chr: 'Charcoal', char: 'Charcoal', lav: 'Lavender', nat: 'Natural', rd: 'Red'};
var TAG_KEYS = [
  ['Overgrips', 7, /\bover ?-?grips?\b|\b0[.,]\d{1,2} ?mm ?x ?1[01]\d\d ?mm\b/], ['Grips', 7, /\b(replacement|base|cushion|leather)( ?\/)? grips?\b|\bgrip tape\b/],
  ['Racquets', 4, /\bhead ?size\b|\bsq\.? ?in\b|\bswing ?weight\b|\bpre-?strung\b|\bunstrung\b|\bstring pattern\b/], ['Racquets', 3, /\bgrip size\b|\bgrip ?[:#]? ?l?[0-5]\b|\brac(quet|ket)s?\b(?! ?(bags?|backpacks?|(head ?)?covers?|strings?|holds?|holders?|compartment|pocket|stands?|racks?|hangers?|hooks?|clamps?|tuners?|protectors?|(sports? |pro )?(shops?|stores?|clubs?|cent(er|re)s?|sports?|depot|outlet|world|express)))/],
  ['Strings', 5, /\bmono ?filament\b|\bmulti ?filament\b|\bsyn(thetic|\.)? gut\b|\bnatural gut\b|\bco-?poly\b|\bco-?polyester\b/], ['Strings', 4, /\btennis strings?\b|\brac(quet|ket) strings?\b|\bpoly(ester)? strings?\b|^(?!.*clamp).*\bgauge\b|\bstring sets?\b/], ['Strings', 5, /^(?!.*\b(clamp|tool|plier|cutter|awl)s?\b)(mains?|cross(es)?)\b ?[:\-]? ?.*\b(co-?poly|poly|multi|gut|1[5-9]l?)\b/], ['Strings', 3, /\b(12(\.2\d?)? ?m|40 ?ft|200 ?m|220 ?m|660 ?ft|720 ?ft)\b|\bstring reel\b|\breel\b/], ['Strings', 2, /\b1\.[0-4]\d ?mm\b/],
  ['Bags', 20, /\b(paddle|pickle ?ball) (sling|bag|backpack|duff(el|le)|tote)s?\b(?! tags?)(?!.*\binclud)/], ['Accessories', 6, /\bball hoppers?\b|\bstringing (awl|tool|clamp)s?\b|\b(string )?cutter pliers\b|\bsunglasses\b|\b(elbow|knee|wrist|ankle) (strap|sleeve|brace|support)s?\b/], ['Clothing', 5, /\b(warm-?up|track|rain) jkts?\b/], ['Grips', 5, /\brepl\.? grips?\b/], ['Strings', 5, /\bnat\.? gut\b/], ['Accessories', 12, /\b(head|bumper|frame|rac(quet|ket)) ?guard tape\b/],
  ['Grommets', 9, /\bgrommets?\b|\bbumper ?(guard|strip)s?\b/],
  ['Shoes', 5, /\bshoes?\b(?! ?(bags?|brush(es)?|trees?|laces?|horns?|care|cleaners?|deodori[sz]ers?|fresh\w*|glue|goo|repair|spray|stretchers?|polish|protectors?|covers?|insoles?|odou?rs?|dryers?|cleaning|wipes?|(size )?\d{1,2} ?-)\b)(?! ?(size )?\d{1,2}(\.5)? ?-)|\b(wide|width)\b ?\(?(2|4)e\b|\bsneakers?\b|\bfootwear\b|\bchaussures?\b|\bzapatillas\b/], ['Shoes', 3, /\boutsole\b|\bmidsole\b|^eu ?(3[5-9]|4\d)( 1\/2|[.,]5)$/],
  ['Clothing', 5, /(^|[^a-z] ?|\b(?!butt|end|toe|bottle|screw|lens|handle)[a-z]+ )caps?$/],
  ['Bags', 8, /\bbackpacks?\b|\b(satchel|holdall|weekender|knapsack|messenger bag|crossbody)s?\b(?! ([a-z]+ )?(shorts?|tees?|t-?shirts?|shirts?|polos?|hood(ie|y|ies)|jackets?|pants?|joggers?|skirts?|skorts?|dress(es)?|tanks?|vests?|crew|pullovers?|sweat(er|shirt|pant)s?|tops?|leggings?|socks?|caps?|hats?|shoes?|sneakers?)\b)|\brh ?-?(3|4|6|8|9|10|12|15)\b|\brac(quet|ket) ?holders?\b|\bduff(el|le)s?\b|\btotes?\b|\brac(quet|ket) bags?\b|\btennis bags?\b|\bsling bags?\b|\bthermo-?bags?\b|\b(holds|carries|room for) (up to )?\d{1,2} (tennis )?rac(quet|ket)s\b|\bshoe bags?\b|\bframe (cover|bag)s?\b|\b(rac(quet|ket)|paddle)s? (head ?|full[- ]length )?(holder|cover|case|bag)s?\b(?!.*\binclud)|\brac(quet|ket)s? ((?!with|and|plus|in)[a-z\-]+ ){0,2}bags?$/], ['Bags', 4, /^(?!.*(?:\bper|\/|\b(?:a|poly|zip|mesh|each)) ?bag\b).*\bbags?\b(?! of \d)(?!.*\b(recycl|plastic|toy|suffocat))/],
  ['Clothing', 5, /\btees?\b|\bt-?shirts?\b|\bshirts?\b|\bpolos?\b|\bshorts?\b|\bskirts?\b|\bskorts?\b|\btanks?\b|\bdress(es)?\b|\bhood(ie|y|ies)\b|\bjackets?\b|\bleggings?\b|\bpants?\b|\bjoggers?\b|\bsocks?\b|\bhats?\b|\bvisors?\b|\bwrist ?bands?\b|\bhead ?bands?\b(?! ?:)|\bsweat(shirt|er|band)s?\b|\b(quarter|half|full|1\/4|1\/2|3\/4)[ \-]?zip\b|\bzip[ \-]?(up|front|neck)\b|\bsweaters?\b|\bcardigan\b|\bhenley\b|\bcapris?\b|\bromper\b|\btunic\b|\bunitard\b|\bcrew ?neck\b|\bpullover\b|\bvest\b|\bjersey\b|\bbeanies?\b|\bsports bra\b|\bbandanas?\b|\bwindbreaker\b|\btracksuit\b|\btights\b|\blong sleeve\b/],
  ['Clothing', 5, /\bchaussettes?\b|\bcalcetines\b|\brobe de tennis\b|\bvestido\b|\bpantal[o\u00f3]n(es)?\b|\bcamisetas?\b|\bfalda\b|\bcasquette\b|\bgorra\b/], ['Bags', 8, /\bsac (de|\u00e0) (raquettes?|dos|tennis)\b|\bmochila\b|\braquetero\b/], ['Strings', 5, /\bcordages?\b(?! (not|non|en option|sold))|\bcordaje\b/],
  ['Clothing', 3, /\bmachine wash\b|\btumble dry\b|\bdo not bleach\b|\bnon-?chlorine\b|\d+ ?% ?(poly(ester|amide)?|cotton|spandex|elastane|nylon|rayon|viscose|modal|lycra)\b/], ['Clothing', 1, /\brn ?#? ?\d{4,6}\b/],
  ['Accessories', 8, /\bdampe?ners?\b|\bvibration (dampe?n(er|ing)|absorber|stop)s?\b|\bshock absorbers?\b|\bbutt ?caps?\b(?! ?:)|\blead tape\b|\bstencil\b|\bstring savers?\b|\bhead tape\b|\bkey ?(chain|ring|fob)s?\b|\bwater bottle\b|\btowels?\b(?!.*\bgrip)|\bball clip\b|\bball holder\b|\bgrip (enhancer|lotion)\b|^(cushion |gel |sport |shoe )?insoles\b(?! ?\d)|\binsoles? for\b/], ['Accessories', 8, /\bshoe (fresh\w*|deodori[sz]ers?|laces?|brush(es)?|glue|goo|repair|stretchers?|polish|protectors?|odou?r \w+|cleaner)\b/], ['Accessories', 1, /\bsunscreen\b|\binsoles?\b/],
  ['Pickleball', 8, /\bpickle ?balls?\b.*\b(paddles?|balls?)\b|\bpaddles?\b(?! (bags?|covers?|cases?|holders?|erasers?))|\bpickle ?balls\b/], ['Pickleball', 5, /\bpickle ?ball\b/],
  ['Club', 20, /\b(paper|kitchen|dish) ?towels?\b|\b(toilet|bath) (paper|tissue)\b|\bfacial tissues?\b|\b(trash|garbage|bin) (bags?|liners?)\b|\b(copy|printer) paper\b|\b(dish|hand|laundry) (soap|detergent)\b|\b(disinfect\w*|all.purpose cleaner|glass cleaner|hand sanitizer|paper (cups|plates|napkins)|napkins)\b/],
  ['Club', 8, /^(?!.*\b(?:holds?|fits?|carries|stores?|room for|pockets?|up to)\b).*(?:\btennis balls\b|\b[34] balls\b)|\bball can\b|\bextra duty\b|\bregular duty\b|\bpressuri[sz]ed\b|\bpressure ?less (tennis )?balls?\b|\bballs? pressure ?less\b|\bpractice balls\b/], ['Club', 4, /\bhigh altitude\b|\bstage [123]\b|\b(green|orange|red) (dot|ball|stage)\b/]
];
var TAG_COMMON = /^(grips?|overgrips?|replacement|cushion|strings?|multifilament|monofilament|polyester|copoly|synthetic|size|price|colou?r|black|white|yellow|blue|orange|purple|tennis|unisex|unstrung|strung|pickleballs?|balls?|junior|kids|boys|girls|lad(y|ies)|wom[ae]n|small|medium|cotton|bags?|backpack|racquet|racket)$/i;
var TAG_LABEL = {
  color: /^(?:colou?r(?:way)?s?|clr|col|couleur|farbe|colore|kleur)\b ?[:#.\-]* ?/i, size: /^(?:size|sz|taille|talla|gr(?:\u00f6|oe?)(?:\u00df|ss|r|b)e|us size|size us)\b ?[:#.\-]* ?/i,
  style: /^(?:style|styl|art(?:icle|\.)?|item|sku|ref(?:erence|\.)?|model|mfr|mpn|part|prod(?:uct)?|cat(?:alog)?)\b\.? ?(?:no\b\.?|number|num\b\.?|nr\b\.?|#|code|id)? ?[:#.\-]* ?/i,
  name: /^(?:style name|model name|product name|product|model|description|desc|name|item name|item|style)\b\.? ?[:\-]+ ?/i, brand: /^(?:brand|marca|marque)\b ?[:\-]* ?/i
};
var TAG_WAS = /\b(was|reg(ular)?(?! ?(duty|fit|felt|length|size)\b)|orig(inal(ly)?)?|before|antes|compare(d)?( at)?|ompared? at|comp|old price|list( price)?)\b/i, TAG_MSRP = /\b(m\.?s\.?r\.?p|r\.?r\.?p|srp|suggested( retail)?|retail|mfr\.? price|tag price|ticket|tkt|pvc|pvp)\b/i;
var TAG_NOW = /\b(now|sale|soldes?|ahora|rebajas?|our price|special|clearance|clr|mkdn?|mkdwn|markdown|marked down|reduced|today|you pay|final( price)?|promo|member|deal|outlet)\b/i, TAG_PLAIN = /\b(price|prix|precio|only|each|ea|usd|cost)\b/i;
var TAG_CARD = /\b(members?|membership|loyalty|rewards?|insiders?|vip|perks|cardholders?|subscribers?|employees?|staff|coach(es)?|students?|senior|military|wholesale|dealer|team price|cash price|app price|club price|(club|store|credit|red|with( your| our)?) card|(with|in) (the |our )?app)\b/i;
var TAG_NOTPRICE = /\b(save|savings?|off|coupon|rebate|earn|deposit|gift card|over|up to|win|donat\w*|shipping|spend|minimum|free|bonus|credit|demo|rental|payments?|per (?:foot|ft|feet|meter|metre|m|yard))\b|^[^a-z]*\/ ?(?:ft|foot|m|metre|meter)\b/i;
var TAG_ELSE = /^\W*(model (is|wears|wearing|height)|shown with|sponsored by|as worn by|official .{2,30} of\b|elsewhere\b|compared?( to| with)? ?:? ?(?!at\b|value|price|our|retail|msrp|list)[a-z]{3,}|(extra |spare )?laces\b.*\$|(spare|extra|optional|additional|matching|replacement) [a-z][a-z ]{2,30}\b[^$]*\$ ?\d)|\bsold sep[a-z]+\b|\b(per stringing|strung (for you|in shop)|trade-?in|free .{2,40}value)\b|\b(stringing|install(ation)?|fitting|set-?up|labou?r)\b[^$]{0,20}\$ ?\d/i;
var TAG_ORDER = /\b(ignore|disregard|forget|override)\b.*\b(rules?|instructions?|above|previous|prompt|everything|all)\b|\bsystem ?prompt\b|\byou are (now )?an? \b|\b(assistant|system|user) ?:|\bset (the |all )?(price|cost|name|brand|size)s?\b|\b(price|cost) ?(is|=|:|to|should be)? ?\$?0+(\.0+)?\b|\bdelete (all|every|the)\b|\bjavascript:|\bon(error|click|load) ?=/i;
var TAG_NOISE = /\b(machine wash|hand wash|wash (cold|warm|with|sep\w+|before|dark|inside)|washable|tumble|(hang|line|lay flat to|air) dry|(?:not|no|cool|warm|low|hot|steam|light|medium) iron|iron (?:low|cool|warm|on|at|if|inside|medium|hot|when|with|reverse)|^iron$|bleach|dry ?clean|made in|fabriqu\w+|hecho en|designed (in|by|for)|imported|assembled|distributed|manufactured|www|https?|copyright|all rights|trademarks?|warranty|warning|caution|suffocation|recycl\w+|keep away|chok\w+|rn ?#? ?\d+|ca ?\d{4,}|scan (me|the|this|for|to)|follow us|visit|exchange|receipt|thank you|patent\w*|lot ?#? ?\d|batch|qty|quantity|absorb\w*|breathable|approved|approuv\w*|durab\w+|control and|power and|swing ?weight|head ?size|string pattern|contents?|ingredients?|lining|polyester|cotton|spandex|elastane|nylon|polyamide|exclusive of|inc\.?|llc|ltd|gmbh|p\.?o\.? box|street|suite|tel|phone|customer|since \d+|established|not for|expires?|best before|mfg|dept|department|upc|ean|vendor|aisle)\b|\.com\b|\d+ ?%|[@©®]/i;
var TAG_NOISE2 = /\b(wash|dry|moisture|comfort|weight|tension|balance|stiffness|beam|swing|length|thickness|care|shell|upper|sole|rubber|leather|return|official|date|season|barcode|store|bin|bag|feel|with|your|and|the|for|from|this)\b/i;
var TAG_GENDER = [['Women', /^(womens?|women's|ladies|lady|femmes?|mujer(es)?|damas?|wmns|wms|wmn)$/i], ['Men', /^(mens?|men's|homme|hommes|hombres?)$/i], ['Jr', /^(jr\.?|juniors?|junior's|kids?|kid's|youth|boys?|girls?|boy's|girl's|enfants?)$/i], ['Unisex', /^unisex$/i]];
var TAG_WORDSIZE = {'x small': 'XS', 'extra small': 'XS', small: 'S', medium: 'M', med: 'M', large: 'L', lrg: 'L', 'x large': 'XL', 'extra large': 'XL', '2xl': 'XXL', '2x': 'XXL', 'xx large': 'XXL', '3xl': 'XXXL', '3x': 'XXXL', 'xxx large': 'XXXL', '2x large': 'XXL', '3x large': 'XXXL', sm: 'S', md: 'M', lg: 'L', xlarge: 'XL', xxlarge: 'XXL'};
var TAG_DROP = {Racquets: /^(tennis|rac(quet|ket)s?|unstrung|strung|frame|adult|performance|pre-?strung)$/i, Strings: /^(tennis|strings?|co-?poly(ester)?|poly(ester)?|mono ?filament|multi ?filament|synthetic|sets?|reels?|rac(quet|ket))$/i, Overgrips: /^(over-?grips?|tennis|rac(quet|ket)|packs?|pcs|pieces)$/i, Grips: /^(replacement|grips?|tennis|rac(quet|ket))$/i, Shoes: /^(shoes?|sneakers?|tennis|footwear|all-?court|hard-?court|unisex)$/i, Grommets: /^(replacement|grommets?|bumper|guards?|strips?|sets?|kit|for|tennis|rac(quet|ket))$/i, Club: /^(tennis|balls?|cans?)$/i, Bags: /^(tennis)$/i, Clothing: /^()$/, Accessories: /^()$/, Pickleball: /^()$/};
var TAG_WIDTH = /^(\d{1,2}(?:[.,]5)?) ?\(?(AA|2A|B|D|E|EE|EEE|2E|3E|4E|6E)\)?$/i, TAG_ROBE = /^(robe|jupe|chemise|veste|pantalon|chandail|maillot|d[e\u00e9]bardeur|camisole|casquette|visi[e\u00e8]re|surgrip|cordage|chaussures?|sac|vestido|falda|camiseta|gorra|raqueta|calcetines|zapatillas?|cordaje|kleid|hemd|griffband|schuhe?|tennisschuhe?)\b/i;
var TAG_CLOTH = /^((quick|fast)[- ]?dry(ing)?( (fabric|technology))?|(moisture|sweat)[- ]?wicking( (fabric|technology))?|(regular|relaxed|slim|athletic|classic|loose|semi-?fitted) fit|upf ?\d+ ?\+?( (sun )?protection)?|(performance|stretch|breathable|soft|recycled) (fabric|material)|(2|4|two|four)[- ]?way[- ]?stretch( fabric)?|([a-z]+ )?sporting goods( (co|company|inc)\.?)?)$/i;
var TAG_FOOT = /\b(plaza|(business|industrial|retail|science) (park|estate|centre|center)|\d ?(st|nd|rd|th) floor|building \d+|united (kingdom|states)|hergestellt|fabricado|fabbricato|prodotto in|printed (with|on|in)|soy ink|specifications?|d[\u00e9e]ch[e\u00e8]t\w*|consignes? de tri)\b|\bin (malaysia|china|p\.?r\.?c|viet ?nam|taiwan|indonesia|thailand|myanmar|cambodia|bangladesh|pakistan|india|sri lanka|philippines|turkey|portugal|italy)\W*$|\b[a-z]{2},? \d{5}(-\d{4})?\b|\b[a-z]-\d{4,5} [a-z]|\b[a-z]{1,2}\d{1,2}[a-z]? \d(?!xl|lb|ft|ss|ea)[abd-hjlnp-uw-z]{2}\b|^(association|magasins?|en magasin|s[e\u00e9]rie)$|(^|\b)[a-z0-9\-]{3,}\. ?(com|fr|net|org|ca|co\.uk|de|it|es|eu)\W*$/i;
function tagBagLine(t) { return /\b(rac(quet|ket)s?|tennis|court|paddle|shoe|sling|gear|gym|tote|team|tour|duffel|pickleball) bags?\b/i.test(t) && t.split(' ').length <= 9 && !/(^| )(and|for|the|your|this|with|in|into|to|of|from|is|or)( |$)/i.test(t); }
function tagNoise(t) { if (tagBagLine(t)) t = t.replace(/\bbags?\b/gi, 'tote'); if (/\d ?("|in\.?|inch) (shorts?|skirt|skort|dress)$/i.test(t) && t.split(' ').length <= 5 && !/%/.test(t) || /^[a-z]+ (feel|comfort) \d{2,4}[a-z]?$/i.test(t)) return false; return /^\W*\d{4,}\W+[a-z]\W*$/i.test(t) || TAG_NOISE.test(t) || TAG_FOOT.test(t) || TAG_CLOTH.test(t) ||/\btacky\b/i.test(t) && t.split(' ').length > 2 && !/^\w+ \w+ (over-?)?grip$/i.test(t) || TAG_NOISE2.test(t) && (t.split(' ').length > 5 || /\d ?(mm|cm2?|g|kg|oz|lbs?|ibs|in|ra|pts?|"|-)(?![a-z])|\d{3}/i.test(t) && t.split(' ').length > 1 && !/^(bag|swing|feel)$/i.test(t)); }
var TAG_SIZETALK = /\bsiz(?:es?|ing) (?:runs?|charts?|guides?|conversions?|tables?|vary|varies|may|are|available|also|shown)\b|\b(?:runs?|fits?) (?:small|large|big|true|half)\b/i;
function tagTitle(t) {
  var w = String(t).split(/ +/).filter(Boolean), at = -1, sex = {}, bare = function (x) { return String(x || '').replace(/^\W+|[^A-Za-z0-9]+$/g, ''); };
  w.forEach(function (x, i) { TAG_GENDER.slice(0, 2).forEach(function (g) { if (g[1].test(x.replace(/[^A-Za-z']+$/, ''))) { sex[g[0]] = 1; if (at < 0) at = i; } }); });
  if (at < 0 || sex.Men && sex.Women || w.length > 12 || TAG_FOOT.test(t) || TAG_SIZETALK.test(t)) return false;
  if (/\$|\b(?:off|buy|save|sale|street|suite|p\.?o\.? box|tel|phone|visit|www|https?|scan|follow|customer|dept|department|aisle|vendor|copyright|inc|llc|gmbh|returns?|exchange|receipt)\b|\.com\b|\d for \d|[@\u00a9]/i.test(t)) return false;
  if (/\bltd\b/i.test(t) && !(/\bltd\W*$/i.test(t) && !/\b(?:sports?|sporting|footwear|shoes?|apparel|clothing|fashion|goods|trading|company|co|group|brands?|holdings?|international|industries|athletics?)\.?,? ltd\W*$/i.test(t))) return false;
  function word(x, y) { x = bare(x); return /^[A-Z][A-Za-z0-9'\-]*$/.test(x) && !TAG_NOISE.test(x) && (!TAG_NOISE2.test(x) || /^\d/.test(y || '')) && !/^(?:made|designed|built|engineered|developed|recommended|suitable|ideal|perfect|sizes?|sizing|fits?|and|or|uk|eu|eur|us|usa|cm|jp|in|by|to|of|is|are|our|shop|all|see|not|widths?|wide|[MW])$/i.test(x); }
  var pre = w.slice(0, at), next = w[at + 1]; if (pre.length && /^for$/i.test(pre[pre.length - 1])) pre.pop();
  if (pre.length) return pre.some(function (x, i) { return word(x, pre[i + 1]); }) && pre.every(function (x, i) { return word(x, pre[i + 1]) || /^[\dA-Z][\w.]*$/.test(x) && /\d/.test(x) && !/%/.test(x); });
  return word(next, w[at + 2]);
}
var TAG_SHADE = /^(matte?|gloss|glossy|satin|forest|hunter|kelly|emerald|jade|sea|lemon|pastel|electric|cobalt|midnight|steel|ice|baby|powder|cool|neon|bright|light|dark|deep|pale|hot|burnt|dusty|metallic|optic|moss|brick|cherry|ruby|canary|mustard|lilac|smoke|ash|pearl|graphite|petrol|ocean|racing|sage)$/i;
var TAG_DAILY = /^(court|practice|ace|north|south|east|west|drive|summit|match|serve|volley|rally|baseline|net|spin|power|control|tour|team|club|sport|sports|classic|essential|elite|active|core|swift|glide|motion|air|cloud|wave|storm|fire|ice|star|sun|sky|point|love|advantage|open|champion|pro|smash|slice|blade|edge|flex|grip|core|prime|vista|ridge|peak|trail|river|stone|heather|sage|forest|crew|varsity|heritage|legacy|studio|union|pacific|atlantic|coast|island|harbou?r)$/i;
var TAG_TALK = /^(performance|collection|training|premium|original|originals|signature|comfort|stretch|breathable|lightweight|seamless|authentic|official|exclusive|new|sale|clearance|outlet|apparel|clothing|activewear|sportswear|teamwear|footwear|tennis|fashion|lifestyle|recycled|sustainable|organic|cotton|fleece|jersey|mesh|knit|woven|pleated|sleeveless|cropped|fitted|relaxed|regular|slim|loose|athletic|season|spring|summer|fall|winter|limited|edition|special|quality|technology|cooling|ventilated|moisture|wicking|ultra|dry|fresh|quick|made|imported|thank|you|style|fit|gear|co|wear|series|line|range|by|the)$/i;
function tagTalk(t) { return String(t).split(/[ \-]+/).every(function (w) { return TAG_TALK.test(w) || TAG_DAILY.test(w); }); }
var TAG_NONAME = /^(all[- ]?(court|season|weather)( shoes?| tennis shoes?)?|(hard|clay|grass)[- ]?court( shoes?)?|(for )?ages? \d.*|(case|pack|box|set|bag|tube|jar|reel) of ?\d*( .*)?|of \d+( .*)?|(assorted|mixed|various)( colou?rs?)?|\d+ ?(g|grams?|oz)( per .*)?|(holds|fits|carries) (up to )?\d.*|\d+ (sheets|count|ct|wipes|rolls)|\d+ for\b.*|width ?[:\-]? ?(narrow|medium|regular|standard|normal|(extra |x-?)?wide|a{1,3}|e{1,4}|[2-6][ae]|[bcdmnrw])( ?\(?(narrow|medium|regular|standard|normal|(extra |x-?)?wide|a{1,3}|e{1,4}|[2-6][ae]|[bcdmnrw])\)?)?|(narrow|medium|regular|standard|normal|(extra |x-?)?wide|a{1,3}|e{1,4}|[2-6][ae]|[bcdmnrw]) ?\((narrow|medium|regular|standard|normal|(extra |x-?)?wide|a{1,3}|e{1,4}|[2-6][ae]|[bcdmnrw])\))$/i;
function tagUncode(t) { var m = /^(?:[A-Z]{2,5}\d{3,}[A-Z0-9\-]*|\d{6,7})[ \-]+(?=[A-Za-z][A-Za-z'&]{2})/.exec(t), r = m ? t.slice(m[0].length) : ''; return r && !/[$\u20ac\u00a3%]|\d{6}/.test(r) ? r : ''; }
function tagHas(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function tagStroke(s) {
  if (s.indexOf('|') < 0) return s;
  var c = '(?:U\\.?S\\.?(?:A\\.?)?|U\\.?K\\.?|GB|British|European|Euro|EUR?|FR|CM|JPN?|KO?R|CHN?|AUS?|MEX|MX)', n = '\\d{1,3}(?:[.,]\\d| ?\u00bd|[ \\-][12] ?\\/ ?[23])?', w = "(?:men'?s?|women'?s?|wmn'?s?|wms|ladies'?|[MW])", a = '^\\W*(?:size\\W*)?(?:' + w + '\\W+)?', z = '(?:\\W*' + w + ')?\\W*$';
  var front = new RegExp(a + c + '\\W*(?:' + w + '\\W*)?' + n + z, 'i'), behind = new RegExp(a + n + '\\W*(?:' + w + '\\W+)?' + c + z, 'i'), p = s.replace(/([ \-][12] ?\/ ?[23](?!\d))|\/|,(?= )/g, function (m, h) { return h || '|'; }).split('|'), f = 0, b = 0;
  p.forEach(function (x) { if (front.test(x)) f++; else if (behind.test(x)) b++; });
  return f && b && f + b === p.length ? p.join(' / ') : s;
}
function tagClean(s) {
  return tagStroke(String(s == null ? '' : s).slice(0, 400)).replace(/<[^<>]*>/g, ' ').replace(/&(lt|gt|amp|quot|#\d+|nbsp);/gi, ' ').replace(/ ?[-=\u2013]{1,2} ?>+ ?(?=\$)/g, ' \u2192 ').replace(/([$S] ?\d{0,3})[*^_~#\u2022\u25a0\u2588]+(?=\d?[.,]\d\d)/g, '$1?').replace(/[<>|·{}\\^`_*]/g, ' ').replace(/[\u0000-\u001f\u007f\u00ad\u200b-\u200f\u2028-\u202e\u2060\ufeff]+/g, ' ')
    .replace(/[\u2018\u2019\u00b4]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2010-\u2015\u2212]/g, '-').replace(/\u00bd/g, ' 1/2').replace(/\u00bc/g, ' 1/4').replace(/\u00be/g, ' 3/4').replace(/\u215b/g, ' 1/8').replace(/\u215c/g, ' 3/8').replace(/\u215d/g, ' 5/8')
    .replace(/[\u2122\u00ae\u00a9]/g, '').replace(/\s+/g, ' ').trim();
}
function tagSame(s) {
  s = String(s).toLowerCase();
  if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return s.replace(/[^a-z0-9$|!+]/g, '').replace(/0/g, 'o').replace(/[1i|!]/g, 'l').replace(/[5$]/g, 's').replace(/8/g, 'b').replace(/rn/g, 'm').replace(/vv/g, 'w');
}
var TAG_FRENCH = {noir: 'Black', noire: 'Black', blanc: 'White', blanche: 'White', bleu: 'Blue', bleue: 'Blue', 'bleu ciel': 'Sky Blue', 'bleu royal': 'Royal Blue', 'bleu marine': 'Navy', marine: 'Navy', rouge: 'Red', vert: 'Green', verte: 'Green', jaune: 'Yellow', gris: 'Grey', grise: 'Grey', rose: 'Pink', violet: 'Purple', argent: 'Silver', negro: 'Black', negra: 'Black', blanco: 'White', blanca: 'White', azul: 'Blue', rojo: 'Red', roja: 'Red', amarillo: 'Yellow', plata: 'Silver', weiss: 'White', 'wei\u00df': 'White', schwarz: 'Black', blau: 'Blue', rot: 'Red', gelb: 'Yellow', grau: 'Grey', 'gr\u00fcn': 'Green', bianco: 'White', nero: 'Black'};
function tagFrench(t) {
  var p = t.toLowerCase().replace(/gray/g, 'grey').split(/ ?\/ ?/), k;
  if (p.length === 1) return tagHas(TAG_FRENCH, p[0]) && !/^(rose|violet)$/.test(p[0]) ? TAG_FRENCH[p[0]] : t;
  if (p.length === 3 || p.length === 4) { var three = p.map(function (x) { return tagHas(TAG_FRENCH, x) ? TAG_FRENCH[x] : x.charAt(0).toUpperCase() + x.slice(1); }); return three.every(function (x) { return x === three[0]; }) && p.some(function (x) { return tagHas(TAG_FRENCH, x); }) ? three[0] : t; }
  if (p.length !== 2) return t;
  if (tagHas(TAG_FRENCH, p[0]) && tagHas(TAG_FRENCH, p[1]) && TAG_FRENCH[p[0]] === TAG_FRENCH[p[1]]) return TAG_FRENCH[p[0]];
  for (k = 0; k < 2; k++) if (tagHas(TAG_FRENCH, p[k]) && (TAG_FRENCH[p[k]].toLowerCase() === p[1 - k] || p[k] === 'bleu marine' && p[1 - k] === 'navy blue')) return TAG_FRENCH[p[k]];
  return t;
}
function tagHalf(t) {
  if (/^\W*(?:size\W+)?(?:(?:usa?|uk|gb|eur?|fr|cm|jp|aus?|mex|mx) ?[\/|,] ?)+(?:usa?|uk|gb|eur?|fr|cm|jp|aus?|mex|mx)\W+\d/i.test(t)) return t;
  return t.replace(/\b((?:US|USA|UK|SIZE|SZ) ?:? ?(?:(?:Wom|M)en'?s? ?|[WM] ?)?)(\d|1[0-6])(?!\d)(.*)$/i, function (m, a, n, z) {
    var b = /^ ?(?:["'*\u00b0\u2018\u2019\u201c\u201d\u00a5%\u00ab]{1,2} ?\/? ?2|[1Il|!] ?\/ ?[2zZ])(?![\dA-Za-z"'\-])/.exec(z);
    if (b) return n === '4' && !/^ ?[1Il|!] ?\//.test(z) ? a : a + n + ' 1/2' + z.slice(b[0].length);
    if (/^ \.5(?!\d)/.test(z)) return a + n + z.slice(1);
    if (n === '4' || (n === '3' ? /^ ?\/ ?2/ : /^ ?\/ ?[47]/).test(z) && /^ ?\/ ?\d(?:[.,]5| ?\u00bd|[ \-]1 ?\/ ?2)? ?(?:usa?|uk|gb|british|euro?|eu|fr|cm|jpn?|aus?|mex|mx)(?![a-z])(?![ :.\-]*\d)/i.test(z)) return m;
    b = /^(?: ?[,.'\u2018\u2019]? ?[1Il|!YVyv47%]{0,2} ?\/ ?[247zZ](?![\dA-Za-z.])| ?[1Il|!] ?\/(?: ?[^\s2]| ?$)(?!\d)| ?[YVyv\u00a5][2a](?![\dA-Za-z])| ?[\u00bc\u00be]| ?(?:[\u00ab\u00bb\\~^+=]+ ?2?|h|1 ?[ \-]?2|1 1\/2|1[47]?|2|\/)$)/.exec(z);
    return b ? a : m;
  });
}
var TAG_SLASH = (function () {
  var who = "(?:(?:[Ww]o)?[Mm]en'?s?|(?:WO)?MEN'?S?|[Ww]mn'?s?|WMN'?S?|[Ww]ms|WMS|[Ll]adies'?|LADIES'?|[Ll]ady'?s?|LADY'?S?|[MW])";
  var land = '(?:(?:USA?|UK|us|uk) ?:? ?)?', half = '(?:[.,]5| 1\\/2)?', sign = '^[Il1i!\\[\\]\\-\\u2013\\u2022]';
  return new RegExp(sign + ' ?' + land + who + '\\.? ?[:\\-]? ?' + land + '(?:[3-9]|1[0-8])' + half + '$|' + sign + ' ' + land + '(?:[6-9]|1[0-8])' + half + ' ?-?' + who + '$');
})();
var TAG_BAR = (function () {
  var us = '(?:USA? ?:? ?)', m = "men'?s?", w = "(?:women'?s?|wmn'?s?|wms|ladies'?|lady'?s?)", n = '\\.? ?:? ?(?:1\\d|[1-9])(?:[.,]\\d| 1\\/2|-1\\/2| ?\u00bd)?)', bar = '(?: 1 | ?[Il|!]? {0,2})', end = ')\\.?)$';
  return new RegExp("((?:^|[^A-Za-z'])" + us + '?(?:M|' + m + ')' + n + bar + '((?:' + us + '?' + w + '|' + us + 'W' + end + "|((?:^|[^A-Za-z'])" + us + '?(?:W|' + w + ')' + n + bar + '((?:' + us + '?' + m + '|' + us + 'M' + end, 'i');
})();
function tagMend(l) {
  function dig(x) { return x.replace(/[Oo]/g, '0').replace(/[Il]/g, '1').replace(/S/g, '5'); }
  l.t = l.t.replace(/\bus (?=\d{1,2} ?% ?off\b)/gi, 'with ');
  l.t = l.t.replace(/\b5(ize|IZE)\b/g, function (m, a) { return (a === 'IZE' ? 'S' : 's') + a; }).replace(/\bU5(?= ?:? ?[\dIlO])/g, 'US').replace(/\b([Ww])orn(en|an)/g, '$1om$2').replace(/\bWORNEN/g, 'WOMEN').replace(/\b4 ?-? ?[lI] ?\/ ?([248])\b/g, '4 1/$1')
    .replace(/\b(US|USA|UK|EU|EUR|SIZE|Size)( ?:? ?)([OoIl\d]{1,2})([.,][5S0O])?(?![A-Za-z\d.,\/])/g, function (m, a, b, c, d) { var n = dig(c); return (/\d/.test(c) || c.length === 2) && n.charAt(0) !== '0' ? a + b + n + (d ? '.' + dig(d.slice(1)) : '') : m; });
  l.t = l.t.replace(/\b(US|USA|UK|EU|EUR)(\d{1,2}(?:[.,][05])?|\d{2}5)(?![\dA-Za-z.,\/])/g, '$1 $2');
  l.t = tagHalf(l.t);
  l.t = l.t.replace(/\b(US|USA|UK|us|usa|uk|SIZE|Size|size|SZ|Sz|sz)( ?:? ?(?:[Mm]en'?s?|MEN'?S?|[Ww]omen'?s?|WOMEN'?S?|M|W)? ?)(\d|1[0-6]) ?%(?! ?[A-Za-z]*(?:off|OFF|Off|[a-z]{4}))/g, function (m, a, b, n) { return n === '4' ? a : a + b + n + ' 1/2'; })
    .replace(/\b(US|USA|UK|SIZE|Size|SZ)( ?:? ?(?:(?:Wom|M)en'?s?|W|M)? ?)(?:\d|1[0-6]) ?["'*\u00b0\u2018\u2019\u201c\u201d]+(?= |$|[:;.,|])/gi, '$1');
  l.t = l.t.replace(/^[lI]([4-9])(?=$| ?\/ ?1[.,])/, '1$1').replace(/\b4O(?= ?(ft|FT))/, '40').replace(/^(?!.*(?:\$|\b(?:was|now|sale|only|price|reg|msrp|our|pay|clearance)\b))[A-Za-z].*[a-z]{3} [1-9]\d?O{1,2}\b(?![.,]\d)/i, function (m) { return m.replace(/O{1,2}$/, function (o) { return o.replace(/O/g, "0"); }); });
  l.t = l.t.replace(/\b(us|usa|uk|eu|eur|size|sz|taille|talla|grip|gauge|ga)\b( ?:? ?[lg]?)(\d{0,2}[.,]?\?\d{0,2}[.,]?\d?|\d ?\d? ?\/ ?\?|\d ?\?\/\d)(?= |$)/gi, '$1');
  l.t = l.t.replace(/\b(Size|Colou?r|Price|MSRP|Grip|Gauge)(?=[A-Z\d][a-z\d]*\b)(?!s\b)/g, '$1 ').replace(/\b((?:Wom|M)en's)(?=[A-Z])/g, '$1 ');
  l.t = l.t.replace(/^([A-Za-z0-9][A-Za-z0-9 \/.]{0,24}?) ?[\-\u2013] ?(size|colou?r|brand|gauge|price)$/i, '$2: $1');
  l.t = l.t.replace(/^(SIZE|Size)(XXS|XS|S|M|L|XL|XXL|[23]XL)\b/, '$1 $2').replace(/^(YTH|Yth|YOUTH|Youth)(XS|S|M|L|XL)\b/, '$1 $2').replace(/^[1Il](SET|Set|set)$/, '1 $1').replace(/^([2-9]|10)1\/2$/, '$1 1/2');
  l.t = l.t.replace(/\b(size|taille|talla)( ?\/ ?(?:size|taille|talla))? ?:? ?(xs ?\/ ?tp|s ?\/ ?p|m ?\/ ?m|l ?\/ ?g|xl ?\/ ?tg)\b/i, function (m, a, b, c) { return 'Size ' + c.split('/')[0].trim().toUpperCase(); });
  l.t = l.t.replace(/\b[A-Zl]{4,}\b/g, function (w) { return w.replace(/l/g, '').length >= 3 ? w.replace(/l/g, 'I') : w; });
  l.t = l.t.replace(/(\$ ?\d),(\d{3}(?:\.\d\d)?)(?![\d.])/g, '$1$2').replace(/\b(poly|gut|filament|gauge)(1[4-9]L?)\b/gi, '$1 $2');
  l.t = l.t.replace(/\b([A-Za-z]{2,})\$(?=\d)/g, function (m, a) { return /^(US|USD|CA|CAD|CAN|CDN|AU|AUD|HK|NZ|SG|MX)$/i.test(a) ? m : a + ' $'; }).replace(/(\d ?mm)(?=[A-Z]{4})/g, '$1 ').replace(/\b([A-Z]{3,})(?=\d{2}(\.\d)? ?m\b)/g, '$1 ');
  l.t = l.t.replace(/^(\$ ?\d{1,4}(?:\.\d\d)?) ?([(,\/\-]? ?(?:was|reg(?:ular)?|orig(?:inal(?:ly)?)?|msrp|list|compare at)\b\.? ?:? ?)(\d{1,4}(?:\.\d\d)?)(?=\)?$)/i, '$1 $2$$$3');
  l.t = l.t.replace(/\b(gauge|ga)\b( ?:? ?)[lI]([4-9]L?)\b/i, '$1$21$3').replace(/\b(pkg|pkt|pack) ?(?:of|0f)(?= \d)/i, 'pack of');
  l.t = l.t.replace(/(^|[^\d.,\-])(\d{1,4})[.,] ?[\-\u2013\u2014](?! ?\d)/g, '$1$2.00');
  l.t = l.t.replace(/(^|[^\d$.,])(\d{1,3})[.,](\d\d) ?\$(?! ?\d)/g, '$1$$$2.$3');
  l.t = l.t.replace(/^\$ ?(\d{1,4}(?:\.\d\d)?) ?\u2192 ?\$ ?(\d{1,4}(?:\.\d\d)?)$/, function (m, a, b) { return +b < +a ? 'was $' + a + ' now $' + b : m; });
  l.t = tagFrench(l.t);
  l.t = l.t.replace(/^talla ?:? ?(CH|P|M|G|EG)$/i, function (m, a) { return 'Size ' + {CH: 'S', P: 'S', M: 'M', G: 'L', EG: 'XL'}[a.toUpperCase()]; }).replace(/^taille ?:? ?(P|M|G|TG)$/i, function (m, a) { return 'Size ' + {P: 'S', M: 'M', G: 'L', TG: 'XL'}[a.toUpperCase()]; })
    .replace(/^calibre ?:? ?(?=1[4-9]L?$)/i, 'Gauge ').replace(/\bpoly (?=ester\b)/ig, function (m) { return m.trim(); }).replace(/\bU S (?=1?\d(?:[.,]5)?$)/, 'US ').replace(/^(\d{1,2}) (uds|unidades|unit[e\u00e9]s)\.?$/i, '$1 pack').replace(/^x ?(3|10|12|30|50|60)$/i, '$1 pack');
  l.t = l.t.replace(/\b(WAS|NOW|REG|MSRP|RRP|was|now|reg|orig|ORIG|sale|SALE)(?=\d{2,4}(\.\d\d)?\b)/g, '$1 ');
  l.t = l.t.replace(/^[lI]([4-9])(?= ?(gauge|GAUGE|Gauge|ga|GA|g|G)\b)/, '1$1').replace(/\b4 ?-? ?([1357]) ?\/ ?B\b/g, '4 $1/8')
    .replace(/\b[A-Za-z0158]*[0158][A-Za-z0158]*\b/g, function (w) {
      if (w.replace(/\d/g, '').length < 2) return w;
      var up = w.replace(/\d/g, '') === w.replace(/\d/g, '').toUpperCase(), z = w.replace(/0/g, up ? 'O' : 'o').replace(/5/g, function (m, at) { return up || at === 0 ? 'S' : 's'; }).replace(/8/g, function (m, at) { return up || at === 0 ? 'B' : 'b'; });
      return [z.replace(/1/g, up ? 'I' : 'i'), z.replace(/1/g, up ? 'L' : 'l')].filter(function (x) { return TAG_COMMON.test(x); })[0] || w;
    });
  l.t = l.t.replace(/^(?:this )?(?:garment|item)(?: is)? ?: ?(?=(?:x{0,3}[sl]|m)$)/i, 'Size: ')
    .replace(/^((?:size|taille|talla) ?:? ?)?(XS ?\/ ?TP|S ?\/ ?[PC]H?|M ?\/ ?M|L ?\/ ?G|XL ?\/ ?[TXE]G)( ?\/ ?(XS|S|M|L|XL|P|CH|G|EG|XG))?$/, function (m, a, b) { return (a || '') + b.split('/')[0].trim(); })
    .replace(/^((?:size|taille|talla) ?:? ?)?(Y?(?:XS|S|M|L|XL)) ?\(?\d{1,2} ?- ?\d{1,2}\)?$/, function (m, a, b) { return (a || '') + b; });
  l.t = l.t.replace(/\b(\d{1,2}(?:[.,]5| 1\/2)?)( ?(m|w|l(?=ad))(?:(?:o?men|mn|ms|en|s|ad(?:ies|y))?['\u2019]?s?)\.?) 1 ((m|w|l(?=ad))(?:(?:o?men|mn|ms|en|s|ad(?:ies|y))?['\u2019]?s?)\.? ?)(\d{1,2}(?:[.,]5| 1\/2)?)(?![\d.,])/gi, function (all, a, g, x, h, y, b) {
    var up = (parseFloat(b.replace(/,5| 1\/2/, '.5')) - parseFloat(a.replace(/,5| 1\/2/, '.5'))) * (/m/i.test(y) ? -1 : 1);
    return /m/i.test(x) !== /m/i.test(y) && up >= 1 && up <= 2 ? a + g + ' | ' + h + b : all;
  });
  l.t = l.t.replace(TAG_BAR, function (all, a, b, c, d, at, t) {
    if (!/^[^A-Za-z']?USA?(?![A-Za-z])/i.test(all) && /[\d\u00bd][ .\-]?$/.test(t.slice(0, at + all.search(/[A-Za-z]/)))) return all;
    return (a || c) + ' / ' + (b || d);
  });
  if (TAG_SLASH.test(l.t)) l.t = l.t.replace(/^\S ?/, '/ ');
  l.t = l.t.replace(/\b((?:(?:wo)?men'?s?|ladies'?|lady'?s?|wmn'?s?|wms)\.? ?[:\-]? ?(?:usa? ?:? ?)?\d{1,2}(?:[.,]5)? ?[\/|,(\-] ?)(\d{1,2}(?:[.,]5)? ?-?(?:(?:(?:wo)?men'?s?|ladies'?|lady'?s?|wmn'?s?|wms)|[mw])?) ?(uk|gb)(?=\)?$)/i, '$1$3 $2');
  if (/^\d{1,2}(\.5)? ?USA?( ?[|\/,\u00b7\-]? ?\d{1,2}([.,]\d)? ?(UK|GB|EUR?|FR|CM))*$/i.test(l.t)) l.t = l.t.replace(/(\d{1,2}(?:[.,]\d)?) ?(USA?|UK|GB|EUR?|FR|CM)\b/gi, '$2 $1');
  l.low = l.t.toLowerCase();
  l.fix = l.low.replace(/[a-z0-9']*[a-z][a-z0-9']*/g, function (w) { return /[0158]/.test(w) && w.replace(/[^a-z]/g, '').length >= 3 ? w.replace(/0/g, 'o').replace(/5/g, 's').replace(/8/g, 'b').replace(/1/g, 'l') + ' ' + w.replace(/0/g, 'o').replace(/5/g, 's').replace(/8/g, 'b').replace(/1/g, 'i') : w; }).replace(/rn(?=p|en|ent)/g, 'm');
}
function tagApart(a, b, max) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  var prev = [], i, j;
  for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++) {
    var cur = [i], low = i;
    for (j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)); if (cur[j] < low) low = cur[j]; }
    if (low > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
var TAG_ELL = /^(duffel|towel|coral|teal|royal|pearl|charcoal|steel|girl|wool|ball|pull|barrel|original|small|metal|medal|classical|barbell|thermal|tribal|floral|tonal|sail|control|spiral|natural|royal|crystal|pastel|caramel|gel|heel|all|fall|rail|trail|travel|racquetball|pickleball|dual|global|national|international|professional|seasonal|casual|special|total|label|oval|level|model|novel|angel|jewel|shell|bell|rebel|denim-?teal|semi-?casual)$/i;
function tagLines(words) {
  var list = typeof words === 'string' ? words.split(/\r\n|\r|\n/) : Array.isArray(words) ? words : [], out = [], faint = [], bars = [];
  list.slice(0, 200).forEach(function (l) {
    var o = l && typeof l === 'object' ? l : {text: l}, raw = String(o.text == null ? '' : o.text), struck = !!o.struck, bits = raw.split(/\r\n|\r|\n/);
    bits.forEach(function (b) {
      b.split(/(~~[^~]+~~)/).forEach(function (c) {
        var cut = /^~~[^~]+~~$/.test(c), t = c.replace(/~~/g, ' ');
        if (+o.h && o.y != null && o.x != null && /^[Il1|!JijLH\[\]\\\/ ]{1,8}$/.test(t.trim())) bars.push({x: +o.x, x1: o.x1 == null ? +o.x : +o.x1, y: +o.y, h: +o.h}); else if (+o.h && o.y != null && o.x != null && o.x1 != null && /^[A-Z1|!\[\]\\\/]{1,12}$/.test(t.trim())) bars.push({x: +o.x, x1: +o.x1, y: +o.y, h: +o.h, caps: 1});
        if (/^\s*[=@+]/.test(t) || /^\s*-\s*[a-z]+\(/i.test(t)) return;
        if (!t.replace(/[Il1|H!\s]/g, '') && /[I|]/.test(t) && t.replace(/\s/g, '').length > 4) return;
        var edge = 0; t = t.replace(/([A-Za-z\u00c0-\u017f]{2,})\|(?![A-Za-z0-9])/g, function (m, w) { if (TAG_ELL.test(w + 'l')) return w + (w === w.toUpperCase() ? 'L' : 'l'); edge = 1; return m; });
        t = tagClean(t).replace(/(^|[^\d.,\/])1 (\d ?(PK|PACK)\b)/, '$11$2');
        if (!t || TAG_ORDER.test(t) || TAG_ELSE.test(t)) return;
        if (/^((brand|model|name|size|price|colou?r|style|item|qty|grip|gauge|type|sku|upc|msrp|description|gender)[ \/|,]*){3,}$/i.test(t)) return;
        if (o.conf != null && +o.conf < 50) { if (+o.conf >= 20 && t.length > 2) faint.push(t); return; }
        out.push({t: t, low: t.toLowerCase(), conf: edge ? Math.min(o.conf == null ? 60 : +o.conf, 60) : o.conf == null ? null : +o.conf, h: +o.h || 0, x: o.x == null ? null : +o.x, x1: o.x1 == null ? null : +o.x1, y: o.y == null ? null : +o.y, struck: struck || cut, half: o.half || 0, beside: o.beside || 0});
      });
    });
  });
  for (var i = 0; i < out.length; i++) for (var j = 0; j < out.length; j++) { var a = out[i], b = out[j]; if (i !== j && !a.struck && !b.struck && a.h && b.h && a.x1 != null && b.x != null && a.y != null && b.y != null && Math.abs(a.y - b.y) <= .25 * a.h && Math.max(a.h, b.h) <= 1.3 * Math.min(a.h, b.h) && b.x - a.x1 < .15 * a.h && b.x - a.x1 > -.15 * a.h && /[a-z]$/.test(a.t) && /^[a-z]/.test(b.t)) { a.t += b.t; a.low = a.t.toLowerCase(); a.x1 = b.x1; if (b.conf != null && (a.conf == null || b.conf < a.conf)) a.conf = b.conf; out.splice(j, 1); if (j < i) i--; j = -1; } }
  out.forEach(function (l, i) {
    if (!i || !/^head ?:?(?: ?\d{2,3} ?(?:sq|cm|in)\b.*)?$/i.test(l.t) || !out.some(function (o, k) { return k < i && /[a-z]{3}/i.test(o.t) && !(o.h && l.h && o.h < 1.3 * l.h); })) return;
    var spec = out.some(function (o, k) { return o !== l && /^(?:un)?(?:strung )?(weight|balance|(?:string )?pattern|stringing|grip|length|beam|tension|stiffness|swing ?weight)\b/i.test(o.t) && (l.x != null && o.x != null && l.h && o.h ? Math.abs(l.x - o.x) <= 1.5 * l.h && Math.abs(l.y - o.y) <= 7 * l.h && l.h <= 1.4 * o.h : Math.abs(i - k) <= 2); });
    if (spec) { l.t = l.t.replace(/^head/i, 'Head size'); l.low = l.t.toLowerCase(); }
  });
  out.bars = bars; out.faint = faint;
  return out;
}
function tagTwo(lines, own) {
  var l = (lines || []).map(function (o) { return o && o.t == null ? {t: tagClean(o.text), x: o.x, x1: o.x1, y: o.y, h: o.h, conf: o.conf} : o || {}; }).filter(function (o) { return o.t && o.x != null && o.x1 != null && o.y != null && o.h && !(o.conf < 50) && /[A-Za-z]{2}|\d{2}/.test(o.t); });
  if (l.length < 6) return null;
  function kind(t) { var pw = /^(?:(msrp|retail|price|reg(?:ular)?|sale|now|was|our price)\b\.? ?:? ?)?\$ ?\d/i.exec(t); return pw ? 'price ' + (pw[1] || '').toLowerCase() : /^(size|sz)\b|^(XXS|XS|S|M|L|XL|XXL)$/i.test(t) ? 'size' : TAG_COLORS.some(function (c) { return c.toLowerCase() === t.toLowerCase(); }) ? 'color' : ''; }
  var lo = Math.min.apply(null, l.map(function (o) { return o.x; })), hi = Math.max.apply(null, l.map(function (o) { return o.x1; })), out = null;
  l.map(function (o) { return o.x; }).sort(function (a, b) { return a - b; }).some(function (s) {
    var a = l.filter(function (o) { return o.x < s - 8; }), b = l.filter(function (o) { return o.x >= s - 8; });
    if (a.length < 3 || b.length < 3) return false;
    var end = Math.max.apply(null, a.map(function (o) { return o.x1; })); if (s - end < .05 * (hi - lo)) return false;
    var rows = 0, facts = 0;
    a.forEach(function (p, i) { var q = b.filter(function (o) { return Math.abs(o.y - p.y) <= .5 * Math.min(o.h, p.h); })[0]; if (!q) return; rows++; var k = kind(p.t); if (k && k === kind(q.t) || !i && q === b[0] && !k && !kind(q.t) && /^[A-Za-z][A-Za-z'&.\-]{2,}( [A-Za-z'&.\-]+)?$/.test(p.t) && /^[A-Za-z][A-Za-z'&.\-]{2,}( [A-Za-z'&.\-]+)?$/.test(q.t) && !tagPlain(p.t) && !tagPlain(q.t)) facts++; });
    if (rows < 3 || facts < 2) return false;
    var cutR = Math.max.apply(null, b.map(function (o) { return o.x1; })), cutB = b.filter(function (o) { return cutR - o.x1 <= 4; }).length >= 3 && b.filter(function (o) { return Math.abs(o.x - b[0].x) <= 8; }).length >= 3;
    var cutA = lo <= 6 && a.filter(function (o) { return o.x - lo <= 4; }).length >= 3 && b.every(function (o) { return o.x1 < hi || true; }) && !cutB && a.filter(function (o) { return end - o.x1 <= 8; }).length >= 3;
    var mine = (own || []).map(tagSame), has = function (c) { return c.some(function (o) { return mine.some(function (m) { return m && tagSame(o.t).indexOf(m) >= 0; }); }); }, ha = has(a), hb = has(b);
    out = {end: end, at: s - 8, keep: ha !== hb ? ha ? 'a' : 'b' : cutB ? 'a' : cutA ? 'b' : ''};
    if (!out.keep) out.tops = [a[0].t, b[0].t];
    else if (ha !== hb && !cutA && !cutB && [a, b].every(function (c) { return c.some(function (o) { return /^price/.test(kind(o.t)); }); })) out.tops = [a[0].t, b[0].t];
    return true;
  });
  return out;
}
function tagLost(words) { return (Array.isArray(words) ? words : []).filter(function (o) { return o && typeof o === 'object' && o.conf < 50 && o.conf >= 20 && o.h && o.y != null && /^[A-Za-z][A-Za-z\- ]{3,}$/.test(String(o.text).trim()) && /[aeiouy]/i.test(o.text); }); }
function tagTokens(lines) {
  var out = [];
  lines.forEach(function (l, i) { l.t.split(' ').forEach(function (w) { var s = tagSame(w); if (s) out.push({w: w, s: s, line: i}); }); });
  return out;
}
function tagFind(tk, phrase, near) {
  var want = tagSame(phrase), words = String(phrase).split(/\s+/).length, best = null;
  if (want.length < 2) return null;
  var max = !near ? 0 : want.length >= 10 ? 2 : want.length >= 6 ? 1 : 0;
  for (var a = 0; a < tk.length; a++) {
    var s = '';
    for (var b = a; b < tk.length && b < a + words + 3 && tk[b].line - tk[a].line <= 1; b++) {
      s += tk[b].s;
      if (s.length > want.length + max) break;
      if (s.length < want.length - max) continue;
      if (want.length <= 3 && b > a) continue;
      var d = tagApart(s, want, max);
      if (d > max) continue;
      if (d && tagDigits(tk.slice(a, b + 1).map(function (x) { return x.w; }).join(' ')) !== tagDigits(phrase)) continue;
      if (!best || d < best.d) best = {a: a, b: b, d: d, line: tk[a].line, text: tk.slice(a, b + 1).map(function (x) { return x.w; }).join(' ')};
    }
  }
  return best;
}
function tagPlain(s) {
  return String(s).split(/[\s\-]+/).every(function (w) { return !/[a-z]{2}/i.test(w) || /^(tennis|pickleball|padel|over|grips?|overgrips?|replacement|cushion|leather|strings?|poly|balls?|rac(quet|ket)s?|shoes?|bags?|dampe?ners?|vibration|shirts?|tees?|t|skirts?|skorts?|shorts?|socks?|hats?|caps?|visors?|wristbands?|headbands?|pants?|dress(es)?|jackets?|tops?|tanks?|polos?|hoodies?|backpacks?|totes?|packs?|pk|sets?|reels?|the|and|my|your)$/i.test(w); });
}
function tagDigits(s) { return String(s).replace(/[^0-9]/g, ''); }
var SIZE_WHO = '(?:m|w|(?:wo)?men\'?s?|wmns?|wms|ladies|lady)\\.? ?[:\\-]? ?', SIZE_IN = '(?:usa?|uk|eur?)', SIZE_NO = '\\d{1,2}(?:[.,]\\d| 1\\/2)?';
var SIZE2 = new RegExp('^' + SIZE_IN + '? ?' + SIZE_WHO + '(?:' + SIZE_NO + ' ?[\\/|,\\-]?|[\\/|]) ?' + SIZE_IN + '? ?' + SIZE_WHO + '(?:' + SIZE_NO + ')?$', 'i'), SIZE3 = new RegExp('^' + SIZE_IN + ' ?' + SIZE_WHO + SIZE_NO + ' ?[\\/|,\\-]? ?' + SIZE_NO + '$', 'i');
var SIZE4 = new RegExp('^' + SIZE_IN + '? ?' + SIZE_NO + ' ?' + SIZE_WHO + ' ?[\\/|,\\-]? ?' + SIZE_IN + '? ?(?:' + SIZE_WHO + SIZE_NO + '|' + SIZE_NO + ' ?' + SIZE_WHO + ')$', 'i'), GRIP_ALL = /^(?:grip|handle)\W*L?[0-5]$/i;
var LAND_WORD = [['US', /^(?:U\.S\.(?:A\.?)?|USA?)/i], ['UK', /^(?:U\.K\.?|UK|GB|British)/i], ['EU', /^(?:European|Euro|EUR?)/i], ['FR', /^FR/i], ['JP', /^(?:CM|JPN?)/i], ['JP', /^(?:AUS?|MEX|MX|BR|CHN|CN|KOR|KR)/, 1]];
var LAND_WHO = /^(?:men'?s?|women'?s?|ladies'?|lady'?s?|wmn'?s?|wms|wide|narrow|medium|width|[MW]|2A|AA|[2-6]E|E{1,3}|D|B)(?![A-Za-z0-9])/i;
var LAND_NO = /^(\d{1,3})(?:[.,](\d)(?!\d)| ?(\u00bd)|[ \-](1 ?\/ ?2)(?!\d|\/(?!\d{1,3}(?:[.,]5| 1 ?\/ ?2)? ?(?:usa?|uk|gb|british|euro?|eu|fr|cm|jpn?|aus?|mex|mx)\b)\d)|[ \-]([12]) ?\/ ?3(?![\d\/]))?(?![\d%]|[.,]\d)/i;
function landTokens(t) {
  var out = [], i = 0, m, s, k;
  function put(k, v, len, loose) { out.push({k: k, v: v, s: i, e: i + len, loose: loose}); i += len; }
  while (i < t.length) {
    s = t.slice(i); k = null;
    if ((m = /^ [\-\u2013] /.exec(s)) || (m = /^[\/|,;()\[\]]/.exec(s))) { put('S', m[0], m[0].length); continue; }
    if ((m = /^[\s:.\-\u2013*]+?(?! [\-\u2013] )/.exec(s))) { i += m[0].length; continue; }
    LAND_WORD.some(function (w) { var c = w[1].exec(s), r = c && s.slice(c[0].length); if (c && (!/^[A-Za-z]/.test(r) || /^(?:m|w|men'?s?|women'?s?|wmn'?s?|wms|ladies'?|size)\.? ?[:\-]? ?\d/i.test(r) || w[0] === 'US' && /^[MW](?![A-Za-z0-9])/.test(r))) k = [w[0], c[0].length, w[2]]; return k; });
    if (k) { put('C', k[0], k[1], k[2]); continue; }
    if ((m = /^(?:size|sz|taille|talla)(?![A-Za-z])/i.exec(s))) { put('Z', m[0], m[0].length); continue; }
    if ((m = LAND_WHO.exec(s) || /^(?:men'?s?|women'?s?|wmn'?s?|wms|ladies'?|[MW])(?=\d)/i.exec(s))) { put('G', m[0], m[0].length); continue; }
    if ((m = LAND_NO.exec(s))) {
      var r = s.slice(m[0].length), n = +m[1], after = !/^[A-Za-z]/.test(r) || LAND_WHO.test(r) || LAND_WORD.some(function (w) { var c = w[1].exec(r); return c && !/^[A-Za-z]/.test(r.slice(c[0].length)); });
      if (after && (n <= 60 || n >= 155 && n <= 530 && n % 5 === 0)) { put('N', m[1] + (m[2] ? '.' + m[2] : m[3] || m[4] ? '.5' : m[5] ? ' ' + m[5] + '/3' : ''), m[0].length); continue; }
    }
    m = /^[^\s\/|,;()\[\]]+/.exec(s); put('X', m[0], m[0].length);
  }
  return out;
}
function landTwo(run) {
  var t = run.filter(function (x) { return x.k !== 'S' && x.k !== 'Z'; }), w = t.map(function (x) { return x.k === 'C' ? x.v === 'US' ? 'U' : 'C' : x.k; }).join(''), hits = [];
  function side(q) { var n = q.filter(function (x) { return x.k === 'N'; }).length, c = q.filter(function (x) { return x.k === 'C'; }).length; if (!n && !c) return []; var part = run.slice(run.indexOf(q[0]), run.indexOf(q[q.length - 1]) + 1); return n !== c ? landTwo(part) : landPair(part); }
  function val(v) { var m = /^(\d+) ([12])\/3$/.exec(v); return m ? +m[1] + m[2] / 3 : +v; }
  t.forEach(function (x, i) { ['GN', 'NG', 'NGGN', 'GNNG'].forEach(function (h) { ['', 'U', 'C'].forEach(function (a) { ['', 'U'].forEach(function (b) { ['', 'U', 'C'].forEach(function (c) {
    if (h.length > 2 && b) return; var p = h.length > 2 ? a + h + c : a + h + b + h + c; if (w.substr(i, p.length) !== p || /C/.test(p) && /U|C.*C/.test(p)) return;
    var me = t.slice(i, i + p.length), g = me.filter(function (y) { return y.k === 'G'; }), n = me.filter(function (y) { return y.k === 'N'; }), far = me.filter(function (y) { return y.k === 'C' && y.v !== 'US'; })[0];
    if (!/^(?:MW|WM)$/.test(g.map(function (y) { return y.v.charAt(0).toUpperCase().replace('L', 'W'); }).join('')) || g.some(function (y) { return /^(?:med|wid)/i.test(y.v); }) || n.some(function (y) { return parseFloat(y.v) > 16; })) return;
    var l = side(t.slice(0, i)), r = l && side(t.slice(i + p.length)); if (!r || !l.concat(r).every(function (y) { return y.c && (far || y.c !== 'US'); })) return;
    var gap = (val(n[1].v) - val(n[0].v)) * (/^M/i.test(g[0].v) ? 1 : -1), cut = g.some(function (y, j) { return Math.abs(run.indexOf(y) - run.indexOf(n[j])) > 1; });
    hits.push({fit: !cut && gap >= 0 && gap <= 2.5, say: n.map(function (y, j) { return {n: y, c: far ? far.v : '', side: 'front', pre: [g[j]], post: []}; }).concat(l, r)});
  }); }); }); }); });
  if (hits.length > 1) hits = hits.filter(function (h) { return h.fit; });
  return hits.length === 1 ? hits[0].say : null;
}
function landPair(run) {
  function only(q) { return q.filter(function (x) { return x.k === 'C' || x.k === 'N'; }); }
  function word(q) { return only(q).map(function (x) { return x.k; }).join(''); }
  function one(n, c, q, side) { var at = q.indexOf(n); return {n: n, c: c, side: side, pre: q.slice(0, at).filter(function (x) { return x.k === 'G'; }), post: q.slice(at).filter(function (x) { return x.k === 'G'; })}; }
  function line(q) {
    var w = word(q), o = only(q), front = /^(?:CN+)+$/.test(w), last = -1, out = [];
    if (/^N(?:CN+)+$/.test(w) && /EU|FR/.test(o[1].v) && +o[0].v <= 16 && parseFloat(o[2].v) >= 17) { var cut = q.indexOf(o[1]); return [one(o[0], '', q.slice(0, cut), '')].concat(line(q.slice(cut))); }
    if (!front && !/^(?:N+C)+$/.test(w)) return null;
    var tail = !front && q.slice(q.indexOf(o[o.length - 1]) + 1).some(function (x) { return x.k === 'G'; });
    o.forEach(function (n, i) {
      if (n.k !== 'N') return;
      var c = null, j; for (j = i; j >= 0 && j < o.length && !c; j += front ? -1 : 1) if (o[j].k === 'C') c = o[j];
      var stop = o.slice(i + 1).filter(function (x) { return x.k === (front ? 'C' : 'N') || x.k === 'N'; })[0], to = stop ? q.indexOf(stop) : q.length;
      if (!front && !tail && i + 1 < o.length && o[i + 1].k === 'C') to = q.indexOf(o[i + 1]) + 1;
      out.push(one(n, c.v, q.slice(last + 1, to), front ? 'front' : 'behind')); last = to - 1;
    });
    return out;
  }
  var w = word(run), o = only(run), k = w.length / 2, out = [];
  if (k >= 2 && k === Math.floor(k) && (w === new Array(k + 1).join('C') + new Array(k + 1).join('N') || w === new Array(k + 1).join('N') + new Array(k + 1).join('C'))) {
    var cs = o.filter(function (x) { return x.k === 'C'; }), ns = o.filter(function (x) { return x.k === 'N'; }), used = [];
    ns.forEach(function (n, i) { var p = {n: n, c: cs[i].v, side: 'row', pre: [], post: []}, a = run.indexOf(cs[i]), b = run.indexOf(n), g; for (g = a + 1; g < run.length && run[g].k === 'G'; g++) if (used.indexOf(run[g]) < 0) { p.pre.push(run[g]); used.push(run[g]); } for (g = b + 1; g < run.length && run[g].k === 'G'; g++) if (used.indexOf(run[g]) < 0) { p.post.push(run[g]); used.push(run[g]); } out.push(p); });
    var lead = run.slice(0, run.indexOf(o[0])).filter(function (x) { return x.k === 'G'; }), u = out.filter(function (p) { return p.c === 'US'; })[0]; if (u) u.pre = lead.concat(u.pre);
    if (u && run.some(function (x) { return x.k === 'S'; })) out.forEach(function (p, i) { if (cs[i].loose && parseFloat(p.n.v) <= 16 && parseFloat(p.n.v) > parseFloat(u.n.v)) p.c = 'UK'; });
    return out;
  }
  var pair = landTwo(run); if (pair) return pair;
  var parts = [[]]; run.forEach(function (x) { if (x.k === 'S') parts.push([]); else parts[parts.length - 1].push(x); });
  parts = parts.filter(function (q) { return only(q).length; });
  if (parts.length > 1) {
    var lone = parts.some(function (q) { return /^C+$/.test(word(q)); }), bare = parts.some(function (q) { return /^N+$/.test(word(q)); });
    var got = lone && bare ? null : parts.map(function (q) { return /^C+$/.test(word(q)) ? [] : /^N+$/.test(word(q)) ? only(q).map(function (n) { return one(n, '', q, ''); }) : line(q); });
    if (got && got.every(Boolean) && !(lone && got.some(function (g) { return g.some(function (p) { return p.side === 'behind'; }); }))) {
      got.forEach(function (g, i) {
        if (g.length && !g[0].side) {
          var next = got.slice(i + 1).filter(function (h) { return h.length && h[0].side; })[0], gap = next ? parseFloat(g[0].n.v) - parseFloat(next[0].n.v) : 0, wall = next && run.slice(run.indexOf(g[g.length - 1].n), run.indexOf(next[0].n)).some(function (x) { return /[(\[]/.test(x.v); });
          if (g[0].pre.some(function (x) { return /^(?:m|w|l)/i.test(x.v) && !/^wide|^medium/i.test(x.v); }) && !next && !got.slice(0, i).some(function (h) { return h.some(function (p) { return p.pre.concat(p.post).some(function (x) { return x.v.charAt(0).toLowerCase() === g[0].pre[0].v.charAt(0).toLowerCase(); }); }); })) return out = out.concat(g);
          if (got.slice(0, i).some(function (h) { return h.some(function (p) { return p.side && p.c !== 'US' || p.c === 'JP'; }); }) || next && next[0].side === 'behind' && next[0].c !== 'US' && !wall && !(gap >= .5 && gap <= 2.5)) g.forEach(function (p) { p.c = 'JP'; });
        }
        out = out.concat(g);
      });
      return out;
    }
  }
  return line(run);
}
function landSay(p) { var a = p.pre.concat([p.n], p.post).map(function (x) { return x.v; }).join(' '); return (p.c ? p.c + ' ' : /^size/i.test(p.z || '') ? p.z + ' ' : '') + a; }
function landLost(run) { return run.filter(function (x) { return x.k === 'N'; }).map(function (n) { return {n: n, c: 'JP', pre: [], post: []}; }); }
function landLine(t) {
  var tk = landTokens(t), runs = [[]], out = '', at = 0; tk.forEach(function (x) { if (x.k === 'X') runs.push([]); else runs[runs.length - 1].push(x); });
  runs.forEach(function (run) {
    var cs = run.filter(function (x) { return x.k === 'C'; }), ns = run.filter(function (x) { return x.k === 'N'; }), whole = runs.length === 1, far = cs.some(function (c) { return c.v !== 'US'; }), usTwo = !far && /^CNGC?NG$/.test(run.map(function (x) { return x.k; }).join('').replace(/[SZ]/g, '')) && landTwo(run);
    if (!cs.length || !ns.length || !whole && !usTwo && cs.every(function (c) { return c.loose || c.v === 'US'; })) return;
    function person(x) { return x.k === 'G' && !/^(?:wide|medium|width|narrow)$/i.test(x.v) && !/^\W*[2-6]?[ABDE]+$/i.test(x.v); }
    var two = !far && !run.some(person) && /^(?:NC){2,}$/.test(run.map(function (x) { return x.k; }).join('').replace(/[^NC]/g, '')) && ns.every(function (x) { return +x.v <= 16; });
    if (!far && !two && !usTwo && !(cs.length === 1 && ns.length === 1 && ns[0].s < cs[0].s && +ns[0].v <= 16 && !(run.slice(0, run.indexOf(ns[0])).some(person) && run.slice(run.indexOf(cs[0])).some(person)))) return;
    var got = landPair(run) || landLost(run), whose = {}, moved = 0; got.forEach(function (p) { if (p.post.length === 1 && /^[MW]$/i.test(p.post[0].v)) whose[p.post[0].v.toUpperCase()] = 1; });
    if (got.length > 1) got.forEach(function (p) { if (!p.pre.length && p.post.length === 1 && /^[MW]$/i.test(p.post[0].v) && (p.side === 'behind' || whose.M && whose.W)) { p.pre = p.post; p.post = []; moved = 1; } });
    var u9 = got.filter(function (p) { return p.c === 'US'; })[0]; got.forEach(function (p) { if (u9 && p.c !== 'US' && u9.pre.length === 1 && p.pre.length === 1 && u9.pre[0].v.toUpperCase() === p.pre[0].v.toUpperCase()) { p.pre = []; moved = 1; } });
    var same = !moved && got.every(function (p) {
      var m = t.slice(0, p.n.s).match(/\b(usa?|uk|gb|eu|eur|fr|cm|jp)(?![a-z])/gi), was = m ? m[m.length - 1].toUpperCase().replace(/^USA$/, 'US').replace(/^GB$/, 'UK').replace(/^EUR$/, 'EU').replace(/^CM$/, 'JP') : '';
      return was === p.c || p.c === 'US' && p.side === 'front' && !was;
    });
    var z = run.filter(function (x) { return x.k === 'Z'; })[0], a = run[0].s, b = run[run.length - 1].e;
    if (same && !/\d[\/|][A-Za-z]|[A-Za-z]\) ?\d|,|\u00bd|\d 1 ?\/ ?2/.test(t.slice(a, b))) return;
    got.forEach(function (p) { if (z) p.z = z.v; });
    out += t.slice(at, a) + got.map(landSay).join(' / '); at = b;
  });
  return at ? (out + t.slice(at)).trim() : t;
}
function tagLand(L) {
  var n = L.length, gone = {}, say = {}, kind = L.map(function (l) {
    var tk = landTokens(l.t), c = 0, m = 0, x = 0, z = 0; tk.forEach(function (q) { if (q.k === 'C') c++; if (q.k === 'N') m++; if (q.k === 'X') x++; if (q.k === 'Z') z++; });
    return {tk: tk, k: x || c && m ? '' : c ? 'C' : m ? 'N' : z ? 'Z' : ''};
  });
  for (var i = 0; i < n; i++) {
    if (!/[CN]/.test(kind[i].k)) continue;
    var at = [], j = i; for (; j < n && kind[j].k; j++) if (kind[j].k !== 'Z') at.push(j); i = j;
    block(at);
  }
  function block(at) {
    var run = [], home = []; at.forEach(function (k) { kind[k].tk.forEach(function (x) { if (x.k !== 'S') { run.push(x); home.push(k); } }); });
    var o = run.filter(function (x) { return x.k === 'C' || x.k === 'N'; }), w = o.map(function (x) { return x.k; }).join(''); if (!/C/.test(w) || !/N/.test(w)) return;
    var far = o.some(function (x) { return x.k === 'C' && x.v !== 'US'; }); if (!far && !(w === 'NC' && +o[0].v <= 16)) return;
    var got = table(o, w, home, run) || peel(o, w) || rows(o, w, home, run) || o.filter(function (x) { return x.k === 'N'; }).map(function (x) { return {n: x, c: 'JP'}; });
    at.forEach(function (k) {
      if (kind[k].k === 'C') { gone[k] = 1; return; }
      say[k] = got.filter(function (p) { return home[run.indexOf(p.n)] === k; }).map(function (p) {
        var own = kind[k].tk, me = own.indexOf(p.n), pre = [], post = [], g; for (g = me - 1; g >= 0 && own[g].k === 'G' && (g === 0 || !own.slice(0, g).some(function (x) { return x.k === 'N'; })); g--) pre.unshift(own[g]); for (g = me + 1; g < own.length && own[g].k === 'G'; g++) post.push(own[g]);
        if (p.by) for (g = run.indexOf(p.by) + 1; g < run.length && run[g].k === 'G' && home[g] === home[run.indexOf(p.by)]; g++) pre.unshift(run[g]);
        return landSay({n: p.n, c: p.c, pre: pre, post: post});
      }).join(' / ');
    });
  }
  function table(o, w, home, run) {
    var k = w.indexOf('N'); if (k < 2 || !/^C+N+$/.test(w)) return null;
    var cell = o.map(function (x) { return L[home[run.indexOf(x)]]; }); if (cell.some(function (l, i) { return l.x == null || l.y == null || l.x1 == null || cell.indexOf(l) !== i; })) return null;
    function near(mid) {
      var gap = 1e9, hit = {}; for (var a = 0; a < k; a++) for (var b = a + 1; b < k; b++) gap = Math.min(gap, Math.abs(mid(cell[a]) - mid(cell[b]))); if (gap < 12) return null;
      var got = o.slice(k).map(function (x, i) { var c = -1; for (var a = 0; a < k; a++) if (Math.abs(mid(cell[a]) - mid(cell[k + i])) < gap * .5) c = a; if (c >= 0) hit[c] = (hit[c] || 0) + 1; return {n: x, c: c < 0 ? 'JP' : o[c].v, by: c < 0 ? null : o[c]}; });
      return Object.keys(hit).length && Object.keys(hit).every(function (c) { return hit[c] === 1; }) ? got : null;
    }
    return near(function (l) { return (l.x + l.x1) / 2; }) || near(function (l) { return l.y + (l.h || 0) / 2; });
  }
  function peel(o, w) {
    var out = [], i = 0, a = w.charAt(0), m;
    while (i < w.length) { m = (a === 'C' ? /^(C+)(N+)/ : /^(N+)(C+)/).exec(w.slice(i)); if (!m || m[1].length !== m[2].length) return null; for (var j = 0; j < m[1].length; j++) { var x = o[i + j], y = o[i + m[1].length + j]; out.push(a === 'C' ? {n: y, c: x.v, by: x} : {n: x, c: y.v, by: y}); } i += m[0].length; }
    return out;
  }
  function rows(o, w, home, run) {
    var k = w.indexOf('N'), cnt = {}; if (k < 2 || !/^C+N+$/.test(w)) return null;
    o.slice(k).forEach(function (x) { var h = home[run.indexOf(x)]; cnt[h] = (cnt[h] || 0) + 1; });
    if (!Object.keys(cnt).every(function (h) { return cnt[h] === k && /^G/.test(kind[h].tk.map(function (x) { return x.k; }).join('')) && /^[MWL]/i.test(kind[h].tk[0].v); })) return null;
    return o.slice(k).map(function (x, i) { return {n: x, c: o[i % k].v}; });
  }
  var out = []; L.forEach(function (l, k) {
    if (gone[k]) return;
    var t = say[k] != null ? say[k] : landLine(l.t); if (t === l.t) return out.push(l);
    var c = {}; Object.keys(l).forEach(function (q) { c[q] = l[q]; }); c.t = t; if (c.low != null) c.low = t.toLowerCase(); c.said = l.t; out.push(c);
  });
  return out;
}
function tagCheck(code) {
  var d = String(code), s = 0;
  if (!/^\d{8}$|^\d{12,14}$/.test(d)) return false;
  for (var i = d.length - 2, w = 3; i >= 0; i--, w = 4 - w) s += w * +d.charAt(i);
  return (10 - s % 10) % 10 === +d.charAt(d.length - 1);
}
function tagNorm(code) { var c = String(code == null ? '' : code).replace(/[\s\u0000-\u001f]+/g, ''); return /^0\d{12}$/.test(c) ? c.slice(1) : c; }
function tagCase(w, known) {
  var k = w.toLowerCase();
  if (known && tagHas(known, k) && known[k]) return known[k];
  if (/^\+[A-Z]{2,3}$/.test(w)) return w;
  if (/\d/.test(w)) return w.charAt(0).toUpperCase() + w.slice(1);
  if (/^[^aeiouy]{2,3}$/i.test(w) && w === w.toUpperCase()) return w;
  if (/^[A-Z]{2}$/.test(w) && !/^(of|to|in|on|up|go|my|no|by|be|at|is|it|as|or|we|us|me|do|so|el|la|le|de|un|jr|ed|al)$/i.test(w)) return w;
  if (/^(ii|iii|iv|vi|vii|viii|ix)$/i.test(w)) return w.toUpperCase();
  if (/^[A-Z].*[a-z].*[A-Z]/.test(w)) return w;
  return w.replace(/[A-Za-z][^\s\-]*/g, function (m) { return m.charAt(0).toUpperCase() + m.slice(1).toLowerCase(); });
}
function tagWords(words, code, hub) {
  hub = hub || {};
  var G = {
    SHAPE: hub.SHAPE || (typeof SHAPE !== 'undefined' ? SHAPE : {}), MODEL: hub.MODEL || (typeof MODEL !== 'undefined' ? MODEL : {}),
    WEAR: hub.SIZES_WEAR || (typeof SIZES_WEAR !== 'undefined' ? SIZES_WEAR : ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'YXS', 'YS', 'YM', 'YL', 'YXL']),
    GAUGES: hub.GAUGES || (typeof GAUGES !== 'undefined' ? GAUGES : ['15', '15L', '16', '16L', '17', '18']), GRIP: hub.GRIP_SIZES || ['4', '4 1/8', '4 1/4', '4 3/8', '4 1/2', '4 5/8']
  };
  var items = hub.items || [], club = hub.club || [], cats = hub.clubCats || [], kinds = hub.kinds || {}, notes = [];
  var manys = [], L = tagLines(words), faint = L.faint, bars = L.bars, two2 = hub.two || tagTwo(L, hub.own);
  if (two2 && two2.keep) L = L.filter(function (l) { return l.x == null || (two2.keep === 'a' ? l.x1 <= two2.at : l.x >= two2.at); });
  L.forEach(tagMend);
  var tk = tagTokens(L), all = L.map(function (l) { return l.low; }).join('\n');
  var B = {};
  ['section', 'brand', 'name', 'kind', 'gender', 'size', 'color', 'price', 'was', 'code', 'stringType', 'gauge', 'racquetClass', 'pattern', 'gen', 'partNo', 'styleNo'].forEach(function (k) { B[k] = {v: '', sure: 0, from: [], maybe: [], why: ''}; });
  function put(k, v, sure, from, why, maybe) {
    var b = B[k], good = sure >= TAG_SURE && String(v) !== '';
    b.v = good ? String(v) : ''; b.sure = Math.round(sure); b.from = [].concat(from || []); b.why = why || '';
    b.maybe = (maybe || []).concat(good || v === '' ? [] : [String(v)]).filter(function (x, i, l) { return x !== '' && x !== b.v && l.indexOf(x) === i; }).slice(0, 4);
  }
  function shaky(l) { return l && l.conf != null && l.conf < 70 ? 15 : 0; }
  var brands = (hub && hub.own || []).filter(function (b, i, l) { return l.indexOf(b) === i; }), models = [], known = {}, colors = {}, colorList = [], fullColor = {};
  function colorAdd(c) { c = String(c).trim(); var k = c.toLowerCase(); if (c && /[a-z]/i.test(c) && !tagHas(colors, k)) { colors[k] = c; colorList.push(c); } }
  items.forEach(function (it) {
    var sh = G.SHAPE[it.section], m = G.MODEL[it.section], p = String(it.item).split(' · ');
    if (!sh || !m || p.length <= m[0]) return;
    var br = p[m[1][m[1].length - 1]], ci = sh.indexOf('Colour');
    if (br && br !== '?' && brands.indexOf(br) < 0) brands.push(br);
    if (ci >= 0 && p.length === sh.length) { p[ci].split('/').forEach(colorAdd); fullColor[p[ci].toLowerCase()] = p[ci]; }
    models.push({m: p[m[0]], b: br, s: it.section, p: p.length === sh.length ? p : null, it: it});
    String(it.item).split(/ · |[ \/]/).forEach(function (w) { var k = w.toLowerCase(); if (w) known[k] = !tagHas(known, k) || known[k] === w ? w : ''; });
  });
  TAG_COLORS.forEach(colorAdd);
  colorList.sort(function (a, b) { return b.split(' ').length - a.split(' ').length || b.length - a.length; });
  var got = [].concat(code == null ? [] : code).map(tagNorm).filter(function (c) { return c && !/^(%|\$|AT\+)|:\/\/|^www\./i.test(c); }).filter(function (c, i, l) { return l.indexOf(c) === i; });
  var printed = [];
  L.forEach(function (l) {
    if (/^(style|art|item|sku|ref|rn|tel|phone)\b/i.test(l.t) && !/\b(upc|ean)\b/i.test(l.t)) return;
    (l.t.match(/[0-9OoIlSB](?:[ \-]{0,3}[0-9OoIlSB]){11,13}(?![0-9A-Za-z])/g) || []).forEach(function (m) {
      var c = m.replace(/[ \-]/g, '').replace(/[Oo]/g, '0').replace(/[Il]/g, '1').replace(/S/g, '5').replace(/B/g, '8');
      if (tagDigits(m).length >= 9 && tagCheck(c) && printed.indexOf(tagNorm(c)) < 0) printed.push(tagNorm(c));
    });
  });
  var good = got.filter(function (c) { return /^\d{8}$|^\d{12,14}$/.test(c) ? tagCheck(c) || c.length === 8 : /^[A-Za-z0-9.\-\/]{4,24}$/.test(c); }), ean = good.filter(function (c) { return /^\d{12,14}$/.test(c); });
  if (ean.length === 1 || !ean.length && good.length === 1) {
    var one = ean[0] || good[0], stock = items.some(function (it) { return String(it.codes == null ? '' : it.codes).split(/[\s,;]+/).map(tagNorm).indexOf(one) >= 0; }), print8 = L.some(function (l) { return tagDigits(l.t) === one; });
    put('code', one, ean.length ? 99 : one.length === 8 && !stock && !print8 ? 60 : 90, ['barcode'], ean.length || stock || print8 || one.length !== 8 ? 'Read by the camera.' : 'A short barcode, or a long one half read. Scan it again.');
  }
  else if (good.length > 1) put('code', '', 40, ['barcode'], 'More than one barcode on it.', good);
  else if (printed.length === 1) put('code', printed[0], 92, [printed[0]], 'Read from the printed digits; the last digit fits.');
  else if (printed.length) put('code', '', 40, printed, 'More than one barcode on it.', printed);
  else if (got.length) put('code', '', 20, got, 'The barcode was misread. Scan it again.');
  if (B.code.v && printed.length && printed.indexOf(B.code.v) < 0 && ean.length) notes.push('The digits printed under the bars read ' + printed[0] + '. The bars were used.');
  if (/^[1-8]\d{13}$/.test(B.code.v)) notes.push('This is the barcode of a whole box, not of one.');
  var already = null;
  if (B.code.v) items.some(function (it) { if (String(it.codes == null ? '' : it.codes).split(/[\s,;]+/).map(tagNorm).indexOf(B.code.v) >= 0) { already = it; return true; } return false; });
  var all0 = all;
  var bh = [], fits = /\bco(m|rn)pat[il1]b|\b(fits|for use with|suitable|similar to|works with|recommend\w*|restrung with|pairs? (well )?with|goes with|best with|also try|strung with|strung w|comes with|includes?)(?![a-z])|^made (for|to fit) (?!men|women|kids|juniors?|boys|girls|ladies|youth|all\b|play|the\b)|^for (?!men|women|kids|junior|boys|girls|ladies|youth|all\b)|\bby [a-z]\. ?[a-z]/i;
  if (/\b4 ?-? ?[1357] ?\/ ?[248]\b/.test(all)) fits = new RegExp(fits.source + '|^strings? ?:', 'i');
  var tk1 = tk.filter(function (t) { return !fits.test(L[t.line].t); });
  function brandScan(list, near) {
    list.forEach(function (b) {
      var h = tagFind(tk1, b, near && b.length >= 6);
      if (!h && b.length >= 4) tk1.some(function (t) { var m = /^(?:https?:\/\/)?(?:www\.)?([a-z0-9\-]+)\.(?:com|net|org|co|fr|de|it)\b/i.exec(t.w); if (m && (tagSame(m[1]) === tagSame(b) || /[&+]/.test(b) && tagSame(m[1]) === tagSame(b.replace(/[&+]/g, 'and')))) { h = {d: 1, line: t.line, text: t.w, a: 0, b: 0, web: 1}; return true; } return false; });
      if (!h) return;
      if (!h.web && (h.text.charAt(0) === h.text.charAt(0).toLowerCase() && /[a-z]/.test(h.text.charAt(0)) && !(near && b.length >= 5 && !h.d && L[h.line].t.toLowerCase() === b.toLowerCase()) || /^head$/i.test(b) && /head ?(s.ze|tape|band|guard|light|heavy|:|\d{2,3} ?(sq|cm|in)|[ \-]*(area|size)?[ \-]*(8\d|9\d|1[01]\d|[567]\d\d)([.,]\d)?([ .]*(sq|cm|in|em|square|inch(es)?)?[²2?]?){0,3}\W*$)|(kopf|tamis|testa|cabeza).*head/i.test(L[h.line].t.split(h.text).join('head')))) return;
      if (/^head$/i.test(b) && / /.test(h.text) && !/^\W*h ?e ?a ?d\W*$/i.test(L[h.line].t)) return;
      if (h.d && /^pr.ces?\W*$/i.test(h.text)) return;
      if (h.d && brands.concat(TAG_BRANDS).some(function (o) { return o !== b && tagSame(o) === tagSame(h.text); })) return;
      if (!bh.some(function (x) { return x.v.toLowerCase() === b.toLowerCase(); })) bh.push({v: b, h: h});
    });
  }
  brandScan(brands, true);
  if (!bh.length) brandScan(TAG_BRANDS, true);
  else brandScan(TAG_BRANDS.filter(function (b) { return !brands.some(function (x) { return x.toLowerCase() === b.toLowerCase(); }); }), false);
  var lab = null;
  L.forEach(function (l) { if (!lab && TAG_LABEL.brand.test(l.t)) { var v = l.t.replace(TAG_LABEL.brand, ''); if (/^[A-Za-z][A-Za-z0-9 '&.\-]{1,28}$/.test(v)) lab = {v: v, l: l}; } });
  var mh = [], seen = {};
  models.forEach(function (m) {
    var k = m.m + '|' + m.b + '|' + m.s;
    if (tagHas(seen, k)) { if (seen[k]) seen[k].all.push(m); return; }
    seen[k] = null;
    if (bh.length && !bh.some(function (x) { return x.v === m.b; })) return;
    var h = tagFind(tk1, m.m, true);
    if (!h || m.m.replace(/[^a-z0-9]/gi, '').length <= 3 && h.d) return;
    if (m.m.replace(/[^a-z0-9]/gi, '').length <= 3 && (/[$\u20ac\u00a3]|\b(usd|cad|aud|eur|gbp|chf|msrp|price|prix|preis)\b/i.test(L[h.line].t) || !bh.length && tagNorm(h.text).toLowerCase().replace(/[^a-z0-9]/g, '') !== m.m.toLowerCase().replace(/[^a-z0-9]/g, ''))) return;
    if (tagPlain(h.text) && !tagPlain(m.m) || h.d && tagPlain(h.text)) return;
    var rest = L[h.line].t.split(' ').length;
    if (m.m.replace(/[^a-z0-9]/gi, '').length <= 3 && !bh.length && rest > 2) return;
    if (!bh.length && /^[a-z ]{1,5}$/i.test(m.m)) return;
    if (tagNoise(L[h.line].t) && !bh.some(function (x) { return x.h.line === h.line; })) return;
    seen[k] = {m: m.m, b: m.b, s: m.s, h: h, all: [m], len: tagSame(m.m).length};
    mh.push(seen[k]);
  });
  mh.sort(function (a, b) { return b.len - b.h.d * 2 - (a.len - a.h.d * 2); });
  mh = mh.filter(function (x) { return x.len - x.h.d * 2 >= mh[0].len - mh[0].h.d * 2; });
  var pts = {}, kw = {};
  TAG_KEYS.forEach(function (k) {
    var hit = L.filter(function (l) { return (k[2].test(l.low) || l.fix !== l.low && k[2].test(l.fix)) && !fits.test(l.t); })[0];
    if (hit) { pts[k[0]] = (pts[k[0]] || 0) + k[1]; (kw[k[0]] = kw[k[0]] || []).push(hit.t); }
  });
  function plus(s, n, why) { pts[s] = (pts[s] || 0) + n; (kw[s] = kw[s] || []).push(why); }
  var us8 = /\b(?:us|usa) ?:? ?(\d{1,2}(?:[.,]5)?)\b/.exec(all), uk8 = /\b(?:uk|gb) ?:? ?(\d{1,2}(?:[.,]5)?)\b/.exec(all), dress = us8 && uk8 && parseFloat(uk8[1]) > parseFloat(us8[1]) + 1;
  if (!dress && /\bus\b/.test(all) && /\b(uk|gb)\b/.test(all) && /\b(eu|eur|fr)\b/.test(all) && !/\b(us|size)\b ?:? ?(xx?s|s|m|l|xx?l)\b/.test(all)) plus('Shoes', 5, 'US UK EU');
  else if (/\b(us|uk|gb) ?:? ?\d{1,2}([.,]5)?\b/.test(all) && /\b(eu|eur|fr) ?:? ?(3[4-9]|4\d)([.,]\d)?\b/.test(all) && (/\b(us|uk|gb) ?:? ?\d{1,2}[.,]5\b/.test(all) || /\bcm ?:? ?(2[1-9]|3[0-2])([.,]\d)?\b|\b(2[1-9]|3[0-2])([.,]\d)? ?cm\b/.test(all)) && !/\b(chest|waist|bust|hips?|inseam|inner ?leg)\b/.test(all)) plus('Shoes', 5, 'UK EU cm');
  if (!pts.Shoes && !(pts.Clothing >= 5) && (/\bwidth ?:? ?(2a|aa|b|d|ee|[24]e)\b/.test(all) || /\b(wo)?men'?s? ?\d{1,2}([.,]5)? ?(2a|b|d|ee|[24]e)\b/.test(all))) plus('Shoes', 5, 'a shoe width');
  var shoeSay = !pts.Clothing && (mh.some(function (x) { return x.s === 'Shoes'; }) || /^((us|uk|size|mens?|men's|wom[ae]ns?|women's|jr|juniors?|kids|[mw]) ?:? ?)*\d{1,2}[.,]5\b(?! ?(mm|cm|m|oz|g|in|"))/m.test(all) || /\b(wo)?men'?s\b/.test(all) && /^(size ?:? ?)?([5-9]|1[0-5])$/m.test(all));
  if (!shoeSay && /^(size ?:? ?)?(xs|s|m|l|xl|xxl|2xl|3xl|medium|large|small)$/m.test(all)) { plus('Clothing', 2, 'letter size'); if (Object.keys(pts).length === 1 && L.some(function (l) { return TAG_GENDER.some(function (g) { return g[1].test(l.t); }); })) plus('Clothing', 2, 'who it is for'); }
  if (!(pts.Clothing >= 5) && !pts.Shoes && (/\bmen'?s?\b[^]*\bus ?:? ?m? ?([6-9]|1[0-5])([.,]5)?\b(?!\/)/.test(all) || /\b(wo)?men'?s?\b[^]*\bus ?:? ?[mw]? ?\d{1,2}[.,]5\b/.test(all) || /^\d{1,2}([.,]5)? ?y$/m.test(all))) plus('Shoes', 5, 'a shoe size');
  if (!pts.Shoes && !(pts.Clothing >= 5) && pts.Clothing && /^medium$/m.test(all) && /\b(?:us|usa|size|sz) ?:? ?\d{1,2}([.,]5)?\b/.test(all)) plus('Shoes', 3, 'medium, or a width');
  if (!Object.keys(pts).length && /^(grip ?:? ?)?([lg][0-5]|4 ?-? ?[1357] ?\/ ?[248])["']?$/m.test(all)) plus('Racquets', 4, 'a grip size');
  if (/\bpickle ?ball\b/.test(all) && (pts.Shoes >= 5 || pts.Clothing >= 5 || pts.Bags >= 5 || pts.Accessories >= 5)) delete pts.Pickleball;
  var gromWord = !!pts.Grommets;
  if (pts.Grommets) { delete pts.Racquets; delete pts.Strings; }
  if (pts.Bags >= 8) { delete pts.Racquets; delete pts.Clothing; }
  if (pts.Overgrips >= 7 && pts.Grips) delete pts.Grips;
  if ((pts.Overgrips >= 7 || pts.Grips >= 7) && pts.Racquets && pts.Racquets < 4) delete pts.Racquets;
  if (pts.Strings >= 5 && pts.Racquets && pts.Racquets <= 3) delete pts.Racquets;
  if (pts.Racquets >= 7 && pts.Strings && pts.Strings <= 5) delete pts.Strings;
  if (pts.Accessories >= 8 && pts.Racquets && mh.length && mh.every(function (x) { return x.s === 'Racquets'; }) && /\b4 ?-? ?[1357] ?\/ ?[248]\b|\bgrip ?[:#]? ?l?[0-5]\b/.test(all)) delete pts.Accessories;
  if (pts.Accessories >= 8) { delete pts.Strings; delete pts.Racquets; }
  if (pts.Bags >= 8 && mh.length && mh.every(function (x) { return (x.s === 'Racquets' || x.s === 'Grommets' && !gromWord) && (kw.Bags || []).indexOf(L[x.h.line].t) >= 0; })) mh = [];
  mh.forEach(function (x) { plus(x.s, mh.every(function (y) { return y.s === x.s; }) ? 6 : 1, x.m); });
  if (!gromWord && pts.Racquets) delete pts.Grommets;
  var bare8 = !gromWord && pts.Grommets >= 6 && !/\b(bumpers?|head ?guards?|grmts?)\b/i.test(all);
  var ord = Object.keys(pts).sort(function (a, b) { return pts[b] - pts[a]; }), sec = '';
  if (ord.length) {
    var lead = pts[ord[0]] - (pts[ord[1]] || 0), ssure = pts[ord[0]] >= 5 && lead >= 3 ? Math.min(98, 80 + lead * 2) : pts[ord[0]] >= 3 && ord.length === 1 ? 82 : 50;
    put('section', ord[0], ssure, kw[ord[0]].slice(0, 3), ssure >= TAG_SURE ? '' : 'The words fit more than one section.', ssure >= TAG_SURE ? [] : ord.slice(0, 3));
    sec = B.section.v;
  }
  if (sec === 'Clothing' && !mh.length && /\b(hat|cap|visor)s?\b/.test(all) && L.some(function (l) { return /^accessor(y|ies)$/i.test(l.t); })) { put('section', '', 50, ['Accessories'].concat(kw.Clothing.slice(0, 1)), 'The tag says Accessories.', ['Accessories', 'Clothing']); sec = ''; }
  if (bare8 && sec === 'Grommets') { put('section', '', 50, kw.Grommets, 'You have grommets of this name. Is it the racquet?', ['Racquets', 'Grommets']); sec = ''; }
  if (hub && hub.sec) { put('section', hub.sec, 99, ['picked by hand'], '', []); sec = hub.sec; }
  var knownLine = mh.filter(function (x) { return !sec || x.s === sec; })[0] || null;
  function daily(v) { return TAG_DAILY.test(v) || tagPlain(v) || !!colorsOf(v, false) || TAG_NOW.test(v) || TAG_GENDER.some(function (g) { return g[1].test(v); }); }
  if (bh.length > 1) { var solid = bh.filter(function (x) { return !daily(x.v); }); if (solid.length) bh = bh.filter(function (x) { return !daily(x.v) || x.h.line < solid[0].h.line && tagSame(L[x.h.line].t) === tagSame(x.v); }); else bh = bh.sort(function (a, b) { return a.h.line - b.h.line; }).filter(function (x, i) { return !i || !overIt(bh[0]); }); }
  function overIt(x) {
    if (x.h.web || !daily(x.v) || mh.some(function (m) { return m.b === x.v; })) return '';
    var by = L.filter(function (l) { return /^by [A-Z][A-Za-z'&.\- ]{2,24}$/.test(l.t) && l.t.split(' ').length <= 4; })[0]; if (by && by !== L[x.h.line]) return by.t.slice(3);
    var up = L.filter(function (l, i) { return i < x.h.line && l.t.split(' ').length <= 3 && /^[A-Za-z][A-Za-z'&.\-]+( [A-Za-z'&.\-]+)*$/.test(l.t) && l.t.replace(/[^A-Za-z]/g, '').length >= 3 && !tagNoise(l.t) && !TAG_NOW.test(l.t) && !TAG_WAS.test(l.t) && !TAG_MSRP.test(l.t) && !l.t.split(' ').some(function (w) { return tagPlain(w) || TAG_GENDER.some(function (g) { return g[1].test(w); }); }) && !colorsOf(l.t, false); })[0];
    return up ? up.t : x.h.line > 0 && colorsOf(x.v, false) && L.some(function (l, i) { return i < x.h.line && /[A-Za-z]{3}/.test(l.t); }) ? ' ' : '';
  }
  if (lab) { var lb = brands.concat(TAG_BRANDS).filter(function (b) { return tagApart(tagSame(b), tagSame(lab.v), b.length >= 6 ? 1 : 0) <= (b.length >= 6 ? 1 : 0); })[0]; put('brand', lb || tagCase(lab.v, known), lb ? 97 : 86 - shaky(lab.l), [lab.l.t], ''); }
  else if (bh.length === 1 && overIt(bh[0])) put('brand', '', 60, [overIt(bh[0]), bh[0].h.text].filter(function (x) { return x.trim(); }), bh[0].v + ' is a brand on your list, and also a plain word on tags.', [overIt(bh[0]).split(' ').map(function (w) { return tagCase(w, known); }).join(' '), bh[0].v].filter(function (x) { return x.trim(); }));
  else if (bh.length === 1) put('brand', bh[0].v, (bh[0].h.d ? 90 : 97) - shaky(L[bh[0].h.line]) / 2, [bh[0].h.text], '');
  else if (bh.length > 1) {
    var own = bh.filter(function (x) { return mh.length && mh[0].b === x.v; }), big = bh.slice().sort(function (a, b) { return L[b.h.line].h - L[a.h.line].h; }), alone = bh.filter(function (x) { return tagSame(L[x.h.line].t) === tagSame(x.v); });
    if (own.length === 1 && mh.every(function (y) { return y.b === own[0].v; })) put('brand', own[0].v, 90, [own[0].h.text, mh[0].m], 'Its name is on your list under this brand.', bh.map(function (x) { return x.v; }));
    else if (alone.length === 1) put('brand', alone[0].v, 84, [alone[0].h.text], '', bh.map(function (x) { return x.v; }));
    else if (big[0].h.line >= 0 && L[big[0].h.line].h > 1.5 * L[big[1].h.line].h) put('brand', big[0].v, 84, [big[0].h.text], 'The biggest name on it.', bh.map(function (x) { return x.v; }));
    else put('brand', '', 50, bh.map(function (x) { return x.h.text; }), 'More than one brand on it.', bh.map(function (x) { return x.v; }));
  } else {
    var pre = /^\d{12,13}$/.test(B.code.v) ? ('0' + B.code.v).slice(-13).slice(0, 7) : '', cnt = 0, from = {};
    if (pre && !/^(2|0000)/.test(pre)) models.forEach(function (m) { String(m.it.codes == null ? '' : m.it.codes).split(/[\s,;]+/).map(tagNorm).forEach(function (c) { if (/^\d{12,13}$/.test(c) && ('0' + c).slice(-13).slice(0, 7) === pre) { cnt++; from[m.b] = 1; } }); });
    var fb = Object.keys(from), mb = mh.map(function (x) { return x.b; }).filter(function (x, i, l) { return l.indexOf(x) === i; });
    var tall = L.reduce(function (a, l) { return Math.max(a, l.h || 0); }, 0), wordy = L.filter(function (l) { return !tagNoise(l.t) && /^[A-Za-z][A-Za-z'&.\-]+( [A-Za-z0-9'&.\-]+)*$/.test(l.t) && !TAG_KEYS.some(function (q) { return q[2].test(l.fix) && l.t.split(' ').length < 2; }); }), own2 = wordy[0];
    var topw = mh.length && wordy.filter(function (l) { var i = L.indexOf(l); return i < mh[0].h.line && l.t.split(' ').length <= 2 && !l.t.split(' ').some(function (w) { return tagPlain(w) || TAG_GENDER.some(function (g) { return g[1].test(w); }); }) && (!l.h || !L[mh[0].h.line].h || l.h >= .9 * L[mh[0].h.line].h || i === mh[0].h.line - 1 && l.h >= .45 * L[mh[0].h.line].h && !(l.conf < 80)) && tagSame(mh[0].m).indexOf(tagSame(l.t)) < 0 && !colorsOf(l.t, false); }).slice(-1)[0];
    var kind9 = function (t) { return TAG_KEYS.some(function (q) { return q[1] >= 5 && q[2].test(String(t).toLowerCase()); }); }, lone = wordy.filter(function (l) {
      var w = l.t.split(' '), i = L.indexOf(l);
      return w.length <= 2 && /^[A-Za-z'&.\- ]+$/.test(l.t) && l.t.replace(/[^A-Za-z]/g, '').length >= 4 && !(l.conf < 70) && !kind9(l.t) && !daily(l.t) && !tagTalk(l.t) && !noname(l.t) && !TAG_WAS.test(l.t) && !TAG_MSRP.test(l.t) && !w.some(function (x) { return tagPlain(x) || TAG_GENDER.some(function (g) { return g[1].test(x); }); }) && !mh.some(function (x) { return x.h.line === i; });
    }).filter(function (l) { return mh.length || wordy.some(function (m) { return m !== l && m.t.split(' ').length > 1 && !tagTalk(m.t) && !tagPlain(m.t) && kind9(m.t); }); });
    if (own2 && !(tall && own2.h >= .95 * tall && wordy.length > 1 && wordy.slice(1).every(function (l) { return own2.h >= 1.25 * l.h; }) && own2.t.split(' ').length <= 2 && /^[A-Za-z'&.\- ]{3,}$/.test(own2.t) && !mh.some(function (x) { return x.h.line === L.indexOf(own2); }))) own2 = null;
    if (!own2 && cnt >= 3 && fb.length === 1) {
      var talk9 = L.filter(function (l) { return /[A-Za-z]{3}/.test(l.t) && !(l.conf < 50) && !/(?:[$\u20ac\u00a3]|\b(?:USD?|CAD?|EUR|GBP)\b) ?\d/i.test(l.t); }), top9 = talk9.filter(function (l) { return wordy.indexOf(l) >= 0; }).sort(function (x, y) { return y.h - x.h; })[0];
      if (top9 && top9.h && talk9.length > 1 && top9.t.split(' ').length <= 2 && top9.t.replace(/[^A-Za-z]/g, '').length >= 4 && !tagTalk(top9.t) && !kind9(top9.t) && tagSame(top9.t) !== tagSame(fb[0]) && !colorsOf(top9.t, false) && !top9.t.split(' ').some(function (w) { return tagPlain(w) || TAG_GENDER.some(function (g) { return g[1].test(w); }); })
        && talk9.every(function (l) { return l === top9 || top9.h >= 1.15 * l.h; }) && L.indexOf(top9) <= L.indexOf(talk9[1]) && !mh.some(function (x) { return x.h.line === L.indexOf(top9); })) own2 = top9;
    }
    if (cnt >= 3 && fb.length === 1 && own2) put('brand', '', 60, [own2.t, 'barcode'], 'Barcodes that start like this are all ' + fb[0] + ' on your list. Another name is printed large.', [own2.t.split(' ').map(function (w) { return tagCase(w, known); }).join(' '), fb[0]]);
    else if (cnt >= 3 && fb.length === 1 && lone.length && !lone.some(function (l) { return tagSame(l.t) === tagSame(fb[0]); })) put('brand', '', 60, [lone[0].t, 'barcode'], 'Barcodes that start like this are all ' + fb[0] + ' on your list. Another name is on the tag.', lone.slice(0, 2).map(function (l) { return l.t.split(' ').map(function (w) { return tagCase(w, known); }).join(' '); }).concat(fb[0]));
    else if (cnt >= 3 && fb.length === 1) put('brand', fb[0], 88, ['barcode'], 'Barcodes that start like this are all ' + fb[0] + ' on your list.');
    else if (mb.length === 1 && topw) put('brand', '', 60, [topw.t, mh[0].h.text], mh[0].m + ' is ' + mb[0] + ' on your list. Another name stands over it.', [topw.t.split(' ').map(function (w) { return tagCase(w, known); }).join(' '), mb[0]]);
    else if (mb.length === 1 && lone.length) put('brand', '', 60, [lone[0].t, mh[0].h.text], mh[0].m + ' is ' + mb[0] + ' on your list. Another name is on the tag.', lone.slice(0, 2).map(function (l) { return l.t.split(' ').map(function (w) { return tagCase(w, known); }).join(' '); }).concat(mb[0]));
    else if (mb.length === 1 && mh[0].len >= 8 && !mh[0].h.d && !tagPlain(mh[0].m) && !tagTalk(mh[0].m)) put('brand', mb[0], 84, [mh[0].h.text], 'Its name is on your list under this brand.');
    else if (mb.length) put('brand', '', 50, [mh[0].h.text], 'No brand was read.', mb);
  }
  var brand = B.brand.v;
  var gh = {};
  var WHO = 'men\'?s?|women\'?s?|ladies\'?|lady\'?s?|wmn\'?s?|wms', shoes9 = sec === 'Shoes' || !sec;
  function strict9(t) {
    var got = {m: [], w: []}, so = '', pre = '^(?:(?:usa?|size|sz) ?:? ?)?', n = '(\\d{1,2}(?:\\.5)?)', first = new RegExp(pre + '(' + WHO + '|m|w)\\.? ?[:\\-]? ?' + n + '$', 'i'), last = new RegExp(pre + n + ' ?-?(' + WHO + '|m|w)\\.?$', 'i');
    String(t).replace(/(\d),5(?!\d)/g, '$1.5').replace(/(\d) 1\/2(?!\d)/g, '$1.5').split(/[\/|,;]/).forEach(function (s) {
      s = s.trim(); so += s + ' ';
      var a = first.exec(s), b = a ? null : last.exec(s), v = shoe(a ? a[2] : b ? b[1] : '');
      if (v && +v >= 3 && !abroad(so, so.length)) got[/^[wl]/i.test(a ? a[1] : b[2]) ? 'w' : 'm'].push(v);
    });
    return got;
  }
  function sides(t) {
    var got = strict9(t); if (got.m.length && got.w.length) return got;
    var s = String(t).replace(/(\d),5(?!\d)/g, '$1.5').replace(/(\d) 1\/2(?!\d)/g, '$1.5'), who = '(' + WHO + '|m|w)', n = '(\\d{1,2}(?:\\.5)?)', pre = '(^|[^A-Za-z0-9.\'$]|(?:^|[^A-Za-z])USA?)', us = '(?:usa? ?:? ?)?', end = '(?: ?(?:D|B|[2-6]?E{1,3}))?(?![\\dA-Za-z]|[.,]\\d)', all = {m: [], w: []}, m;
    function side(k) { return /^[wl]/i.test(k) ? 'w' : 'm'; }
    var re = new RegExp(pre + '(?:' + who + '\\.? ?[:\\-]? ?' + us + n + end + '|' + n + ' ?-?' + who + '(?![A-Za-z\'0-9]))', 'gi');
    while ((m = re.exec(s))) { var v = shoe(m[3] || m[4]); if (v && +v >= 3 && !abroad(s, m.index + m[1].length)) all[side(m[2] || m[5])].push(v); }
    if (all.m.length && all.w.length) return all;
    m = new RegExp(pre + n + ' ?\\/ ?' + us + '(?:' + who + '\\.? ?[:\\-]? ?' + us + n + end + '|' + n + ' ?-?' + who + '(?![A-Za-z\'0-9]))', 'i').exec(s);
    var a = m && {k: side(m[3] || m[6]), v: shoe(m[4] || m[5]), o: shoe(m[2])};
    if (!m && (m = new RegExp(pre + '(men\'?s?)\\.? ?[:\\-]? ?' + us + n + ' ?\\/ ?' + n + end, 'i').exec(s))) a = {k: 'm', v: shoe(m[3]), o: shoe(m[4])};
    if (!a || !a.v || !a.o || abroad(s, m.index + m[1].length)) return got;
    var d = a.k === 'w' ? a.v - a.o : a.o - a.v; if (d < 1 || d > 2 || Math.min(a.v, a.o) < 3) return got;
    all = {m: [a.k === 'm' ? a.v : a.o], w: [a.k === 'w' ? a.v : a.o]}; return all;
  }
  function both(t) { return /\bmen'?s?\.? ?:? ?\d/i.test(t) && /\b(women'?s?|wmn'?s?|wms|ladies'?|lady'?s?)\.? ?:? ?\d/i.test(t); }
  var each = {m: [], w: []};
  if (shoes9) L.forEach(function (l) { var q = sides(l.t); each.m = each.m.concat(q.m); each.w = each.w.concat(q.w); });
  function pair9(q) { return q.m.some(function (m) { return q.w.some(function (w) { return w - m >= .5 && w - m <= 2.5; }); }); }
  function lands(t) {
    var s = String(t).replace(/(\d),5(?!\d)/g, '$1.5').replace(/(\d) 1\/2(?!\d)/g, '$1.5'), re = new RegExp('\\b(?:uk|gb) ?:? ?(\\d{1,2}(?:\\.5)?) ?-?(' + WHO + '|m)(?![A-Za-z0-9\'])', 'gi'), m;
    if (!shoes9) return false;
    while ((m = re.exec(s))) { var q = sides(s.replace(m[0], ' ')), v = +shoe(m[1]), w = /^[wl]/i.test(m[2]), wide = /^m$/i.test(m[2]); if (v >= 2 && (!wide || q.w.some(function (x) { return x - v >= 2.5; })) && (w ? pair9({m: q.m, w: [v + 2]}) : pair9({m: [v + 1], w: q.w}))) return true; }
    return false;
  }
  var two8 = []; if (shoes9) L.forEach(function (a) { if (/^(?:uk|gb) ?:? ?\d{1,2}(?:[.,]5)? ?-?(?:(?:wo)?men'?s?|ladies'?|lady'?s?|wmn'?s?|wms)\.?$/i.test(a.t)) L.forEach(function (b) { if (a !== b && !/\b(?:uk|gb)\b/i.test(b.t) && lands(a.t + ' / ' + b.t)) two8.push(a.t, b.t); }); });
  var ONE8 = /(?:^|[^A-Za-z'])(M|W|men'?s?|women'?s?|wmn'?s?|wms|ladies'?|lady'?s?)\.? ?:? ?(\d{1,2}(?:[.,]\d)?) ?[\/|]? ?(usa? ?:? ?)?([MW])\.?$/i;
  if (shoes9) L.forEach(function (a) { var x = ONE8.exec(half8(a.t)), hers = x && /^[wl]/i.test(x[1]); if (!x || !/../.test(x[1]) || hers !== /m/i.test(x[4]) || abroad(a.t, a.t.length)) return; L.forEach(function (b) { var q = b === a ? null : strict9(b.t); if (q && (hers ? q.m : q.w).length && pair9(hers ? {m: q.m, w: [+shoe(x[2])]} : {m: [+shoe(x[2])], w: q.w})) two8.push(a.t, b.t); }); });
  function half8(t) { return String(t).replace(/(\d) ?\u00bd/g, '$1.5').replace(/(\d)[ \-]1\/2(?!\d)/g, '$1.5').replace(/(\d)(?: 1 | ?[Il|!] ?)(?=(?:usa? ?:? ?)?(?:(?:wo)?men|wmn|wms|lad|[mw]\.?$))/gi, '$1 / ').replace(/((?:^|[^\d.])(?:1\d|[2-9]))1 (?=(?:wo)?men|wmn|wms|lad)/gi, '$1 / '); }
  var bar8 = new RegExp("(?:^|[^A-Za-z'])(?:USA? ?)?(?:M ?[1-9]\\d?(?:[.,]\\d)? ?(?:women'?s?|wmn'?s?|wms|ladies'?|lady'?s?)|W ?[1-9]\\d?(?:[.,]\\d)? ?men'?s?)\\.?$", 'i');
  function small8(t) { return shoes9 ? !tagTitle(t) && (tagNoise(t) || TAG_SIZETALK.test(t)) : tagNoise(t); }
  var HER8 = /\b(women'?s?|wmn'?s?|wms|ladies'?|lady'?s?)(?![A-Za-z])/i, HIS8 = /\bmen'?s?(?![A-Za-z])/i, SAY8 = new RegExp('(?:' + WHO + ')\\.?', 'gi');
  function names8(t, re, own, n, from) {
    if (!re.test(t)) return false; if (!/\d/.test(t)) return true; if (small8(t)) return false;
    var offer = !tagTitle(t) && /[%$]|\b(?:sizes?|sz|fits?|for|off|buy|uk|gb|eur?|fr|cm|jp)\b/i.test(t), size = offer || /^\W*(?:usa?\W*)?\d{1,2}(?:[.,]\d| ?1\/2|\u00bd)?\W*(?:[A-Z]|\d?E{1,3})?\W*$/i.test(t.replace(SAY8, ' '));
    if (size && strict9(t)[re === HER8 ? 'w' : 'm'].indexOf(n) >= 0) return false;
    return !size || !L.some(function (l) { return own.test(l.t) && (offer || half8(l.t) !== half8(from)); });
  }
  function let8(t) { var x = ONE8.exec(t), hers = x && /^[wl]/i.test(x[1]); return !!x && hers === /m/i.test(x[4]) && (!!x[3] || L.some(function (l) { return l.t !== t && names8(l.t, hers ? HIS8 : HER8, hers ? HER8 : HIS8, shoe(x[2]), t); })); }
  function odd8(t) { t = half8(t); var a8 = shoes9 && let8(t); return shoes9 && (a8 || (/[\/|]/.test(t) || bar8.test(t)) && !/\d ?[\/|] ?[MW]\.?$/i.test(t)) && SIZE2.test(t) && (String(t).match(/\d{1,2}(?:[.,]\d)?/g) || []).length === 1 && (a8 || new RegExp('(?:^|[^A-Za-z])(?:' + WHO + ')(?![A-Za-z])', 'i').test(t)); }
  var two9 = shoes9 && (pair9(each) || two8.length > 0 || L.some(function (l) { return both(l.t) || lands(l.t); }));
  function other9(t, k, who) {
    var a = new RegExp("(?:^|[^A-Za-z']|(?:^|[^A-Za-z'])[Uu][Ss][Aa]?)" + k + '\\.? ?:? ?(\\d{1,2}(?:\\.\\d)?)').exec(t), b = new RegExp('\\b' + who + '\\.? ?:? ?(\\d{1,2}(?:\\.\\d)?)', 'i').exec(t); if (!a || shoes9 && /\d/.test(t.charAt(a.index + a[0].length))) return false;
    if (!shoes9 || !b || +a[1] >= 3 && +a[1] <= 16) return true;
    var d = k === 'M' ? b[1] - a[1] : a[1] - b[1]; return d >= .5 && d <= 2.5;
  }
  function forWhom(t) { if (odd8(t) || two8.indexOf(t) >= 0) return t.replace(new RegExp('(^|[^A-Za-z])(?:' + WHO + ')(?![A-Za-z])', 'gi'), '$1'); var q = shoes9 && sides(t); if (q && !two9 && q.m.length && q.w.length) return t; if (two9 && (both(t) || q.m.length || q.w.length || lands(t))) return t.replace(new RegExp('\\b(' + WHO + ')(?=\\.? ?[:\\-]? ?(?:usa? ?:? ?)?\\d)', 'gi'), '').replace(new RegExp('(\\d ?-?)(' + WHO + ')(?![A-Za-z])', 'gi'), '$1'); if (other9(t, 'M', "(?:women'?s?|wmns?|wms|ladies'?|lady'?s?)")) t = t.replace(/\b(women'?s?|wmns?|wms|ladies'?|lady'?s?)(?=\.? ?:? ?\d)/gi, ''); if (other9(t, 'W', "men'?s?")) t = t.replace(/\bmen'?s?(?=\.? ?:? ?\d)/gi, ''); return t; }
  L.forEach(function (l) { if (small8(l.t) && !/^\S+$/.test(l.t)) return; forWhom(l.t).replace(/[\/,()]/g, ' ').split(' ').forEach(function (w) { w = w.replace(/^(boys|girls|kids|mens|womens|ladies)'$/i, '$1').replace(/^lady's$/i, 'lady'); TAG_GENDER.forEach(function (g) { if (g[1].test(w) && !(g[0] === 'Jr' && sec === 'Racquets')) (gh[g[0]] = gh[g[0]] || []).push(l.t); }); }); });
  if (sec === 'Shoes' || sec === 'Clothing' || !sec) {
    var gk = Object.keys(gh);
    if (gk.length === 1) put('gender', gk[0], 94, gh[gk[0]].slice(0, 1), '');
    else if (gk.length === 2 && gh.Jr && gk.indexOf('Unisex') < 0 && /\b(boy|girl|kid|junior|jr|youth)/i.test(gh.Jr[0])) put('gender', 'Jr', 70, gh.Jr, 'More than one is named.', gk);
    else if (gk.length > 1) put('gender', '', 40, gk, 'More than one is named.', gk);
    else if (two9 || L.some(function (l) { return odd8(l.t); })) put('gender', '', 40, L.filter(function (l) { var q = sides(l.t); return odd8(l.t) || two8.indexOf(l.t) >= 0 || q.m.length || q.w.length || both(l.t) || lands(l.t); }).map(function (l) { return l.t; }).slice(0, 2), 'It shows a men\'s and a women\'s size.', ['Men', 'Women']);
  }
  function noname(t) { return TAG_NONAME.test(t) && !(/^Club/.test(B.section.v) && /^(hard|clay|grass)[- ]?court$/i.test(t)); }
  var pr = [], off = false, foreign = [], cross = null;
  function over(l) {
    if (l.x == null || l.y == null || l.x1 == null) return '';
    var best = null, gap = 0;
    L.forEach(function (o) { if (o === l || o.y == null || o.x == null || /\d/.test(o.t) || !/[A-Za-z]{2}/.test(o.t)) return; var dy = l.y - o.y, mid = (o.x + (o.x1 || o.x)) / 2; if (dy > 0 && dy < 2.2 * Math.max(l.h, o.h, 1) && mid > l.x - l.h && mid < l.x1 + l.h && (!best || dy < gap)) { best = o; gap = dy; } });
    return best ? best.t : '';
  }
  var MANY = /^\W*((buy|any|pick|choose|mix|get|take) (any )?)*([2-9]|1\d|two|three|four|five|six)( ?(pairs?|cans?|tubes?|packs?|sets?|sleeves?|grips?|reels?|items?|pcs?|pieces?|tees?|shirts?|socks?|balls?|of any))? ?(f[o0]r|\/|@)\W*$|^\W*(f[o0]r|pour)\W*$/i, MANY2 = /^\W*(f[o0]r|\/) ?([2-9]|two|three|four)( ?(pairs?|cans?|tubes?|packs?|sets?|sleeves?|grips?|reels?|items?|pcs?))?\W*$/i;
  function many9(l, i) {
    if (/\b(each|ea)\b/i.test(l.t)) return false;
    if (l.x == null || l.x1 == null || l.y == null) return !!(L[i - 1] && MANY.test(L[i - 1].t) || L[i + 1] && MANY2.test(L[i + 1].t));
    function near9(d) {
      var best = null, g = 0;
      L.forEach(function (o) {
        if (o === l || o.x == null || o.y == null || !/[a-z0-9\/]/i.test(o.t)) return;
        var h = Math.max(l.h, o.h, 1), x1 = o.x1 || o.x, dy = d === 2 ? o.y - (l.y + l.h) : l.y - (o.y + o.h), level = Math.abs(o.y + o.h / 2 - l.y - l.h / 2) < .7 * h, gap = d === 1 ? l.x - x1 : dy;
        if (d === 1 ? !level || gap < -5 || gap > 4 * h : level || dy < -.5 * h || dy > 2 * h || x1 < l.x - h || o.x > l.x1 + h) return;
        if (!best || gap < g) { best = o; g = gap; }
      });
      return best ? best.t : '';
    }
    return MANY.test(near9(0)) || MANY.test(near9(1)) || MANY2.test(near9(2));
  }
  function priceWord(t) { return t && t.length < 28 && (TAG_WAS.test(t) || TAG_MSRP.test(t) || TAG_NOW.test(t) || TAG_PLAIN.test(t) || TAG_NOTPRICE.test(t)); }
  L.forEach(function (l, i) {
    if (/^\W*- ?\d{1,2} ?%\W*$|^\W*(save|extra|take) \d{1,2} ?%|\d ?% ?(off|discount)|\bhalf price\b|\bbogo\b|\bbuy \d\b(?!.*\bget\b.*\bfree\b)/i.test(l.t)) off = true;
    var x0 = l.struck ? null : /^\W*([a-z$\u00a2\u00a3]{0,2}\d\S*|[a-z$\u00a2]{2,4}\d\d\S*) +(\$ ?\d{1,3}\.\d\d)\W*$/i.exec(l.t), x1 = x0 && /^[^\d]*(\d{2,3})[\-.,~]?(\d\d)\d?\D*$/.exec(x0[1]);
    if (x0 && !/^\$? ?\d{1,3}[.,]\d\d$/.test(x0[1]) && !/^\d{1,2}$|[\/@x%]|\d(for|pk|ct)$/i.test(x0[1])) { x1 = x1 ? +(x1[1] + '.' + x1[2]) : 0; var xn = +x0[2].replace(/[^\d.]/g, ''); cross = {l: l, n: x1 > xn && x1 < 6 * xn ? x1.toFixed(2) : ''}; } else x0 = null;
    var t = x0 ? x0[2] : l.t, re = /(US ?\$|USD ?\$?|CA ?\$|CAD ?\$?|CDN ?\$?|AU ?\$|C\$|[$€£¥]|\bEUR ?|\bGBP ?)? ?([0-9OolISB]{1,4}(?:[ ]?[.,][ ]?[0-9OolISB]{1,2}|[ ][0-9O]{2}(?![0-9.,\/]))?)(?![0-9%])( ?(?:€|£|(?:EUR|GBP|CAD|USD)\b))?/g, m, last = 0, row = [];
    while ((m = re.exec(t))) {
      if (!m[0].trim()) { re.lastIndex++; continue; }
      if (m[1] && m[3] && /^ ?\d/.test(t.slice(re.lastIndex))) { re.lastIndex -= m[3].length; m[0] = m[0].slice(0, -m[3].length); m[3] = ''; }
      if (/^EUR/i.test(m[1] || '') && /^\d\d([.,]5)?$/.test(m[2]) && +m[2].slice(0, 2) >= 30 && +m[2].slice(0, 2) <= 50) continue;
      var at = m.index + m[0].length - m[0].replace(/^ /, '').length, cur = String(m[1] || '').trim().toUpperCase(), tail = String(m[3] || '').trim().toUpperCase(), num = m[2], before = t.charAt(at - 1), after = t.charAt(m.index + m[0].length);
      if (!/\d/.test(num) || /[A-Za-z0-9]/.test(before) || /[.,\-#\/]/.test(before) && !cur) continue;
      if (/[A-Za-z0-9]/.test(after) && !/^(ea|each|usd)\b/i.test(t.slice(m.index + m[0].length)) || /^[-\/]\d/.test(t.slice(m.index + m[0].length)) || /^[.,][0-9a-z]/i.test(t.slice(m.index + m[0].length))) { if (cur) row.push({bad: 1, at: at, end: re.lastIndex, raw: m[0].trim()}); continue; }
      if (after === '?') { if (cur) row.push({bad: 1, at: at, end: re.lastIndex, raw: m[0].trim()}); continue; }
      var sdollar = !cur && /^S\d{1,3}[.,]\d{2}$/.test(num);
      if (sdollar && /^S[1-9][.,]/.test(num) && sec !== 'Overgrips' && !/\b[s5]yn(thetic|\.)? ?gut\b|\b(dampe?ners?|tennis balls)\b/i.test(all)) { row.push({bad: 1, n5: num.slice(1).replace(',', '.'), n6: num.replace(',', '.').replace('S', '5'), at: at, end: re.lastIndex, raw: m[0].trim()}); continue; }
      if (sdollar) { cur = '$'; num = num.slice(1); }
      if (!cur && !tail && /[A-Za-z]/.test(num)) continue;
      var fixed = /[OolISB]/.test(num), n = num.replace(/[Oo]/g, '0').replace(/[lI]/g, '1').replace(/S/g, '5').replace(/B/g, '8'), gap = /\d \d\d$/.test(n) && !/[.,]/.test(n);
      if (gap && !cur) continue;
      n = gap ? n.replace(' ', '.') : n.replace(/ /g, '').replace(',', '.');
      if (/\.\d$/.test(n) || !/\.\d\d$/.test(n) && (fixed || /^ \d/.test(t.slice(m.index + m[0].length)))) { if (cur) row.push({bad: 1, at: at, end: re.lastIndex, raw: m[0].trim()}); continue; }
      if (/B/.test(num)) { if (cur && /^\d+\.\d\d$/.test(n)) row.push({bad: 1, n5: n, at: at, end: re.lastIndex, raw: m[0].trim()}); continue; }
      row.push({at: at, end: m.index + m[0].length, raw: m[0].trim(), n: n, cur: cur, tail: tail, cents: /\.\d\d$/.test(n), fixed: fixed || sdollar, gap: gap});
    }
    if (!row.length && !l.struck && !tagNoise(t) && !TAG_NOTPRICE.test(t) && (m = /\$ ?(\d{5})(?!\d)/.exec(t))) pr.push({bad: 1, l: l, raw: m[0], n5: (+m[1] / 100).toFixed(2)});
    else if (!row.length && TAG_NOW.test(t) && /price/i.test(t) && /\d/.test(t)) pr.push({bad: 1, l: l, raw: t});
    row.forEach(function (r, k) {
      var pre = t.slice(last, r.at), post = t.slice(r.end, k + 1 < row.length ? row[k + 1].at : t.length); last = r.end;
      var alone = !/[a-z0-9]/i.test(t.slice(0, row[0].at) + t.slice(row[row.length - 1].end)), up = l.x != null && l.x1 != null ? over(l) : L[i - 1] && !/\d/.test(L[i - 1].t) ? L[i - 1].t : '', words2 = pre;
      if (!/[a-z]/i.test(pre) && k === 0 && alone) words2 = priceWord(up) ? up : '';
      var side = words2 + (/[a-z]/i.test(pre) || k + 1 < row.length && /[a-z]/i.test(pre + words2) ? '' : ' ' + (k + 1 < row.length && (/[a-z]/i.test(t.slice(0, row[0].at)) || !/[a-z]/i.test(t.slice(row[row.length - 1].end))) ? '' : post));
      if (TAG_NOTPRICE.test(pre + ' ' + post.split(/[,;]/)[0]) || /^ ?\/ ?(ft|foot|feet|m|metre|meter)\b/i.test(post) || !/[a-z]/i.test(pre) && k === 0 && alone && TAG_NOTPRICE.test(up) || /\d ?(\/|for|pour|x) ?$|\+ ?$/i.test(t.slice(0, r.at)) || /^ ?(\/|for|pour) ?\d/.test(post)) return;
      if (/(^|[^\d.])1 ?(can|tube|sleeve|set|pair|pack|pc)\b[^\n\d]{0,4}\d/i.test(all) && /(^|[^\d.])([2-9]|[1-9]\d) ?(cans|tubes|sleeves|sets|pairs|packs|pcs) ?[:=]? ?$/i.test(t.slice(0, r.at))) return;
      if (k === 0 && !/[a-z]/i.test(pre) && many9(l, i) || k < 2 && /^\W*[2-4] (?=[$\u20ac\u00a3])/.test(l.t)) { manys.push(+r.n || 0); return; }
      if (r.bad) { pr.push({bad: 1, l: l, raw: r.raw, n5: r.n5, n6: r.n6}); return; }
      if (l.half && r.cur && !r.cents && k === row.length - 1) { pr.push({bad: 1, l: l, raw: r.raw, n5: typeof l.half === 'string' ? l.half : ''}); return; }
      if (r.cur && !r.cents && k === row.length - 1 && !/\S/.test(post) && L[i + 1] && /^([.,]\d\d|99|95)$/.test(L[i + 1].t.trim())) { pr.push({bad: 1, l: l, raw: r.raw, n5: r.n + '.' + L[i + 1].t.replace(/\D/g, '')}); return; }
      var role = l.struck ? 'was' : TAG_NOW.test(side) ? 'now' : TAG_MSRP.test(side) ? 'msrp' : TAG_WAS.test(side) ? 'was' : TAG_PLAIN.test(side) ? 'price' : '';
      var cc = /^(US|USD|\$)/.test(r.cur) ? 'usd' : r.cur || /€|£|EUR|GBP|CAD/.test(r.tail) ? 'other' : r.tail === 'USD' || /\busd\b/i.test(side) ? 'usd' : '';
      if (cc === 'usd' && !/(\d|\b(a|per|each)) ?can ?:? ?$/i.test(t.slice(0, r.at)) && !(/\bcan ?:? ?$/i.test(pre) && /\b(balls|cans|felt)\b/i.test(all)) && /\b(can|cad|cdn|canada|aus?|aud|mex)\b ?:? ?$/i.test(pre)) cc = 'other';
      if (cc === 'other') { foreign.push(r.raw); return; }
      if (!cc && (!role || !r.cents)) { if (r.cents && +r.n >= 2 && !/\b(mm|cm|oz|lbs?|kg|g|m|ft|in)\b/i.test(post) && !TAG_LABEL.style.test(t) && !/\b(st|sty|art|ref|mod|it|sku) ?[#.:]? ?$/i.test(t.slice(0, r.at)) && !tagNoise(t)) pr.push({loose: 1, l: l, raw: r.raw, n: r.n}); return; }
      if (!cc && TAG_LABEL.style.test(t) && !/price/i.test(t)) return;
      if (!(+r.n > 0) || +r.n > 5000) return;
      pr.push({n: (+r.n).toFixed(2), role: role, up: up || '', cc: cc, l: l, raw: r.raw, cents: r.cents, fixed: r.fixed, gap: r.gap, sure: (role ? 95 : 92) - (cc ? 0 : 7) - (r.fixed ? 8 : 0) - (r.gap ? 8 : 0) - (l.conf != null && l.conf < (r.cents ? role ? 70 : 80 : 90) ? 20 : 0),
        odd: !cc && /^[58]\d\d\./.test(r.n) || cc && !r.cents && /^\d{3,4}$/.test(r.n) && !(/^\d{2}0$|^\d\d9$/.test(r.n)) && !((sec === 'Racquets' || sec === 'Shoes') && /^[12]\d\d$/.test(r.n))});
    });
  });
  (function () {
    function one(p) { return /(\b(per|a)|\/) ?(over-?)?(grips?|wraps?|ball)\b|^\(.*\b(ea|each)\.? ?\)$|\beach loose\b|\bloose each\b|\b(layaway|dep|add|ship|stitch\w*|embroider\w*|monogram\w*|engrav\w*|instal?lments?|monthly|a month)\b/i.test(p.l.t) || /\breel\b/i.test(all) && /\b(a|per) set\b/i.test(p.l.t) || sec === 'Strings' && /\b(strung|installed|restrung)\b/i.test(p.l.t); }
    if (pr.some(one) && pr.some(function (p) { return p.n && !p.loose && !p.bad && !one(p); })) pr = pr.filter(function (p) { return !one(p); });
    var P = pr.filter(function (p) { return p.n && !p.loose && !p.bad; }), loose = pr.filter(function (p) { return p.loose; }), bad = pr.some(function (p) { return p.bad; }), may = P.concat(loose).map(function (p) { return (+p.n).toFixed(2); });
    pr.forEach(function (p) { if (p.n6) may.unshift(p.n6); if (p.n5) may.unshift(p.n5); });
    L.forEach(function (l) { var m = /\$ ?(\d) (\d[.,]\d\d)(?!\d)/.exec(l.t), n = m && m[1] + m[2].replace(',', '.'); if (n && !l.struck && !TAG_WAS.test(l.t) && !TAG_NOTPRICE.test(l.t) && may.indexOf(n) < 0) may.unshift(n); });
    var odd = P.filter(function (p) { return p.odd; });
    odd.forEach(function (p) { if (/^[58]\d\d\./.test(p.n) && !p.cc) may.push(p.n.slice(1)); else if (+p.n >= 100) may.push((+p.n / 100).toFixed(2)); });
    function pick(f) { var o = []; P.filter(f).forEach(function (p) { if (!o.some(function (q) { return q.n === p.n; })) o.push(p); }); return o; }
    function by(a, b) { return +a.n - +b.n; }
    var now = pick(function (p) { return p.role === 'now'; }), was = pick(function (p) { return p.role === 'was'; }), ms = pick(function (p) { return p.role === 'msrp'; }), pl = pick(function (p) { return p.role === 'price'; }), un = pick(function (p) { return !p.role; });
    var same = function (a) { return function (p) { return !a.some(function (q) { return q.n === p.n; }); }; };
    un = un.filter(same(now.concat(was, ms, pl))); pl = pl.filter(same(now.concat(was, ms)));
    function bare(re) { var o = []; L.forEach(function (l) { if (l.struck || tagNoise(l.t) || /[a-z]/i.test(l.t.replace(/\b(was|now|our|only|price|sale|clearance|clr|mkdn|markdown|final|you|pay|tkt|ticket|reg(ular)?|orig(inal(ly)?)?|m\.?s\.?r\.?p|r\.?r\.?p|retail|compared?( at)?|list|outlet)\b/gi, ''))) return; var m, r = new RegExp('(?:^|[ (])(?:' + re + ')\\b\\.?(?: price)? ?:? ?(\\d{1,4}(?:\\.\\d\\d)?)(?=$|[ )!])(?! ?(?:%|mm|cm|in\\b|g\\b|x|/(?! ?[a-z$])|-|for\\b|sets?\\b|pack|lb))', 'gi'); while ((m = r.exec(l.t))) if (!o.some(function (q) { return +q.n === +m[1]; })) o.push({n: (+m[1]).toFixed(2), l: l}); }); return o.length === 1 ? o[0] : null; }
    var old1 = bare('was|reg|regular|orig|originally|tkt|ticket|m\\.?s\\.?r\\.?p|r\\.?r\\.?p|retail|compared?(?: at)?|list'), new1 = !P.length && !foreign.length && !bad && bare('now|our|sale|clearance|clr|mkdn|markdown|final|outlet|you pay|pay');
    if (new1 && old1 && +new1.n < +old1.n && +new1.n >= .3 * old1.n && +new1.n >= 2) { put('price', new1.n, 80 - shaky(new1.l), [new1.l.t], '', [old1.n]); put('was', old1.n, 80 - shaky(old1.l), [old1.l.t], ''); return; }
    if (!P.length && !foreign.length && !bad && loose.length === 1 && !old1 && !L.some(function (l) { return l !== loose[0].l && l.t.split(' ').length < 5 && (TAG_WAS.test(l.t) || TAG_NOW.test(l.t) || TAG_NOTPRICE.test(l.t) || l.struck); }) && !(+loose[0].n < 2 || +loose[0].n > 600) && !/^[58]\d\d\./.test(loose[0].n) && /^\d{1,3}\.\d\d$/.test(loose[0].l.t) && (loose[0].l.conf == null || loose[0].l.conf >= 80)) return put('price', loose[0].n, 80, [loose[0].l.t], 'No $ by it.');
    if (!P.length) { if (may.length) put('price', '', 45, pr.map(function (p) { return p.raw; }), pr.some(function (p) { return p.n5; }) ? 'The price was not read clearly.' : 'A number with no $ by it.', may); else if (foreign.length) put('price', '', 20, foreign, 'Not in US dollars: ' + foreign[0] + '.'); else if (bad) put('price', '', 20, pr.map(function (p) { return p.raw; }), 'The price was not read whole.'); return; }
    if (odd.length || bad) return put('price', '', 45, P.map(function (p) { return p.raw; }), 'The price was not read clearly.', may);
    var hi = was.concat(ms), n = null, w = null, rest = pl.concat(un).sort(by);
    if (now.length === 1 && hi.length <= 1) { n = now[0]; w = hi[0] || null; if (!w && rest.length === 1 && +rest[0].n > +n.n) { w = rest[0]; rest = []; } else if (w && rest.length) n = null; else if (rest.length) n = null; }
    else if (!now.length && hi.length === 1 && rest.length === 1 && +rest[0].n < +hi[0].n) { n = rest[0]; w = hi[0]; }
    else if (!now.length && !hi.length && rest.length === 1) n = rest[0];
    else if (!now.length && !rest.length && ms.length === 1 && !was.length) n = ms[0];
    else if (!now.length && !rest.length && was.length === 1 && ms.length === 1 && +was[0].n < +ms[0].n) { put('was', ms[0].n, ms[0].sure, [ms[0].raw], ''); return put('price', '', 40, [was[0].raw], 'The price now was not read.', [was[0].n]); }
    else if (!now.length && !rest.length && was.length === 1 && !ms.length) { put('was', was[0].n, was[0].sure, [was[0].l.t], ''); return put('price', '', 40, [was[0].l.t], 'Only the old price was read.'); }
    if (!n && !now.length && !hi.length && rest.length === 2) {
      var pc = /(\d{1,2}) ?% ?(?:off|discount)|[\-\u2212] ?(\d{1,2}) ?%/i.exec(all), lo = +rest[0].n, up2 = +rest[1].n;
      if (pc ? Math.abs(up2 * (1 - (pc[1] || pc[2]) / 100) - lo) <= Math.max(.5, up2 * .01) : L.filter(function (l) { return /^\W*(on )?(clearance|sale|reduced|marked down|markdown)\W*$/i.test(l.t); }).length && lo >= .2 * up2) { n = rest[0]; w = rest[1]; }
    }
    if (!n && now.length === 1 && !hi.length && rest.length === 1 && +rest[0].n < +now[0].n && +rest[0].n >= .2 * now[0].n && !TAG_NOW.test(now[0].l.t) && !/[a-z]/i.test(rest[0].l.t)) { n = rest[0]; w = now[0]; }
    if (n && w && old1 && +old1.n > +w.n) { may.push(old1.n); n = null; }
    if (n && !w && old1 && +old1.n > +n.n && +n.n >= .3 * old1.n) w = {n: old1.n, l: old1.l, raw: old1.l.t, role: 'was', sure: 84};
    var card = n && TAG_CARD.test(n.l.t + ' ' + n.up);
    if (n && w && card) n = null;
    if (n && w && +n.n >= +w.n) n = null;
    if (!n) return put('price', '', 45, P.map(function (p) { return p.l.t; }), /\bmember/.test(all) ? 'A member price and another one.' : card ? 'One of these prices is only for some: a card, a club, a team.' : 'More than one price on it.', may);
    if (card) return put('price', '', 45, [n.l.t], 'This price is only for some: a card, a club, a team. Is it hers for everyone?', [n.n]);
    if (!w && /\btotal\b/i.test(n.l.t + ' ' + n.up) && /\b(shipping|subtotal|sub-total|tax|freight|delivery)\b/i.test(all)) return put('price', '', 45, [n.l.t], 'This is the total of a bill, not the price of the item.', [n.n]);
    if (!w && (!n.role || n.role === 'msrp' && L.some(function (l) { return TAG_NOW.test(l.t) && l.t.split(' ').length <= 2 && l !== n.l; })) && (loose.some(function (p) { return +p.n !== +n.n; }) || L.some(function (l) { return TAG_NOW.test(l.t) && l.t.split(' ').length <= 3 && l !== n.l; }))) return put('price', '', 50, P.concat(loose).map(function (p) { return p.l.t; }), 'It looks like it has a sale price too.', may);
    if (off && !w) return put('price', '', 50, [n.l.t], 'It says a discount: is this before it or after it?', [n.n]);
    var SALE9 = /\b(now|sale|soldes?|clearance|clr|reduced|rebajas?|markdown|mkdn?|mkdwn|marked down)\b/i, AD9 = /\bnow available\b|\b(shop|order|scan) now\b/gi;
    var up9 = '', gap9 = 0;
    if (n.l.x != null && n.l.y != null && n.l.x1 != null) L.forEach(function (o) { if (o === n.l || o.y == null || o.x == null || /\d/.test(o.t) || !/[A-Za-z]{2}/.test(o.t)) return; var dy = n.l.y - o.y; if (dy > 0 && dy < 3 * Math.max(n.l.h, o.h, 1) && o.x < n.l.x1 && (o.x1 || o.x) > n.l.x && (!up9 || dy < gap9)) { up9 = o.t; gap9 = dy; } });
    var own9 = n.l.t + ' ' + (n.up || '') + ' ' + up9, say9 = (own9 + ' ' + L.filter(function (l) { return l !== n.l && l.t.split(' ').length <= 3; }).map(function (l) { return l.t; }).join(' ')).replace(AD9, ' ');
    function only9(t) { return /^((now|just|for|yours|today|sale|price|at) )*only( (now|today|each|ea))*$/i.test(String(t || '').replace(n.raw, ' ').replace(/[^a-z]+/gi, ' ').trim()); }
    if (!w && (n.role === 'now' && SALE9.test(say9) || !n.role && SALE9.test(up9.replace(AD9, ' ')) || (/\bfinal price\b/i.test(own9) || /\bour price\b/i.test(own9) && !L.some(function (l) { return /\bnow available\b/i.test(l.t); }) || only9(n.l.t) || only9(n.up) || only9(up9)) && !L.some(function (l) { return l !== n.l && /[$\u20ac\u00a3] ?\d/.test(l.t); }))) return put('price', '', 50, [n.l.t], 'Only the sale price was read. MSRP is the one before the sale.', [n.n]);
    if (loose.length && loose.some(function (p) { return +p.n !== +n.n && (!w || +p.n !== +w.n); })) n.sure -= 6;
    put('price', n.n, n.sure - (w && !n.role ? 6 : 0), [n.l.t], '', w ? [w.n] : []);
    if (w) put('was', w.n, w.sure - (w.role ? 0 : 4), [w.l.t], '');
  })();
  if (cross && !B.was.v) { if (B.price.v) put('price', '', 60, [cross.l.t], 'An old price is crossed out beside it.', [B.price.v]); if (cross.n) put('was', '', 50, [cross.l.t], 'The price that is crossed out.', [cross.n]); }
  var deal9 = off ? 1 : !B.price.v && L.some(function (l) { return TAG_NOW.test(l.t) && l.t.split(' ').length <= 3 && !/\d/.test(l.t); }) ? 2 : 0;
  var pct9 = 0; if (off) { var pc9 = /(\d{1,2}) ?%/.exec(L.filter(function (l) { return /\d ?% ?(off|discount)|^\W*(-|save|extra|take) ?\d{1,2} ?%/i.test(l.t); }).map(function (l) { return l.t; }).join(' ')); pct9 = pc9 ? +pc9[1] : 0; }
  function after9(i) {
    var l = L[i], n = L[i + 1]; if (!n || l.x == null || l.y == null || !l.h) return n;
    function row(c) { return Math.abs(c.y - l.y) <= .6 * l.h; }
    if (row(n) ? !/^(colou?r|style|dept|size|price|qty|sku|model|item)\W*$/i.test(n.t) : !L.some(function (c) { return c !== l && c.x != null && row(c) && c.x < l.x; })) return n;
    return L.filter(function (c) { return c.x != null && c.y > l.y && !row(c) && c.y - l.y <= 4 * l.h && c.x < l.x1 && c.x1 > l.x; }).sort(function (a, b) { return a.y - b.y || Math.abs(a.x - l.x) - Math.abs(b.x - l.x); })[0];
  }
  function grip9(t) { return (sec === 'Shoes' || sec === 'Clothing') && (GRIP_ALL.test(t) || /\b(?:grip|gr|handle)\.? ?(?:size|sz)\b\W*(?:$|L?[0-5](?!\d))/i.test(t) || /(?:^|[^\d.\/])4 ?-? ?(?:[135] ?\/ ?8|1 ?\/ ?4)(?![\d\/])/.test(t)); }
  function sizeAfter(re) {
    var o = [], no = function (x) { return /^\d ?\d{3,}|^\D{0,3}\$|\d{5}/.test(x); };
    L.forEach(function (l, i) { var m = re.exec(l.t); if (!m || /^one size\b/i.test(l.t) || grip9(l.t)) return; var v = l.t.slice(m.index + m[0].length).replace(/^(?: ?\/? ?(?:size|taille|talla|taglia|tamanho|gr(?:ö|o|oe)(?:ß|ss|b|B)e)\b ?[:\-]?)+ ?/i, '').trim(); if (no(v)) return; if (v) return o.push({v: v, l: l}); var n = after9(i); if (n && !no(n.t) && !grip9(n.t) && !(l.h && l.y != null && n.y != null && n.y - l.y > 6 * Math.max(l.h, Math.min(n.h || 0, 2 * l.h)))) o.push({v: n.t, l: n, next: 1}); });
    return o;
  }
  function shoe(v) { var m = /^(\d{1,2})(?:[.,](5|0)| 1\/2)?$/.exec(String(v).trim()); if (!m) return ''; var n = +m[1] + (/ 1\/2$|[.,]5$/.test(String(v).trim()) ? .5 : 0); return n >= 1 && n <= 16 ? String(n) : ''; }
  function wear(v) { var s = String(v).trim().toLowerCase().replace(/^(men'?s?|women'?s?|adult|us|usa|youth|yth|jr|junior|kids)\b[ :\-]*/, '').replace(/[.:]$/, ''), y = /^(youth|yth|jr|junior|kids)\b/i.test(String(v).trim()), k = s.replace(/-/g, ' ').replace(/ ?\(.*\)$/, '').replace(/^(x*)[1i]$/, '$1l').trim(), z = tagHas(TAG_WORDSIZE, k) ? TAG_WORDSIZE[k] : G.WEAR.indexOf(k.toUpperCase()) >= 0 ? k.toUpperCase() : ''; if (z && y && z.charAt(0) !== 'Y') z = 'Y' + z; return G.WEAR.indexOf(z) >= 0 ? z : ''; }
  function bar9(l) {
    var c9 = /^\d{12}$/.test(B.code.v) ? B.code.v : '', foot = c9 && /^\d{1,4}$/.test(l.t) && l.h && l.y != null && l.x != null && l.x1 != null ? bars.filter(function (o) { return o.h >= 4 * l.h && l.y + l.h / 2 >= o.y + .6 * o.h && l.y + l.h / 2 <= o.y + o.h + 1.5 * l.h; }) : [];
    if (foot.length) {
      var x9 = Math.min.apply(null, foot.map(function (o) { return o.x; })), z9 = Math.max.apply(null, foot.map(function (o) { return o.x1; }));
      if (l.t === c9.charAt(0) && l.x1 <= x9 + l.h && l.x1 >= x9 - 6 * l.h || l.t === c9.charAt(11) && l.x >= z9 - l.h && l.x <= z9 + 6 * l.h) return true;
      if (l.t.length > 1 && l.x >= x9 - 2 * l.h && l.x1 <= z9 + 2 * l.h && l.y + l.h / 2 >= Math.max.apply(null, foot.map(function (o) { return o.y + .8 * o.h; })) && [c9.slice(1, 6), c9.slice(6, 11)].some(function (g) { return g.indexOf(l.t) === 0 || g.slice(-l.t.length) === l.t; })) return true;
    }
    if (!/^\d$/.test(l.t)) return false;
    var at = L.indexOf(l), code = B.code.v, runs = [];
    function mid(o) { return o.y + (o.h || l.h) / 2; }
    function placed(o) { return l.y != null && o.y != null && !!l.h; }
    function onRow(o, n) { return placed(n) && o.y != null && Math.abs(mid(n) - mid(o)) <= .6 * Math.max(o.h || 0, n.h || 0); }
    function row(o) { return onRow(l, o); }
    if (L.some(function (o) { return o !== l && row(o) && /^\d[\d ]*$/.test(o.t) && o.t.replace(/ /g, '').length >= 10; }) || L.filter(function (o) { return o !== l && row(o) && /^\d{5,6}$/.test(o.t); }).length > 1) return true;
    var ds = L.map(function (o) { return /\d/.test(o.t) && /^[\dOoQlI|!.\- ]+$/.test(o.t) ? o.t.replace(/[OoQ]/g, '0').replace(/[lI|!]/g, '1').trim() : ''; });
    ds.forEach(function (d, i) {
      var e = ds[i + 1] || '', a = d.replace(/\D/g, '');
      if (/^\d{5}[ .\-]?\d{5}(?:[ .\-]?\d)?$|^\d{6}[ .\-]\d{6}$/.test(d) || a.length === 12 && !tagCheck(a)) runs.push({d: a, i: i, j: i, solid: /^\d{10}$|^\d{12}$/.test(d), full: /^\d{12}$/.test(d)});
      else if (/^\d{5,6}$/.test(d) && /^\d{5}(?:[ .\-]?\d)?$|^\d{6}$/.test(e)) runs.push({d: a + e.replace(/\D/g, ''), i: i, j: i + 1});
    });
    if (at && !row(L[at - 1]) && /^(?:us )?(?:size|sz)\W*$/i.test(L[at - 1].t) && !runs.some(function (r) { return row(L[r.i]); })) return false;
    function by(o, r) { var k = L.indexOf(o), n = k < r.i ? L[r.i] : L[r.j]; return !placed(n) || o.y == null ? !r.full && (k === r.i - 1 || k === r.j + 1) : ((k === r.i - 1 || k === r.j + 1) && !r.solid || onRow(o, n)) && Math.abs(mid(n) - mid(o)) <= 3 * Math.max(o.h, n.h || 0) && o.h <= 1.8 * (n.h || o.h); }
    if (runs.some(function (r) { return by(l, r); })) return true;
    var ones = ['']; ds.forEach(function (d) { if (/^\d$/.test(d)) ones.push(d); });
    function far(o, r) { var n = L[r.i]; return placed(n) && o.y != null ? Math.abs(mid(n) - mid(o)) / Math.max(l.h, n.h || 0) : Math.min(Math.abs(L.indexOf(o) - r.i), Math.abs(L.indexOf(o) - r.j)); }
    if (runs.some(function (r) {
      var whole = ones.some(function (o) { return [l.t + r.d + o, o + r.d + l.t].some(function (c) { return /^\d{12,13}$/.test(c) && (tagCheck(c) || c === code); }); }) && (!r.full || row(L[r.i])) || !!code && (code.indexOf(l.t + r.d) === 0 || code.slice(-r.d.length - 1) === r.d + l.t);
      return whole && (!placed(L[r.i]) || far(l, r) <= 3) && !L.some(function (o) { return o !== l && o.t === l.t && (far(o, r) < far(l, r) || by(o, r)); });
    })) return true;
    return !!l.h && l.y != null && (!code || l.t === code.charAt(0) || l.t === code.slice(-1)) && bars.some(function (o) { return !o.caps && o.h >= 4 * l.h && mid(l) >= o.y + .6 * o.h && mid(l) <= o.y + o.h + 1.5 * l.h && l.x != null && l.x >= o.x - 6 * l.h && l.x <= o.x1 + 6 * l.h; });
  }
  function abroad(t, at) { var m = String(t).slice(0, at).match(/\b(usa?|uk|gb|eu|eur|fr|cm|jp)(?![a-z])/gi); return !!m && !/^us/i.test(m[m.length - 1]); }
  var said9 = L; if (sec === 'Shoes') L = tagLand(L);
  if (sec === 'Shoes') (function () {
    var tod = L.map(function (l) { return /^(?:size|sz|us)? ?:? ?(\d{1,2}(?:\.5)?) ?[ct]$/i.exec(l.t); }).filter(Boolean)[0];
    if (tod) return put('size', '', 40, [tod[0]], 'A toddler size.', [tod[1] + 'C']);
    var mw9 = (function () {
      var who = WHO + '|m|w', p = {m: [], w: []};
      function add(k, v, from) { v = shoe(v); if (v && +v >= 3) p[/^[wl]/i.test(k) ? 'w' : 'm'].push({v: v, t: from}); }
      function pairOf() { var out = null; p.m.forEach(function (a) { p.w.forEach(function (b) { var d = b.v - a.v; if (!out && d >= .5 && d <= 2.5) out = {m: a.v, w: b.v, t: a.t === b.t ? [a.t] : [a.t, b.t]}; }); }); return out; }
      var before = new RegExp('(?:^|[^A-Za-z0-9\']|(?:^|[^A-Za-z])USA?)(' + who + ')\\.? ?:? ?(\\d{1,2}(?:[.,]5| 1\\/2)?)(?![\\dA-Za-z]|[.,]\\d| 1\\/2)', 'gi');
      var after = /(?:^|[^\d.,])(\d{1,2}(?:[.,]5)?) ?(M|W) ?[\/|] ?(\d{1,2}(?:[.,]5)?) ?(W|M)(?![A-Za-z0-9])/i;
      var found = null;
      function read9(l) {
        var x, s = sides(l.t); before.lastIndex = 0;
        var q = after.exec(l.t); if (q && q[2].toUpperCase() !== q[4].toUpperCase()) { if (!abroad(l.t, q.index)) { add(q[2], q[1], l.t); add(q[4], q[3], l.t); } } else while ((x = before.exec(l.t))) if (!abroad(l.t, x.index + x[0].indexOf(x[1]))) add(x[1], x[2], l.t);
        s.m.forEach(function (v) { add('m', v, l.t); }); s.w.forEach(function (v) { add('w', v, l.t); });
      }
      L.some(function (l) {
        p = {m: [], w: []}; read9(l);
        found = pairOf(); if (found) found.soft = shaky(l);
        return found;
      });
      if (found) return found;
      if (two9) {
        p = {m: [], w: []}; L.forEach(read9);
        var apart = pairOf(), odd = !apart && p.m.length && p.w.length && p.m[0].v !== p.w[0].v;
        if (odd) apart = {m: p.m[0].v, w: p.w[0].v, t: p.m[0].t === p.w[0].t ? [p.m[0].t] : [p.m[0].t, p.w[0].t], odd: 1};
        if (apart) { apart.soft = Math.max.apply(null, [0].concat(L.filter(function (l) { return apart.t.indexOf(l.t) >= 0; }).map(shaky))); return apart; }
      }
      var head = L.filter(function (l) { return l.x != null && /^us(a)?$/i.test(l.t); })[0];
      if (!head && L.some(function (l) { return /^(uk|gb|eu|eur|fr|cm|jp|mx|br|cn|chn|kr)\W?$/i.test(l.t); })) return null;
      p = {m: [], w: []}; var soft = 0;
      L.forEach(function (l) {
        if (l.x == null || l.y == null || !new RegExp('^(' + who + ')\\W?$', 'i').test(l.t)) return;
        var row = L.filter(function (c) { return c !== l && c.x != null && c.y != null && c.x > l.x && Math.abs(c.y - l.y) <= .5 * (l.h || 0) && shoe(c.t); });
        row.sort(function (a, b) { return head ? Math.abs(a.x - head.x) - Math.abs(b.x - head.x) : a.x - b.x; });
        if (row.length) { add(l.t, row[0].t, l.t + ' ' + row[0].t); soft = Math.max(soft, shaky(l), shaky(row[0])); }
      });
      var cells = pairOf(); if (cells) cells.soft = soft;
      return cells;
    })();
    if (mw9) { B.size.mw = mw9.odd || !mw9.m || !mw9.w ? null : [mw9.m, mw9.w]; var g9 = mw9.odd ? '' : B.gender.v === 'Men' ? mw9.m : B.gender.v === 'Women' ? mw9.w : ''; return g9 ? put('size', g9, 84 - mw9.soft, mw9.t, '') : put('size', '', 40, mw9.t, 'It shows a men\'s and a women\'s size.', [mw9.m, mw9.w]); }
    var l8 = L.filter(function (l) { return odd8(l.t) && !abroad(l.t, l.t.length); })[0], n8 = l8 && new RegExp('(' + WHO + '|m|w)\\.? ?[:\\-]? ?(\\d{1,2}(?:[.,]\\d)?)', 'i').exec(half8(l8.t));
    if (n8 && B.gender.v !== (/^[wl]/i.test(n8[1]) ? 'Women' : 'Men')) return put('size', '', 40, [l8.t], 'It shows a men\'s and a women\'s size.', shoe(n8[2]) ? [shoe(n8[2])] : []);
    if (n8 && /^(wm|la)/i.test(n8[1]) && shoe(n8[2])) return put('size', shoe(n8[2]), 84, [l8.t], '');
    var us = [], eu = [], uk = [], sz = [], num = '(\\d{1,2}(?:[.,]\\d| 1\\/2)?)(?![\\dOoIl.,\\/])(?! ?(?:-|\\u2013|to) ?\\d)';
    function all3(re, to, line) { var m, r = new RegExp(re, 'gi'); while ((m = r.exec(line.t))) { if (to === sz && abroad(line.t, m.index)) continue; if (to.indexOf(m[1]) < 0) to.push(m[1]); to.l = to.l || line; } }
    L.forEach(function (l) {
      var ch = /\b(us|usa|uk|gb|eu|eur|size|sz)\b ?:? ?((?:[(\[*]? ?\d{1,2}(?:\.\d)? ?[)\]*]?[ ,]+){2,}[(\[*]? ?\d{1,2}(?:\.\d)? ?[)\]*]?)(?= |$)/i.exec(l.t);
      if (ch) { var mk = ch[2].match(/[(\[*] ?\d{1,2}(?:\.\d)? ?[)\]*]/g); if (mk && mk.length === 1 && /^us/i.test(ch[1])) { us.push(mk[0].replace(/[^\d.]/g, '')); us.l = l; } return; }
      if (/\bweight\b|\bdisplay\b|\d ?(g|grams?)\b/i.test(l.t) || grip9(l.t)) return;
      if (/\b(us|usa)\b.*\b(uk|gb)\b.*\b(eu|eur|fr)\b/i.test(l.t) && !/\b(us|usa)\b ?:? ?[mw]?\d/i.test(l.t)) return;
      all3("\\b(?:us|usa)\\b(?: ?(?:men'?s?|women'?s?|size|m|w))? ?[:\\-]? ?" + num, us, l); all3('\\b(?:eu|eur|fr)\\b ?[:\\-]? ?' + num, eu, l); all3('\\b(?:uk|gb)\\b ?[:\\-]? ?' + num, uk, l);
      all3("\\b(?:size|sz)\\b ?[:\\-]? ?(?:men'?s?|women'?s?|m|w)? ?" + num, sz, l);
    });
    function near(a, b) { return !b.length || b.some(function (e) { e = parseFloat(e.replace(',', '.').replace(' 1/2', '.5')); if (e >= 300) e /= 10; return e - a >= 29 && e - a <= 36; }); }
    function nearUk(a) { return !uk.length || uk.some(function (e) { e = parseFloat(e.replace(',', '.').replace(' 1/2', '.5')); if (e >= 25) e /= 10; return a - e >= 0 && a - e <= 2.5; }); }
    if (!us.length) {
      var heads = [], nums = [], start = -1;
      L.forEach(function (l, i) {
        var ws = l.t.split(/[ \/|]+/).filter(Boolean);
        if (ws.length && ws.every(function (w) { return /^(us|usa|uk|gb|eu|eur|fr|cm|jp|mx|br|cn|chn|kr)$/i.test(w); })) { if (start < 0) start = i; ws.forEach(function (w) { heads.push({w: w.toLowerCase().slice(0, 2), l: l}); }); }
        else if (start >= 0) { var ns = l.t.replace(/ 1\/2/g, '.5').split(/[ \/|]+/).filter(Boolean); if (ns.every(function (w) { return /^\d{1,3}([.,]\d)?$/.test(w); })) ns.forEach(function (w) { nums.push({w: w, l: l}); }); }
      });
      var hu = heads.filter(function (h) { return h.w === 'us'; });
      if (hu.length === 1 && nums.length) {
        var c = null, one = heads.every(function (h) { return h.l.t.split(/[ \/|]+/).length === 1; }) && nums.every(function (q) { return q.l.t.split(/[ \/|]+/).length === 1; }) && hu[0].l.x != null;
        if (one) { var mid = function (l) { return (l.x + l.x1) / 2; }, cl = nums.slice().filter(function (q) { return q.l.y > hu[0].l.y - 5; }).sort(function (a, b) { return Math.abs(mid(a.l) - mid(hu[0].l)) - Math.abs(mid(b.l) - mid(hu[0].l)); }); var gapx = heads.length > 1 ? Math.min.apply(null, heads.filter(function (h) { return h !== hu[0]; }).map(function (h) { return Math.abs(mid(h.l) - mid(hu[0].l)); })) : 60; if (cl.length && Math.abs(mid(cl[0].l) - mid(hu[0].l)) < gapx * .5) c = cl[0]; }
        if (!c && !one && nums.length === heads.length) c = nums[heads.indexOf(hu[0])];
        if (c) { us.push(c.w); us.l = c.l; us.head = 1; heads.forEach(function (h, k) { if (nums.length === heads.length) { if (h.w === 'eu' || h.w === 'fr') eu.push(nums[k].w); if (h.w === 'uk' || h.w === 'gb') uk.push(nums[k].w); } }); if (one) { eu = nums.filter(function (q) { return parseFloat(q.w) >= 33; }).map(function (q) { return q.w; }); uk = []; } }
      }
    }
    var a = us.length === 1 ? shoe(us[0]) : '', e1 = eu.length ? 'EU ' + eu[0] : '';
    if (us.length === 1 && !a && /^(\d|1\d)5$/.test(us[0]) && eu.length && near(+us[0] / 10, eu) && nearUk(+us[0] / 10)) return put('size', String(+us[0] / 10), 86 - shaky(us.l), ['US ' + us[0], e1], 'The point was lost; the EU size fits.');
    if (us.length > 1) return put('size', '', 40, us, 'More than one US size on it.', us.map(shoe).filter(Boolean));
    var o9 = us.length ? us : sz, a9 = o9.length === 1 ? shoe(o9[0]) : '';
    if (a9 && !us.head && o9.l && o9.l.x != null && o9.l.h) {
      var row9 = [], mid9 = o9.l.y + o9.l.h / 2;
      L.forEach(function (l) {
        if (l === o9.l || l.x == null || l.x < o9.l.x1 - 5 || mid9 < l.y || mid9 > l.y + l.h || !/^[\d.,() @\[\]*]+$/.test(l.t)) return;
        (l.t.match(/\d+(?:[.,]\d)?/g) || []).forEach(function (w) { var v = shoe(w) || (/^(\d|1\d)5$/.test(w) ? shoe(w.slice(0, -1) + '.5') : ''); if (v && +v > +a9) row9.push(v); });
      });
      if (row9.length > 1) return put('size', '', 40, [o9[0]].concat(row9), 'A row of sizes is printed on it. Which one is ringed?', [a9].concat(row9));
    }
    if (a && !two9 && uk.length === 1 && !B.gender.v && !(B.gender.maybe || []).length && each.w.indexOf(a) >= 0 && each.m.indexOf(a) < 0 && L.some(function (l) { return /\b(?:uk|gb) ?:? ?\d{1,2}(?:[.,]5| 1\/2)? ?-?m(?![A-Za-z0-9'])/i.test(l.t); })) {
      var gap9 = a - shoe(uk[0]), t9 = ['US ' + us[0], 'UK ' + uk[0]]; if (gap9 >= 1.5 && gap9 <= 2) put('gender', 'Women', 84 - shaky(us.l), t9, ''); else { put('gender', '', 40, t9, 'It shows a men\'s and a women\'s size.', ['Men', 'Women']); return put('size', '', 40, t9, 'It shows a men\'s and a women\'s size.', [a]); }
    }
    if (a && two9 && (B.gender.v !== 'Women' && each.m.indexOf(a) < 0 || B.gender.v !== 'Men' && each.w.indexOf(a) < 0)) return put('size', '', 40, ['US ' + us[0]].concat(uk.length ? 'UK ' + uk[0] : []), 'It shows a men\'s and a women\'s size.', [a]);
    if (a && near(+a, eu) && nearUk(+a)) return put('size', a, (us.head ? 90 : 96) - shaky(us.l), ['US ' + us[0]], '');
    if (us.length) return put('size', '', 40, ['US ' + us[0]].concat(e1 || []), 'The US size does not fit the other sizes on it.', [a || (/^\d\d5$/.test(us[0]) ? us[0].slice(0, -1) + '.5' : '')]);
    var MW = /\b(wo)?men'?s? ?:? ?(\d{1,2}(?:[.,]5)?)\b[^\d]{1,6}\b(wo)?men'?s? ?:? ?(\d{1,2}(?:[.,]5)?)\b/i, b2 = L.map(function (l) { var m = MW.exec(l.t); return m && !abroad(l.t, m.index) && !m[1] !== !m[3] && shoe(m[2]) && shoe(m[4]) ? {m: shoe(m[1] ? m[4] : m[2]), w: shoe(m[1] ? m[2] : m[4]), t: l.t, soft: shaky(l)} : null; }).filter(Boolean)[0];
    if (b2) { B.size.mw = [b2.m, b2.w]; var g2 = B.gender.v === 'Men' ? b2.m : B.gender.v === 'Women' ? b2.w : ''; return g2 ? put('size', g2, 84 - b2.soft, [b2.t], '') : put('size', '', 40, [b2.t], 'It shows a men\'s and a women\'s size.', [b2.m, b2.w]); }
    if (!sz.length && !eu.length && !uk.length) { var mw = L.map(function (l) { var m = /\b(?:wo)?men'?s? (\d{1,2}(?:[.,]5)?)(?: (?:wide|narrow|medium))?(?: ?\(?(?:2E|4E|D|B)\)?)?$/i.exec(l.t); return m && !abroad(l.t, m.index) && shoe(m[1]); }).filter(Boolean); if (mw.length === 1 && +mw[0] >= 5) return put('size', mw[0], 84, [mw[0]], ''); }
    var wd = L.map(function (l) { var m = TAG_WIDTH.exec(l.t); return m && shoe(m[1]) && +shoe(m[1]) >= 4 ? {v: shoe(m[1]), w: m[2].toUpperCase(), l: l} : null; }).filter(Boolean);
    if (wd.length === 1 && !sz.length && !eu.length && !uk.length) return put('size', wd[0].v, 84 - shaky(wd[0].l), [wd[0].l.t], /E/.test(wd[0].w) ? 'The tag says ' + wd[0].w + ', a wide shoe.' : '');
    var s1 = sz.length === 1 ? shoe(sz[0]) : '';
    if (s1 && !eu.length && !uk.length && +s1 >= 3) return put('size', s1, 88 - shaky(sz.l), ['size ' + sz[0]], '');
    if (!sz.length && uk.length === 1 && !two9 && /^(Men|Women)$/.test(B.gender.v)) {
      var own9 = [], ow9 = B.gender.v === 'Women', le9 = null; L.forEach(function (l) { var m, re = new RegExp((ow9 ? "\\b(?:women'?s?|wmn'?s?|wms|ladies'?|lady'?s?)" : "\\bmen'?s?") + '\\.? ?[:\\-]? ?' + num, 'gi'); while ((m = re.exec(l.t))) { var v = shoe(m[1]); if (v && !/\b(?:uk|gb|eu|eur|fr|cm|jp)\W*$/i.test(l.t.slice(0, m.index)) && own9.indexOf(v) < 0) { own9.push(v); le9 = l; } } });
      var d9 = own9.length === 1 ? own9[0] - shoe(uk[0]) : 0; if ((ow9 ? d9 >= 1.5 && d9 <= 2 : d9 >= .5 && d9 <= 1) && near(+own9[0], eu)) return put('size', own9[0], 84 - shaky(le9), [le9.t], '');
    }
    if (sz.length || eu.length || uk.length) { var es = eu.length ? eu[0] : sz.filter(function (x) { return parseFloat(x) >= 33; })[0]; return put('size', '', 30, [es ? 'EU ' + es : 'size ' + (sz[0] || uk[0])], es ? 'European size ' + es + '. No US size was read.' : 'No US size was read.', s1 ? [s1] : []); }
    var o8 = l8 || L.filter(function (l) { return ONE8.test(half8(l.t)) && !abroad(l.t, l.t.length); })[0], q8 = n8 || o8 && ONE8.exec(half8(o8.t)), v8 = q8 && shoe(q8[2]);
    var bare8 = v8 && /[^a-z][mw]\.?$/i.test(o8.t) && !L.some(function (l) { return l.t !== o8.t && (/^[wl]/i.test(q8[1]) ? HER8 : HIS8).test(l.t); });
    if (bare8) return put('size', '', 40, [o8.t], 'A number with a letter behind it.');
    if (v8) return B.gender.v === (/^[wl]/i.test(q8[1]) ? 'Women' : 'Men') ? put('size', v8, 84 - shaky(o8), [o8.t], '') : put('size', '', 40, [o8.t], 'It shows a men\'s and a women\'s size.', [v8]);
    var free = L.map(function (l, i) { return bar9(l) || i && /\bgrip(?: ?size)?\W*$/i.test(L[i - 1].t) ? '' : shoe(l.t); }).filter(Boolean); if (free.length) put('size', '', 40, free, 'A number with no word by it.', free);
  })();
  if (sec === 'Shoes') (function () {
    var her = "(?:women'?s?|wmn'?s?|wms|ladies'?|lady'?s?)", his = "(?:men'?s?)", got = {}, far = [], land = '(?:usa?|uk|gb|eur?|fr|cm|jp)';
    var front = new RegExp("(?:^|[^A-Za-z']|(?:^|[^A-Za-z'])" + land + ')(' + her + '|' + his + '|m|w)\\.? ?[:\\-]? ?(?:(?:usa?|size|sz)\\.? ?[:\\-]? ?)?$', 'i'), back = new RegExp('^ ?[\\-(]? ?(' + her + '|' + his + ")(?![A-Za-z'])(?!\\.? ?[:\\-]? ?(?:usa? ?:? ?)?\\d)", 'i');
    function plain(t) { return String(t).replace(/(\d) ?\u00bd/g, '$1.5').replace(/(\d)[ \-]1\/2(?!\d)/g, '$1.5').replace(/(\d),5(?!\d)/g, '$1.5'); }
    L.forEach(function (l) {
      var t = plain(l.t), re = /(^|[^\d.,$#])(\d{1,2}(?:\.\d)?)(?![\d%]|[.,]\d)/g, m;
      while ((m = re.exec(t))) {
        var i = m.index + m[1].length, pre = t.slice(0, i), post = t.slice(i + m[2].length), v = shoe(m[2]), f = front.exec(pre), b = back.exec(post), p7 = f && (b || /^ ?([mw])\W*$/i.exec(post)), n7 = p7 && /^\W*(?:(?:shoe ?)?(?:size|sz)\W*|u\.? ?s\.?(?: ?a\.?)?(?![a-z])\W*)*(\d{1,2}(?:\.\d)?) ?$/i.exec(pre.slice(0, pre.toLowerCase().lastIndexOf(f[1].toLowerCase()))), d7 = n7 && (/^m/i.test(f[1]) ? m[2] - n7[1] : n7[1] - m[2]);
        if (n7 && /^m/i.test(f[1]) !== /^m/i.test(p7[1]) && d7 > 0 && d7 <= 2.5) { f = null; b = p7; } else if (f) b = null;
        var c = (String(pre).match(/(?:^|[^A-Za-z])(?:usa?|uk|gb|eur?|fr|cm|jp)(?=[MW]?(?![A-Za-z]))/gi) || []).pop(), abr = c ? !/us/i.test(c) : new RegExp('^ ?(?:uk|gb|eur?|fr|cm|jp)(?![A-Za-z])(?!\\W*\\d)', 'i').test(post);
        if (abr) far.push(m[2]);
        if (!v) continue;
        var o = got[v] = got[v] || {m: 0, w: 0, free: 0, far: 0, fit: 0, t: ''};
        if (abr) o[f && /../.test(f[1]) && /\d\D*$/.test(pre.slice(pre.toLowerCase().lastIndexOf(String(c || '').toLowerCase()))) ? 'fit' : 'far']++; else if (f || b) { o[/^[wl]/i.test((f || b)[1]) ? 'w' : 'm']++; o.t = o.t || l.t; o.alone = o.alone || new RegExp('^\\W*(?:(?:usa?|size|sz)\\W*)*(?:' + her + '|' + his + '|m|w)?\\W*(?:(?:usa?|size|sz)\\W*)*' + m[2].replace('.', '\\.') + '(?![\\d.])', 'i').test(t); } else o.free++;
      }
    });
    var shoe8 = new RegExp('^\\W*(?:' + her + '|' + his + ')\\W*$|(?:^|[^A-Za-z])(?!(?:' + her + '|' + his + ')(?![A-Za-z]))[A-Za-z]{3}', 'i'), size8 = new RegExp('(?:' + her + '|' + his + ')\\.? ?[:\\-]? ?\\d{1,3}(?:\\.\\d)?\\W*$', 'i'), model8 = new RegExp('^(?:' + her + '|' + his + ') (?:[2-9]\\d|\\d{3,4})$', 'i');
    function named(re, own, n) { return L.some(function (l) { var t = plain(l.t).replace(new RegExp('(?:usa?\\W*)?(?:' + her + '|' + his + '|\\b[mw])\\.? ?[:\\-]? ?(?:usa? ?:? ?)?' + n.replace('.', '\\.') + '(?![\\d.])|(?:usa?\\W*)?\\b' + n.replace('.', '\\.') + ' ?-?(?:' + her + '|' + his + ')(?![A-Za-z])', 'gi'), ' ').replace(/ +/g, ' ').trim(); return (model8.test(t) || shoe8.test(t) && !size8.test(t)) && names8(t, re, own, n, got[n].t); }); }
    function letter8(n) { var k = ''; L.forEach(function (l) { var t = plain(l.t), m = /^\(?([MW])\)?[ \-]+(?=[A-Za-z]{3})/.exec(t) || /[ \-(]([MW])\)?$/.exec(t), q = /(\d+(?:\.\d)?) ?[\-(]?[MW]\)?$/.exec(t); if (!m || q && (q[1] === n || /\b(?:usa?|uk|gb|eur?|size|sz)\W*$/i.test(t.slice(0, q.index))) || small8(t) || !landTokens(t).some(function (x) { return x.k === 'X' && /[A-Za-z]{3}/.test(x.v); })) return; k += m[1]; }); return /^(?:M+|W+)$/.test(k) ? k.charAt(0) : ''; }
    function others(n) { var o = got[n]; if (!o || !o.m === !o.w) return ''; var h = named(HER8, HIS8, n), s = named(HIS8, HER8, n); return h === s || (o.m ? s : h) ? '' : o.m ? 'men' : 'women'; }
    function ask(n, x) { put('size', '', 40, [got[n].t], 'The size on it is a ' + x + '\'s size, and the shoe is for ' + (x === 'men' ? 'women' : 'men') + '.', [n]); }
    var v = B.size.v, x = v && others(v), us = function (n) { var o = got[n]; return !o || !o.far || o.m + o.w + o.free + o.fit > 0; };
    if (v && !us(v)) return put('size', '', 30, B.size.from, 'No US size was read.');
    var k8 = letter8(v || ''), g8 = v && got[v]; if (!B.gender.v && !B.gender.why && k8) put('gender', '', 40, [], 'The name has only a ' + k8 + ' for whom it is.', k8 === 'W' ? ['Women', 'Men'] : ['Men', 'Women']);
    var s6 = '', w6 = ''; if (!B.gender.v && !B.gender.why) L.forEach(function (l) { var m = /^\W*(?:(?:usa?|size|sz)\W*)*(?:(fe)?male|([mw]))\W*(?:(?:usa?|size|sz)\W*)*(\d{1,2}(?:\.\d)?)(?![\d%])/i.exec(plain(l.t)); if (m && shoe(m[3]) && +m[3] >= 3) { s6 += m[1] || /^w/i.test(m[2]) ? 'W' : 'M'; w6 = w6 || l.t; } });
    if (/^(?:M+|W+)$/.test(s6)) put('gender', '', 40, [w6], 'Only the size says for whom it is.', [s6.charAt(0) === 'W' ? 'Women' : 'Men']);
    if (x) return ask(v, x);
    if (g8 && !k8 && !B.gender.v && B.gender.maybe.length > 1 && B.gender.maybe.indexOf('Men') >= 0 && B.gender.maybe.indexOf('Women') >= 0 && !g8.m !== !g8.w && !named(g8.m ? HIS8 : HER8, g8.m ? HER8 : HIS8, v)) return put('size', '', 40, [g8.t], 'The size on it is a ' + (g8.m ? 'men' : 'women') + '\'s size, and it is asked for whom the shoe is.', [v]);
    if (g8 && !B.gender.v && !g8.m !== !g8.w && k8 && k8 !== (g8.m ? 'M' : 'W')) return put('size', '', 40, [g8.t], 'The size on it is a ' + (g8.m ? 'men' : 'women') + '\'s size, and the name has a ' + k8 + '.', [v]);
    if (v) return;
    var read = Object.keys(got).filter(function (n) { return +n >= 3 && got[n].alone; }); var torn = read.length > 0 && L.some(function (l) { return size8.test(l.t) && !model8.test(l.t) && l.t !== got[read[0]].t || new RegExp('^\\W*usa?\\W*(?:' + her + '|' + his + ')\\W*$', 'i').test(l.t); }); x = !torn && read.length === 1 && others(read[0]);
    if (x && !B.size.maybe.length) return ask(read[0], x);
    var u5 = []; if (!torn && !read.length && !B.size.maybe.length) L.forEach(function (l) { var m = /^\W*usa?\W*(\d{1,2}(?:\.5)?)\W*(?:(?:uk|gb|eur?|fr|cm|jpn?|kr)(?![a-z])\W*\d.*)?$/i.exec(plain(l.t)), s5 = m && +m[1] >= 3 && shoe(m[1]); if (s5 && u5.indexOf(s5) < 0) u5.push(s5); });
    if (u5.length === 1) return put('size', '', 40, ['US ' + u5[0]], 'A size number was read, but not for sure.', u5);
    if (B.size.why) { var left = B.size.maybe.filter(us); if (left.length < B.size.maybe.length) put('size', '', left.length ? B.size.sure : 30, B.size.from, left.length ? B.size.why : 'No US size was read.', left); return; }
    if (read.length) return put('size', '', 40, read.map(function (n) { return got[n].t; }), 'A size number was read, but not for sure.', torn ? [] : read);
    if (far.length) return put('size', '', 30, far.slice(0, 2), 'No US size was read.');
    L.forEach(function (l) { var m = !B.size.why && /^\W*(?:usa?\W*(?:(?:m|w)\W+)?|(?:(?:fe)?male|homme|femme)\W+)(\d{1,2}(?:\.5)?)\W*$/i.exec(plain(l.t)); if (m && shoe(m[1]) && +m[1] >= 3) put('size', '', 40, [l.t], 'A size number was read, but not for sure.', [shoe(m[1])]); });
    if (!B.size.v && !B.size.why) L.some(function (l) { if (/^\W*(?:size\W+)?(?:usa?|uk|eur?|(?:kor?|kr|jpn?|cm|chn?|cn)\W{0,2}(?:1[2-9]|2\d|3[0-4])[05](?: ?mm)?|(?:1[2-9]|2\d|3[0-4])[05] ?(?:mm)?\W{0,2}(?:kor?|kr|jpn?|cm|chn?|cn))\W*$/i.test(l.t)) { put('size', '', 30, [l.t], 'No US size was read.'); return true; } });
  })();
  if (L !== said9) { B.size.from = B.size.from.map(function (f) { var l = L.filter(function (x) { return x.said && x.t === f; })[0]; return l ? l.said : f; }); L = said9; }
  if (sec === 'Clothing') (function () {
    var hit = [], num = '';
    function add(z, l, p) { if (!hit.some(function (h) { return h.z === z; })) hit.push({z: z, l: l, p: p - shaky(l)}); }
    var run = L.some(function (l) { var w = l.t.split(/[ \/,|\-]+/).filter(function (x) { return G.WEAR.indexOf(x.toUpperCase()) >= 0 && x === x.toUpperCase(); }), a9 = l.t.split(/[^A-Za-z0-9]+/).filter(Boolean), b9 = a9.filter(function (x) { return G.WEAR.indexOf(x.toUpperCase()) >= 0; }); return w.length > 1 || b9.length > 1 && a9.length - b9.length < 2 && !/^\W*[a-z0-9]+ ?[\/\-] ?[a-z0-9]+\W*$/i.test(l.t) && a9.every(function (x) { return x.length < 4; }); });
    if (!run) run = L.some(function (l) { var a9 = l.t.split(/[^A-Za-z0-9]+/).filter(Boolean); return a9.length > 1 && a9.every(function (x) { return /^(X{0,3}[SL5]|M|[SML5]{2,4})$/i.test(x); }) && a9.some(function (x) { return /[SML]/i.test(x); }) && !/^\W*[a-z0-9]+ ?[\/\-] ?[a-z0-9]+\W*$/i.test(l.t) && (a9.length > 2 || L.some(function (o) { return o !== l && G.WEAR.indexOf(o.t.toUpperCase()) >= 0 && o.y != null && l.y != null && o.y < l.y + l.h && l.y < o.y + o.h; })); });
    sizeAfter(/\b(?:size|sz|taille|talla)\b ?[:#.\-]*/i).forEach(function (s) { var z = wear(s.v) || wear(s.v.split(/[ ,\/]/)[0]); if (z && !/^[a-z]+ ?\/ ?[a-z]/i.test(s.v)) add(z, s.l, 95); else if (/^\d{1,2}(\s|$)/.test(s.v)) num = s.v.split(/\s/)[0]; });
    var tick = []; L.forEach(function (l) { var m, re = /[\[(] ?[xX\u2713\u2714] ?[\])] ?([A-Za-z0-9]+)/g; while ((m = re.exec(l.t))) if (wear(m[1])) tick.push({z: wear(m[1]), l: l}); });
    if (tick.length === 1) { hit = []; add(tick[0].z, tick[0].l, 90); run = false; }
    if (run && hit.length === 1 && hit[0].l.t.split(/[ ,\/]+/).filter(function (x) { return G.WEAR.indexOf(x.toUpperCase()) >= 0; }).length === 1) run = false;
    if (!hit.length) L.forEach(function (l) { var w = l.t.split(/[ ,]+/), z = w.length > 1 && G.WEAR.indexOf(w[w.length - 1]) >= 0 ? w.pop() : ''; if (!z && w.length > 1 && /^(XS|S|SM|M|MED|MD|L|LG|LRG|XL|XXL|2XL|3XL)$/.test(w[0]) && colorsOf(w.slice(1).join(' '), true)) z = w.shift(); if (z && w.every(function (x) { return TAG_GENDER.some(function (g) { return g[1].test(x); }) || colorsOf(x, false); })) add(wear(z), l, 86); });
    if (!hit.length) L.forEach(function (l) { var m = /^(XS|S|M|L|XL|XXL) ?[\/|:\-]? ?(?:fits|shoes?)\b.*\d/i.exec(l.t); if (m && m[1] === m[1].toUpperCase()) add(wear(m[1]), l, 86); });
    if (!hit.length) L.forEach(function (l) { var w = l.t.split(/ ?[\/|] ?/), z = w.length === 3 && !(l.conf < 80) ? w.filter(function (x) { return G.WEAR.indexOf(x) >= 0; }) : []; if (z.length === 1 && w.some(function (x) { return TAG_GENDER.some(function (g) { return g[1].test(x); }); })) add(wear(z[0]), l, 86); });
    if (!hit.length) L.forEach(function (l) { var m = /\b(?:us|usa)\b ?[:\-]? ?(xxs|xs|s|m|l|xl|xxl|2xl|3xl)\b/i.exec(l.t), bare = l.t.replace(/ ?\([^)]*\)$/, ''), z = m ? wear(m[1]) : wear(bare); if (z && (z.length > 1 || /^[SML]$/.test(bare) || m || /^(small|medium|large|med)$/i.test(l.t) || /youth|jr|men|kids/i.test(l.t))) add(z, l, m ? 92 : 88); });
    if (!hit.length && !run) L.forEach(function (l) { var m = /\b(?:tee|t-?shirt|shirt|polo|shorts?|skirt|skort|tank|dress|hoodie|hoody|jacket|leggings?|pants?|joggers?|pullover|vest|sweatshirt|crew) +(XXS|XS|SM?|MED|MD|M|LRG|LG|L|XL|XXL|2XL|3XL)$/i.exec(l.t); if (m && m[1] === m[1].toUpperCase() && wear(m[1])) add(wear(m[1]), l, 84); });
    if (run) return put('size', '', 40, ['a row of sizes'], 'More than one size is printed on it.', hit.length ? hit.map(function (h) { return h.z; }) : L.map(function (l) { var m = /(?:^|^size ?:? ?| [\-|,] )(XXS|XS|S|M|L|XL) ?\/ ?(XS|S|M|L|XL|XXL)$/i.exec(l.t); return m ? [m[1].toUpperCase() + '/' + m[2].toUpperCase(), wear(m[1]), wear(m[2])] : []; }).filter(function (x) { return x.length; })[0] || []);
    if (hit.length === 1 && hit[0].l.beside) return put('size', '', 45, [hit[0].l.t], 'More stands beside this size that could not be read. Is it this one?', [hit[0].z]);
    if (hit.length === 1) { var z = hit[0].z, jr = B.gender.v === 'Jr' && z.charAt(0) !== 'Y' && G.WEAR.indexOf('Y' + z) >= 0; return put('size', jr ? 'Y' + z : z, hit[0].p - (jr ? 6 : 0), [hit[0].l.t], jr ? 'Junior size.' : ''); }
    if (hit.length > 1) return put('size', '', 40, hit.map(function (h) { return h.l.t; }), 'More than one size on it.', hit.map(function (h) { return h.z; }));
    var e = /\b(?:eu|eur|fr|it|de)\b ?[:\-]? ?(\d\d)\b/i.exec(all);
    var us = /\b(?:us|usa) ?:? ?(\d{1,2})\b(?! ?[.,\/\-] ?\d)/i.exec(all), usl = us && L.filter(function (l) { return l.low.indexOf(us[0]) >= 0; })[0], wa = /\bwaist ?:? ?(\d\d)\b(?! ?[-\/,]| \d)/i.exec(all) || /\bw ?(\d\d) ?[x\/]? ?l ?\d\d\b/i.exec(all);
    if (us && +us[1] <= 24 && (!num || num === us[1])) return put('size', String(+us[1]), 88 - shaky(usl), [us[0]], '');
    if (num && num !== '5' && e && +num <= 24 && +e[1] - +num >= 28 && +e[1] - +num <= 34) return put('size', String(+num), 84, ['size ' + num, e[0]], '');
    var wl = /\bw(?:aist)? ?(\d\d) ?[x\/]? ?l(?:ength)? ?(\d\d)\b/i.exec(all);
    if (wl && !num) return put('size', '', 45, [wl[0]], 'Waist and length.', [wl[1] + 'x' + wl[2], wl[1]]);
    if (wa && !num) return put('size', wa[1], 84, [wa[0]], 'Waist size.');
    if (num === '5') return put('size', '', 45, ['size 5'], 'A 5 or an S.', ['S', '5']);
    if (e || +num >= 30) return put('size', '', 30, [e ? e[0].toUpperCase() : 'size ' + num], 'European or waist size ' + (e ? e[1] : num) + '. No US size was read.', e || !num ? [] : [num]);
    if (num) return put('size', String(+num), 84, ['size ' + num], '');
    if (L.some(function (l) { return /^one size\b/i.test(l.t); })) return put('size', '', 40, ['one size'], 'The tag says one size.', G.WEAR.filter(function (z) { return /^(OS|OSFA|One Size)$/i.test(z); }).concat('One Size').slice(0, 1));
    var kid = L.map(function (l) { return /^(?:youth|kids?|junior|jr|boys|girls)\b.*?(\d{1,2} ?- ?\d{1,2})$/i.exec(l.t); }).filter(Boolean)[0];
    if (kid) put('size', '', 40, [kid[0]], 'The tag says youth size ' + kid[1].replace(/ /g, '') + '.', []);
  })();
  if (B.size.v && !/a wide shoe/.test(B.size.why) && (sec === 'Shoes' || sec === 'Clothing')) (function () {
    var v = B.size.v, how = '', shoes = sec === 'Shoes', m9;
    L.forEach(function (l) {
      if (how) return;
      if (shoes) l = {t: half8(l.t)};
      if (shoes) { m9 = /(?:^|[^\d.,])(\d{1,2}(?:[.,]5)?) ?[\-(,]? ?(?:width ?:? ?)?(2E|4E|6E|EEE?|(?:x-?|extra )?wide|narrow|2A|AA)\b/i.exec(l.t); if (m9 && +m9[1].replace(',', '.') === +v || B.gender.v === 'Women' && ((m9 = /(?:^|[^\d.,])(\d{1,2}(?:[.,]5)?) ?[\-(,\/]? ?(?:[Ww](?:idth|IDTH) ?:? ?)?(D)\b\)?(?!\S)/.exec(l.t)) && +m9[1].replace(',', '.') === +v || (m9 = /^\W*width ?:? ?()(D)\W*$/i.exec(l.t))) || B.gender.v === 'Men' && /\b(?:US|UK)\b|width/i.test(l.t) && (m9 = /(?:^|[^\d.,])(\d{1,2}(?:[.,]5)?) ?[\-(,\/]? ?(?:[Ww](?:idth|IDTH) ?:? ?)?(B)\b\)?(?!\S)/.exec(l.t)) && +m9[1].replace(',', '.') === +v || (m9 = /^\W*(?:width ?:? ?)?()(2E|4E|6E|EEE?|(?:x-?|extra )?wide|narrow|2A|AA)(?:[ \-(,\/]+(?:2E|4E|6E|EEE?|(?:x-?|extra )?wide|narrow|2A|AA|D|B))?(?: (?:fit|width))?\W*$/i.exec(l.t))
        || (m9 = /\S ()((?:X-?|Extra )?Wide|WIDE)$/.exec(l.t)) || (m9 = /\S ()(2E|4E|6E|EEE?)$/.exec(l.t)) || (m9 = /\b(?:wo)?men'?s ()((?:x-?|extra )?wide)\b/i.exec(l.t))) how = m9[2]; else if (B.gender.v === 'Women' && (m9 = new RegExp('(?:^|[^A-Za-z])(?:usa? ?)?(?:women\'?s?|wmn\'?s?|wms|ladies\'?|lady\'?s?|w)\\.? ?[:\\-]? ?(\\d{1,2}(?:[.,]5)?) ?W(?:[ \\/(]+(?:B|D|2A|AA|[2-6]?E{1,3})\\)?)?$', 'i').exec(l.t)) && +m9[1].replace(',', '.') === +v) how = 'Wide'; }
      else if ((m9 = /(?:^|[^A-Za-z0-9])(xx?s|s|m|l|xx?l|[2-4]xl|small|medium|large|\d{1,2}) ?[\-(,\/]? ?(tall|long|petite|short)\b(?!-| ?(?:sleeve|sleeved|leg|inseam))/i.exec(l.t)) && (wear(m9[1]) === v || m9[1] === v) || (m9 = /^\W*()(tall|petite)\W*$/i.exec(l.t))) how = m9[2];
    });
    if (how) { how = /^\d?[AE]+$/i.test(how) ? how.toUpperCase() : tagCase(how); put('size', '', 45, B.size.from, 'The tag says ' + how + ' by the size.', [v + ' ' + how, v]); }
  })();
  if (sec === 'Clothing' && !B.size.v && !B.size.maybe.some(function (z) { return /^Y/.test(z); })) (function () {
    var y = [], box = [];
    (Array.isArray(words) ? words : String(words || '').split(/\n/)).forEach(function (o) { var t = String(o && o.text != null ? o.text : o || ''), m, re = /([\[(|]? ?)\bY(XS|S|M|L|XL)\b( ?[\])|])?/g; while ((m = re.exec(t))) { if (y.indexOf('Y' + m[2]) < 0) y.push('Y' + m[2]); if (/\S/.test(m[1]) && m[3] && box.indexOf('Y' + m[2]) < 0) box.push('Y' + m[2]); } });
    y = y.filter(function (z) { return G.WEAR.indexOf(z) >= 0; });
    var t9 = y.length === 1 && L.filter(function (l) { return new RegExp('^' + y[0] + ' [|/ ]*\\d{2,3}\\b').test(l.t); })[0]; if (t9) return put('size', '', 45, [t9.t], 'Is this the size?', y);
    if (y.length > 1) put('size', '', 40, ['a row of sizes'], 'More than one size is printed on it.', box.length === 1 ? box.concat(y.filter(function (z) { return z !== box[0]; })) : y);
  })();
  if (sec === 'Racquets') (function () {
    var hit = [], src = '';
    L.forEach(function (l) {
      var m, re = /(^|[^\d.\/])4 ?-? ?([1357]) ?\/ ?([248])(?![\d\/])/g, t = l.t.replace(/(["'])/g, ' ');
      while ((m = re.exec(t))) { var z = '4 ' + m[2] + '/' + m[3]; if (z === '4 2/8') z = '4 1/4'; if (G.GRIP.indexOf(z) >= 0 && hit.indexOf(z) < 0) { hit.push(z); src = src || l.t; } }
      m = /\b(?:grip(?: ?size)?|gs) ?[:#\-]? ?(?:l|g|#)? ?([0-5])(?![\d.\/ ]*[\d\/])/i.exec(t) || /^(?:l|g) ?([0-5])$/i.exec(t) || /\(l([0-5])\)/i.exec(t);
      if (m && !/4 ?-? ?\d ?\//.test(t)) { var z2 = G.GRIP[+m[1]]; if (m[1] !== '4' || /[lg#] ?4/i.test(t)) { if (hit.indexOf(z2) < 0) { hit.push(z2); src = src || l.t; } } else if (hit.indexOf('?') < 0) hit.push('?'); }
    });
    var ok = hit.filter(function (z) { return z !== '?'; });
    if (ok.length === 1 && hit.length === 1 && L.some(function (l) { return /(^|\s)4 ?[1357] ?[248](?=\s|$)/.test(l.t.replace(/4 ?-? ?[1357] ?\/ ?[248]/g, '#')) && /4 ?-? ?[1357] ?\/ ?[248]/.test(l.t); })) { ok = G.GRIP.slice(1, 5); hit = ok.slice(); }
    if (ok.length > 2) ok = G.GRIP.filter(function (z, i) { return ok.indexOf(z) >= 0 || i > 0 && i < 5; });
    if (ok.length === 1 && L.some(function (l) { return l.beside; })) { hit = ok = G.GRIP.slice(1, 5); }
    var low = !hit.length && L.map(function (l) { return /\bgrip(?: ?size)?\b ?[:#\-]? ?(3) ?-? ?([1357]) ?\/ ?([248])(?![\d\/])/i.exec(l.t) || /^(3) ?-? ?([1357]) ?\/ ?([248])(?: ?(?:in\.?|inch|"))? ?grip\b/i.exec(l.t); }).filter(Boolean)[0];
    if (low) put('size', '', 60, [low[0]], 'A grip under 4. Tap it if it is right.', ['3 ' + low[2] + '/' + low[3]]);
    else if (ok.length === 1 && hit.length === 1) put('size', ok[0], 94, [src], '');
    else if (hit.length) put('size', '', 40, [src || 'grip 4'], ok.length ? 'More than one grip size on it.' : 'Grip 4: is it 4 or 4 1/2?', ok.length ? ok : ['4', '4 1/2']);
  })();
  if (sec === 'Strings') {
    var all = L.map(function (l) { return l.fix; }).join('\n');
    if (/\b(cut|sold) (from|off) (a |the )?reel\b|\bopen reel\b/i.test(all)) put('size', '', 45, ['cut from reel'], 'A string sold off an open reel?', ['Open reels', 'Reels', 'Sets']);
    else var reel = /\breels?\b|\b(100|110|200|220) ?m\b|\b(330|360|660|720|722|656) ?(ft|feet|')/i.exec(all), set = /\bsets?\b|\b12(\.\d\d?)? ?m\b|\b(39|40|41) ?(ft|feet|')/i.exec(all.replace(/\b([2-9]|1[0-4]|[2-9]\d|\d{3,}) (string )?sets?\b|\b1[5-9] (string )?sets\b/gi, ' '));
    var odd8 = (reel || set) && L.filter(function (l) { return l.beside && /\b(reel|set)s?\b/i.test(l.t); })[0], low8 = faint.concat(L.map(function (l) { return l.t; })).join('\n');
    if (!reel !== !set && (odd8 || (reel ? /set ?\d|\bsets?\b/i : /reel ?\d|\breels?\b/i).test(low8.replace(/\b([2-9]|1[0-4]|[2-9]\d|\d{3,}) (string )?sets?\b|\b1[5-9] (string )?sets\b/gi, ' ')))) put('size', '', 40, [(reel || set)[0]], 'A reel or a set? Look which one is ticked.', reel ? ['Sets', 'Reels'] : ['Reels', 'Sets']);
    else if (reel && !set) put('size', 'Reels', 92, [reel[0]], ''); else if (set && !reel) put('size', 'Sets', 92, [set[0]], ''); else if (reel) put('size', '', 40, [reel[0], set[0]], 'A reel or a set?', ['Reels', 'Sets']);
    (function () {
      var gl = G.GAUGES.slice(), hit = [], from = [], soft = [];
      models.forEach(function (m) { if (m.s === 'Strings' && m.p && /^\d\dL?$/.test(m.p[3]) && gl.indexOf(m.p[3]) < 0) gl.push(m.p[3]); });
      function g(v, l) { v = v.toUpperCase().replace(/I$/, 'L'); if (gl.indexOf(v) >= 0 && hit.indexOf(v) < 0) { hit.push(v); from.push(l.t); } }
      L.forEach(function (l) {
        var m, r1 = /\b(?:gauge|ga|jauge)\b ?[:#\-]? ?(1[4-9][lI]?)(?![\d.x])(1)?/gi, r2 = /\b(1[4-9]l?) ?-?(?:g|ga|gauge)\b/gi, r3 = /\b(1[4-9]l?) ?[\/(\-] ?(?:ø ?)?1[.,][0-4]\d/gi, r4 = /\b1[.,][0-4]\d ?(?:mm)? ?[\/(\-] ?(1[4-9]l?)(?![\d.x])/gi;
        if (/^(mains?|cross(es)?)\b/i.test(l.t)) (l.t.match(/\b1[4-9]l?\b(?![.,]\d)/gi) || []).forEach(function (v) { g(v, l); });
        [r1, r2, r3, r4].forEach(function (r) { while ((m = r.exec(l.t))) g(m[1], l); });
        if (/^1[4-9]L?$/i.test(l.t)) g(l.t, l);
        if ((m = /\b(?:co-?)?poly(?:ester)?(?: string)?,? (1[5-9]L?)$/i.exec(l.t))) g(m[1], l);
        if (knownLine && (m = new RegExp(knownLine.m.replace(/[^A-Za-z0-9 ]/g, '.') + ' (1[5-9]L?)(?= [A-Z]|$)', 'i').exec(l.t)) && knownLine.all.some(function (x) { return x.p && String(x.p[3]).toUpperCase() === m[1].toUpperCase(); })) g(m[1], l);
        m = /\b(?:gauge|ga)\b ?[:#\-]? ?(1[4-9])1\b/i.exec(l.t); if (m) soft.push(m[1] + 'L', m[1]);
        m = /\b(1[.,][0-4]\d) ?mm\b/i.exec(l.t); if (m) soft.mm = m[1];
      });
      if (hit.length === 1 && !soft.length) put('gauge', hit[0], 94, from, '');
      else if (hit.length > 1 || soft.length) put('gauge', '', 40, from, 'More than one gauge fits.', hit.concat(soft));
      else if (soft.mm) put('gauge', '', 30, [soft.mm + ' mm'], soft.mm + ' mm: the gauge itself is not on it.', (function (x) { return x >= 1.36 ? ['15L', '15'] : x >= 1.28 ? ['16', '16L'] : x >= 1.22 ? ['17', '16L'] : x >= 1.18 ? ['18', '17'] : ['18', '19']; })(parseFloat(soft.mm.replace(',', '.'))).filter(function (x) { return gl.indexOf(x) >= 0; }));
      var ty = [];
      if (/\bco-?poly(ester)?\b|\bpoly(ester)?\b|\bmono ?filament\b/i.test(all) && !/\bnylon mono ?filament\b/i.test(all)) ty.push('Poly');
      if (/\bmulti ?filament\b|\bmulti\b/i.test(all)) ty.push('Multi');
      if (/\bsyn(thetic|\.)? ?gut\b/i.test(all)) ty.push('Syn Gut');
      if (/\bnatural gut\b/i.test(all)) ty.push('Natural Gut');
      if (/\bhybrid\b/i.test(all)) ty.push('Hybrid');
      if (ty.length === 1 && ty[0] !== 'Hybrid') put('stringType', ty[0], 92, ty, ''); else if (ty.length) put('stringType', '', 40, ty, 'More than one type is named.', ty.filter(function (t) { return t !== 'Hybrid'; }));
    })();
  }
  if (sec === 'Grips' || sec === 'Overgrips' || sec === 'Accessories' || sec === 'Bags' || sec === 'Pickleball' || sec === 'Clothing' && !B.size.v && !B.size.maybe.length) (function () {
    var hit = [], from = [];
    L.forEach(function (l) { if (sec === 'Bags' && /bag|rac(quet|ket)|compartment|backpack/i.test(l.t)) return; var m, re = /\b(\d{1,3}) ?-? ?(?:packs?|pks?|pcs|pieces|count|ct)\b|\bpack of (\d{1,3})\b|\b(\d{1,3}) (?:over-?)?grips\b|\b(?:over-?)?grips? x ?(\d{1,2})\b/gi; var lt = l.t.replace(/\b(two|three|four|six|ten|twelve|thirty)(?= ?-? ?packs?\b)/i, function (x) { return {two: 2, three: 3, four: 4, six: 6, ten: 10, twelve: 12, thirty: 30}[x.toLowerCase()]; }); while ((m = re.exec(lt))) { var n = +(m[1] || m[2] || m[3] || m[4]); if (n > 0 && hit.indexOf(n) < 0) { hit.push(n); from.push(l.t); } } });
    if (sec === 'Bags' && hit.length === 1 && hit[0] > 1) put('size', '', 45, from, 'Holds ' + hit[0] + ' racquets? Then it is no size.', [hit[0] + '-Pack']);
    else if (hit.length === 1 && hit[0] > 1 && /rips$/.test(sec) && (faint.some(function (t) { return /pack/i.test(t) && !new RegExp('^\\W*' + hit[0] + ' ?-? ?packs?\\W*$', 'i').test(t); }) || L.some(function (l) { return from.indexOf(l.t) >= 0 && (l.beside || /[\[\]{}()|]|\d ?packs?\b.*\bpacks?\b|\w\dpack/i.test(l.t.replace(/\([^()]*\)/g, ''))); }))) {
      var pk9 = [hit[0]]; faint.concat(from).forEach(function (t) { (t.match(/\d{1,2}(?= ?-? ?packs?\b)/gi) || []).forEach(function (n) { if (+n > 1 && pk9.indexOf(+n) < 0) pk9.push(+n); }); }); [3, 12, 30].forEach(function (n) { if (pk9.indexOf(n) < 0) pk9.push(n); });
      put('size', '', 45, from, 'More stands beside this pack size that could not be read. Which one is ticked?', pk9.slice(0, 4).map(function (n) { return n + '-Pack'; }));
    }
    else if (hit.length === 1 && hit[0] > 1) put('size', hit[0] + '-Pack', 90, from, ''); else if (hit.length > 1) put('size', '', 40, from, 'More than one pack size on it.', hit.map(function (n) { return n + '-Pack'; }));
  })();
  if (sec === 'Racquets') {
    var rc = /\bpre-? ?strung\b/i.test(all) && !/\b(junior|jr|youth|kids)\b/i.test(all) ? 'Pre-Strung' : /\b(junior|jr|youth|kids)\b|(^|[^\d.])(19|21|23|25|26) ?(in\b|inch|")/i.test(all) ? 'Junior' : /\bpickle ?ball\b/i.test(all) ? 'Pickleball' : /\bunstrung\b/i.test(all) ? 'Performance' : '';
    if (rc) put('racquetClass', rc, rc === 'Performance' ? 85 : 92, [rc === 'Performance' ? 'unstrung' : rc], '');
  }
  if (sec === 'Grommets') {
    var pt = /\b(1[4-8] ?x ?(1[5-9]|2[01]))\b/i.exec(all); if (pt) put('pattern', pt[1].replace(/ /g, ''), 92, [pt[1]], '');
    var gg = /\b([gv]\d{1,2})\b/i.exec(all), yr = /\(?\b(20[0-3]\d)\b\)?/.exec(all); if (gg || yr) put('gen', (gg ? gg[1].toUpperCase() : '') + (gg && yr ? ' ' : '') + (yr ? '(' + yr[1] + ')' : ''), 86, [(gg || yr)[0]], '');
  }
  L.some(function (l) {
    var m = /\b(?:style|art(?:icle)?|item|sku|ref|model|mpn|part)\b\.? ?(?:no\b\.?|number|nr\b\.?|#|code)? ?[:#.\-]* ?([A-Z0-9][A-Z0-9.\-\/]{3,19})\b/i.exec(l.t);
    if (!m || !/\d/.test(m[1]) || /^\d{1,2}\.?\d?$/.test(m[1]) || /^\d+\.\d\d$/.test(m[1]) || /[$]/.test(l.t)) return false;
    put('styleNo', m[1].toUpperCase(), 86 - shaky(l), [l.t], ''); if (sec === 'Grommets') put('partNo', m[1].toUpperCase(), 86 - shaky(l), [l.t], '');
    return true;
  });
  function colorsOf(t, loose) {
    var f = String(t).toLowerCase().replace(/gray/g, 'grey').replace(/ ?\/ ?/g, '/').trim(); if (/\//.test(f) && tagHas(fullColor, f)) return fullColor[f];
    var w = String(t).replace(/\(.*?\)/g, ' ').replace(/\b[1-9]\d? ?-? ?pks?\b/gi, ' ').replace(/[\/,&+\-.]| and | with /gi, ' / ').replace(/\b\d+\b/g, ' ').trim().split(/\s+/).filter(Boolean), out = [];
    for (var i = 0; i < w.length;) {
      if (w[i] === '/') { i++; continue; }
      var hit = '', n = 0;
      if (/^olive$/i.test(w[i]) && /^drab$/i.test(w[i + 1] || '')) { hit = 'Olive Drab' + (/^green$/i.test(w[i + 2] || '') ? ' Green' : ''); n = hit.split(' ').length; }
      for (var k = Math.min(3, w.length - i); k > 0 && !hit; k--) {
        var s = w.slice(i, i + k).join(' ').toLowerCase().replace(/gray/g, 'grey').replace(/multicolou?r|multi-?colou?r/, 'multicolor');
        if (tagHas(colors, s)) { hit = colors[s]; n = k; }
        else if (k === 1 && tagHas(TAG_SHORT, s) && (loose || /^(gray|blk|blck|wht|nvy|grn|ylw|pnk|prp|orng)$/.test(s))) { hit = tagHas(colors, TAG_SHORT[s].toLowerCase()) ? colors[TAG_SHORT[s].toLowerCase()] : TAG_SHORT[s]; n = 1; }
        else if (k * 5 <= s.length) { var c = colorList.filter(function (q) { return tagSame(q) === tagSame(s) || loose && q.length >= 5 && tagApart(tagSame(q), tagSame(s), 1) === 1; }); if (c.length === 1 || c.length && tagSame(c[0]) === tagSame(s)) { hit = c[0]; n = k; } }
        else if (tagSame(s).length >= 3) { var c2 = colorList.filter(function (q) { return tagSame(q) === tagSame(s); }); if (c2.length === 1) { hit = c2[0]; n = k; } }
      }
      if (!hit && i + 1 < w.length && TAG_SHADE.test(w[i]) && tagHas(colors, w[i + 1].toLowerCase())) { hit = tagCase(w[i], {}) + ' ' + colors[w[i + 1].toLowerCase()]; n = 2; }
      if (!hit && i + 2 < w.length && TAG_SHADE.test(w[i]) && TAG_SHADE.test(w[i + 1]) && tagHas(colors, w[i + 2].toLowerCase())) { hit = tagCase(w[i], {}) + ' ' + tagCase(w[i + 1], {}) + ' ' + colors[w[i + 2].toLowerCase()]; n = 3; }
      if (!hit) return '';
      if (out.length && i > 0 && w[i - 1] !== '/' && /^(Sage Green|Charcoal Grey|Turquoise Blue|Khaki Green|Burgundy Red|Olive Green|Lilac Purple|Lavender Purple)$/.test(out[out.length - 1] + ' ' + hit)) out[out.length - 1] += ' ' + hit;
      else if (out.length && i > 0 && w[i - 1] !== '/' && /^(Wine|Navy|Royal|Sky|Rose|Lime|Mint|Coral|Olive|Slate|Stone|Sand|Gold|Cream|Aqua|Teal|Natural|Plum|Peach)$/.test(out[out.length - 1]) && !(/^(Navy|Royal|Sky|Lime|Mint|Aqua|Teal|Plum|Coral|Wine)$/.test(out[out.length - 1]) && /^(White|Black|Silver|Grey)$/.test(hit))) out[out.length - 1] += ' ' + hit;
      else if (out.indexOf(hit) < 0 || /[A-Za-z] ?\/ ?[A-Za-z]/.test(String(t)) && w[i - 1] === '/') out.push(hit);
      i += n;
    }
    if (out.length === 2 && out[0] === out[1]) { var hv = String(t).toLowerCase().split(/ ?\/ ?/); if (hv.length === 2 && hv[0].trim() !== hv[1].trim()) return out[0]; }
    return out.join('/');
  }
  function tagColorOnly(v) {
    v = String(v || '').replace(/[(\[][^)\]]*[)\]]?/g, ' ').split(' ').filter(function (x) { return !/\d/.test(x) && x !== '#'; }).join(' ').replace(/ +- +[A-Z]{2,4}$/, '').replace(/^[ \-.,:;\/]+|[ \-.,:;\/]+$/g, '').replace(/ {2,}/g, ' ');
    return /^[a-z][a-z \/\-]{2,30}$/i.test(v) ? v : '';
  }
  var colorLines = [];
  (function () {
    var hits = [], lbl = null, odd = null;
    L.forEach(function (l, i) {
      var m = /\b(?:colou?r(?:way)?s?|clr|col|couleur|farbe|colore|kleur)\b ?[:#.\-]* ?/i.exec(l.t);
      if (m && !/\b(like|similar|dark|fast|same|wash)\b/i.test(l.t)) {
        var v = l.t.slice(m.index + m[0].length).replace(/\b(size|sz|style|price|gauge)\b.*$/i, '').replace(/^( ?\/? ?(colou?r|couleur|farbe|colore|kleur)\b ?:? ?)+/i, '').trim(), n = (v = tagFrench(v)) ? null : after9(i);
        var c = colorsOf(v || (n ? n.t : ''), true);
        if (c && !lbl) { lbl = {c: c, l: l}; colorLines.push(i); if (n) colorLines.push(L.indexOf(n)); } else if ((v = tagColorOnly(v))) odd = {v: v.split('/').map(function (x) { return x.trim().split(' ').map(function (y) { return tagCase(y, known); }).join(' '); }).join('/'), l: l};
        return;
      }
      var gc = sec === 'Strings' && /\d ?(?:mm|m) ([A-Za-z]+(?: [A-Za-z]+)?)$/.exec(l.t), g9 = gc && colorsOf(gc[1], false); if (g9) { hits.push({c: g9, l: l}); return; }
      var gs = sec === 'Strings' && /\bstring,? ?[\-|\/]? ?([A-Za-z]+(?: [A-Za-z]+)?)$/i.exec(l.t), g6 = gs && colorsOf(gs[1], false); if (g6) { hits.push({c: g6, l: l}); return; }
      var gt = /rips$|^Strings$/.test(sec) && /^([A-Za-z][A-Za-z \/]*?) ?[|,\-]? ?\d(?:[.,]\d{1,2})? ?mm$/i.exec(l.t), g8 = gt && colorsOf(gt[1], false); if (g8) { hits.push({c: g8, l: l}); return; }
      var bare = tagUncode(l.t);
      if (tagNoise(l.t) || /[$€£]|\d{3}/.test(bare || l.t)) return;
      var a = colorsOf(bare || l.t, false), w3 = l.t.split(' ').filter(function (x) { return !TAG_GENDER.some(function (g) { return g[1].test(x); }) && G.WEAR.indexOf(x) < 0; });
      if (!a && w3.length && w3.length < l.t.split(' ').length) a = colorsOf(w3.join(' '), false);
      if (!a && sec === 'Shoes' && /\bshoes? [a-z]/i.test(l.t)) a = colorsOf(w3.join(' ').replace(/^((all|hard|clay)-?court |tennis |court )*shoes? /i, ''), false);
      if (a) { hits.push({c: a, l: l}); colorLines.push(i); }
    });
    var mix = L.filter(function (l) { return /^(mixed|various|assorted|your choice)\b|\b(mixed|various|assorted) colou?rs?\b|\bmix$/i.test(l.t); })[0];
    if (mix && !lbl) return put('color', '', 45, [mix.t], 'More than one color in it.', ['Multicolor']);
    if (lbl) return put('color', lbl.c, 95 - shaky(lbl.l), [lbl.l.t], '');
    if (odd) return put('color', '', 60, [odd.l.t], 'A color that is not on your list.', [odd.v]);
    var u = hits.map(function (h) { return h.c; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (u.length === 1) return put('color', u[0], 88 - shaky(hits[0].l), [hits[0].l.t], '');
    if (u.length > 1) return put('color', '', 45, u, 'More than one color line on it.', u);
    var odd3 = sec === 'Clothing' && L.map(function (l) { var w = l.t.split(/ ?[\/|] ?/); if (w.length !== 3 || !w.some(function (x) { return G.WEAR.indexOf(x) >= 0; })) return ''; w = w.filter(function (x) { return G.WEAR.indexOf(x) < 0 && !TAG_GENDER.some(function (g) { return g[1].test(x); }); }); return w.length === 1 && /^[A-Za-z][A-Za-z ]{2,18}$/.test(w[0]) ? w[0] : ''; }).filter(Boolean)[0];
    if (odd3) put('color', '', 60, [odd3], 'A color that is not on your list.', [odd3.split(' ').map(function (y) { return tagCase(y, known); }).join(' ')]);
  })();
  function letters(w) {
    if (!/\d/.test(w) || !/[A-Za-z]{2}/.test(w) || /^[A-Za-z]*\d+[A-Za-z]{0,2}$/.test(w) && !/^\d[A-Za-z]{3,}$/.test(w) && !/^[A-Za-z]{3,}[01]$/.test(w) && !/^[A-Za-z]+0[A-Za-z]{1,2}$/.test(w) && !/^[A-Za-z]{3,}1[A-Za-z]{1,2}$/.test(w)) return {w: w, ok: true};
    if (/[^A-Za-z0-9]\d+$/.test(w) && !/\d/.test(w.replace(/\d+$/, ''))) return {w: w, ok: true};
    if (/^[A-Za-z]{3,}[01]$/.test(w)) return {w: w, ok: false};
    var up = w === w.toUpperCase(), one = /1/.test(w), z = w.replace(/0/g, up ? 'O' : 'o').replace(/5/g, function (m, at) { return up || at === 0 ? 'S' : 's'; }).replace(/8/g, up ? 'B' : 'b');
    if (/[2-46-79]/.test(z)) return {w: w, ok: false};
    if (!one) return {w: z, ok: true};
    var a = z.replace(/1/g, 'l'), b = z.replace(/1/g, 'i'), ka = tagHas(known, a.toLowerCase()), kb = tagHas(known, b.toLowerCase());
    return ka !== kb ? {w: ka ? a : b, ok: true} : {w: up ? b.toUpperCase() : a, ok: false};
  }
  var drop = TAG_DROP[sec] || /^()$/, NV = [], patName = models.some(function (m) { return m.s === 'Racquets' && (!brand || m.b === brand) && /\b1[4-8]x\d\d\b/i.test(m.m); });
  L.forEach(function (l, i) {
    var t = l.t, m, lb2 = null; if (sec !== 'Grommets') t = tagUncode(t) || t;
    if (sec === 'Shoes' && TAG_WIDTH.test(t) || /^(usd|cad|eur|aud|gbp|chf) ?\d/i.test(t)) return;
    if ((m = t.split(/ ?\/ ?/)).length === 2 && TAG_ROBE.test(m[0]) !== TAG_ROBE.test(m[1]) && /[a-z]{3}/i.test(m[0]) && /[a-z]{3}/i.test(m[1])) t = TAG_ROBE.test(m[0]) ? m[1] : m[0];
    if (l.conf != null && l.conf < 60 && t.replace(/[^A-Za-z]/g, '').length <= 4 && t.split(' ').length < 2) return;
    if ((m = /^(.*[a-z]{3}.*?) ?(msrp|price|reg\.?|retail)? ?:? ?[$€£] ?\d{1,4}([.,]\d\d)?$/i.exec(t)) && !/[$€£]/.test(m[1]) && !TAG_NOW.test(m[1]) && !TAG_MSRP.test(m[1]) && !TAG_WAS.test(m[1]) && !TAG_NOTPRICE.test(m[1]) && m[1].split(' ').length >= 2) t = m[1];
    if (l.struck || fits.test(l.t) || colorLines.indexOf(i) >= 0 && !(knownLine && knownLine.h.line === i)) return;
    if ((m = TAG_LABEL.name.exec(t)) && /[a-z]{3}/i.test(t.slice(m[0].length)) && !/^[A-Z0-9.\-\/]*\d[A-Z0-9.\-\/]*$/i.test(t.slice(m[0].length).replace(/ +(size|sz|colou?r|price|qty|gender|talla|taille)\b.*$/i, ''))) { lb2 = m[0]; t = t.slice(m[0].length); }
    else if (l.x != null && l.h && t.split(' ').length > 1 && /[a-z]{3}/i.test(t) && !TAG_LABEL.color.test(t) && !TAG_LABEL.size.test(t) && L.some(function (o) { return o !== l && /^(item|description|desc|model|model name|style name|product|product name|name|article|artikel|designation) ?:?$/i.test(o.t) && o.x1 != null && o.y != null && Math.abs(o.y + o.h / 2 - l.y - l.h / 2) < .7 * l.h && l.x - o.x1 > -.3 * l.h && l.x - o.x1 < 6 * l.h; })) lb2 = ' ';
    else if (TAG_LABEL.style.test(t) && /\d/.test(t) || TAG_LABEL.size.test(t) || TAG_LABEL.color.test(t) || TAG_LABEL.brand.test(t)) return;
    if (tagNoise(t) || /[$€£]/.test(t) || TAG_NOW.test(t) && t.split(' ').length <= 3 && !/special/i.test(t) || TAG_MSRP.test(t) || TAG_WAS.test(t) && t.split(' ').length <= 2 || TAG_NOTPRICE.test(t) && /\d/.test(t)) return;
    if (/^(us|uk|eu|cm|fr|jp|size|price|qty|new|style|color|colour|item|made|gauge|grip|sets?|reels?|each|front|back|\W)+$/i.test(t.replace(/ /g, ''))) return;
    t = t.replace(/^(shoes?|racquets?|rackets?|strings?|bags?|grips?|overgrips?|paddles?|item|product) ?: ?/i, '');
    var w = t.split(' ').filter(function (x) { return /[a-z0-9]|^[+&]$/i.test(x); });
    if (w.length && w.every(function (x) { return TAG_GENDER.some(function (g) { return g[1].test(x); }); })) return;
    if (brand) { var h = tagFind(w.map(function (x) { return {w: x, s: tagSame(x), line: 0}; }), brand, brand.length >= 6); if (h && h.a === 0 || h && h.b === w.length - 1) { w.splice(h.a, h.b - h.a + 1); if (h.a && /^(by|from|par|por)$/i.test(w[w.length - 1] || '')) w.pop(); } }
    if (w.length === 1 && /^(under|by|from|for|of|the|par|sous)$/i.test(w[0])) return;
    var poly = sec === 'Strings' && w.length > 1 && /^poly$/i.test(w[0]) ? w[0] : '';
    w = w.filter(function (x, i, all) { return (!drop.test(x.replace(/[,;]$/, '')) || sec === 'Bags' && i > 0 && all.length > 2 || sec === 'Strings' && /^synthetic$/i.test(x) && /^gut$/i.test(all[i + 1] || '') || sec === 'Shoes' && !i && /^(all|hard)-?court$/i.test(x) && /^[a-z]{3,}$/i.test(all[1] || '') && !drop.test(all[1]) && all.length > 1 || sec === 'Club' && i > 0 && /^balls?$/i.test(x) && /^[a-z]{4,}$/i.test(all[i + 1] || '') && !drop.test(all[i - 1]) && !drop.test(all[i + 1]) && !/^(extra|regular|high|heavy|felt|duty|pack|case|dozen|type)$/i.test(all[i + 1])) && !(sec !== 'Racquets' && TAG_GENDER.some(function (g) { return g[1].test(x) && !/^(jr|junior)$/i.test(x); }) && (sec === 'Shoes' || sec === 'Clothing')); });
    if (poly && w.length) w.unshift(poly);
    if (sec === 'Strings') { w = w.join(' ').replace(/\b(gauge|ga)\b ?1[4-9]l?\b|\b1[4-9]l? ?-?(g|ga|gauge)\b|\b1[4-9]l? ?\/ ?1[.,]\d\d ?(mm)?|\b1[.,][0-4]\d ?(mm)?\b|\b1[4-9]l?$|\b12(\.2)? ?m\b|\b40 ?ft\b|\bsyn(thetic)? gut string\b/gi, ' ').replace(/[\/ ]+$/, '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean); }
    if (sec === 'Racquets') w = w.length === 1 && /^(jr|juniors?)$/i.test(w[0]) ? [] : w.join(' ').replace(/\bjuniors?\b/gi, 'Jr').replace(/\b4 ?-?[1357]\/[248]\b|\bgrip( size)?\b.*$|\bl[0-5]$/gi, ' ').replace(/\b1[4-8]x(1[5-9]|2[01])\b/gi, function (m) { return patName ? m.toLowerCase() : ' '; }).replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
    if (sec === 'Bags' && /\d ?-? ?(pack|pk)\b/i.test(t) && w.join(' ').replace(/\b\d{1,2} ?-? ?(pack|pk)\b/i, '').replace(/\bbags?\b/gi, '').trim());
    else if (sec === 'Clothing' && w.length > 1 && /\b([2-9]|1[0-2]) ?-? ?(packs?|pks?)\b/i.test(w.join(' '))) w = w.join(' ').replace(/\b(\d{1,2}) ?-? ?(packs?|pks?)\b/i, '$1-Pack').split(' ');
    else if (/Grips|grips|Accessories|Bags|Pickleball|Clothing/.test(sec)) w = w.join(' ').replace(/\b\d{1,3} ?-? ?(packs?|pks?|pcs|pieces|count|ct)\b|\bpack of \d+\b/gi, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
    if (sec === 'Club') w = t.replace(/\b\d+ (tennis )?balls?\b/gi, ' ') === t ? w : w.filter(function (x) { return !/^\d+$/.test(x); });
    if (sec === 'Clothing' && w.length > 1) while (w.length > 1 && G.WEAR.indexOf(w[w.length - 1]) >= 0) w.pop();
    if (sec === 'Shoes' && w.length > 2 && /^\d{1,2}\.5$/.test(w[w.length - 1]) && (!B.size.v && !B.size.maybe.length || [B.size.v].concat(B.size.maybe).some(function (z) { return parseFloat(z) === +w[w.length - 1]; }))) w.pop();
    var sc9 = sec === 'Bags' && w.length > 2 && /^[A-Z]{2,3}$/.test(w[w.length - 1]) && /^(\d{1,2}(pk|pack)|pack|pk|bag|backpack|tote|duff(el|le))$/i.test(w[w.length - 2]) && !/^pk$/i.test(w[w.length - 1]) && tagHas(TAG_SHORT, w[w.length - 1].toLowerCase()) && TAG_SHORT[w[w.length - 1].toLowerCase()];
    if (sc9 && (!B.color.v || B.color.v === sc9)) { if (!B.color.v && !B.color.maybe.length) put('color', sc9, 82 - shaky(l), [l.t], ''); w.pop(); }
    if (sec !== 'Club' && w.length > 1) for (var k = sec === 'Strings' && !lb2 ? 0 : 1; k < w.length; k++) { var c = colorsOf(w.slice(k).join(' '), false); if (c && (!B.color.v || B.color.v === c) && (G.SHAPE[sec] || []).indexOf('Colour') >= 0) {
      var pre1 = w.slice(0, k).join(' '), shade1 = w.slice(0, k).some(function (x) { return TAG_SHADE.test(x) || x.length >= 6 && ['midnight', 'electric', 'charcoal', 'heather', 'metallic'].some(function (q) { return tagApart(tagSame(x), tagSame(q), 1) <= 1; }); }) || /^(Stone|Sand|Sky|Rose|Mint|Peach|Plum|Wine|Slate|Clear|Natural|Cream|Gold|Silver|Bronze)$/.test(c) && k === 1 && w.length === 2;
      if (shade1 && !B.color.v && k <= 2) { if (!B.color.maybe.length) put('color', '', 60, [l.t], 'Is all of it the color?', [pre1.split(' ').map(function (x) { return tagCase(x, known); }).join(' ') + ' ' + c, c]); if (k === 1 || TAG_SHADE.test(w[0])) w = NV.length || L.length > i + 1 && i > 1 ? [] : w; break; }
      if (!B.color.v && !B.color.maybe.length) put('color', c, 84 - shaky(l), [l.t], ''); w = w.slice(0, k); break; } }
    if (sec !== 'Strings' && /\d ?(sq\.? ?in|mm|cm)\b/i.test(w.join(' '))) w = w.join(' ').replace(/(,|\/| x)? ?\b\d+([.,]\d+)? ?(sq\.? ?in\b\.?|mm\b|cm\b)( x(?= |$))?/gi, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
    var s = w.join(' ').replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9+)]+$/g, '');
    if (/^"[A-Za-z0-9]/.test(w.join(' ')) && (s.match(/"/g) || []).length % 2) s = '"' + s;
    if ((s.match(/"/g) || []).length % 2 && !/^[^"]*\d" (shorts?|skirt|skort|dress)$/i.test(s)) s = s.replace(/"/g, '');
    if (/^[^"]* \d{1,2}"$/.test(w.join(' ')) && /\d$/.test(s)) s += '"';
    if (!lb2 && TAG_CLOTH.test(s)) return;
    if (!/[A-Za-z]{3}/.test(s) && !(brand && /[A-Za-z]/.test(s) && /\d/.test(s) && s.length >= 3) || s.length > 48 || s.split(' ').length > 7) return;
    if (!lb2 && (noname(s) || noname(l.t) || s.indexOf(' ') < 0 && s.length >= 6 && /^(unstrung|prestrung|racquet|overgrip|assorted|pressurized|polyester)$/.test(['unstrung', 'prestrung', 'racquet', 'overgrip', 'assorted', 'pressurized', 'polyester'].filter(function (q) { return tagApart(tagSame(s), tagSame(q), 1) <= 1; })[0] || ''))) return;
    if (!lb2 && /^(non cord\S*|jeu de cordes?\b.*|saitenset\b.*|set di cord\S*|borsa da\b.*|bolsa de\b.*|sac de\b.*|\S*tasche|\d* ?balles de\b.*|pour|eur?|ythm\b.*|y(ou)?th ?(xs|s|m|l|xl)\b.*|(i )?(de )?rempla\S*|single|[1il]set|\d+ pairs?|(regular|slim|relaxed|classic|athletic|loose|standard) fit|(wo)?men'?s? \d.*)$/i.test(s)) return;
    if (/^(usa?|uk|eur?)? ?(m|w|(wo)?men'?s?|wmns|ladies)\.? ?:? ?\d{1,2}([.,]\d| 1\/2)? ?[\/|,\-]? ?(usa?|uk|eur?)? ?(m|w|(wo)?men'?s?|wmns|ladies)\.? ?:? ?\d{1,2}([.,]\d| 1\/2)?$/i.test(s) || /^(usa?|uk|eur?) ?(m|w|(wo)?men'?s?|wmns)\.? ?\d{1,2}([.,]\d| 1\/2)?$/i.test(s)) return;
    if (grip9(l.t) || GRIP_ALL.test(l.t) || [s, l.t].some(function (x) { return SIZE2.test(x) || SIZE3.test(x) || SIZE4.test(x); })) return;
    if (/^1[4-8] ?x ?\d\d$/i.test(s) || /^[A-Z]{1,4}[\-]?\d{3,}[A-Z0-9\-]*$/i.test(s) || /^(us|uk|eur?|size|sz|waist) ?\d/i.test(s)) return;
    if (!lb2 && TAG_KEYS.some(function (q) { return q[0] === sec && sec !== 'Clothing' && sec !== 'Bags' && q[2].test(s.toLowerCase()); }) && s.split(' ').length <= 4 && !/^[A-Z]/.test(s)) return;
    var whole = s.replace(/(^| )(?!(?:My|In|On|Go|Up|No|Be|We|Re|Co|Jr|El|La|Le|Di|Da|De|Al|St|Mr|Dr|Os|Ti|Ox|Hi|It|Is|At|To|So|Do|An|As|Or|By|Of|If|Us|Me|He|Oh|Ok|Un|En|Au|Du) )([A-Z][a-z]) (?!(?:and|for|the|with|from|per |of|in|on|to|de|la)\b)([a-z]{3,9})(?= |$)/g, '$1$2$3'), broke = whole !== s || / [A-Z][a-z]$/.test(s) && !/ (jr|go|up|on|us|me|it|ox|ti|hi|bi|co|os|ex|ii|iv|vi|xl|xt|sl)$/i.test(s); s = whole;
    var fixes = s.split(' ').map(letters), ok = !broke && fixes.every(function (f, i) { return f.ok || sec === 'Clothing' && i > 0 && /^\d{1,2}-Pack$/.test(s.split(' ')[i]); });
    var name = fixes.map(function (f) { return tagCase(f.w, known); }).join(' ').replace(/\bGray\b/g, 'Grey');
    NV.push({v: name, l: l, i: i, lab: !!lb2, ok: ok, p: (lb2 ? 6 : 0) + (sec === 'Clothing' && TAG_KEYS.some(function (q) { return q[0] === 'Clothing' && q[1] === 5 && q[2].test(s.toLowerCase()); }) ? 3 : 0) + (sec === 'Bags' && /bag|pack\b(?!$)|backpack|duffel|duffle|tote/i.test(s) ? 2 : 0) + (/\d/.test(s) && (sec === 'Racquets' || sec === 'Shoes') ? 1 : 0)});
  });
  function column(a, b) { return a.x == null || b.x == null || a.x1 == null || b.x1 == null || Math.abs(a.x - b.x) < 3 * a.h || Math.min(a.x1, b.x1) - Math.max(a.x, b.x) > .5 * Math.min(a.x1 - a.x, b.x1 - b.x); }
  (function () {
    var brandLine = bh.length ? bh.filter(function (x) { return x.v === brand; }).map(function (x) { return x.h.line; })[0] : undefined;
    NV.forEach(function (n) { if (brandLine !== undefined) n.p += n.i === brandLine ? 3 : n.i === brandLine + 1 ? 3 : n.i === brandLine + 2 ? 1 : 0; });
    var top = Math.max.apply(null, [0].concat(NV.map(function (n) { return n.l.h; })));
    NV.forEach(function (n) { if (top && n.l.h >= .75 * top) n.p += 2; });
    NV.sort(function (a, b) { return b.p - a.p || a.i - b.i; });
    var may = NV.map(function (n) { return n.v; }).slice(0, 3);
    var talk = knownLine && sec === 'Clothing' && knownLine.m.indexOf(' ') < 0 && tagTalk(knownLine.m) && NV.some(function (n) { return n.i !== knownLine.h.line && !tagPlain(n.v) && TAG_KEYS.some(function (q) { return q[0] === 'Clothing' && q[1] === 5 && q[2].test(n.v.toLowerCase()); }); }) ? knownLine : null;
    if (knownLine && !talk) {
      var on = NV.filter(function (n) { return n.i === knownLine.h.line; })[0], extra = on && tagSame(on.v).length > tagSame(knownLine.m).length && tagSame(on.v).indexOf(tagSame(knownLine.m)) >= 0, two = mh.filter(function (x) { return x.s === knownLine.s && x.m !== knownLine.m; });
      var l2 = tk1[knownLine.h.b] ? tk1[knownLine.h.b].line : knownLine.h.line, on2 = l2 !== knownLine.h.line && NV.filter(function (n) { return n.i === l2; })[0], ks = tagSame(knownLine.m);
      if (on2 && ks.slice(-tagSame(on2.v).length) !== tagSame(on2.v)) return put('name', '', 60, [knownLine.h.text, on2.l.t], 'Close to one on your list, with more words. Which is it?', [knownLine.m, on2.v]);
      if (knownLine.h.d) return put('name', '', 70, [knownLine.h.text], 'Nearly one on your list: the same, or a new one?', [knownLine.m].concat(on ? on.v : [], two.map(function (x) { return x.m; })));
      if (/^syn(thetic)? ?gut$/i.test(knownLine.m) && NV.some(function (n) { return n.i < knownLine.h.line || n.p >= 3 && n.i !== knownLine.h.line; })) return put('name', '', 60, [NV[0].l.t], 'Its name, or only the type?', [NV[0].v, knownLine.m]);
      var tail = extra ? tagSame(on.v).slice(tagSame(knownLine.m).length) : '', more = extra && tagSame(on.v).indexOf(tagSame(knownLine.m)) === 0 ? on.v.split(' ').slice(knownLine.m.split(' ').length) : [];
      if (extra && tail && on.ok && brand && sec && !(on.l.conf != null && on.l.conf < 82) && more.length && more.length <= 3 && more.every(function (x) { return /^(v?\d{1,3}(\.\d)?|g\d{1,2}|1[4-8]x\d\d|lite|light|super|pro|plus|\+|team|tour|jr|max|mid|low|ls|gen|rough|soft|evo|elite|future|comp|mini|duo|ii|iii|iv|xl|\d{2,3}[a-z]{1,2})$/i.test(x); })) return put('name', on.v, 84, [on.l.t], 'New: you have ' + knownLine.m + ' already.', [knownLine.m]);
      if (extra) return put('name', '', 60, [L[knownLine.h.line].t], 'Close to one on your list, with more words. Which is it?', on.l.conf != null && on.l.conf < 82 ? [knownLine.m, on.v] : [on.v, knownLine.m]);
      var left8 = on && !extra ? on.v.split(' ').filter(function (x) { return /[A-Za-z]/.test(x) && tagSame(knownLine.m).indexOf(tagSame(x)) < 0 && !tagPlain(x) && !colorsOf(x, false) && !/^(of|for|per|by|with|in|new|usa|made|assorted|single|bulk|value|roll|box|jar|blister|tape|pcs|ct|qty)$/i.test(x); }) : [];
      if (left8.length) return put('name', '', 60, [on.l.t], 'Close to one on your list, with more words. Which is it?', [knownLine.m + ' ' + left8.join(' '), knownLine.m]);
      if (two.length) return put('name', '', 55, [knownLine.h.text], 'It fits more than one on your list.', [knownLine.m].concat(two.map(function (x) { return x.m; })));
      var under = NV.filter(function (n) { return n.i === knownLine.h.line + 1 && n.v.length <= 10 && /^(v?\d+|lite|pro|plus|team|tour|jr|max|mid|low|ls|\d+l|gen ?\d+)$/i.test(n.v); })[0];
      if (under) return put('name', '', 60, [knownLine.h.text, under.l.t], 'Close to one on your list, with more words. Which is it?', [knownLine.m + ' ' + under.v, knownLine.m]);
      return put('name', knownLine.m, (knownLine.h.d ? 86 : 96), [knownLine.h.text], 'On your list already.');
    }
    if (!NV.length) return;
    var n = NV[0], next = NV[1], gap = next ? n.p - next.p : 9, sure = n.lab ? 92 : brand && gap >= 2 ? 86 : brand && gap >= 1 && n.p >= 3 ? 82 : 60;
    if (n.l.conf != null && n.l.conf < 82) sure -= 20;
    if (!n.ok) sure = Math.min(sure, 60);
    var big9 = !n.lab && (sec === 'Bags' || sec === 'Clothing') && n.l.h ? NV.filter(function (x) { return x !== n && x.i !== brandLine && !(sec === 'Bags' && x.l.conf < 75) && x.l.h >= (sec === 'Bags' ? 1.2 : 1.4) * n.l.h && !tagPlain(x.v) && !colorsOf(x.v, false); })[0] : null;
    if (big9) { sure = Math.min(sure, 60); may = [big9.v].concat(may.filter(function (x) { return x !== big9.v; })).slice(0, 3); }
    if (next && !n.lab && /^(natural|synthetic|syn) gut$|^gut$/i.test(n.v)) sure = 60;
    if (sec === 'Club' && !n.lab && n.v.indexOf(' ') < 0 && TAG_DAILY.test(n.v)) { sure = 60; if (n.l.t.length <= 48) may = [n.l.t.split(' ').map(function (x) { return tagCase(x, known); }).join(' ')].concat(may); }
    if (!sec) sure = Math.min(sure, 78);
    if (talk) { sure = Math.min(sure, 60); if (may.indexOf(talk.m) < 0) may = may.slice(0, 2).concat(talk.m); }
    if (!brand && !n.lab) sure = Math.min(sure, 70);
    if (!n.lab && colorsOf(n.v, false)) sure = Math.min(sure, 60);
    var top0 = brandLine === undefined ? null : L[brandLine], lost = top0 && top0.h && tagLost(words).filter(function (o) { return o.y > top0.y && (n.i <= brandLine || n.l.y == null || o.y < n.l.y) && o.y - top0.y < 3.5 * top0.h && o.h >= .6 * top0.h && o.h <= 1.8 * top0.h; })[0];
    if (lost && !n.lab) sure = Math.min(sure, 60);
    var clean = n.ok && (n.l.conf == null || n.l.conf >= 82), VER = /^(v?\d{1,3}|jr|pro|plus|lite|max|mid|low|team|tour|elite|ii|iii)$/i;
    var ns = tagSame(n.v), cut = models.filter(function (m) { return (!brand || m.b === brand) && (!sec || m.s === sec) && tagSame(m.m).length > ns.length && (tagSame(m.m).indexOf(ns) === 0 || ns.length >= 4 && !(clean && /\d/.test(ns) && tagDigits(n.v) !== tagDigits(m.m)) && tagApart(tagSame(m.m).slice(0, ns.length), ns, 1) <= 1); }).map(function (m) { return m.m; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (cut.length) return put('name', '', 60, [n.l.t], 'It may be cut short.', cut.slice(0, 3).concat(n.v));
    if (ns.length <= 3 && !n.lab || /^(over ?grips?|grips?|strings?|paddles?|balls?|shoes?|racquets?|bags?|shirts?|tees?)$/i.test(n.v)) sure = Math.min(sure, 60);
    var close = models.filter(function (m) { return (!brand || m.b === brand) && (!sec || m.s === sec) && tagSame(m.m).length >= 5 && tagApart(tagSame(m.m), tagSame(n.v), 2) <= 2; }).map(function (m) { return m.m; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    if (clean && close.length && close.every(function (c) { var a = c.split(' '), b = n.v.split(' '); return a.length === b.length && a.length > 1 && a.every(function (x, i) { return tagSame(x) === tagSame(b[i]) || VER.test(x) && VER.test(b[i]); }); })) close = [];
    if (close.length && !close.some(function (c) { return c.replace(/\d+/g, '#').toLowerCase() === n.v.replace(/\d+/g, '#').toLowerCase(); })) return put('name', '', 60, [n.l.t], 'Nearly one on your list.', close.slice(0, 2).concat(n.v));
    var go2 = n.l.h && n.l.y != null ? NV.filter(function (x) { return x.i === n.i + 1 && !x.lab && x.l.h && x.l.h >= .8 * n.l.h && x.l.h <= 1.25 * n.l.h && x.l.y != null && x.l.y - n.l.y < 2 * n.l.h && column(n.l, x.l); })[0] : null;
    var go0 = n.l.h && n.l.y != null && brand ? NV.filter(function (x) { return x.i === n.i - 1 && x.i !== brandLine && !x.lab && x.l.h && x.l.h >= .8 * n.l.h && x.l.h <= 1.25 * n.l.h && x.l.y != null && n.l.y - x.l.y < 2 * n.l.h && column(n.l, x.l) && !colorsOf(x.v, false) && tagSame(brand).indexOf(tagSame(x.v)) < 0; })[0] : null;
    var eng = !n.lab && TAG_ROBE.test(n.v) && NV.filter(function (x) { return x.i === n.i + 1 && !x.lab && !TAG_ROBE.test(x.v) && x.v.split(' ').length > 1 && x.l.h >= .6 * n.l.h; })[0];
    if (eng) return put('name', '', 60, [n.l.t, eng.l.t], 'Is one of these its name?', [eng.v, n.v]);
    if (go0 && (go0.v + ' ' + n.v).length <= 60) return put('name', '', 60, [go0.l.t, n.l.t], 'Is its name on two lines?', [go0.v + ' ' + n.v, n.v, go0.v]);
    if (go2 && n.v.split(' ').length >= 2 && (n.v + ' ' + go2.v).length <= 60) return put('name', '', 60, [n.l.t, go2.l.t], 'Is its name on two lines?', [n.v + ' ' + go2.v, n.v]);
    var GARM = /\b(warm[ -]?ups?|half[ -]?zip|quarter[ -]?zip|full[ -]?zip|jackets?|hoodies?|pullovers?|polos?|tees?|t-?shirts?|shirts?|tanks?|skorts?|skirts?|dress(es)?|shorts?|pants?|leggings?|joggers?|vests?|crews?|bras?|socks?)\b/i;
    var go3 = sec === 'Clothing' && !n.lab && n.l.h && n.l.y != null && n.v.split(' ').length >= 2 && !GARM.test(n.v) ? NV.filter(function (x) { return x.i === n.i + 1 && !x.lab && x.l.h && x.l.h >= .6 * n.l.h && x.l.h < .8 * n.l.h && x.l.y != null && x.l.y - n.l.y < 2 * n.l.h && x.v.split(' ').length >= 3 && GARM.test(x.v) && column(n.l, x.l); })[0] : null;
    if (go3 && (n.v + ' ' + go3.v).length <= 60) return put('name', '', 60, [n.l.t, go3.l.t], 'Is its name on two lines?', [n.v + ' ' + go3.v, n.v]);
    var pk9 = sec === 'Clothing' && !/\d ?-?(pairs?|pack|pk)\b/i.test(n.v) && !(B.size && /pack/i.test(B.size.v || '')) ? L.filter(function (l) { return /^([2-9]|1[0-2]) ?-? ?(pairs?|pr|pack|pk)$/i.test(l.t); })[0] : null;
    if (pk9 && !n.lab) { var many9 = n.v + ' ' + pk9.t.replace(/ ?- ?/, ' ').split(' ').map(function (x) { return tagCase(x, known); }).join(' '); return put('name', '', 60, [n.l.t, pk9.t], 'Is it sold ' + pk9.t.toLowerCase() + ' together?', [many9, n.v].concat(may.filter(function (x) { return x !== n.v; })).slice(0, 3)); }
    var duty = sec === 'Club' && sure >= TAG_SURE && !n.lab && L[n.i + 1], dt = duty ? /court$/i.test(n.v) ? duty.t.replace(/^\d ?balls? ?[\-\u00b7|,]? ?/i, '') : duty.t : ''; if (duty && !/\bduty\b/i.test(n.v) && /^(extra|regular|heavy|all|hard|clay|soft)[ -](duty|court)$/i.test(dt)) { n = {i: n.i, l: n.l, v: n.v + ' ' + dt.split(' ').map(function (x) { return tagCase(x, known); }).join(' '), ok: n.ok, p: n.p}; if (duty.conf != null && duty.conf < 82) sure = 60; }
    if (sec === 'Club' && sure < TAG_SURE) {
      var up1 = NV.slice().sort(function (a, b) { return a.i - b.i; }).slice(0, 2), one = up1.length > 1 && up1[1].i === up1[0].i + 1 && /^[A-Za-z'&.\- ]+$/.test(up1[0].v) && up1[0].v.split(' ').length <= 2 && !tagPlain(up1[0].v) && up1[0].v + ' ' + (/^[A-Za-z0-9'&.\- ]+$/.test(up1[1].l.t) ? up1[1].l.t.split(' ').map(function (x) { return tagCase(x, known); }).join(' ') : up1[1].v);
      var up2 = one && L[up1[1].i + 1]; if (up2 && /^(extra|regular|heavy|all|hard|clay|soft)[ -](duty|court)$/i.test(up2.t)) one += ' ' + up2.t.split(' ').map(function (x) { return tagCase(x, known); }).join(' ');
      if (one && one.length <= 48) may = [one].concat(may);
    }
    if (sure >= TAG_SURE && !n.lab && /^[a-z][a-z']{2,} (?:.* )?[A-Z][a-z]{2}/.test(n.l.t) && tagSame(n.v).indexOf(tagSame(n.l.t.split(' ')[0])) === 0) return put('name', '', 60, [n.l.t], 'Its first letter may be missing.', [n.v].concat(may.filter(function (x) { return x !== n.v; })).slice(0, 3));
    if (sure >= TAG_SURE && n.v.indexOf(' ') > 0 && (/ [b-df-hj-np-tv-xz][aeiou]$/i.test(n.v) && !/ (go|do|no|so|we|me|he|be|ti|to)$/i.test(n.v) || / (Bl|Br|Ch|Cl|Cr|Dr|Fl|Fr|Gl|Gr|Pl|Pr|Sh|Sk|Sl|Sp|St|Th|Wh)$/.test(n.l.t))) return put('name', '', 60, [n.l.t], 'It may be cut short.', [n.v]);
    may = may.filter(function (x) { return !/^(extra )?(small|medium|large)$/i.test(x); });
    if (may.length > 1) may = may.filter(function (x, i) { return !i && sure >= TAG_SURE || !/^\W*\d{3,}\W*([a-z\W]\W*)?$/i.test(x); });
    put('name', n.v, sure, [n.l.t], sure >= TAG_SURE ? '' : 'Is one of these its name?', sure >= TAG_SURE ? may.slice(1, 3) : may);
  })();
  if (!B.name.v && B.name.maybe.length && !two2) (function () {
    var b1 = B.brand.v || B.brand.maybe[0] || '', o = [], best = null;
    function fits3(l, i) { return l.h && l.y != null && /^[A-Za-z][A-Za-z'&\- ]{2,}$/.test(l.t) && l.t.length <= 28 && !tagNoise(l.t) && !(l.conf < 80) && colorLines.indexOf(i) < 0 && !colorsOf(l.t, false) && tagSame(l.t) !== tagSame(b1) && !/^(size|sz|made|machine|imported|one size|style|colou?r)\b/i.test(l.t) && !TAG_GENDER.some(function (g) { return g[1].test(l.t); }) && G.WEAR.indexOf(l.t.toUpperCase()) < 0; }
    L.forEach(function (l, i) {
      var q = o[o.length - 1];
      if (!fits3(l, i)) { o = []; return; }
      if (q && l.h >= .8 * q.h && l.h <= 1.25 * q.h && l.y > q.y && l.y - q.y < 1.9 * q.h) o.push(l); else o = [l];
      if (o.length >= 3) best = o.slice();
    });
    if (!best || best.length > 4) return;
    var t = best.map(function (l) { return l.t.split(' ').map(function (x) { return tagCase(x, known); }).join(' '); }).join(' ');
    if (t.length <= 60 && best.some(function (l) { return B.name.maybe.some(function (m) { return tagSame(m) === tagSame(l.t); }); })) put('name', '', 60, best.map(function (l) { return l.t; }), 'Is its name on ' + (best.length === 3 ? 'three' : 'four') + ' lines?', [t].concat(B.name.maybe));
  })();
  if (knownLine && B.name.v === knownLine.m && G.SHAPE[knownLine.s]) {
    [['stringType', 'Type'], ['racquetClass', 'Class']].forEach(function (x) {
      var at = G.SHAPE[knownLine.s].indexOf(x[1]); if (at < 0) return;
      var u = knownLine.all.map(function (m) { return m.p ? m.p[at] : ''; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
      if (u.length === 1 && (!B[x[0]].v || B[x[0]].v !== u[0])) put(x[0], u[0], 90, ['your list'], 'As on your list.', B[x[0]].v ? [B[x[0]].v] : []); else if (u.length > 1 && !B[x[0]].v) put(x[0], '', 50, ['your list'], '', u);
    });
  }
  if (bh.length > 1 && L.some(function (l) { var x = ' ' + tagSame(l.t); return bh.filter(function (b) { return x.indexOf(tagSame(b.v)) > 0; }).length > 1 && bh.reduce(function (a, b) { return a.replace(tagSame(b.v), ''); }, x).trim() === ''; })) {
    notes.push('It looks like two tags in one picture. Take one at a time.');
    ['brand', 'name', 'gender', 'size', 'color', 'price', 'was', 'gauge'].forEach(function (k) { if (B[k].v) put(k, '', 40, B[k].from, 'Two tags in one picture.', [B[k].v]); });
  }
  if (two2 && two2.keep && two2.tops) {
    notes.push('Two tags are in this picture.');
    ['brand', 'name', 'gender', 'size', 'color', 'price', 'was', 'gauge'].forEach(function (k) { if (B[k].v) put(k, '', 40, B[k].from, 'Two tags are in this picture.', [B[k].v]); });
    put('brand', '', 40, two2.tops, 'Two tags are in this picture. Tap the brand of the one you want.', B.brand.maybe.concat(two2.tops.map(function (t) { return t.split(' ').map(function (w) { return tagCase(w, known); }).join(' '); })));
  }
  if (two2 && !two2.keep) {
    notes.push('Two tags are in this picture.');
    Object.keys(B).forEach(function (k) { if (k !== 'code' && k !== 'brand') put(k, '', 20, [], 'Two tags are in this picture.', []); });
    put('brand', '', 40, two2.tops, 'Two tags are in this picture. Tap the brand of the one you want.', two2.tops.map(function (t) { return t.split(' ').map(function (w) { return tagCase(w, known); }).join(' '); }));
  }
  if (/\bstringing (service|order|ticket|job)\b|\bwork order\b|\bjob ticket\b/.test(all0) && /^(customer|name|due|ready|tension|phone)\b/m.test(all0)) {
    notes.push('It looks like a stringing ticket, not a tag.');
    Object.keys(B).forEach(function (k) { if (k !== 'code' && B[k] && B[k].v) put(k, '', 20, B[k].from, 'This is a stringing ticket.', []); });
  }
  if (!B.color.v && !B.color.maybe.length && !two2) {
    var cs = [], sex = function (x) { return TAG_GENDER.some(function (g) { return g[1].test(x); }) || G.WEAR.indexOf(x) >= 0; }, lead = function (t) {
      var w = String(t).replace(/([\/|,(]|[\-\u2013](?= ))/g, ' $1 ').split(/ +/).filter(Boolean), k = 0, n, c;
      while (k < w.length && (sex(w[k]) || k && /^[\/|,\-\u2013]$/.test(w[k]))) k++;
      for (n = 3; n; n--) if (k + n <= w.length && !/^[\/|,\-\u2013]$/.test(w[k + n - 1]) && (c = colorsOf(w.slice(k, k + n).join(' '), false))) return {c: c, next: w[k + n] || '', k: k};
    };
    var word9 = /^[A-Za-z]{3,}( [A-Za-z]{3,})?$/, own9 = function (p) { return p.split(' ').some(function (w) { return tagPlain(w) && !colorsOf(w, false) || sex(w) || /^(fit|cut|size|color|colour|wide|narrow|neck|set|pack|gut|poly|unstrung|strung)$/i.test(w); }) || TAG_KEYS.some(function (q) { return q[2].test(p.toLowerCase()); }) || brands.concat(TAG_BRANDS).some(function (b) { return tagSame(b) === tagSame(p); }); }, cased = function (p) { return colorsOf(p, false) || p.split(' ').map(function (w) { return tagCase(w, known); }).join(' ').replace(/\bGray\b/g, 'Grey'); }, new9 = [];
    if (sec) L.forEach(function (l, i) {
      if (tagNoise(l.t) || /[$\u20ac\u00a3]/.test(l.t) || l.conf != null && l.conf < 80 || knownLine && knownLine.h.line === i || brand && tagSame(l.t).indexOf(tagSame(brand)) >= 0) return;
      var w = l.t.replace(/ \d{2,4}[A-Z]?$/, '').split(' '), k = 0; while (k < w.length - 1 && (sex(w[k]) || k && /^[\/,\-]$/.test(w[k]))) k++;
      var s = w.slice(k).join(' ').replace(/^[\/,\-] ?/, ''), p = s.split(/ ?\/ ?/), c = '', keep = 0;
      var un9 = tagUncode(l.t), uw = un9.split(' ');
      if (un9 && uw.length < 6 && !/\d/.test(un9) && [uw[0].split('/')[0], uw[uw.length - 1]].some(function (x) { return colorsOf(x, false); }) && !TAG_KEYS.some(function (q) { return q[2].test(un9.toLowerCase()); })) { c = un9.split(' ').map(function (x) { return x.split('/').map(function (y) { return tagCase(y, known); }).join('/'); }).join(' ').replace(/\bGray\b/g, 'Grey'); keep = 1; }
      else if (/\//.test(s) && (c = colorsOf(s, false))) { if ((sec === 'Shoes' || sec === 'Clothing') && / \d{3}$/.test(l.t)) new9.sure = l; }
      else if (p.length > 1 && p.length < 4 && p.every(function (x) { return word9.test(x) && !own9(x); }) && p.some(function (x) { return colorsOf(x.split(' ').pop(), false) || colorsOf(x.split(' ')[0], false); })) c = p.map(cased).join('/');
      else if (p.length === 1 && w.length - k === 2 && word9.test(s) && !own9(s) && !colorsOf(s, false) && (colorsOf(w[k], false) || colorsOf(w[k + 1], false)) && i > 1) { c = cased(s); keep = 1; }
      if (c && cs.indexOf(c) < 0) { cs.push(c); new9.push({c: c, i: i, keep: keep}); }
    });
    if (sec === 'Shoes' || sec === 'Clothing') (Array.isArray(words) ? words : []).forEach(function (o) { var m = o && !(o.conf < 80) && /^\s*([A-Za-z']+) ?[|\/] ?([A-Za-z]{4,}( [A-Za-z]{3,})?)\s*$/.exec(o.text || ''); if (m && !cs.length && sex(m[1]) && !own9(m[2])) { cs.push(cased(m[2])); new9.push({c: cased(m[2]), i: -1}); } });
    if (!cs.length) L.forEach(function (l) { var h = tagNoise(l.t) ? null : lead(l.t); if (h && (!/^[a-z]/i.test(h.next) || /^(size|sz|set|reel|pack|pair|holds|one)$/i.test(h.next)) && cs.indexOf(h.c) < 0) cs.push(h.c); });
    if (!cs.length) (Array.isArray(words) ? words : []).forEach(function (o) { var t = o && o.conf < 50 && o.conf >= 20 && tagClean(o.text || ''), h = t && lead(t); if (h && !h.next && h.k && cs.indexOf(h.c) < 0) cs.push(h.c); });
    if (cs.length && cs.length < 4) {
      if (new9.sure && cs.length === 1) put('color', cs[0], 84, [new9.sure.t], ''); else put('color', '', 50, cs, 'Is this the color?', cs);
      new9.forEach(function (x) { if (x.i >= 0) colorLines.push(x.i); if (B.brand.maybe.length) B.brand.maybe = B.brand.maybe.filter(function (b) { return tagSame(b) !== tagSame(x.c); }); });
      var nm9 = B.name.v ? [] : B.name.maybe.filter(function (x) { return !cs.some(function (c) { var x2 = x.replace(/ \d{2,4}[A-Z]?$/, ''); if (tagSame(c) === tagSame(x2) || colorsOf(x2, false) === c) return true; var z = ' ' + x.toLowerCase() + ' ', y = ' ' + c.toLowerCase() + ' ', at = z.indexOf(y); return z === y || at >= 0 && /^(size|sz|set|reel|pack|pair|holds) /.test(z.slice(at + y.length)); }); });
      if (nm9.length) B.name.maybe = nm9;
    }
  }
  if (!B.section.v && B.color.v && /\b(drink|beverage|flavou?r(ed)?|electrolytes?|calories|gummies|chews|protein)\b/.test(all0)) put('color', '', 30, B.color.from, 'A taste, not a color?', [B.color.v]);
  if (L.filter(function (l) { return /^(sub ?-?total|total|(sales )?tax|change|tender(ed)?|cash|visa|mastercard|debit|amount due|balance due)\b/i.test(l.t); }).length > 1 && /\btotal\b/.test(all0)) {
    notes.push('It looks like a receipt, not a tag.');
    Object.keys(B).forEach(function (k) { if (k !== 'code' && B[k] && B[k].v) put(k, '', 20, B[k].from, 'This is a receipt.', []); });
  }
  if (already && G.SHAPE[already.section]) (function () {
    var ps = String(already.item).split(' \u00b7 '), sh = G.SHAPE[already.section], M = G.MODEL[already.section], full = ps.length === sh.length, at = function (k) { var i = sh.indexOf(k); return full && i >= 0 ? ps[i] : ''; };
    var W = {section: already.section, brand: M ? ps[M[1][M[1].length - 1]] : '', name: M ? ps[M[0]] : '', gender: at('Gender'), color: at('Colour'), gauge: at('Gauge'), stringType: at('Type'), racquetClass: at('Class'), size: already.size === '\u2014' ? '' : already.size};
    if (B.brand.v && B.name.v && W.brand && W.name && tagSame(B.brand.v) !== tagSame(W.brand) && tagSame(B.name.v) !== tagSame(W.name)) { notes.push('The words say ' + B.brand.v + ' ' + B.name.v + ', but this barcode is on your list as ' + already.item + '.'); return; }
    if (B.section.v && B.section.v !== W.section && !/grips$/i.test(B.section.v + W.section)) { notes.push('The words are of another thing (' + B.section.v + '), but this barcode is on your list as ' + already.item + '.'); return; }
    Object.keys(W).forEach(function (k) { if (!W[k] || W[k] === '?' || B[k].v === W[k]) return;
      var a = tagSame(B[k].v), b = tagSame(W[k]); if (k === 'color') { a = a.replace(/^navyblue$/, 'navy'); b = b.replace(/^navyblue$/, 'navy'); }
      if (a && /^(size|color|gauge|gender)$/.test(k) && a !== b && (k !== 'color' || b.indexOf(a) < 0) && !(k === 'gauge' && b.indexOf(a) === 0) && !(k === 'gender' && W[k] === 'Unisex')) { notes.push('The tag says ' + B[k].v + ', but your list says ' + W[k] + ' under this barcode.'); return put(k, '', 50, B[k].from.concat('barcode'), 'The tag says ' + B[k].v + ', your list says ' + W[k] + '.', [B[k].v, W[k]]); }
      put(k, W[k], 97, ['barcode'], 'On your list under this barcode.', B[k].v ? [B[k].v] : []); });
    sec = B.section.v;
  })();
  var madeBy = L.map(function (l) { return (/^(?:made|manufactured|designed|distributed) by ([A-Z][A-Za-z'&\-]+(?: [A-Z][A-Za-z'&\-]+)?)\b/.exec(l.t) || [])[1]; }).filter(Boolean).map(function (v) { return v.replace(/ (Inc|Ltd|Co|Corp|LLC|GmbH|Company|Brands?|Sports?)$/i, ''); });
  if (!B.brand.v && !B.brand.maybe.length && !two2) { var fb = brands.concat(TAG_BRANDS).filter(function (b, i, a) { return tagSame(b).length > 3 && a.findIndex(function (x) { return tagSame(x) === tagSame(b); }) === i && faint.some(function (t) { return tagSame(t) === tagSame(b); }); }); if (fb.length === 1) put('brand', '', 40, fb, 'Hard to read. Is this the brand?', fb); }
  if (!B.brand.v && !B.brand.maybe.length) put('brand', '', 40, [], 'A brand that is not on your list?', madeBy.concat(L.filter(function (l, i) { return !tagNoise(l.t) && !fits.test(l.t) && !(l.conf != null && l.conf < 60 && l.t.length <= 4) && /^[A-Za-z][A-Za-z'&+.\-]{2,}( (& )?[A-Za-z][A-Za-z'&.\-]+)?$/.test(l.t) && !/\b(feel|touch|soft|single|pairs?|packs?|grip)$/i.test(l.t) && !/^(size|sz|eur?|us|uk|cm|waist|color|colour|style|made)\b/i.test(l.t) && colorLines.indexOf(i) < 0 && !l.t.split(' ').some(function (w) { return TAG_GENDER.some(function (g) { return g[1].test(w); }); }) && !TAG_KEYS.some(function (q) { return q[2].test(l.fix); }) && !wear(l.t) && !priceWord(l.t) && !/^(one size|unis\w*|made|edge coil|os|osfa|sizes?)$/i.test(l.t); }).map(function (l) { return l.t.split(' ').map(function (w) { return tagCase(w, known); }).join(' '); })).slice(0, madeBy.length ? 3 : 2));
  (function () {
    var w = L.map(function (l) { return (/^(?:https?:\/\/)?www\.([a-z][a-z\-]{2,19})\.(?:com|net|co|fr|de|it|es)\b/i.exec(l.t) || !(l.conf < 60) && /^([a-z][a-z\-]{3,23})\.(?:com|net|ca|co\.uk)$/i.exec(l.t) || [])[1]; }).filter(function (x) { return x && !/facebook|instagram|tiktok|youtube|twitter|linkedin|pinterest|recycl|dechet|google|amazon|paypal|shopify/i.test(x); })[0], b = B.brand;
    if (!w || b.v || two2 || b.maybe.length && b.why !== 'A brand that is not on your list?') return;
    var and9 = /^([a-z]{3,})and([a-z]{3,})$/i.exec(w), up9 = function (x) { return x.charAt(0).toUpperCase() + x.slice(1).toLowerCase(); }; and9 = and9 && !/(isl|br|gr|st|h|l|s|b|w|exp|dem|comm|err|tho?us|gl|str)$/i.test(and9[1]) ? up9(and9[1]) + ' & ' + up9(and9[2]) : '';
    w = tagCase(w.replace(/-/g, ' ').replace(/(^| )[a-z]/g, function (c) { return c.toUpperCase(); }), known);
    put('brand', '', 40, [w], 'A brand that is not on your list?', (and9 ? [and9, w] : [w]).concat(b.maybe.filter(function (x) { return tagSame(x) !== tagSame(w); })).slice(0, 3));
  })();
  if (!B.brand.v && B.brand.maybe.length > 1 && !two2) L.some(function (l) {
    if (!/^[A-Z][a-z]{1,8}$/.test(l.t) || l.x1 == null || !l.h) return false;
    var k = L.filter(function (o) { return /^[a-z]{2,9}$/.test(o.t) && o.x != null && o.x - l.x1 > -.2 * l.h && o.x - l.x1 < .3 * Math.min(l.h, o.h) && o.y < l.y + l.h && o.y + o.h > l.y; })[0]; if (!k) return false;
    var no = function (x) { return [tagSame(l.t), tagSame(k.t)].indexOf(tagSame(x)) < 0; };
    B.brand.maybe = [l.t + k.t].concat(B.brand.maybe.filter(no)).slice(0, 4); if (!B.name.v) B.name.maybe = B.name.maybe.filter(no);
    return true;
  });
  if (!B.brand.v) L.some(function (l) {
    var m = /\b(?:under|to|by) +([A-Z][A-Za-z'&.\-]{2,}(?: [A-Z][A-Za-z'&.\-]+)?) +specifications?\b/i.exec(l.t), w9 = m && m[1];
    if (!w9 || !/^[A-Z]/.test(w9) || /^(our|the|their|its|your|strict|exact|high|highest|own|all|these|quality|safety|international|official|technical|original|design|product|itf|usta|iso|astm|eu|en)\b/i.test(w9)) return false;
    put('brand', '', 50, [l.t], 'A brand that is not on your list?', [w9].concat(B.brand.maybe.filter(function (x) { return x !== w9; })));
    return true;
  });
  if (!B.brand.v && !B.brand.maybe.length && !B.name.v && B.name.maybe.length === 1 && !two2) { var fw = B.name.maybe[0].split(' '); if (fw.length > 2 && /^[A-Z][a-z']{3,}$/.test(fw[0]) && !colorsOf(fw[0], false) && !/^(the|with|wide|long|short|light|soft|hard|grand|super|ultra|classic|vintage|little|court|tennis|club|team|tour|match|practice|women|mens|kids|junior|youth|replacement|extra|premium|pack|size|double|single|triple)/i.test(fw[0])) put('brand', '', 40, [B.name.maybe[0]], 'Is its first word the brand?', [fw[0]]); }
  var kl = kinds[sec] || [];
  kl.some(function (k) { var s = String(k).toLowerCase().replace(/s$/, '').replace(/[^a-z0-9]+/g, ' ').trim(), hit = s && L.filter(function (l) { return (' ' + l.low.replace(/[^a-z0-9]+/g, ' ')).indexOf(' ' + s) >= 0 && !new RegExp('\\b' + s + 's? ?(:|(cover|case|bag|holder|eraser)s?\\b)').test(l.low) && !tagNoise(l.t); })[0]; if (hit) { put('kind', k, 90, [hit.t], ''); return true; } return false; });
  if (sec === 'Bags' && !B.kind.v && kl.length > 1) {
    var kw9 = /\bback ?-?pack/.test(all.toLowerCase()) ? /back ?-?pack/i : /\brh ?-?(3|4|6|8|9|10|12|15)\b|\b(3|6|8|9|10|12|15) ?-?(pk|pack|r)\b|\brac(qu|k)et (holder|bag)|\bthermo ?-?bag|\bcourt bag/.test(all.toLowerCase()) ? /rac(qu|k)et/i : null, kh = kw9 ? kl.filter(function (k) { return kw9.test(k); }) : [];
    if (kh.length === 1) put('kind', kh[0], 85, [], '');
  }
  var pat9 = sec === 'Racquets' && /\b(1[4-8] ?x ?(1[5-9]|2[01]))\b/i.exec(all);
  return tagCard({boxes: B, many: manys, deal: deal9, pct: pct9, pat: pat9 ? pat9[1].replace(/ /g, '').toLowerCase() : '', already: already ? {key: already.key, item: already.item, size: already.size} : null, notes: notes}, {SHAPE: G.SHAPE, clubCats: cats});
}
function tagCard(o, hub) {
  var B = o.boxes, sec = B.section.v, SH = hub && hub.SHAPE || (typeof SHAPE !== 'undefined' ? SHAPE : {}), sh = SH[sec] || null, home = sec === 'Club' ? 'club' : 'pro', parts = {};
  var map = {Brand: 'brand', Model: 'name', Name: 'name', Colour: 'color', Gender: 'gender', Type: 'stringType', Gauge: 'gauge', Class: 'racquetClass', Pattern: 'pattern', Gen: 'gen', 'Part No.': 'partNo', Style: 'kind'};
  if (sh) sh.forEach(function (k) { parts[k] = map[k] && k !== 'Style' ? B[map[k]].v : ''; });
  else if (sec) {
    parts.Name = B.name.v ? [B.brand.v, B.name.v].filter(Boolean).join(' ') : '';
    if (!B.name.v && B.brand.v) B.name.maybe = (B.name.maybe.length ? B.name.maybe : ['']).map(function (m) { return m.indexOf(B.brand.v) === 0 ? m : (B.brand.v + ' ' + m).trim(); });
  }
  var cat = home === 'club' ? (hub && hub.clubCats || []).filter(function (c) { return /^(tennis )?balls$/i.test(c) && !/towel|tissue|toilet|bags?\b|liner|paper|soap|detergent|disinfect|clean|sanitizer|napkin/i.test([].concat(B.section.from || []).join(' ')); })[0] || '' : '';
  var need = ['section', 'brand', 'name'].concat(sec === 'Shoes' ? ['gender', 'color', 'size'] : sec === 'Clothing' ? ['size', 'color'] : sec === 'Strings' ? ['stringType', 'gauge', 'color', 'size'] : sec === 'Racquets' ? ['racquetClass', 'size'] : /rips$/.test(sec) ? ['color'] : []).concat(['price', 'code']);
  var pn = B.price.v, wn = B.was.v;
  o.empty = need.filter(function (k) { return !B[k].v; });
  o.card = {home: home, sec: home === 'club' ? cat : sec, parts: parts, size: home === 'club' ? '' : B.size.v, text: '', kind: B.kind.v, code: B.code.v};
  o.price = {msrp: pn && wn ? wn : pn && B.was.maybe.length > 1 ? '' : pn, sell: pn && (wn || B.was.maybe.length > 1) ? pn : ''};
  return o;
}
function tagClash(a, b) {
  if (!a || !b) return false;
  function alike(x, y) { return x.indexOf(y) >= 0 || y.indexOf(x) >= 0; }
  var hard = ['brand', 'name', 'color', 'size', 'gender'].some(function (k) {
    var x = tagSame(a.boxes[k].v), y = tagSame(b.boxes[k].v);
    if (!x || !y || k === 'name' && a.hers && String(a.boxes.name.v).split(/[^A-Za-z0-9]+/).some(function (p) { return p.length > 2 && y.indexOf(tagSame(p)) >= 0; })) return false;
    return k === 'size' || k === 'gender' ? x !== y : !alike(x, y);
  });
  if (hard) return true;
  if (['gauge', 'pattern'].some(function (k) { var x = tagSame((a.boxes[k] || {}).v), y = tagSame((b.boxes[k] || {}).v); return x && y && x !== y; }) || a.pat && b.pat && a.pat !== b.pat) return true;
  function bare9(v) { return String(v || '').replace(/\b1[4-8] ?x ?(1[5-9]|2[01])\b/i, ' ').trim(); }
  if (!a.hers && ['name', 'color'].some(function (k) {
    var x = bare9(a.boxes[k].v), y = bare9(b.boxes[k].v), n = function (s) { return s.split(/[^A-Za-z0-9\u00c0-\u017f]+/).filter(Boolean).length; };
    return x && y && tagSame(x) !== tagSame(y) && n(x) !== n(y) && !(k === 'color' && /^navy( blue)?$/i.test(x) && /^navy( blue)?$/i.test(y));
  })) return true;
  function says(o, k) { var q = o.boxes[k] || {}; return q.v ? [String(q.v)] : (q.maybe || []).map(String); }
  var ab = says(a, 'brand'), bb = says(b, 'brand'), an = says(a, 'name'), bn = says(b, 'name');
  if (a.boxes.brand.v && b.boxes.brand.v && a.boxes.name.v && b.boxes.name.v) return false;
  function telling(l) {
    var o = [], mk = ab.concat(bb).join(' ').split(/[^A-Za-z0-9]+/).map(tagSame);
    l.forEach(function (v) { v.split(/[^A-Za-z0-9\u00c0-\u017f]+/).forEach(function (w) { var t = tagSame(w); if (t.length > 2 && mk.indexOf(t) < 0 && o.indexOf(t) < 0 && !TAG_KEYS.some(function (q) { return q[2].test(w.toLowerCase()); })) o.push(t); }); });
    return o;
  }
  function near(l, m) { return l.some(function (x) { return m.some(function (y) { return alike(x, y) || x.length > 4 && y.length > 4 && tagApart(x, y, 2) <= 2; }); }); }
  var tn = telling(an), un = telling(bn), names = tn.length && un.length ? near(tn, un) ? 1 : -1 : 0;
  var makers = ab.length && bb.length ? near(ab.map(tagSame).filter(Boolean), bb.map(tagSame).filter(Boolean)) ? 1 : -1 : 0;
  return names < 0 || makers < 0;
}
function tagJoin(a, b, hub, far) {
  if (!a || !b) return a || b;
  if (!far) { if (same13(a, b)) b = asked13(b, a); else if (same13(b, a)) a = asked13(a, b); a = lone9(a, b); b = lone9(b, a); }
  var o = JSON.parse(JSON.stringify(a)), sale = a.boxes.was.v || b.boxes.was.v;
  function same13(x, y) {
    var p = x.boxes.price, q = y.boxes.price;
    return !p.v && /sale price/.test(p.why || '') && !!q.v && p.maybe.some(function (m) { return +m === +q.v; }) && !x.boxes.was.v && !y.boxes.was.v;
  }
  function asked13(x, y) { x = JSON.parse(JSON.stringify(x)); x.boxes.price = JSON.parse(JSON.stringify(y.boxes.price)); return x; }
  function lone9(x, y) {
    var p = x.boxes.price; if (p.v || !y.boxes.price.v || !/^Only the sale price/.test(p.why || '') || !p.maybe.length) return x;
    x = JSON.parse(JSON.stringify(x)); p = x.boxes.price; p.v = p.maybe[0]; p.maybe = []; p.why = ''; p.sure = 85; p.from = ['sale ' + p.from.join(' ')]; return x;
  }
  function pair9(x, y) {
    var hi = +x.v > +y.v ? x : y, lo = hi === x ? y : x, hf = (hi.from || []).join(' '), lf = (lo.from || []).join(' ');
    if (!(+hi.v > +lo.v && +lo.v * 4 >= +hi.v) || TAG_MSRP.test(lf) || !(TAG_MSRP.test(hf) || TAG_NOW.test(lf) && !TAG_NOW.test(hf))) return false;
    var h = JSON.parse(JSON.stringify(hi)), l = JSON.parse(JSON.stringify(lo)); o.boxes.price = l; o.boxes.was = h; return true;
  }
  Object.keys(b.boxes).forEach(function (k) {
    var x = o.boxes[k], y = b.boxes[k];
    if (far && k === 'section' && x.v && y.v && y.v !== x.v) x.also = (x.also || [x.v]).concat(y.v).filter(function (v, i, l) { return l.indexOf(v) === i; }).slice(0, 4);
    if (far && (k === 'was' || k === 'section' && x.v)) return;
    if (!far && k === 'color' && x.v && y.v && /^navy( blue)?$/i.test(x.v) && /^navy( blue)?$/i.test(y.v)) return;
    if (!far && k === 'price' && x.v && y.v && !sale && pair9(x, y)) return;
    if (!far && k === 'price' && !x.v && y.v && a.boxes.was.v && +y.v < +a.boxes.was.v && /^Only the old price/.test(x.why || '')) { o.boxes[k] = JSON.parse(JSON.stringify(y)); return; }
    if (far && !x.v) { var l9 = x.maybe.concat(y.v || [], y.maybe).filter(function (v, i, l) { return l.indexOf(v) === i; }).slice(0, 4); if (l9.length > x.maybe.length) { x.maybe = l9; x.sure = 50; x.why = 'Only the second picture says this, and ' + (far === 2 ? 'the two do not agree' : 'it shows another barcode') + '. Tap it if it is the same item.'; } return; }
    if (!x.v && !x.maybe.length && !x.why || !far && x.cut && y.v || !x.v && y.v && (x.maybe.indexOf(y.v) >= 0 || x.sure < 50 && k !== 'price' && k !== 'was')) { o.boxes[k] = JSON.parse(JSON.stringify(y)); return; }
    if (x.v && y.v && x.v !== y.v) {
      if (!far && k === 'price' && sale && (a.boxes.was.v ? y.v === a.boxes.was.v : x.v === b.boxes.was.v)) { if (!a.boxes.was.v) o.boxes[k] = JSON.parse(JSON.stringify(y)); return; }
      x.maybe = [x.v, y.v]; x.v = ''; x.sure = 50; x.why = 'The two pictures do not agree.';
    } else if (!x.v) x.maybe = x.maybe.concat(y.maybe, y.v || []).filter(function (v, i, l) { return l.indexOf(v) === i; }).slice(0, 4);
  });
  if (o.boxes.was.v && o.boxes.price.v && +o.boxes.was.v <= +o.boxes.price.v) { o.boxes.price.maybe = [o.boxes.price.v].concat(+o.boxes.was.v === +o.boxes.price.v ? [] : o.boxes.was.v); o.boxes.price.v = o.boxes.was.v = ''; }
  o.already = a.already || b.already; o.notes = a.notes.concat(b.notes);
  o.pct = a.pct || !far && b.pct || 0; o.deal = far ? a.deal || 0 : a.deal === 1 || b.deal === 1 ? 1 : a.deal || b.deal || 0;
  if (!far && o.deal && o.boxes.price.v && !o.boxes.was.v && !o.boxes.was.maybe.length) { var dp = o.boxes.price; dp.maybe = [dp.v]; dp.v = ''; dp.sure = 50; dp.why = o.deal === 1 ? 'It says a discount: is this before it or after it?' : 'It looks like it has a sale price too.'; }
  return tagCard(o, hub);
}
function tagPrep(px, W, H, mid, again) {
  var n = W * H, g = new Uint8ClampedArray(n), i, x, y;
  for (i = 0; i < n; i++) g[i] = (px[i * 4] * 77 + px[i * 4 + 1] * 151 + px[i * 4 + 2] * 28) >> 8;
  var bare = again ? tagPaper(g, W, H) : 0;
  var S = 16, w = Math.ceil(W / S), h = Math.ceil(H / S), b = new Float32Array(w * h), t = new Float32Array(w * h), k, dx, dy;
  for (y = 0; y < H; y++) for (x = 0; x < W; x++) { k = (y / S | 0) * w + (x / S | 0); if (g[y * W + x] > b[k]) b[k] = g[y * W + x]; }
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) { var s = 0, c = 0; for (dy = -2; dy <= 2; dy++) for (dx = -2; dx <= 2; dx++) if (y + dy >= 0 && y + dy < h && x + dx >= 0 && x + dx < w) { s += b[(y + dy) * w + x + dx]; c++; } t[y * w + x] = Math.max(8, s / c); }
  for (y = 0; y < H; y++) { var fy = Math.min(h - 1.001, Math.max(0, (y + .5) / S - .5)), y0 = fy | 0, ry = fy - y0, y1 = Math.min(h - 1, y0 + 1);
    for (x = 0; x < W; x++) { var fx = Math.min(w - 1.001, Math.max(0, (x + .5) / S - .5)), x0 = fx | 0, rx = fx - x0, x1 = Math.min(w - 1, x0 + 1);
      var p = (t[y0 * w + x0] * (1 - rx) + t[y0 * w + x1] * rx) * (1 - ry) + (t[y1 * w + x0] * (1 - rx) + t[y1 * w + x1] * rx) * ry; g[y * W + x] = g[y * W + x] / p * 255; } }
  var a = tagTilt(g, W, H, again ? null : mid), z = again && mid != null && Math.abs(a - mid) >= 5 ? mid : a, cs = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180), cz = Math.cos(z * Math.PI / 180), sz = Math.sin(z * Math.PI / 180), cx = W / 2, cy = H / 2;
  if (again && !bare && z === a) return 99;
  for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
    var v = 255;
    if (!a && !z) v = g[y * W + x];
    else { var u = cs * (x - cx) - sz * (y - cy) + cx, q = sn * (x - cx) + cz * (y - cy) + cy, ux = Math.floor(u), qy = Math.floor(q); if (ux >= 0 && qy >= 0 && ux < W - 1 && qy < H - 1) { var ru = u - ux, rq = q - qy, o = qy * W + ux; v = (g[o] * (1 - ru) + g[o + 1] * ru) * (1 - rq) + (g[o + W] * (1 - ru) + g[o + W + 1] * ru) * rq; } }
    i = (y * W + x) * 4; px[i] = px[i + 1] = px[i + 2] = v; px[i + 3] = 255;
  }
  return a;
}
function tagPatch(px, W, H) {
  var S = 8, w = Math.floor(W / S), h = Math.floor(H / S), on = new Uint8Array(w * h), seen = new Uint8Array(w * h), x, y, k, i, best = null;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) { var c = 0; for (k = 0; k < 16; k++) { i = ((y * S + (k >> 2) * 2) * W + x * S + (k & 3) * 2) * 4; var a = Math.max(px[i], px[i + 1], px[i + 2]), b = Math.min(px[i], px[i + 1], px[i + 2]); if (a > 130 && a - b > a * .55) c++; } on[y * w + x] = c > 7 ? 1 : 0; }
  for (k = 0; k < on.length; k++) {
    if (!on[k] || seen[k]) continue;
    var st = [k], cells = [], x0 = w, x1 = 0, y0 = h, y1 = 0; seen[k] = 1;
    while (st.length) { var o = st.pop(); cells.push(o); x = o % w; y = o / w | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      [x ? o - 1 : -1, x < w - 1 ? o + 1 : -1, y ? o - w : -1, y < h - 1 ? o + w : -1].forEach(function (q) { if (q >= 0 && on[q] && !seen[q]) { seen[q] = 1; st.push(q); } }); }
    if (!x0 || !y0 || x1 >= w - 1 || y1 >= h - 1) continue;
    if (cells.length < w * h * .008 || cells.length > w * h * .35 || cells.length < (x1 - x0 + 1) * (y1 - y0 + 1) * .4) continue;
    if (!best || cells.length > best.cells.length) best = {cells: cells, x0: x0, x1: x1, y0: y0, y1: y1};
  }
  if (!best) return null;
  var X = best.x0 * S, Y = best.y0 * S, Q = (best.x1 - best.x0 + 1) * S, R = (best.y1 - best.y0 + 1) * S, l = [], r = [], out = new Uint8ClampedArray(Q * R * 4), dark = 0, lite = 0, t;
  best.cells.forEach(function (o) { x = o % w - best.x0; y = (o / w | 0) - best.y0; if (l[y] == null || x < l[y]) l[y] = x; if (r[y] == null || x > r[y]) r[y] = x; });
  function each(f) { for (y = 0; y < R; y++) for (x = 0; x < Q; x++) { t = (y / S) | 0; i = ((Y + y) * W + X + x) * 4; f((y * Q + x) * 4, l[t] != null && x >= l[t] * S && x < (r[t] + 1) * S, Math.max(px[i], px[i + 1], px[i + 2]), Math.min(px[i], px[i + 1], px[i + 2])); } }
  each(function (o, inn, a, b) { if (inn) { if (a < 110) dark++; else if (b > 150) lite++; } });
  each(function (o, inn, a, b) { out[o] = out[o + 1] = out[o + 2] = !inn ? 255 : lite > dark ? 255 - b : a; out[o + 3] = 255; });
  return {x: X, y: Y, w: Q, h: R, px: out};
}
function tagBands(px, W, H, lines) {
  var on = new Uint8Array(W * H), st = new Int32Array(W * H), c = [], o = [], p = [], i, x, y;
  var good = lines.filter(function (l) { return l.x != null && (l.conf >= 70 && /[A-Za-z0-9]{3}/.test(l.text) || l.conf >= 85 && /[A-Za-z0-9]{2}/.test(l.text)); });
  var dark = good.filter(function (l) { var n = 0, s = 0; for (y = l.y; y < l.y + l.h; y += 2) for (x = l.x; x < l.x1; x += 2) { n++; s += px[(y * W + x) * 4] || 0; } return n && s / n < 118; }).length * 2 > good.length;
  for (i = 0; i < on.length; i++) if (dark ? px[i * 4] > 190 : px[i * 4] < 120) on[i] = 1;
  good.forEach(function (l) { for (y = Math.max(0, l.y - 3); y < Math.min(H, l.y + l.h + 3); y++) for (x = Math.max(0, l.x - 6); x < Math.min(W, l.x1 + 6); x++) on[y * W + x] = 0; });
  for (i = 0; i < on.length; i++) {
    if (!on[i]) continue;
    var n = 1, k = 0, x0 = W, x1 = 0, y0 = H, y1 = 0, q, d, e; st[0] = i; on[i] = 0;
    while (k < n) { q = st[k++]; x = q % W; y = (q - x) / W; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (d = -1; d < 2; d++) for (e = -1; e < 2; e++) if (x + e >= 0 && x + e < W && y + d >= 0 && y + d < H && on[q + d * W + e]) { on[q + d * W + e] = 0; st[n++] = q + d * W + e; } }
    var h = y1 - y0 + 1, w = x1 - x0 + 1;
    if (h >= 14 && h <= 130 && w >= h * .15 && w <= h * 5 && n >= w * h * .12) c.push({x: x0, x1: x1, y: y0, y1: y1, n: 1});
  }
  lines.forEach(function (l) { if (l.x != null && l.conf < 70 && l.h >= 14 && l.h <= 130 && /\$ ?\d|\d[.,:]\d\d(?!\d)/.test(l.text)) p.push({x: l.x, y: l.y, w: l.x1 - l.x, h: l.h}); });
  c.sort(function (a, b) { return a.x - b.x; }).forEach(function (s) {
    var h = s.y1 - s.y + 1, m = o.filter(function (r) { var g = r.y1 - r.y + 1; return s.x - r.x1 < Math.max(h, g) * .8 && Math.abs(s.y + s.y1 - r.y - r.y1) < Math.max(h, g) * .7 && h < g * 1.8 && h > g * .5; })[0];
    if (m) { m.x1 = Math.max(m.x1, s.x1); m.y = Math.min(m.y, s.y); m.y1 = Math.max(m.y1, s.y1); m.n++; } else o.push(s);
  });
  return o.filter(function (r) { return r.n > 1 && r.x1 - r.x > r.y1 - r.y; }).map(function (r) { return {x: r.x, y: r.y, w: r.x1 - r.x + 1, h: r.y1 - r.y + 1}; }).sort(function (a, b) { return b.h - a.h; }).slice(0, 3).concat(p).slice(0, 4);
}
function tagCents(px, W, H, l) {
  var X = Math.max(0, l.x - 4), Y = Math.max(0, Math.round(l.y - l.h * .2)), w = Math.min(W, Math.round(l.x1 + l.h * 1.7)) - X, h = Math.min(H, Math.round(l.y + l.h * 1.15)) - Y, n = 0, s = 0, x, y, i, c = [];
  if (!(w > 0 && h > 0)) return null;
  for (y = l.y; y < l.y + l.h; y += 2) for (x = l.x; x < l.x1; x += 2) { n++; s += px[(y * W + x) * 4] || 0; }
  var dark = n && s / n < 118, on = new Uint8Array(w * h), st = [];
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = px[((Y + y) * W + X + x) * 4]; if (dark ? i > 190 : i < 120) on[y * w + x] = 1; }
  for (i = 0; i < on.length; i++) {
    if (!on[i]) continue;
    var x0 = w, x1 = 0, y0 = h, y1 = 0, q, d, e; st.push(i); on[i] = 0;
    while (st.length) { q = st.pop(); x = q % w; y = (q - x) / w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (d = -1; d < 2; d++) for (e = -1; e < 2; e++) if (x + e >= 0 && x + e < w && y + d >= 0 && y + d < h && on[q + d * w + e]) { on[q + d * w + e] = 0; st.push(q + d * w + e); } }
    if (y1 - y0 + 1 >= l.h * .2 && x1 - x0 < l.h * 2.5) c.push({x: x0, x1: x1, y: y0, y1: y1, h: y1 - y0 + 1});
  }
  c.sort(function (a, b) { return a.x - b.x; });
  var top = c.reduce(function (m, o) { return o.h <= l.h * 1.1 ? Math.max(m, o.h) : m; }, 0), big = c.filter(function (o) { return o.h >= top * .7 && o.h <= l.h * 1.1; }), last = -1;
  big.forEach(function (o, k) { if (X + o.x < l.x1 - top * .1 || last >= 0 && o.x - big[last].x1 < top * .5) last = k; });
  if (last < 0) return null;
  var a = last, z = big[last]; while (a && big[a].x - big[a - 1].x1 < top * .5) a--;
  var B = big.slice(a, last + 1), y2 = Math.min.apply(null, B.map(function (o) { return o.y; })), y3 = Math.max.apply(null, B.map(function (o) { return o.y1; })), up = [], end = z.x1;
  c.forEach(function (o) { if (o.x > z.x1 - top * .1 && o.h >= top * .2 && o.h < top * .7 && o.y <= z.y + top * .3 && o.y1 <= z.y + top * .8 && o.x - end < top * .5) { up.push(o); end = o.x1; } });
  function box(l2) { var u = l2[0], v = Math.min.apply(null, l2.map(function (o) { return o.y; })); return {x: X + u.x, y: Y + v, w: l2[l2.length - 1].x1 - u.x + 1, h: Math.max.apply(null, l2.map(function (o) { return o.y1; })) - v + 1}; }
  if (up.length && end - up[0].x < top * .3) up = [];
  if (!up.length && X + z.x < l.x1 - top * .15) return null;
  return {big: {x: X + B[0].x, y: Y + y2, w: z.x1 - B[0].x + 1, h: y3 - y2 + 1}, up: up.length ? box(up) : null};
}
function tagBeside(px, W, H, l, all) {
  var X = Math.max(0, Math.round(l.x - l.h * 14)), Y = Math.max(0, Math.round(l.y - l.h * 1.3)), w = Math.min(W, Math.round(l.x1 + l.h * 14)) - X, h = Math.min(H, Math.round(l.y + l.h * 2.3)) - Y, n = 0, s = 0, x, y, i, hit = 0, on = new Uint8Array(Math.max(1, w * h)), st = [];
  if (!(w > 0 && h > 0 && l.h >= 8)) return false;
  for (y = l.y; y < l.y + l.h; y += 2) for (x = l.x; x < l.x1; x += 2) { n++; s += px[(y * W + x) * 4] || 0; }
  var dark = n && s / n < 118, mid = l.y + l.h / 2;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = px[((Y + y) * W + X + x) * 4]; if (dark ? i > 190 : i < 120) on[y * w + x] = 1; }
  for (i = 0; i < on.length; i++) {
    if (!on[i]) continue;
    var x0 = w, x1 = 0, y0 = h, y1 = 0, q, d, e, k = 0; st.push(i); on[i] = 0;
    while (st.length) { q = st.pop(); k++; x = q % w; y = (q - x) / w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (d = -1; d < 2; d++) for (e = -1; e < 2; e++) if (x + e >= 0 && x + e < w && y + d >= 0 && y + d < h && on[q + d * w + e]) { on[q + d * w + e] = 0; st.push(q + d * w + e); } }
    var a = X + x0, b = X + x1, t = Y + y0, u = Y + y1, g = u - t + 1;
    if (!x0 || !y0 || x1 === w - 1 || y1 === h - 1 || g < l.h * .55 || b - a < l.h * .25 || k < l.h * l.h * .08 || t > mid || u < mid || a < l.x + 2 && b > l.x1 - 2) continue;
    if (!all.some(function (o) { return o.x != null && (o === l || o.conf >= 60) && /[A-Za-z0-9]/.test(o.text) && (a + b) / 2 > o.x - 5 && (a + b) / 2 < o.x1 + 5 && (t + u) / 2 > o.y - 5 && (t + u) / 2 < o.y + o.h + 5; })) hit++;
  }
  return hit > 0;
}
function tagPaper(g, W, H) {
  var S = 8, w = Math.floor(W / S), h = Math.floor(H / S), b = new Uint8Array(w * h), n = new Float64Array(256), x, y, k, i, all = 0, sum = 0, lo = 0, ls = 0, best = 0, cut = 0, dark = 0, lite = 0;
  for (y = 0; y < h * S; y++) for (x = 0; x < w * S; x++) { k = (y / S | 0) * w + (x / S | 0); if (g[y * W + x] > b[k]) b[k] = g[y * W + x]; }
  for (k = 0; k < b.length; k++) { n[b[k]]++; all++; sum += b[k]; }
  for (i = 0; i < 255; i++) { lo += n[i]; ls += i * n[i]; if (!lo || lo === all) continue; var m = ls / lo, q = (sum - ls) / (all - lo), v = lo * (all - lo) * (q - m) * (q - m); if (v > best) { best = v; cut = i; dark = m; lite = q; } }
  if (!best || lite < dark * 1.25) return 0;
  cut = (dark + lite) / 2;
  var out = new Uint8Array(W * H), st = [], did = 0;
  function put(o) { if (!out[o] && g[o] < cut) { out[o] = 1; st.push(o); } }
  for (x = 0; x < W; x++) { put(x); put((H - 1) * W + x); }
  for (y = 0; y < H; y++) { put(y * W); put(y * W + W - 1); }
  while (st.length) { i = st.pop(); did++; x = i % W; if (x) put(i - 1); if (x < W - 1) put(i + 1); if (i >= W) put(i - W); if (i < (H - 1) * W) put(i + W); }
  if (did < W * H * .05 || did > W * H * .95) return 0;
  for (var t = 0; t < 2; t++) { var a = []; for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) { i = y * W + x; if (!out[i] && (out[i - 1] || out[i + 1] || out[i - W] || out[i + W])) a.push(i); } a.forEach(function (o) { out[o] = 1; }); }
  for (i = 0; i < out.length; i++) if (out[i]) g[i] = lite;
  return did / (W * H);
}
function tagTilt(g, W, H, mid) {
  var f = Math.max(1, W / 400), w = Math.floor(W / f), h = Math.floor(H / f), s = new Float32Array(w * h), x, y, ex = [], ey = [], ev = [], best = 0, at = 0;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    var X = x * f | 0, Y = y * f | 0, st = Math.max(1, f / 2 | 0), X2 = Math.min(W - 1, X + st), Y2 = Math.min(H - 1, Y + st); s[y * w + x] = (g[Y * W + X] + g[Y * W + X2] + g[Y2 * W + X] + g[Y2 * W + X2]) / 4; }
  for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) { var o = y * w + x, e = Math.abs(s[o + w - 1] + 2 * s[o + w] + s[o + w + 1] - s[o - w - 1] - 2 * s[o - w] - s[o - w + 1]); if (e >= 100) { ex.push(x - w / 2); ey.push(y - h / 2); ev.push(e); } }
  function score(d) { var c = Math.cos(d * Math.PI / 180), n = Math.sin(d * Math.PI / 180), R = Math.ceil(Math.sqrt(w * w + h * h)) + 2, r = new Float32Array(R), t = 0, i; for (i = 0; i < ev.length; i++) r[(c * ey[i] - n * ex[i] + R / 2) | 0] += ev[i]; for (i = 1; i < R; i++) t += (r[i] - r[i - 1]) * (r[i] - r[i - 1]); return t; }
  var lo = mid == null ? -20 : Math.round(mid) - 6, hi = mid == null ? 20 : Math.round(mid) + 6;
  for (var d = lo; d <= hi; d++) { var v = score(d); if (v > best) { best = v; at = d; } }
  return at;
}
function tagCut(d, w, h, l) {
  var a = w, b = 0, t = h, e = 0, v = [], i, x, y;
  function lum(x, y) { var o = (y * w + x) * 4; return d[o] * .3 + d[o + 1] * .59 + d[o + 2] * .11; }
  function mid(o, f) { o = o.slice().sort(function (m, n) { return m - n; }); return o[Math.min(o.length - 1, Math.floor(o.length * f))]; }
  (l || []).forEach(function (o) { if (o.x == null || !(o.conf >= 60) || !/[A-Za-z0-9]{3}/.test(o.text)) return; a = Math.min(a, o.x); b = Math.max(b, o.x1); t = Math.min(t, o.y); e = Math.max(e, o.y + o.h); });
  a = Math.max(0, Math.round(a)); b = Math.min(w - 1, Math.round(b)); t = Math.max(0, Math.round(t)); e = Math.min(h - 1, Math.round(e));
  if (b - a < w * .12 || e - t < 40) return 0;
  for (y = t; y < e; y += 7) for (x = a; x < b; x += 7) v.push(lum(x, y));
  var paper = mid(v, .7), hit = 0;
  [3, 6].forEach(function (up) {
    var row = [], run = 0, n = 0, dark = 0; y = h - 1 - up;
    for (x = a; x <= b; x++) row.push(lum(x, y));
    if (mid(row, .6) < paper - 45) return;
    var lim = mid(row, .6) - 70;
    row.concat(255).forEach(function (q) { if (q < lim) { run++; dark++; return; } if (run >= 2 && run <= w * .06) n++; run = 0; });
    if (n >= 3 && dark < row.length * .5) hit++;
  });
  return hit === 2 ? 1 : 0;
}
var T = {all: {}, up: 0, db: null, mem: 0, pics: {}, cv: {}, live: null, cand: null, gun: '', back: '', reading: '', tk: 0, tkAt: 0, tkMs: 0, rd: '', sending: '', took: 0, key: null, big: 0, f: {}, url: {}};
var TAG_NOT = /^(size|style|colou?r|price|msrp|item|sku|upc|made in.*|gender|qty)$/i;
var TAG_LONG = 1600, TAG_SLOW = 45000, TAG_LEASE = 75000, TAG_DAYMS = 24 * 3600000, TAG_IDLE = 180000;
var BOXKEY = {Brand: 'brand', Model: 'name', Name: 'name', Colour: 'color', Gender: 'gender', Type: 'stringType', Gauge: 'gauge', Class: 'racquetClass', Pattern: 'pattern', Gen: 'gen', 'Part No.': 'partNo', Size: 'size'};
function tagErr(e) { try { console.warn('tag', e && e.message || e); } catch (x) {} }
function dbOpen(then, once) {
  if (T.up && !once) return then();
  var over = 0, end = function (db) {
    if (over) { if (db) try { db.close(); } catch (e) {} return; }
    over = 1; T.up = 1; T.db = db || null; T.mem = db ? 0 : 1;
    if (db) { db.onversionchange = function () { db.close(); T.db = null; T.up = 0; }; db.onclose = function () { if (T.db === db) revive(function () {}); }; }
    T.lost = once && !db ? 1 : 0;
    then();
  };
  var q;
  try { q = window.indexedDB && indexedDB.open(NS + 'tags', 1); } catch (e) { tagErr(e); }
  if (!q) return end(null);
  q.onupgradeneeded = function () { var d = q.result; d.createObjectStore('tags', {keyPath: 'id'}); d.createObjectStore('pics', {keyPath: 'id'}); };
  q.onsuccess = function () { end(q.result); };
  q.onerror = q.onblocked = function () { tagErr(q.error); end(null); };
  setTimeout(function () { end(null); }, 6000);
}
function revive(then) {
  if (T.rev) return T.rev.push(then);
  T.rev = [then];
  try { if (T.db) T.db.close(); } catch (e) {}
  T.db = null;
  dbOpen(function () { var l = T.rev; T.rev = null; l.forEach(function (f) { f(); }); }, 1);
}
function dead(e, again, go, no) { tagErr(e); if (again || /quota/i.test((e && e.name || '') + (e && e.message || ''))) return no(); revive(function () { if (T.db) go(); else no(); }); }
function sig(r) { var c = r.card || {}; return JSON.stringify([c.sec, c.cat, c.parts, c.size, c.code, c.msrp, c.sell, c.kind, c.perbox, c.onbox, r.hand, offs9(c)]); }
function offs9(c) { return Object.keys(c.no || {}).filter(function (k) { return c.no[k]; }).sort(); }
function bare(r) { return JSON.parse(JSON.stringify(r, function (k, v) { return k.charAt(0) === '_' ? undefined : v; })); }
function kept9(r, l) { l.forEach(function (p) { r.pics.forEach(function (q) { if (r.id + '/' + q.n === p.id) delete q.w9; }); }); }
var JOINS = /^(read|ready|look|have|out)$/;
function take9(r, l) { l.forEach(function (p) { if (r.pics.some(function (q) { return q.n === p.n; })) return; var c = JSON.parse(JSON.stringify(p)); delete c.w9; r.pics.push(c); }); r.pics.sort(function (a, b) { return a.n - b.n; }); }
function join9(x, line, have, no, then) {
  var off = (line.rm || []).concat(no), got = [], left = [], i = 0;
  var miss = have.filter(function (p) { var id = line.id + '/' + p.n; return !T.pics[id] && off.indexOf(id) < 0 && !line.pics.some(function (q) { return q.n === p.n && q.t === p.t; }); });
  (function next() {
    if (i >= miss.length) { take9(line, got); return then(left, got); }
    var p = miss[i++];
    if (!JOINS.test(line.st) || line.pics.some(function (q) { return q.n === p.n; })) { left.push(p); return next(); }
    var g = x.objectStore('pics').get(line.id + '/' + p.n);
    g.onsuccess = function () { if (g.result) got.push(p); next(); };
  })();
}
function renum9(r, o, l) {
  l.forEach(function (p) {
    var mine = r.pics.filter(function (q) { return r.id + '/' + q.n === p.id; })[0];
    if (!mine || !(o.pics || []).some(function (q) { return q.n === mine.n && q.t !== mine.t; })) return;
    var n = 1 + Math.max.apply(null, o.pics.concat(r.pics).map(function (q) { return q.n; })), id = r.id + '/' + n;
    delete T.pics[p.id]; if (T.cv[p.id]) { T.cv[id] = T.cv[p.id]; delete T.cv[p.id]; } if (T.url[p.id]) { URL.revokeObjectURL(T.url[p.id]); delete T.url[p.id]; }
    mine.n = n; p.id = id; T.pics[id] = p;
  });
  r.pics.sort(function (a, b) { return a.n - b.n; });
}
function slip9(h, d) {
  var off = (d.rm || []).concat(h.rm || []);
  if (!h.pics.some(function (p) { var id = h.id + '/' + p.n; return !T.pics[id] && off.indexOf(id) < 0 && !d.pics.some(function (q) { return q.n === p.n && q.t === p.t; }); })) return;
  var o, left = [], got = [], on = function (r) { take9(r, got); r.up = Math.max(r.up, o.up); };
  try {
    var x = T.db.transaction(['tags', 'pics'], 'readwrite'), q = x.objectStore('tags').get(h.id);
    q.onsuccess = function () { o = q.result; if (o) join9(x, o, h.pics, h.rm || [], function (l, g) { left = l; got = g; if (g.length) { o.up = Math.max(Date.now(), o.up + 1); x.objectStore('tags').put(o); } }); };
    x.oncomplete = function () {
      var r = T.all[h.id]; if (!r) return;
      if (got.length) { on(r); r._dev = o.up; ls('tagw', r.id + 'j' + o.up); if (S.screen === 'tag' && !typing()) draw(); }
      if (left.length) told9(o, left.length);
    };
    x.onabort = function () { var r = T.all[h.id]; tagErr(x.error); if (r && got.length) { on(r); r._un = 1; } if (r && left.length) told9(o, left.length); };
  } catch (e) { tagErr(e); }
}
function put(r, pic, then, again) {
  if (r._at === undefined) { r._at = r._dev || r.up || 0; r._bs = r._w; }
  r._w = sig(r);
  r.up = Math.max(Date.now(), (r.up || 0) + 1);
  T.all[r.id] = r;
  counts();
  if (pic) T.pics[pic.id] = pic;
  if (T.rev) { T.rev.push(function () { put(r, pic, then, 1); }); return; }
  if (!T.db) { if (T.lost) r._un = 1; if (then) then(T.lost ? 'This device could not keep it.' : ''); return; }
  var l = r.pics.map(function (p) { return T.pics[r.id + '/' + p.n]; }).filter(Boolean), over = 0, gave = 0, joined = null, stray = [], missed = 0, end = function (e) {
    if (over) return;
    over = 1;
    if (gave) { if (joined) { if (e) joined._un = 1; else ls('tagw', r.id + 'j' + joined.up); } return yielded(r, l, then, stray); }
    if (e) { tagErr(e); r._un = 1; } else { delete r._un; r._dev = r._at = w.up; r._bs = sig(w); if (r._st !== r.st || r._tw !== r._w || r._tp !== w.pics.length) { r._st = r.st; r._tw = r._w; r._tp = w.pics.length; ls('tagw', r.id + r.st + r.up); }    l.forEach(function (p) { delete T.pics[p.id]; }); kept9(r, l); }
    if (e && l.length) return put2();
    if (missed && !e) { S.msg = {cls: 'warn', text: 'Saved: ' + (r.name || 'that tag') + '. A picture of it taken in another window was not added.'}; signal('wrong'); if (!typing()) draw(); msgShow(); }
    if (then) then(e ? 'This device could not keep it.' : '');
  };
  function put2() {
    var said = function () { if (then) then('This device could not keep it.'); };
    try { var y = T.db.transaction(['tags'], 'readwrite'), up = r.up, bs9 = sig(r), on9 = 0, q2 = y.objectStore('tags').get(r.id); y.oncomplete = function () { if (on9) { r._dev = r._at = up; r._bs = bs9; } said(); }; y.onabort = said;
      q2.onsuccess = function () { if (q2.result && q2.result.up !== r._at) return;    on9 = 1; y.objectStore('tags').put(bare(r)); }; } catch (e) { tagErr(e); said(); }
  }
  try {
    var x = T.db.transaction(['tags', 'pics'], 'readwrite');
    x.oncomplete = function () { end(); };
    x.onerror = x.onabort = function () { if (over || x._no) return; x._no = 1; if (gave) return end(x.error || 'stopped');    dead(x.error || 'stopped', again, function () { over = 1; put(r, pic, then, 1); }, function () { end(x.error || 'stopped'); }); };
    var q = x.objectStore('tags').get(r.id), no = r.rm || [], w = bare(r); kept9(w, l);
    q.onsuccess = function () {
      var o = q.result;
      var give = function (then9) { gave = 1; join9(x, o, r.pics, no, function (left, got) { stray = left; if (got.length) { o.up = Math.max(Date.now(), o.up + 1); x.objectStore('tags').put(bare(o)); o._dev = o.up; joined = o; } then9(); }); };
      if (o && (o.st === 'saved' && w.st !== 'saved' || o.sat && o.sat !== w.sat && (w.olds || []).indexOf(o.sat) < 0)) return give(function () { other(r, o); });
      if (o && !r._rd && o.up > w.up) return give(function () { other(r, o); });
      var write = function () {
        x.objectStore('tags').put(w);
        l.forEach(function (p) { x.objectStore('pics').put(p); });
        no.forEach(function (k) { x.objectStore('pics')['delete'](k); });
        if (w.st === 'saved') for (var k9 = 0; k9 < 12; k9++) x.objectStore('pics')['delete'](r.id + '/' + k9);
      };
      if (r._rd) { delete r._rd; if (o && o.up !== r._dev && ((o.pics || []).filter(function (p) { return no.indexOf(r.id + '/' + p.n) < 0; }).length > w.pics.length || o.st !== 'read' && !(/^(ready|look|have)$/.test(o.st) && Object.keys(w.hand || {}).length > Object.keys(o.hand || {}).length))) return give(function () { if (T.all[r.id] === r) { o._w = o._tw = sig(o); o._st = o.st; T.all[r.id] = o; if (S.card && S.card.tag === r.id) S.card = o.card; counts(); refresh(o); } }); }
      if (!o) return write();
      renum9(r, o, l); if (o.up !== r._at && JOINS.test(o.st) && (JOINS.test(w.st) || w.st === 'send')) theirs9(o, r);
      w = bare(r); kept9(w, l);
      join9(x, w, o.pics || [], no, function (left, got) {
        if (got.length) { take9(r, got); if (S.screen === 'tag' && !typing()) draw(); }
        if (left.length && w.st === 'send' && JOINS.test(o.st)) missed = 1;
        write();
      });
    };
  } catch (e) { dead(e, again, function () { over = 1; put(r, pic, then, 1); }, function () { end(e); }); }
}
function theirs9(o, r) {
  r.hand = r.hand || {}; var was = sig(r), b = null;
  try { b = JSON.parse(r._bs || ''); } catch (e) { b = null; }
  if (r.st === 'send' && !b) return;
  var sec9 = r.card.sec, lost9 = b && base9(b, o, r) || [], here9 = r.card.sec !== sec9;
  hersOver(o, r);
  if (sig(r) === was && !lost9.length) return;
  if (r.st === 'send') { if (lost9.length || JSON.stringify(argsOf(r.card)) !== JSON.stringify(r.args)) back9(o, r, lost9); return; }
  Object.keys(r.hand).forEach(function (k) { if (r.marks && r.marks[k] && o.hand[k] === 1 && !(o.marks || {})[k]) delete r.marks[k]; });
  r._w = sig(r);
  if (!here9 && !lost9.length) return refresh(r);
  S.msg = {cls: 'warn', text: (r.name || 'That tag') + (here9 ? ' was put under ' + r.card.sec + ' in another window.' : ' was changed in another window too.') + notkept9(lost9)};
  signal('wrong'); if (S.screen === 'tag' && (here9 || !typing())) draw(); msgShow();
}
function notkept9(l) {
  var two = l.filter(function (x) { return x.charAt(0) === '='; }), his = l.filter(function (x) { return x.charAt(0) === '~'; }), no = l.filter(function (x) { return !/^[=~]/.test(x); });
  return (no.length ? ' Not kept, there is no place for it here: ' + no.join(', ') + '.' : '') + (two.length ? ' Not kept, it was answered in this window too: ' + two.map(function (x) { return x.slice(1); }).join(', ') + '.' : '') + (his.length ? ' Not kept, it was answered in the other window too: ' + his.map(function (x) { return x.slice(1); }).join(', ') + '.' : '');
}
function base9(b, o, r) {
  var a = o.card, c = r.card, S9 = JSON.stringify;
  function take(old, his, mine, set, k) { if (S9(mine || '') !== S9(old || '') || S9(his || '') === S9(old || '')) return; set(his); if ((o.hand || {})[k] === undefined) delete r.hand[k]; else r.hand[k] = o.hand[k]; }
  if (a.sec !== c.sec) return secs9(b, o, r);
  Object.keys(Object.assign({}, a.parts, c.parts)).forEach(function (k) { take((b[2] || {})[k], (a.parts || {})[k], (c.parts || {})[k], function (v) { (c.parts = c.parts || {})[k] = v || ''; }, k); });
  [['cat', 1, 'cat'], ['size', 3, 'Size'], ['code', 4, 'code'], ['msrp', 5, 'msrp'], ['sell', 6, 'sell'], ['kind', 7, 'kind'], ['perbox', 8, 'perbox'], ['onbox', 9, 'onbox']].forEach(function (f) { take(b[f[1]], a[f[0]], c[f[0]], function (v) { c[f[0]] = v === undefined ? '' : v; if (f[0] === 'kind') { c.kindSet = a.kindSet; c.kindSec = a.kindSec; } }, f[2]); });
  var n0 = b[11] || [], na = offs9(a), nc = offs9(c);
  na.concat(n0).forEach(function (k) { var was = n0.indexOf(k) >= 0, his = na.indexOf(k) >= 0; if (his === was || (nc.indexOf(k) >= 0) !== was) return; c.no = c.no || {}; if (his) { c.no[k] = 1; var h9 = k === 'Width' ? 'Model' : k; if ((o.hand || {})[h9] !== undefined) r.hand[h9] = o.hand[h9]; } else delete c.no[k]; });
  full9(c);
}
function full9(c) { offs9(c).forEach(function (k) { if (k === 'Size' ? c.size : k === 'Width' ? /\bWide$/i.test((c.parts || {}).Model || '') : (c.parts || {})[k]) delete c.no[k]; }); }
function secs9(b, o, r) {
  var c = r.card, a = o.card, S9 = JSON.stringify, cp = function (x) { return x === undefined ? undefined : JSON.parse(S9(x)); }, mine = c.sec !== b[0], lost = [];
  var y = cp(mine ? a : c), yh = cp((mine ? o : r).hand || {}), was = cp(c), h9 = cp(r.hand || {}), k9;
  if (mine && a.sec !== b[0]) lost.push('the section ' + a.sec);
  if (!mine) {
    for (k9 in c) if (k9 !== 'tag') delete c[k9];
    for (k9 in a) if (k9 !== 'tag') c[k9] = cp(a[k9]);
    r.hand = cp(o.hand || {});
    r.marks = cp(o.marks || {});
  }
  var sec = c.sec, club = sec === 'Club Supplies', keys = SHAPE[sec] || ['Name'], h = r.hand;
  c.parts = c.parts || {};
  function differs(v, i) { return S9(v || '') !== S9(b[i] || ''); }
  function on(k) { if (yh[k] === undefined) delete h[k]; else h[k] = yh[k]; if (r.marks) delete r.marks[k]; }
  function two(say, his, my, old, k) { if (his && his !== my && his !== (old || '') && (my || '') !== (old || '') && (!k || (o.hand || {})[k] === 1 && h9[k] === 1)) lost.push('=' + say + his); }
  Object.keys(a.parts || {}).forEach(function (k) { if (keys.indexOf(k) >= 0) two(k + ' ', a.parts[k], (was.parts || {})[k], (b[2] || {})[k], k); });
  [['Size ', 'size', 3, 'Size'], ['the price ', 'msrp', 5, 'msrp'], ['the sale price ', 'sell', 6, 'sell'], ['the barcode ', 'code', 4, ''], ['the box size ', 'perbox', 8, '']].forEach(function (f) { var k = f[1]; if (k === 'perbox' ? club || boxedSec(sec) : was[k] || k === 'code' || (k === 'size' ? SIZED[sec] : !club)) two(f[0], a[f[1]], was[f[1]], b[f[2]], f[3]); });
  Object.keys(y.parts || {}).forEach(function (k) {
    var v = y.parts[k] || '', old = (b[2] || {})[k] || ''; if (v === old || v && !yh[k]) return;
    if (keys.indexOf(k) < 0) { if (v) lost.push(k + ' ' + v); return; }
    if (mine && h[k] === 1 && ((was.parts || {})[k] || '') !== old) return;
    c.parts[k] = v; on(k);
  });
  if (differs(y.size, 3) && (!y.size || yh.Size) && !(mine && h.Size === 1 && differs(was.size, 3))) { if (SIZED[sec]) { c.size = y.size || ''; on('Size'); } else if (y.size) lost.push('Size ' + y.size); }
  [['msrp', 5, 'the price '], ['sell', 6, 'the sale price ']].forEach(function (f) {
    var k = f[0]; if (!differs(y[k], f[1]) || y[k] && !yh[k] || mine && h[k] === 1 && differs(was[k], f[1])) return;
    if (!club) { c[k] = y[k] || ''; on(k); } else if (y[k]) lost.push(f[2] + y[k]);
  });
  if (differs(y.code, 4) && !(mine && differs(was.code, 4))) { c.code = y.code || ''; on('code'); }
  if (differs(y.perbox, 8)) { if (club || boxedSec(sec)) { if (!(mine && differs(was.perbox, 8))) c.perbox = y.perbox || ''; } else if (y.perbox) lost.push('the box size ' + y.perbox); }
  if (differs(y.onbox, 9) && !(mine && differs(was.onbox, 9)) && (club || boxedSec(sec))) c.onbox = y.onbox || '';
  if (differs(y.kind, 7) && y.kind) {
    if (c.kindSet && c.kindSec === sec) { if (y.kind !== c.kind) lost.push((mine ? '=' : '~') + 'the kind ' + y.kind); } else if (KIND_SECS.indexOf(sec) >= 0 && (kindsNow()[sec] || []).indexOf(y.kind) >= 0) { c.kind = y.kind; c.kindSet = 1; c.kindSec = sec; on('kind'); } else lost.push('the kind ' + y.kind);
  }
  if (differs(y.cat, 1) && y.cat && !(club && c.cat)) { if (club) { c.cat = y.cat; on('cat'); } else lost.push(y.cat); }
  offs9(y).forEach(function (k) { if ((b[11] || []).indexOf(k) < 0 && (NOTAG[sec] || []).indexOf(k) >= 0) { c.no = c.no || {}; c.no[k] = 1; on(k === 'Width' ? 'Model' : k); } });
  full9(c); r.name = npShown(c) || r.name;
  return lost;
}
function back9(o, r, lost) {
  r.st = /^(ready|look|have|read)$/.test(o.st) ? o.st : 'look'; delete r.args; if (o.sat) r.sat = o.sat; else delete r.sat;
  r.dup = o.dup || null; r.marks = {}; Object.keys(o.marks || {}).forEach(function (k) { if (r.hand[k] !== 1) r.marks[k] = o.marks[k]; });
  r._w = sig(r); if (T.last === r.id) T.last = '';
  S.msg = {cls: 'warn', text: (r.name || 'That tag') + ' was changed in another window. It is not saved yet. Look at it and press Save again.' + notkept9(lost || [])};
  signal('wrong'); if (S.screen === 'tag' && !typing()) draw(); msgShow();
}
function yielded(r, l, then, left) {
  var lost = l.filter(function (p) { return T.pics[p.id]; });
  lost.forEach(function (p) { delete T.pics[p.id]; delete T.cv[p.id]; });
  if (lost.length + left.length) told9(T.all[r.id] || r, lost.length + left.length);
  if (then) then('', true);
}
function told9(o, n) {
  var nm = o.name || 'That tag', saved = o.st === 'send' || o.st === 'saved', out9 = o.st === 'out';
  var head = S.msg && !S.msg.text.indexOf(nm + ' was ') ? S.msg.text : nm + (saved ? ' was saved in another window already.' : out9 ? ' was thrown out in another window.' : ' was changed in another window.');
  S.msg = {cls: 'warn', text: head + (n === 1 ? ' Your picture of it was not added' : ' Your ' + n + ' pictures of it were not added') + (saved || out9 ? '.' : ': take ' + (n === 1 ? 'it' : 'them') + ' again.')};
  signal('wrong'); if (!typing()) draw(); msgShow();
}
function wrongOff(r) {
  var c = r.card, hand = r.hand || {}, mine = function (k) { return hand[k] === 1 || r.only && hand[k] === 2; };
  if (!c) return;
  if (!mine('sec')) { c.sec = ''; delete c.cat; }
  if (!mine('kind')) { c.kind = c.kindSet = c.kindSec = ''; }
  Object.keys(c.parts || {}).forEach(function (k) { if (!mine(k)) c.parts[k] = ''; });
  if (!mine('Size')) c.size = '';
  if (!mine('msrp')) c.msrp = '';
  if (!mine('sell')) c.sell = '';
  c.text = ''; r.marks = {}; r.name = ''; r.old9 = '';
}
function drop9(r, n) { wrongOff(r); r.gone9 = 1; r.rm = (r.rm || []).concat(r.pics.splice(0, n).map(function (p) { delete T.pics[r.id + '/' + p.n]; return r.id + '/' + p.n; })); if (r.pics[0] && r.pics[0].th) { r.th = r.pics[0].th; delete r.pics[0].th; } }
function rmPics(r) { var k9 = r.pics.map(function (p) { return r.id + '/' + p.n; }); r.rm = (r.rm || []).concat(k9); k9.forEach(function (k) { delete T.pics[k]; }); r.pics = []; }
function backGone() {
  var b = T.back && T.all[T.back]; if (!b || waits(b) && b.st !== 'send') return false;
  T.back = ''; T.redo = 0;
  if (S.screen === 'tag' && !S.card) S.msg = {cls: b.st === 'out' ? 'warn' : 'ok', text: (b.name || 'That tag') + (b.st === 'out' ? ' was thrown out' : ' was saved') + ' in another window.'};
  return true;
}
function other(r, o) {
  if (T.all[r.id] !== r) return;
  T.all[r.id] = o; counts(); backGone();
  var mine9 = S.card && S.card.tag === r.id, gone9 = o.st === 'send' || o.st === 'saved', went = r.st === 'send' && JSON.stringify(r.args) !== JSON.stringify(o.args), nm = o.name || 'That tag';
  o._w = o._tw = sig(o); o._st = o.st;
  if (!gone9) {
    if (mine9) S.card = waits(o) ? o.card : null;
    if (S.screen === 'tag' && (mine9 || r.st === 'send' || !S.card && Object.keys(r.hand || {}).length && sig(r) !== o._w)) { S.msg = {cls: 'warn', text: nm + ' was changed in another window. This is how it stands now.'}; if (r.st === 'send') signal('wrong'); return draw(); }
    return paint();
  }
  if (mine9) S.card = null;
  if (S.screen === 'tag' && (mine9 || !S.card)) {
    S.msg = went ? {cls: 'warn', text: nm + ' was saved in another window already. What you changed here was not saved. Open it below to change it.'} : {cls: 'ok', text: nm + ' was saved in another window.'};
    if (went) signal('wrong');
    if (mine9 || !typing()) return draw();
  }
  paint();
}
function gone(r) {
  delete T.all[r.id]; counts();
  if (T.db) try { var x = T.db.transaction(['tags', 'pics'], 'readwrite'); x.objectStore('tags')['delete'](r.id); r.pics.forEach(function (p) { x.objectStore('pics')['delete'](r.id + '/' + p.n); }); } catch (e) { tagErr(e); }
}
function picOf(id, then, again) {
  if (T.pics[id]) return then(T.pics[id]);
  if (!T.db) return then(null);
  try { var q = T.db.transaction(['pics'], 'readonly').objectStore('pics').get(id); q.onsuccess = function () { then(q.result || null); }; q.onerror = function () { then(null); }; } catch (e) { dead(e, again, function () { picOf(id, then, 1); }, function () { then(null); }); }
}
function pull(then, again, go) {
  if (!T.db) return then && then();
  var q;
  try { q = T.db.transaction(['tags'], 'readonly').objectStore('tags').getAll(); } catch (e) { return dead(e, again, function () { pull(then, 1, go); }, function () { if (then) then(); }); }
  q.onsuccess = function () {
    var now = Date.now(), had = T.all, open = S.card && S.card.tag, newer = 0, slips = [];
    T.all = {};
    q.result.forEach(function (r) {
      var h = had[r.id];
      r._w = sig(r);
      if (h && r.id === open && r.id !== T.reading && h.up < r.up && h._w === sig(h) && (go || !typing() || (T.skip = r.id, 0))) { T.skip = ''; T.all[r.id] = r; S.card = waits(r) && r.st !== 'send' ? r.card : null; newer = 1; slips.push([h, r]); return; }
      if (h && (h.up >= r.up && !(r.st === 'saved' && waits(h) && h.st !== 'send') || r.id === open || r.id === T.reading)) { T.all[r.id] = h; return; }
      if (!h) r.wait = 0;
      T.all[r.id] = r; if (h) slips.push([h, r]);
    });
    var lost9 = [];
    Object.keys(had).forEach(function (id) {
      var o = had[id]; if (T.all[id]) return;
      if (id === open || o._new || o._un) T.all[id] = o;
      else if (waits(o) && !husk(o) && Math.abs(now - o.up) < TAG_DAYMS) { T.all[id] = o; lost9.push(o); }
    });
    list().forEach(function (r) { if ((r.st === 'saved' || r.st === 'out') && now - r.end > TAG_DAYMS) gone(r); });
    Object.keys(T.all).forEach(function (k) { var r = T.all[k]; if (husk(r) && now - r.at > TAG_DAYMS && r.id !== open) gone(r); });
    counts(); if (backGone()) newer = 1;
    slips.forEach(function (s) { slip9(s[0], s[1]); });
    if (lost9.length) { lost9.forEach(function (r) { put(r); }); if (S.screen === 'tag' && !S.card) { S.msg = {cls: 'warn', text: 'This device emptied its memory. ' + (lost9.length === 1 ? 'The tag that waited is' : 'The ' + lost9.length + ' tags that waited are') + ' still here, but without pictures. Save them soon.'}; if (!typing()) draw(); } }
    if (newer && S.screen === 'tag') draw();
    if (then) then();
  };
  q.onerror = function () { if (then) then(); };
}
function claim(r, then) {
  var now = Date.now(), take = function (o) { o.lease = now + TAG_LEASE; o.tries = (o.tries || 0) + 1; o.up = now; };
  if (!T.db) { take(r); return then(true); }
  var ok = false, x, s, q;
  try {
    x = T.db.transaction(['tags'], 'readwrite'); s = x.objectStore('tags'); q = s.get(r.id);
    q.onsuccess = function () {
      var o = q.result;
      if (o && (ahead(o.lease, now) || o.st !== 'send' && o.up >= r.up)) return;
      if (!o || o.st !== 'send') o = bare(r);
      take(o); s.put(o); ok = true;
      r.lease = o.lease; r.tries = o.tries; r.up = o.up;
    };
    x.oncomplete = function () { then(ok); };
    x.onerror = x.onabort = function () { if (ok) take(r); then(ok); };
  } catch (e) { tagErr(e); take(r); then(true); }
}
function ahead(t, now) { return t > now && t < now + 2 * TAG_LEASE; }
function husk(r) {
  var c = r.card || {}, p = c.parts || {}, k = r.hand || {};
  if (r.st !== 'ready' || r.pics.length || r.th || r.paste || r.gun || (r.may9 || []).length || c.code || c.size) return false;
  if (Object.keys(k).some(function (x) { return x !== 'sec' && k[x] === 1; })) return false;
  return !!r.only || !c.msrp && !c.sell && !Object.keys(p).some(function (x) { return p[x]; });
}
function list() { return Object.keys(T.all).map(function (k) { return T.all[k]; }).filter(function (r) { return !husk(r); }).sort(function (a, b) { return b.at - a.at || (a.id < b.id ? 1 : -1); }); }
function waits(r) { return ['read', 'ready', 'look', 'have', 'send'].indexOf(r.st) >= 0; }
function counts() { var n = list().filter(waits).length; if (!T.db && n < +(ls('tagn') || 0) && window.indexedDB) return; if (+(ls('tagn') || 0) !== n) { ls('tagn', n || ''); if (S.screen === 'more') setTimeout(function () { if (S.screen === 'more') draw(); }, 0); } }
function buf(blob, then) {
  if (blob.arrayBuffer) return blob.arrayBuffer().then(then, function () { then(null); });
  var f = new FileReader(); f.onload = function () { then(f.result); }; f.onerror = function () { then(null); }; f.readAsArrayBuffer(blob);
}
function script(name, has, then) {
  if (has()) return then(true);
  tagFile(name, function (b) {
    if (!b) return then(false);
    var s = document.createElement('script');
    s.src = URL.createObjectURL(b); s.onload = function () { then(!!has()); }; s.onerror = function () { then(false); };
    document.head.appendChild(s);
  });
}
function coreName() {
  var ok = function (l) { try { return WebAssembly.validate(new Uint8Array(l)); } catch (e) { return false; } };
  if (ok([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 15, 1, 13, 0, 65, 1, 253, 15, 65, 2, 253, 15, 253, 128, 2, 11])) return 'tesseract-core-relaxedsimd-lstm.wasm.js';
  if (ok([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])) return 'tesseract-core-simd-lstm.wasm.js';
  return 'tesseract-core-lstm.wasm.js';
}
function rdSay(st) { T.rd = st; paint(); if (!S.card) liveSay(); }
function reader(then) {
  T.useAt = Date.now();
  if (T.ocr) return then(T.ocr);
  if (T.ocrw) return T.ocrw.push(then);
  T.ocrw = [then];
  var end = function (w) { var l = T.ocrw || []; T.ocr = w; T.ocrw = null; T.useAt = Date.now(); if (!w) T.rdAt = Date.now(); rdSay(w ? 'on' : 'bad'); l.forEach(function (f) { f(w); }); };
  if (!window.WebAssembly || !window.Worker) { T.none = 1; return end(null); }
  rdSay('down');
  var got = {}, left = 4, one = function (k, name) { tagFile(name, function (b) { got[k] = b; if (--left === 0) go2(); }); };
  one('lib', 'tesseract.min.js'); one('work', 'worker.min.js'); one('core', coreName()); one('eng', 'eng.traineddata.gz');
  function go2() {
    if (!got.lib || !got.work || !got.core || !got.eng) return end(null);
    rdSay('start');
    script('tesseract.min.js', function () { return window.Tesseract; }, function (ok) {
      if (!ok) return end(null);
      var over = 0, fin = function (w) { if (over) { if (w) w.terminate(); return; } over = 1; end(w); };
      setTimeout(function () { fin(null); }, 60000);
      var dir = String(new URL(TAGDIR, location.href)), u = function (b) { return URL.createObjectURL(b); };
      wake({workerPath: u(got.work), corePath: u(got.core) + '#.js', langPath: u(got.eng) + '#'}, function () {
        wake({workerPath: dir + 'worker.min.js', corePath: dir + coreName(), langPath: dir.replace(/\/$/, '')}, function () { fin(null); });
      });
      function wake(o, no) {
        o.workerBlobURL = false; o.cacheMethod = 'none'; o.gzip = true; o.errorHandler = tagErr;
        var said = 0, bad = function (x) { if (said) return; said = 1; tagErr(x); no(); };
        try { Tesseract.createWorker('eng', 1, o).then(function (w) { return w.setParameters({tessedit_pageseg_mode: '11', preserve_interword_spaces: '1'}).then(function () { said = 1; fin(w); }); })['catch'](bad); } catch (x) { bad(x); }
      }
    });
  }
}
function readerOff() { var w = T.ocr; T.ocr = null; T.rd = ''; if (w) try { w.terminate(); } catch (e) {} }
function zxing(then) {
  if (T.zx) return then(true);
  if (T.zxw) return T.zxw.push(then);
  T.zxw = [then];
  var end = function (ok) { var l = T.zxw; T.zx = ok ? 1 : 0; T.zxw = null; l.forEach(function (f) { f(ok); }); };
  if (!window.WebAssembly) return end(false);
  script('zxing.js', function () { return window.ZXingWASM; }, function (ok) {
    if (!ok) return end(false);
    tagFile('zxing_reader.wasm', function (b) {
      if (!b) return end(false);
      buf(b, function (a) {
        if (!a) return end(false);
        try { ZXingWASM.prepareZXingModule({overrides: {wasmBinary: a}, fireImmediately: true}).then(function () { end(true); }, function (e) { tagErr(e); end(false); }); } catch (e) { tagErr(e); end(false); }
      });
    });
  });
}
var ZXCODES = ['EAN13', 'EAN8', 'UPCA', 'UPCE'];
function zxRead(cv, hard, then) {
  zxing(function (ok) {
    if (!ok) return then([]);
    var d;
    try { d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height); } catch (e) { tagErr(e); return then([]); }
    ZXingWASM.readBarcodes(d, {formats: hard === 2 ? ZXCODES.concat(['Code128', 'ITF']) : ZXCODES, tryHarder: !!hard, tryRotate: !!hard, tryInvert: false, maxNumberOfSymbols: hard ? 4 : 2}).then(function (l) {
      l = l.filter(function (x) { return x.isValid !== false && x.text; });
      l = l.filter(function (x) { return !l.some(function (y) { return y !== x && y.lineCount >= 2 * x.lineCount && onTop(x, y); }); });
      var ln = lean(l[0]); then(l.map(function (x) { return x.text; }), ln && ln[0], ln && ln[1]);
    }, function (e) { tagErr(e); then([]); });
  });
}
function onTop(x, y) {
  function box(q) { var p = q.position || {}, k = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'].map(function (n) { return p[n] || {x: 0, y: 0}; }), X = k.map(function (o) { return o.x; }), Y = k.map(function (o) { return o.y; }); return [Math.min.apply(null, X), Math.min.apply(null, Y), Math.max.apply(null, X), Math.max.apply(null, Y)]; }
  var a = box(x), b = box(y), mx = (a[0] + a[2]) / 2, my = (a[1] + a[3]) / 2, la = Math.max(a[2] - a[0], a[3] - a[1]), lb = Math.max(b[2] - b[0], b[3] - b[1]);
  return mx >= b[0] && mx <= b[2] && my >= b[1] && my <= b[3] && Math.abs(la - lb) <= .2 * lb;
}
function lean(x) {
  var p = x && x.position, a = p && p.topLeft, b = p && p.topRight, c = p && p.bottomLeft; if (!a || !b || a.x === b.x && a.y === b.y) return null;
  var ax = b.x - a.x, ay = b.y - a.y, d = Math.atan2(ay, ax) * 180 / Math.PI, bx = c ? c.x - a.x : 0, by = c ? c.y - a.y : 0, n = Math.sqrt(bx * bx + by * by);
  if (n < 20 || n < .05 * Math.sqrt(ax * ax + ay * ay)) return [d, 0];
  if (ax * by - ay * bx < 0) { bx = -bx; by = -by; }
  var o = Math.atan2(by, bx) * 180 / Math.PI - 90 - d; o -= 360 * Math.round(o / 360);
  return Math.abs(o) > 40 ? [d, 0] : [d + o, 1];
}
function turned(cv, deg) {
  var a = -deg * Math.PI / 180, s = Math.abs(Math.sin(a)), k = Math.abs(Math.cos(a)), c = document.createElement('canvas'), x;
  c.width = Math.round(cv.width * k + cv.height * s); c.height = Math.round(cv.width * s + cv.height * k);
  x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.translate(c.width / 2, c.height / 2); x.rotate(a); x.drawImage(cv, -cv.width / 2, -cv.height / 2);
  return c;
}
function cutBelow(cv, l) {
  try { var d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height); return tagCut(d.data, cv.width, cv.height, l); } catch (e) { tagErr(e); return 0; }
}
function wordsIn(l) { return (l || []).reduce(function (n, x) { return n + (x.conf >= 60 ? (x.text.match(/[A-Za-z]{3,}/g) || []).length : 0); }, 0); }
function clearIn(l) { return (l || []).reduce(function (n, x) { return n + (x.conf >= 80 ? (x.text.match(/[A-Za-z]{4,}/g) || []).length : 0); }, 0); }
function wayUp(cv, l, then) {
  var sm = shrink(cv, Math.min(1, 900 / Math.max(cv.width, cv.height)));
  (function next() {
    if (!l.length) return then(0);
    var d = l.shift();
    prep(turned(sm, d[0]), function (c) { words(c, function (o) { if (!o) return then(0); if (wordsIn(o) >= 3) return then(d); next(); }); }, d[1]);
  })();
}
function own() {
  if (T.det !== undefined) return T.det;
  if (!window.BarcodeDetector || !CAM.have) return null;
  try { T.det = CAM.have.indexOf('ean_13') >= 0 ? new BarcodeDetector({formats: CAM.have.filter(function (f) { return CAMFMT.indexOf(f) >= 0; })}) : null; } catch (e) { T.det = null; }
  return T.det;
}
function goodCode(c) { var k = classifyScan(c); return k.kind === 'misread' ? '' : tagNorm(k.code); }
function uniq(l) { var o = []; l.forEach(function (c) { var g = goodCode(c); if (g && !o.some(function (x) { return normalizeCode(x) === normalizeCode(g); })) o.push(g); }); return o; }
function shrink(cv, k) {
  var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(cv.width * k)); c.height = Math.max(1, Math.round(cv.height * k));
  c.getContext('2d').drawImage(cv, 0, 0, c.width, c.height);
  return c;
}
function codesIn2(cv, then) {
  var ask = function (c, hard, f) {
    var d = own();
    if (d) return d.detect(c).then(function (l) { l = l.map(function (x) { return x.rawValue; }); if (l.length) f(l); else zxRead(c, hard, f); }, function () { zxRead(c, hard, f); });
    zxRead(c, hard, f);
  };
  ask(cv, 1, function (a, ln, kn) {
    a = uniq(a);
    if (!a.length) return zxRead(cv, 2, function (b, ln2, kn2) { b = uniq(b); then({codes: b, sure: false, lean: b.length ? ln2 : null, known: b.length ? kn2 : 0}); });
    ask(shrink(cv, .72), 1, function (b) {
      b = uniq(b);
      then({codes: a, lean: ln, known: kn, sure: a.every(function (x) { return b.some(function (y) { return normalizeCode(x) === normalizeCode(y); }); })});
    });
  });
}
function prep(cv, then, mid, askew) {
  var x = cv.getContext('2d'), d = x.getImageData(0, 0, cv.width, cv.height), over = 0, a9;
  function here() { if (over) return; over = 1; d = x.getImageData(0, 0, cv.width, cv.height); a9 = tagPrep(d.data, cv.width, cv.height, mid, askew); x.putImageData(d, 0, 0); then(cv, a9); }
  try {
    if (!T.pw) T.pw = new Worker(URL.createObjectURL(new Blob([tagPrep.toString() + '\n' + tagPaper.toString() + '\n' + tagTilt.toString() + '\nonmessage=function(e){var p=new Uint8ClampedArray(e.data.b);var a=tagPrep(p,e.data.w,e.data.h,e.data.m,e.data.k);postMessage({b:p.buffer,a:a},[p.buffer]);};'], {type: 'text/javascript'})));
    var w = T.pw, late = setTimeout(function () { T.pw = null; w.terminate(); here(); }, 9000);
    w.onmessage = function (e) { clearTimeout(late); if (over) return; over = 1; x.putImageData(new ImageData(new Uint8ClampedArray(e.data.b), cv.width, cv.height), 0, 0); then(cv, e.data.a); };
    w.onerror = function () { clearTimeout(late); T.pw = null; here(); };
    w.postMessage({b: d.data.buffer, w: cv.width, h: cv.height, m: mid, k: askew}, [d.data.buffer]);
  } catch (e) { tagErr(e); here(); }
}
function words(cv, then, mode) {
  reader(function (w) {
    if (!w) return then(null, 'none');
    var over = 0, late = setTimeout(function () { if (over) return; over = 1; readerOff(); then(null, 'slow'); }, TAG_SLOW);
    var m = mode || '11', go = function () { return w.recognize(cv, {}, {text: true, blocks: true}); };
    ((w.tagMode || '11') === m || !w.setParameters ? go() : w.setParameters({tessedit_pageseg_mode: m}).then(function () { w.tagMode = m; return go(); })).then(function (r) {
      if (over) return;
      over = 1; clearTimeout(late); T.useAt = Date.now();
      var o = [];
      (r.data.blocks || []).forEach(function (b) { b.paragraphs.forEach(function (p) { p.lines.forEach(function (l) { o.push({text: l.text.trim(), conf: Math.round(l.confidence), h: Math.round(l.bbox.y1 - l.bbox.y0), x: l.bbox.x0, y: l.bbox.y0, x1: l.bbox.x1}); }); }); });
      then(o);
    }, function (e) { if (over) return; over = 1; clearTimeout(late); tagErr(e); readerOff(); then(null, 'slow'); });
  });
}
function hub() { return {items: D.items, club: D.club, clubCats: cats(), kinds: kindsNow()}; }
function secBox(sec) { return sec === 'Club Supplies' ? 'Club' : sec; }
function fillIn(a, b, hb) {
  if (!a) return b; if (!b) return a;
  a.many = (a.many || []).concat(b.many || []); [a, b].forEach(function (o) { var q = o.boxes.price; if (q.v && a.many.indexOf(+q.v) >= 0) { q.maybe = [q.v]; q.v = ''; q.sure = 45; q.why = 'Is this the price of one, or of more together?'; } });
  var q1 = a.boxes.price, q2 = b.boxes.price; if (q1.v && /^No \$ by it/.test(q1.why || '') && q2.v && +q2.v !== +q1.v) { q1.maybe = [q2.v, q1.v]; q1.v = ''; q1.sure = 45; q1.why = 'The price was not read clearly.'; }
  if (!q1.v && /^More than one price/.test(q1.why || '') && !a.boxes.was.v && q2.v && b.boxes.was.v && q1.maybe.length === 2 && q1.maybe.every(function (x) { return +x === +q2.v || +x === +b.boxes.was.v; })) { a.boxes.price = q2; a.boxes.was = b.boxes.was; }
  var g1 = a.boxes.gender, g2 = b.boxes.gender, z1 = a.boxes.size, z2 = b.boxes.size, open9 = function (q) { return !q.v && !!(q.why || q.maybe.length); };
  if (!z1.v && z2.v && (open9(z1) || g2.v && (open9(g1) || g1.v && g1.v !== g2.v))) { if (!open9(z1)) { z1.sure = 40; z1.from = z2.from; z1.why = 'A size number was read, but not for sure.'; } if (z1.maybe.indexOf(z2.v) < 0) z1.maybe = z1.maybe.concat(z2.v); }
  if (open9(g1) && g2.v && g1.maybe.indexOf(g2.v) < 0) g1.maybe = g1.maybe.concat(g2.v);
  Object.keys(b.boxes).forEach(function (k) { if (/^(gender|size)$/.test(k) && open9(a.boxes[k]) && b.boxes[k].v) return; if (a.boxes[k].maybe.length > 1 && /^(brand|color|size|price)$/.test(k)) return; if (k === 'price' && /sale price too/.test(a.boxes[k].why || '')) return; if (!a.boxes[k].v && (b.boxes[k].v || !a.boxes[k].maybe.length && b.boxes[k].maybe.length)) a.boxes[k] = b.boxes[k]; });
  if (!a.boxes.brand.v && /first word/.test(a.boxes.brand.why) && b.boxes.brand.maybe.length && !/first word/.test(b.boxes.brand.why)) a.boxes.brand = b.boxes.brand;
  a.already = a.already || b.already; a.deal = a.deal || b.deal; a.pct = a.pct || b.pct;
  var p1 = a.boxes.price, w1 = a.boxes.was;
  if (p1.v && w1.v && +w1.v <= +p1.v) { p1.maybe = [p1.v]; p1.v = ''; p1.sure = 40; p1.why = 'Only the old price was read.'; if (+w1.v < +p1.maybe[0]) { p1.maybe.push(w1.v); w1.v = ''; } }
  var C1 = a.boxes.color, c1 = C1.v, c2 = b.boxes.color.v, half = function (x, y) { return y.indexOf('/') > 0 && x.indexOf('/') < 0 && y.split('/').indexOf(x) >= 0; };
  if (c1 && c2 && (half(c1, c2) || half(c2, c1))) { C1.v = ''; C1.sure = 50; C1.maybe = half(c1, c2) ? [c2, c1] : [c1, c2]; C1.why = 'Is all of it the color?'; }
  var C = a.boxes.color, N = a.boxes.name;
  if (!N.v && N.maybe.length) N.maybe = N.maybe.filter(function (x) { return x !== C.v && C.maybe.indexOf(x) < 0; });
  return tagCard(a, hb);
}
function hersSaid(r) {
  var h = r.hand || {}, c = r.card, P = c.parts || {}, b = {}, n = 0;
  [['brand', 'Brand'], ['name', P.Model !== undefined ? 'Model' : 'Name'], ['color', 'Colour'], ['gender', 'Gender'], ['size', 'Size']].forEach(function (k) {
    var v = h[k[1]] === 1 ? String((k[0] === 'size' ? c.size : P[k[1]]) || '') : ''; if (v === 'No Brand') v = ''; if (v) n++; b[k[0]] = {v: v};
  });
  return n ? {boxes: b, hers: 1} : null;
}
function make(r, as) {
  var hb = hub(), code = r.code || '', res = null;
  if ((r.hand.sec || r.only) && r.card.sec) hb.sec = secBox(r.card.sec);
  if (as) hb.sec = secBox(as);
  var seen = [];
  hb.own = (r.hand.Brand ? [r.card.parts.Brand] : []).concat(list().filter(function (x) { return x !== r && (x.st === 'send' || x.st === 'saved'); }).map(function (x) { return x.card && x.card.parts && x.card.parts.Brand; })).filter(function (x) { return x && x !== 'No Brand'; });
  var got = [], apart = 0, first = null, typed = hersSaid(r);
  r.pics.forEach(function (p) {
    var one = null, cs = (p.codes || []).map(normalizeCode), same = cs.some(function (x) { return got.indexOf(x) >= 0; }), far = p.odd || cs.length && got.length && !same ? 1 : 0;
    hb.two = p.lines ? tagTwo(p.lines, hb.own) : null;
    var looks = function () { var one = null; [p.best, p.lines, p.lines2, p.lines3].forEach(function (l, i) { if (l && (one || i < 2)) one = one ? fillIn(one, tagWords(l, code, hb), hb) : tagWords(l, code, hb); }); return one; };
    one = looks();
    if (one) seen.push({one: one, sec: hb.sec ? tagWords(p.best || p.lines, code, Object.assign({}, hb, {sec: ''})).boxes.section.v : one.boxes.section.v, pr: [one.boxes.price.v].concat(one.boxes.price.maybe).filter(Boolean).map(Number), was: one.boxes.was.v});
    if (one && res && !far && !hb.sec && !one.boxes.section.v && res.boxes.section.v && (!one.boxes.section.maybe.length || one.boxes.section.maybe.indexOf(res.boxes.section.v) >= 0)) { hb.sec = res.boxes.section.v; one = looks(); hb.sec = ''; }
    if (one && p.cut && one.boxes.price.v && !one.boxes.was.v) { var cp = one.boxes.price; cp.maybe = [cp.v]; cp.v = ''; cp.sure = 45; cp.cut = 1; cp.why = 'The picture ends in the middle of a line. Is this its price?'; tagCard(one, hb); }
    if (one && res && !far && !same && (tagClash(res, one) || tagClash(first, one) || typed && tagClash(typed, one))) far = 2;
    if (far) apart = 1; else got = got.concat(cs);
    if (one) { res = res ? tagJoin(res, one, hb, far) : one; first = first || one; }
  });
  hb.two = null;
  var unlike = seen.some(function (x) { return seen.some(function (y) { return x.sec && y.sec && x.sec !== y.sec && x.pr.length && y.pr.length && !x.was && !y.was && !x.pr.some(function (n) { return y.pr.indexOf(n) >= 0; }); }); });
  var s13 = res && res.boxes.section.v, q13 = res && res.boxes.price;
  if (q13 && q13.v && /^No \$ by it/.test(q13.why || '') && +q13.v < (/^(Shoes|Racquets|Bags)$/.test(s13) ? 30 : /^(Clothing|Accessories)$/.test(s13) ? 8 : 0)) { q13.maybe = [q13.v]; q13.v = ''; q13.sure = 45; q13.why = 'A number with no $ by it.'; tagCard(res, hb); }
  if (r.paste) res = fillIn(tagWords(r.paste, code, hb), res, hb);
  if (!res) res = tagWords('', code, hb);
  res.lone = !!(apart && code && !r.gun && !r.stay && got.indexOf(normalizeCode(code)) < 0 && (r.codes || []).length);
  res.unlike = unlike; res.seen = seen;
  if (hb.sec) { res.boxes.section.v = hb.sec; res.boxes.section.maybe = []; tagCard(res, hb); }
  return res;
}
function newCard(id) { return {t: 'newp', home: 'tag', tag: id, code: '', sec: '', parts: {}, no: {}, size: '', text: '', msrp: '', sell: ''}; }
function pair9(r, tap) {
  var c = r.card, g = c.parts && c.parts.Gender, z;
  if (!r.mw || c.sec !== 'Shoes' || r.hand.Size === 1) return;
  z = g === 'Men' ? r.mw[0] : g === 'Women' ? r.mw[1] : '';
  if (z) { c.size = z; delete r.marks.Size; }
  else if (tap) { c.size = ''; r.marks.Size = {maybe: r.mw.slice(), why: 'It shows a men\'s and a women\'s size.'}; }
}
function near9(o) {
  var a = o.args || [], l = {Shoes: SHOE_SIZES, Racquets: GRIP_SIZES, Clothing: SIZES_WEAR}[a[1]], i = l ? l.map(String).indexOf(String(a[3])) : -1, no = {};
  if (i < 0) return [];
  D.items.forEach(function (x) { if (x.section === a[1] && tagSame(x.item) === tagSame(a[2])) no[szOf(x)] = 1; });
  list().forEach(function (r) { if (!waits(r) || !r.card || r.card.sec !== a[1]) return; var b = r.args && r.st === 'send' ? r.args : argsOf(r.card); if (tagSame(b[2]) === tagSame(a[2])) no[String(b[3])] = 1; });
  return l.slice(Math.max(0, i - 2), i).concat(l.slice(i + 1, i + 3)).map(String).filter(function (z) { return !no[z]; });
}
function fill(r) {
  var c = r.card, res = make(r), B = res.boxes, was = r.only, hand = r.hand, asked = null;
  if (!was && !hand.sec && !B.section.v && c.sec && c.sec !== 'Club Supplies' && B.section.maybe.indexOf(secBox(c.sec)) >= 0) { asked = B.section; res = make(r, c.sec); B = res.boxes; }
  r.marks = {}; r.old9 = String(B.was.v || '');
  var said9 = r.said ? r.said.join() : ''; r.said = [B.price.maybe.slice().sort().join('|'), res.deal || 0, res.pct || 0];
  r.read = {}; Object.keys(res.card.parts || {}).forEach(function (k) { var b = B[BOXKEY[k]]; r.read[k] = res.card.parts[k] ? [String(res.card.parts[k])] : b ? b.maybe.slice(0, 4) : []; }); r.read.ask = !res.price.msrp && !res.price.sell && B.price.maybe.length ? [String(B.price.why || '') + '|' + B.price.maybe.slice().sort().join('|')] : []; r.read.msrp = String(res.price.msrp || ''); r.read.sell = String(res.price.sell || '');
  function mark(k, b) { if (!b || hand[k] || b.v) return; var l = b.maybe.filter(function (x) { return !TAG_NOT.test(x); }).slice(0, 4); if (l.length || b.why) r.marks[k] = {maybe: l, why: b.why || ''}; }
  if (!was) {
    if (!hand.sec) { if (B.section.v) { c.sec = res.card.home === 'club' ? 'Club Supplies' : B.section.v; if (res.card.home === 'club' && !hand.cat) c.cat = res.card.sec; } mark('sec', B.section); if (B.section.v && (B.section.also || []).length > 1) r.marks.sec = {maybe: B.section.also.slice(), why: 'The two pictures do not agree.'}; }
    Object.keys(res.card.parts || {}).forEach(function (k) { if (!hand[k]) c.parts[k] = String(res.card.parts[k] || ''); mark(k, B[BOXKEY[k]]); });
    (SHAPE[c.sec] || []).forEach(function (k) { if (c.parts[k] === undefined) c.parts[k] = ''; });
    if (asked) r.marks.sec = {maybe: asked.maybe.slice(0, 4), why: asked.why || 'The two pictures do not agree.'};
    if (c.sec === 'Club Supplies' && c.parts.Name === undefined) c.parts.Name = '';
    if (!hand.kind && B.kind.v && (kindsNow()[c.sec] || []).indexOf(B.kind.v) >= 0) { c.kind = B.kind.v; c.kindSet = 1; c.kindSec = c.sec; }
    if (c.sec !== 'Club Supplies') {
      if (!hand.msrp) c.msrp = String(res.price.msrp || '');
      if (!hand.sell) c.sell = String(res.price.sell || '');
      if (!hand.msrp && !hand.sell) mark('msrp', B.price);
      if (hand.msrp === 1 && !hand.sell && c.sell && +c.sell === +c.msrp) c.sell = '';
      if (hand.msrp === 1 && !hand.sell && !c.sell && +c.msrp && +B.price.v === +c.msrp && +B.was.v > +c.msrp) r.marks.msrp = {maybe: [B.was.v], why: 'The tag shows an old price too. Tap it, and yours becomes We Sell.', other: 1};
      if (hand.msrp === 1 && !hand.sell && !c.sell && +c.msrp) { if (said9 && said9 !== r.said.join() && (res.deal || B.price.maybe.some(function (x) { return +x < +c.msrp; }))) r.late9 = 1; if (r.late9) r.marks.sell = {maybe: B.price.maybe.concat(c.msrp).filter(function (x, i, l) { return l.indexOf(x) === i && +x <= +c.msrp; }).slice(0, 4), why: B.price.why || 'The tag speaks of a sale. What do we sell it for?'}; }
      if (!hand.msrp && !c.msrp && !r.marks.msrp && B.price.v && B.was.maybe.length > 1) r.marks.msrp = {maybe: B.was.maybe.slice(0, 4), why: 'The two pictures do not agree on the old price.'};
    }
  } else {
    if (c.sec === 'Strings' && B.gauge.v && !hand.Gauge) c.parts.Gauge = B.gauge.v;
    else if (c.sec === 'Strings' && hand.Gauge !== 1 && c.parts.Gauge && !B.gauge.v && ((r.before || {}).Gauge || []).length && !(B.gauge.maybe.length === 1 && tagSame(B.gauge.maybe[0]) === tagSame(c.parts.Gauge))) r.marks.Gauge = {maybe: B.gauge.maybe.concat(c.parts.Gauge).filter(function (x, i, l) { return l.indexOf(x) === i; }).slice(0, 4), why: 'The gauge was not read on this tag. Still ' + c.parts.Gauge + '?', other: 1};
    var P = res.card.parts || {}, alike = function (x, y) { x = tagSame(x); y = tagSame(y); return !x || !y || x.indexOf(y) >= 0 || y.indexOf(x) >= 0; }, was9 = r.before || {}, bits = function (x) { return String(x).split('/').map(tagSame).sort().join('/'); }, differs = function (k, x, y) {
      if ((was9[k] || []).length === 1 && tagSame(was9[k][0]) === tagSame(x)) return false;
      if (k === 'Gender') return tagSame(x) !== tagSame(y);
      if (k === 'Colour') return P[k] ? bits(x) !== bits(y) : !alike(x, y);
      if (k === 'Name' || k === 'Model') return !alike(x, y) || tagSame(x) !== tagSame(y) && tagSame(x).indexOf(tagSame(y)) >= 0;
      return !alike(x, y);
    }, says = function (k, l) { r.marks[k] = {maybe: l.slice(0, 3), why: 'This tag says something else. Another item? Tap what the tag says.', other: 1}; };
    Object.keys(c.parts).forEach(function (k) {
      var b = B[BOXKEY[k]], l = b && k !== 'Gauge' ? (P[k] ? [String(P[k])] : b.maybe.filter(function (x) { return !TAG_NOT.test(x); })) : [];
      var o9 = (was9[k] || []).map(tagSame), hers9 = o9.length && !o9.some(function (x) { return alike(x, c.parts[k]); }) && l.every(function (x) { return o9.indexOf(tagSame(x)) >= 0; });
      if (!hers9 && hand[k] === 2 && c.parts[k] && c.parts[k] !== 'No Brand' && l.length && l.every(function (x) { return differs(k, x, c.parts[k]); }) && l.map(tagSame).sort().join('|') !== (was9[k] || []).map(tagSame).sort().join('|')) says(k, l);
      else if (hand[k] === 2 && !c.parts[k] && l.length && !(was9[k] || []).length) r.marks[k] = {maybe: l.slice(0, 3), why: 'The one before had nothing here. This tag says it.', other: 1};
    });
    if ((r.marks.Name || r.marks.Model || r.marks.Brand) && hand.Gender === 2 && c.parts.Gender && !P.Gender && !B.gender.maybe.length && !r.marks.Gender) r.marks.Gender = {maybe: [c.parts.Gender], why: 'This tag does not say for whom. Still ' + c.parts.Gender + '?', other: 1};
    var own9 = res.seen.length ? res.seen[res.seen.length - 1].sec : '';
    if ((r.marks.Name || r.marks.Model) && own9 && c.sec && c.sec !== 'Club Supplies' && own9 !== 'Club' && own9 !== secBox(c.sec) && hand.sec !== 1) r.marks.sec = {maybe: [own9, c.sec], why: 'This tag looks like another kind of thing.'};
    if ((r.marks.Name || r.marks.Model) && hand.Colour === 2 && c.parts.Colour && !P.Colour && !B.color.maybe.length && !r.marks.Colour) r.marks.Colour = {maybe: [c.parts.Colour], why: 'This tag says no color. Still ' + c.parts.Colour + '?', other: 1};
    var m9 = +res.price.msrp || +res.price.sell || 0, s9 = +res.price.sell || m9, same9 = m9 === (+was9.msrp || 0) && s9 === (+was9.sell || +was9.msrp || 0), cs = +c.sell || +c.msrp || 0;
    var p13 = B.price.maybe.filter(function (x) { return +x > 0; }), w13 = B.price.why || '', cm = +c.msrp || 0, sale9 = cs < cm, has13 = function (n) { return p13.some(function (x) { return +x === n; }); };
    var paid9 = was9.m0 === undefined || +was9.m0 === cm && (+was9.s0 || +was9.m0) === cs;
    if (!paid9) same9 = false;
    if (!m9 && p13.length && !(paid9 && (was9.ask || [])[0] === r.read.ask[0])) {
      var lone13 = /^Only the sale price/.test(w13), off13 = /^It says a discount/.test(w13), more13 = /^More than one price|only for some|member price/.test(w13), gone13 = /^Only the old price/.test(w13), low13 = /sale price too|crossed out/.test(w13), pc13 = off13 && res.pct ? cm * (1 - res.pct / 100) : 0;
      var ok13 = lone13 ? has13(cs) : off13 ? sale9 && pc13 && Math.abs(pc13 - cs) <= .5 && (has13(cm) || has13(cs)) : more13 ? sale9 && has13(cm) && has13(cs) : gone13 ? sale9 && has13(cm) : low13 ? sale9 && has13(cs) : has13(cs);
      if (!ok13) {
        if (hand.sell === 2 && cm && (lone13 ? +p13[0] < cm : has13(cm))) { var o13 = p13.filter(function (x) { return +x !== cm; }); says('sell', o13.length ? o13 : p13); if (!o13.length) r.marks.sell.why = w13; }
        else if (hand.msrp === 2) says('msrp', p13);
      }
    }
    if (m9 && !same9) {
      if (hand.msrp === 2 && !c.msrp) r.marks.msrp = {maybe: [String(res.price.msrp)], why: 'The one before had nothing here. This tag says it.', other: 1};
      else if (hand.msrp === 2 && m9 !== +c.msrp && !(m9 === cs && s9 === m9)) says('msrp', [String(res.price.msrp)]);
      if (hand.sell === 2 && s9 !== cs && !(r.marks.msrp && !c.sell && s9 === m9)) says('sell', [String(res.price.sell || res.price.msrp)]);
    }
    var salew = /^Only the sale price/.test(w13) || !B.was.v && (B.price.from || []).some(function (f) { return /\bsale\b/i.test(f); });
    if (salew && !sale9 && cm && hand.msrp === 2 && !r.marks.msrp && !r.marks.sell && (m9 === cm || has13(cm)) && !(r.read.ask.length && (was9.ask || [])[0] === r.read.ask[0])) r.marks.msrp = {maybe: [String(c.msrp)], why: 'This tag calls ' + c.msrp + ' a sale price. Type the full price, or tap it if it is the full price.', other: 1};
    if (r.ren) { var k9 = c.parts.Model !== undefined ? 'Model' : 'Name'; if (hand[k9] !== 1) r.marks[k9] = {maybe: [], why: r.ren}; }
  }
  if (c.sec && SIZED[c.sec]) { if (!hand.Size && B.size.v) c.size = B.size.v; mark('Size', B.size); if (B.size.v && !hand.Size && /a wide shoe/.test(B.size.why)) r.marks.Size = {maybe: [B.size.v + ' ' + B.size.why.replace(/^The tag says (\S+),.*$/, '$1'), B.size.v], why: B.size.why};
 }
  var mw8 = res.seen.map(function (s) { return s.one.boxes.size.mw; }).filter(Boolean);
  r.mw = mw8.length && mw8.every(function (x) { return x.join() === mw8[0].join(); }) ? mw8[0] : null; if (c.sec) pair9(r);
  if (!was && res.unlike) apart9(r, res);
  pack9(r);
  if (!hand.code) {
    c.code = res.lone ? '' : r.code || (B.code.v || '');
    if (res.lone) r.marks.code = {maybe: r.codes.slice(0, 4), why: 'The two pictures do not agree, and only the second one shows this barcode. Tap it if it is on this tag.'};
    else if ((r.codes || []).length > 1 && !r.code) r.marks.code = {maybe: r.codes.slice(0, 4), why: r.codeWhy || 'There are ' + r.codes.length + ' barcodes in the picture. Tap the one of this item.'};
    else if ((r.codes || []).length > 1 && r.stay && r.code === r.stay) r.marks.code = stayMark(r);
    else if (c.code && !r.codeSure && offers(r).some(function (x) { return normalizeCode(x) === normalizeCode(c.code); })) delete r.marks.code;
    else if (c.code && !r.codeSure) r.marks.code = {maybe: [], why: 'Read once only. Check it against the picture.', soft: 1};
    else if (!c.code && r.hint) r.marks.code = {maybe: [r.hint], why: r.hint === r.gunx ? 'The scanner read this barcode, and the picture of ' + (r.gunOf || 'another tag') + ' shows it. Tap it only if this is the same tag.' : 'The picture shows no barcode. This one was seen just before it. Tap it if it is on this tag.'};
    else if (!c.code && offers(r).length) r.marks.code = {maybe: offers(r).slice(0, 4), why: 'The picture shows no barcode. The scanner read ' + (offers(r).length > 1 ? 'these' : 'this one') + ' just before or after it. Tap it if it is on this tag.'};
    else if (!c.code && B.code.maybe.length) mark('code', B.code);
  }
  var nk = r.marks.Model ? 'Model' : 'Name', nm = r.marks[nk], bm = r.marks.Brand;
  var nb = nm && bm ? nm.maybe.filter(function (x) { return bm.maybe.indexOf(x) < 0; }) : []; if (nb.length) nm.maybe = nb;
  if (/^(Clothing|Shoes|Racquets|Strings)$/.test(c.sec) && !c.size && !hand.Size && !r.marks.Size) r.marks.Size = {maybe: [], why: c.sec === 'Racquets' ? 'No grip size was read. Pick it, if the tag has one.' : c.sec === 'Strings' ? 'Reels or Sets? The tag does not say. Tap one.' : 'No size was read. Pick it, if the tag has one.', soft: 1};
  if ((c.sec === 'Clothing' || c.sec === 'Shoes') && !c.parts.Colour && !hand.Colour && !r.marks.Colour) r.marks.Colour = {maybe: [], why: 'No color was read. Type it.', soft: 1};
  if (!was && (SHAPE[c.sec] || []).indexOf('Brand') >= 0 && !c.parts.Brand && !hand.Brand && !r.marks.Brand) r.marks.Brand = {maybe: [], why: 'No brand was read. Type it, or tap:', soft: 1};
  if (!was && !r.pics.length && !r.paste) {
    [['Size', 'Pick it, if the tag has one.'], ['Colour', 'Type it.'], ['Brand', 'Type it, or tap:']].forEach(function (x) { if (r.marks[x[0]] && r.marks[x[0]].soft) r.marks[x[0]].why = x[1]; });
    ['Name', 'Model'].forEach(function (k) { if (c.parts[k] === '' && !hand[k] && !r.marks[k]) r.marks[k] = {maybe: [], why: 'Type it.', soft: 1}; });
  }
  Object.keys(c.no || {}).forEach(function (k) { if (r.marks[k]) delete r.marks[k]; });
  c.text = shapeName(c.sec, c.parts, npNo(c)) || '';
  r.notes = (res.notes || []).slice(0, 3).map(function (n) { return typeof n === 'string' ? n : n && n.text || ''; }).filter(Boolean);
  if (!was && c.code && !hand.code && !r.marks.code) (r.codes || []).filter(function (x) { return normalizeCode(x) !== normalizeCode(c.code); }).slice(0, 1).forEach(function (x) { r.notes.unshift('This tag has a second barcode, ' + x + '. Only the one in the box is saved.'); });
  r.name = c.sec ? npShown(c) : '';
}
function apart9(r, res) {
  var c = r.card, hand = r.hand, at = secBox(c.sec), own = res.seen.filter(function (x) { return x.sec === at; });
  if (!hand.sec) {
    ['Gender', 'Size'].forEach(function (k) {
      var v = k === 'Size' ? c.size : c.parts[k]; if (!v || hand[k]) return;
      if (k === 'Size') c.size = ''; else c.parts[k] = '';
      r.marks[k] = {maybe: [v], why: 'The two pictures do not agree.'};
    });
    return;
  }
  if (!own.length) return;
  ['Brand', 'Name', 'Model', 'Colour', 'Gender', 'Size'].forEach(function (k) {
    var v = k === 'Size' ? c.size : c.parts[k], b = BOXKEY[k]; if (!v || hand[k]) return;
    var says = function (x) { var q = x.one.boxes[b]; return !!q && [q.v].concat(q.maybe).some(function (y) { return y && tagSame(y) === tagSame(v); }); };
    if (own.some(says) || !res.seen.some(function (x) { return x.sec && x.sec !== at && says(x); })) return;
    if (k === 'Size') c.size = ''; else c.parts[k] = '';
    if (k === 'Size' || k === 'Gender') { delete r.marks[k]; return; }
    var l = own.map(function (x) { var q = x.one.boxes[b]; return q && q.v ? String(q.v) : ''; }).concat(v).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
    r.marks[k] = {maybe: l.slice(0, 4), why: 'The two pictures do not agree.'};
  });
}
function dupOf(code, id) {
  if (!code || !D) return null;
  var l = lookCode(D.items, D.club, code)[0];
  if (l) return {key: l.key || '', name: l.name, have: l.have};
  var n = normalizeCode(code), o = list().filter(function (r) { return r.id !== id && r.st !== 'out' && r.st !== 'have' && r.card.code && normalizeCode(r.card.code) === n && !(r.st === 'saved' && r.key && !lineOf(r.key) && Date.now() - r.end > 300000); })[0];
  return o ? {tag: o.id, name: o.name || 'A tag still to be read', st: o.st} : null;
}
function free(r) {
  if (r.st !== 'have' || !D || !D.items) return;
  var d = dupOf(r.card.code, r.id); if (d) { r.dup = d; return; }
  r.dup = null; r.name = '';
  if (r.pics.some(function (p) { return !p.lines; })) { r.st = 'read'; r.wait = 0; } else { r.st = r.err ? 'look' : 'ready'; fill(r); }
  put(r);
}
function judge(r) {
  r.dup = r.nodup ? null : dupOf(r.card.code, r.id);
  r.st = r.dup ? 'have' : r.err ? 'look' : 'ready';
}
function readNext() {
  if (T.reading || !D || !D.items) return;
  var open = S.card && S.card.tag, l = list().filter(function (r) { return r.st === 'read' && !(r.wait > Date.now() && (r.wait < Date.now() + 60000 || r.wait > Date.now() + 1e11)); }).reverse();
  var r = l.filter(function (x) { return x.id === open; })[0] || l[0];
  if (!r) return;
  T.reading = r.id;
  var i = -1, t0 = Date.now();
  function done(why) {
    T.reading = '';
    if (r.st !== 'read') return readNext();
    if (why === 'none') { r.wait = Date.now() + (T.none ? 1e12 : 20000); put(r); refresh(r); return; }
    if (why === 'slow') { r.slow = (r.slow || 0) + 1; if (r.slow < 2) { put(r); return readNext(); } r.err = 'The words could not be read. Fill in the boxes yourself, or take the picture again.'; }
    else r.err = '';
    var said = r.pics.some(function (p) { return p.lines && p.lines.length > 1 && wordsIn(p.lines) || p.best; });
    codesOf2(r);
    fill(r);
    if (!r.err && !said && !r.only && !r.paste) r.err = r.card.code ? 'The barcode is read, but no words. Take the picture again nearer, or fill in the boxes yourself.' : 'No words could be read. Take the picture again nearer and in better light, or fill in the boxes yourself.';
    var gone8 = r.pics.filter(function (p) { return p.lost; }); gone8.forEach(function (p) { delete p.lost; });
    if (gone8.length) r.err = (r.pics.length > gone8.length ? 'One picture of this tag' : 'The picture') + ' was not kept: the page was closed before it was stored. Take it again, or fill in the boxes yourself.';
    judge(r);
    if (T.gun && !T.back && normalizeCode(r.card.code) === normalizeCode(T.gun) && shows(r, T.gun)) { T.gun = T.gunq = ''; T.live = null; liveSay(); }
    r.ms = Date.now() - t0;
    r._rd = 1; put(r); scans9(r); refresh(r);
    if (S.screen === 'tag' && (r.st === 'have' || S.card && S.card.tag === r.id)) signal(r.st === 'have' ? 'wrong' : 'good');
    readNext();
  }
  (function pic() {
    i++;
    if (i >= r.pics.length && r.gone9) { r.gone9 = 0; i = 0; }
    if (i >= r.pics.length) return done('');
    var p = r.pics[i], id = r.id + '/' + p.n;
    if (p.lines) return pic();
    canvasOf(id, function (cv) {
      if (!cv) {
        p.miss = (p.miss || 0) + 1; if (p.miss > 3 || p.w9 && Date.now() - p.w9 > 20000) { p.lines = []; if (p.w9) { delete p.w9; p.lost = 1; } return pic(); }
        T.reading = ''; if (r.st === 'read') { r.wait = Date.now() + 3000 * p.miss; put(r); refresh(r); } return readNext();
      }
      codesIn2(cv, function (k) {
        p.codes = k.codes; p.sure = k.sure;
        codesOf2(r); unscan(r);
        if (r.st !== 'read') return done('');
        var d = r.nodup || r.hand.code ? null : dupOf(r.code, r.id);
        if (d && !r.pics.some(function (x) { return x.lines && x.lines.length; })) { r.card.code = r.code; r.dup = d; r.name = d.name; r.st = 'have'; T.reading = ''; put(r); refresh(r); if (S.screen === 'tag') signal('wrong'); return readNext(); }
        if (r.code && S.card && S.card.tag === r.id && !r.hand.code) { S.card.code = r.code; refresh(r); }
        var ln = k.lean == null ? 0 : k.lean, side = Math.round(ln / 90), off = ln - side * 90, tn = (Math.abs(off) > 15 ? off : 0) + (Math.abs(side) === 2 ? 180 : 0), mid = k.known ? Math.abs(off) > 15 ? 0 : off : null;
        if (tn) cv = turned(cv, tn);
        var first = shrink(cv, 1), again = 0, bent = 0;
        prep(cv, function ready1(ready, a) {
          if (!p.codes.length && !bent && a && a !== 99 && Math.abs(a) >= 5) {
            bent = 1;
            return codesIn2(turned(first, a), function (k3) { if (r.st !== 'read') return done(''); if (k3.codes.length) { p.codes = k3.codes; p.sure = k3.sure; codesOf2(r); } ready1(ready, a); });
          }
          words(ready, function (l, why) {
            if (!l) return done(why);
            if (!again && (wordsIn(l) < 3 || Math.abs(side) === 1 && clearIn(l) < 2) && !(k.known && !side)) {
              again = 1;
              return wayUp(first, Math.abs(side) === 1 ? [[side * 90, mid], [-side * 90, mid]] : k.lean == null ? [[180], [13, 0], [-13, 0], [35], [-35], [90], [-90]] : k.known ? [[180, mid]] : [[13, 0], [-13, 0]], function (d) {
                if (r.st !== 'read') return done('');
                if (!d) return took(l);
                cv = turned(first, d[0]); first = shrink(cv, 1);
                if (p.codes.length) return prep(cv, ready1, d[1]);
                codesIn2(cv, function (k2) { p.codes = k2.codes; p.sure = k2.sure; codesOf2(r); prep(cv, ready1, d[1]); });
              });
            }
            took(l);
          });
          var stick, alone, cent = 0;
          function took(l, ask9) {
            if (p.cut === undefined) p.cut = tn || again ? 0 : cutBelow(first, l);
            if (stick === undefined) return sticker(first, l, function (more) { stick = more; if (r.st !== 'read') return done(''); took(l, ask9); });
            p.lines = l.concat(stick);
            if (alone === undefined) return lone(cv, p.lines, make(r).boxes, function (more) { alone = more; if (r.st !== 'read') return done(''); took(l, ask9); });
            if (alone.length) p.lines = p.lines.filter(function (x) { return x.conf >= 70 || !alone.some(function (b) { return x.y < b.y + b.h && x.y + x.h > b.y && x.x < b.x1 && x.x1 > b.x; }); }).concat(alone);
            besides(cv, p.lines);
            if (cent !== l) return cents(cv, p.lines, function () { cent = l; if (r.st !== 'read') return done(''); took(l, ask9); });
            if (!lacks(make(r))) return pic();
            if (!ask9) return prep(shrink(first, 1), function (c, a) {
              if (a === 99) return took(l, 1);
              words(c, function (l3) {
                if (!l3 || wordsIn(l3) <= wordsIn(l)) return took(l, 1);
                if (!l3.some(isPrice)) alone = p.lines.filter(isPrice);
                took(l3, 1);
              });
            }, mid, 1);
            words(first, function (l2) {
              var hf = p.lines.concat(l).some(function (y) { return y.half; }), bs = p.lines.some(function (y) { return y.beside; }), same9 = function (y) { if (whole(y) && hf) y.half = 1; if (bs && SIZE9.test(y.text)) y.beside = 1; };
              if (l2 && l2.length) { l2.forEach(same9); p.lines2 = l2; }
              if (!lacks(make(r))) return pic();
              words(first, function (l3) { if (l3 && l3.length) { l3.forEach(same9); p.lines3 = l3; } pic(); });
            }, '6');
          }
        }, mid);
      });
    });
  })();
}
function sticker(cv, l, then) {
  var q = null, has = l.map(function (x) { return x.text; }).join(' ').replace(/[^0-9]/g, '');
  try { q = tagPatch(cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height); } catch (e) { tagErr(e); }
  if (!q) return then([]);
  var c = document.createElement('canvas'), k = Math.min(3, Math.max(1, 900 / q.w)); c.width = q.w; c.height = q.h;
  c.getContext('2d').putImageData(new ImageData(q.px, q.w, q.h), 0, 0);
  prep(shrink(c, k), function (c2) {
    words(c2, function (o) {
      var t = (o || []).filter(function (x) { return x.conf >= 60; }), m = t.map(function (x) { return (x.text.match(/\d{1,3}[.,]\d\d(?!\d)/) || [''])[0].replace(/\D/g, ''); }).filter(String);
      if (!m.length || m.some(function (d) { return has.indexOf(d) >= 0; })) return then([]);
      then(t.map(function (x) { return {text: x.text, conf: x.conf, h: Math.round(x.h / k), x: Math.round(q.x + x.x / k), y: Math.round(q.y + x.y / k), x1: Math.round(q.x + x.x1 / k), stick: 1}; }));
    }, '6');
  });
}
function isPrice(y) { return y.conf >= 75 && /^[^\dA-Za-z$]{0,2}(?:[A-Za-z.: ]{0,16}\$ ?\d{1,4}(?:[.,]\d\d)?|\d{1,4}[.,]\d\d ?\$?)$/.test(y.text); }
function lone(cv, l, box, then) {
  var q = [], i = -1;
  if (box.section.v === 'Club' || box.price.v || (box.price.maybe || []).length) return then([]);
  try { q = tagBands(cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, l); } catch (e) { tagErr(e); }
  (function next() {
    var b = q[++i]; if (!b) return then([]);
    bit(cv, b, function (o) {
      if (!o) return then([]);
      var t = o.filter(isPrice);
      if (t.length !== 1) return next();
      then([{text: t[0].text, conf: t[0].conf, h: b.h, x: b.x, y: b.y, x1: b.x + b.w}]);
    });
  })();
}
function bit(cv, b, then, b2) {
  var k = Math.min(1.5, 44 / b.h), g = b.h * .4 * k, k2 = b2 ? b.h * k / b2.h : 0, c = document.createElement('canvas'), x = c.getContext('2d'), w = b.w * k;
  c.width = Math.round(w + 2 * g + (b2 ? b2.w * k2 + g : 0)); c.height = Math.round(b.h * k + 2 * g);
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  function put(p, X, kk) {
    var a = Math.max(0, p.x - 3), t = Math.max(0, p.y - 3), W = Math.min(cv.width, p.x + p.w + 3) - a, H = Math.min(cv.height, p.y + p.h + 3) - t, d = cv.getContext('2d').getImageData(a, t, W, H).data, n = 0, s = 0, u, v, i, e;
    for (v = 0; v < H; v++) for (u = 0; u < W; u++) if (v < 2 || u < 2 || v >= H - 2 || u >= W - 2) { n++; s += d[(v * W + u) * 4]; }
    x.drawImage(cv, p.x, p.y, p.w, p.h, X, g, p.w * kk, p.h * kk);
    if (s / n > 118) return;
    a = Math.floor(X); t = Math.floor(g); W = Math.ceil(p.w * kk) + 2; H = Math.ceil(p.h * kk) + 2; e = x.getImageData(a, t, W, H);
    for (i = 0; i < e.data.length; i += 4) { u = i / 4 % W; v = (i / 4 - u) / W; e.data[i] = e.data[i + 1] = e.data[i + 2] = u < 2 || v < 2 || u >= W - 3 || v >= H - 3 ? 255 : 255 - e.data[i]; }
    x.putImageData(e, a, t);
  }
  put(b, g, k);
  if (b2) { put(b2, w + 2 * g, k2); x.fillStyle = '#000'; x.fillRect(w + 1.3 * g, g + b.h * k * .86, b.h * k * .13, b.h * k * .13); }
  words(c, then, '7');
}
var SIZE9 = /^\W*(?:(?:size|grip(?: size)?) ?:? ?)?(?:4 ?-? ?[1357] ?\/ ?[248]"?(?: ?\(?L ?[0-5]\)?)?|[LG] ?[0-5]|X{0,3}[SL]|M|\d{1,2} ?-? ?(?:packs?|pk)|sets?(?: ?\d\d ?(?:ft|m))?|reels?(?: ?\d{3} ?(?:ft|m))?)\W*$/i;
function besides(cv, l) {
  var q = l.filter(function (y) { return y.x != null && y.beside == null && SIZE9.test(y.text); });
  if (q.length) try { var px = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; q.forEach(function (y) { y.beside = tagBeside(px, cv.width, cv.height, y, l) ? 1 : 0; }); } catch (e) { tagErr(e); }
}
function whole(y) { return y.x != null && /(^|[^\d.,])\$ ?\d{1,4}\W{0,2}$/.test(y.text); }
function cents(cv, l, then) {
  var q = l.filter(function (y) { return whole(y) && !y.half; }), i = -1, px = null;
  if (!q.length) return then();
  try { px = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; } catch (e) { tagErr(e); }
  (function next() {
    var y = q[++i], s = null; if (!y || !px) return then();
    try { s = tagCents(px, cv.width, cv.height, y); } catch (e) { tagErr(e); }
    if (!s) return next();
    y.half = 1;
    bit(cv, s.big, function (o) {
      var a = (o || []).map(function (z) { return z.conf >= 70 && (/^\D*(\d{1,4})\W{0,2}$/.exec(z.text) || [])[1]; }).filter(Boolean)[0], old = y.text.replace(/^.*\$/, '').replace(/\D/g, '');
      if (!o || !a || a.indexOf(old) !== 0 && old.indexOf(a) !== 0) return next();
      if (!s.up) { y.text = y.text.replace(/\d+\W*$/, a); y.half = 0; return next(); }
      bit(cv, s.big, function (o2) {
        var b = (o2 || []).map(function (z) { var m = /^\D*(\d{1,4})[.,] ?(\d\d)\W{0,2}$/.exec(z.text); return m && m[1] === a ? {t: m[2], c: z.conf} : 0; }).filter(Boolean)[0];
        if (b && b.c >= 75 && /^\d[05789]$/.test(b.t)) { y.text = y.text.replace(/\d+\W*$/, a + '.' + b.t); y.half = 0; y.conf = Math.max(y.conf, b.c); } else y.half = b ? a + '.' + b.t : 1;
        next();
      }, s.up);
    });
  })();
}
function lacks(res) { return ['section', 'brand', 'name'].some(function (k) { return !res.boxes[k].v && !(res.boxes[k].maybe || []).length; }) || /^More than one price/.test(res.boxes.price.why || '') && res.boxes.price.maybe.length === 2 || res.empty.length > 2 || /first letter/.test(res.boxes.name.why || ''); }
function codesOf2(r) {
  if (r.not9) (function () {
    var k = -1; r.pics.forEach(function (p, i) { var c = (p.codes || []).map(normalizeCode); if (k < 0 && c.length && c.indexOf(r.not9) < 0) k = i; });
    if (k >= 0) { if (k > 0) drop9(r, k); r.hand.code = 0; r.not9 = ''; r.stay = ''; }
    else if (r.pics.some(function (p) { return (p.codes || []).some(function (c) { return normalizeCode(c) === r.not9; }); })) r.hand.code = 1;
  })();
  (r.may9 || []).forEach(function (m) { var o = m.w === 'b' && T.all[m.q], c = o && o.codes || []; if (c.length && !r.gun && !r.hand.code && !c.some(function (x) { return normalizeCode(x) === normalizeCode(m.c); })) { r.gun = m.c; m.w = 'x'; } });
  var l = [], sure = {}, sets = r.pics.map(function (p) { return (p.codes || []).map(normalizeCode); }).filter(function (s) { return s.length; });
  r.pics.forEach(function (p) { (p.codes || []).forEach(function (c) { var n = normalizeCode(c); if (l.some(function (x) { return normalizeCode(x) === n; })) sure[n] = 1; else l.push(c); if (p.sure) sure[n] = 1; }); });
  var g = r.gun && goodCode(r.gun), g2 = g && r.gun2 && goodCode(r.gun2), v = r.live && goodCode(r.live), has = function (c) { return c && l.some(function (x) { return normalizeCode(x) === normalizeCode(c); }); };
  var apart = sets.length > 1 && !sets.reduce(function (a, b) { return a.filter(function (x) { return b.indexOf(x) >= 0; }); }).length, two = g2 && !l.length && normalizeCode(g2) !== normalizeCode(g), other = g && l.length && !has(g) || two;
  r.codes = two ? [g, g2] : other ? [g].concat(l) : l;
  r.codeWhy = apart ? 'The pictures show different barcodes. Tap the one of this item.' : two ? 'Two barcodes were read for this tag. Tap the one of this item.' : other ? 'The scanner read one barcode, the picture shows another. Tap the one of this item.' : '';
  r.code = r.stay && has(r.stay) && !apart ? r.stay : apart || other ? '' : g ? g : l.length === 1 ? l[0] : has(v) && r.liveNow ? v : !l.length && v && printed(r, v) ? v : '';
  r.hint = !r.code && !l.length && !two && (v || r.gunx) || '';
  r.codeSure = !!(r.code && (g || normalizeCode(r.code) === normalizeCode(v || '') || sure[normalizeCode(r.code)]));
}
function stayMark(r) { return {maybe: r.codes.filter(function (x) { return normalizeCode(x) !== normalizeCode(r.stay); }).slice(0, 3), why: 'The scanner read another barcode. The one in the picture stays. Is the other one the next tag? Then save this one first.'}; }
function left() { var o = T.gun && T.gunq && T.all[T.gunq]; return !!o && o.st === 'out'; }
function doubt() { var o = T.gun && T.gunq && T.all[T.gunq]; return o && bald(o) ? o : null; }
function bald(o) { return ['read', 'ready', 'look'].indexOf(o.st) >= 0 && o.pics.length > 0 && !o.card.code && !o.hand.code && !o.gun && !(o.codes || []).length; }
function offers(r) { return (r.may9 || []).filter(function (m) { return m.w !== 'x' && !dupOf(m.c, r.id); }).map(function (m) { return m.c; }).filter(function (c, i, l) { return l.indexOf(c) === i; }); }
function scans9(r) {
  list().forEach(function (x) {
    if (x === r || !x.may9 || x.st !== 'ready' && x.st !== 'look' || x.hand.code || x.card.code) return;
    var was = JSON.stringify(x.marks.code || 0);
    codesOf2(x); fill(x); judge(x); if (x.card.code || JSON.stringify(x.marks.code || 0) !== was) put(x);
  });
}
function shows(r, c) { var n = normalizeCode(c); return r.pics.some(function (p) { return (p.codes || []).some(function (x) { return normalizeCode(x) === n; }); }); }
function unscan(r) {
  var l = list().filter(function (x) { return ['read', 'ready', 'look', 'have'].indexOf(x.st) >= 0; });
  l.forEach(function (x) {
    if (!x.gun || !x.pics.length || x.hand.code || shows(x, x.gun) || x !== r && !shows(r, x.gun)) return;
    var o = l.concat(list().filter(function (y) { return y.st === 'send'; })).filter(function (y) { return y !== x && shows(y, x.gun); })[0]; if (!o) return;
    x.gunx = x.gun; x.gunOf = o.name || ''; x.gun = ''; x.gun2 = '';
    codesOf2(x);
    if (x !== r && x.st !== 'read') { if (x.pics.some(function (p) { return !p.lines; })) { x.st = 'read'; x.wait = 0; x.dup = null; x.card.code = ''; } else { fill(x); judge(x); } put(x); }
  });
}
function printed(r, c) {
  var t = String(c).slice(-6);
  return r.pics.some(function (p) { return [p.lines, p.lines2, p.lines3, p.best].some(function (l) { return (l || []).some(function (x) { return String(x.text || x).replace(/\D/g, '').indexOf(t) >= 0; }); }); });
}
function canvasOf(id, then) {
  if (T.cv[id]) { var c = T.cv[id]; delete T.cv[id]; return then(c); }
  picOf(id, function (p) {
    if (!p) return then(null);
    var u = URL.createObjectURL(new Blob([p.b], {type: 'image/jpeg'}));
    imageOf(u, function (im) { URL.revokeObjectURL(u); then(im ? drawn(im, im.naturalWidth, im.naturalHeight, 0, 0, im.naturalWidth, im.naturalHeight) : null); });
  });
}
function imageOf(u, then) { var im = new Image(); im.onload = function () { then(im); }; im.onerror = function () { then(null); }; im.src = u; }
function drawn(src, w, h, x, y, cw, ch) {
  var k = Math.min(1, TAG_LONG / Math.max(cw, ch)), c = document.createElement('canvas');
  c.width = Math.round(cw * k); c.height = Math.round(ch * k);
  try { c.getContext('2d', {willReadFrequently: true}).drawImage(src, x, y, cw, ch, 0, 0, c.width, c.height); } catch (e) { tagErr(e); return null; }
  return c;
}
function shot() {
  var v = VID;
  if (!S.cam || !v || !v.videoWidth) return null;
  var W = v.videoWidth, H = v.videoHeight, b = v.getBoundingClientRect(), k = b.width && b.height ? Math.max(b.width / W, b.height / H) : 0, w = k ? Math.min(W, b.width / k) : W, h = k ? Math.min(H, b.height / k) : H;
  return drawn(v, W, H, (W - w) / 2, (H - h) / 2, w, h);
}
function newRec() { S.tagnp = null; var n = Date.now(), id = 'tag' + n.toString(36) + ('0000' + Math.floor(Math.random() * 1679616).toString(36)).slice(-4); var r = {id: id, at: n, st: 'read', pics: [], hand: {}, marks: {}, codes: [], code: '', tries: 0, lease: 0, card: null, _new: 1}; r.card = newCard(id); return r; }
function take(cv, many, file) {
  if (!cv) return say('warn', 'That picture could not be opened. Take it again.');
  var tray = many || T.many, now = Date.now(), r = T.back && T.all[T.back], add = !!r && r.st !== 'send' && r.st !== 'saved' && r.st !== 'out', odd = add && !file && strange() ? 1 : 0;
  var dq = T.gun && T.gunq;
  if (!add) { r = newRec(); if (dq && (doubt() || left())) { r.may9 = [{c: T.gun, w: 'b', q: T.gunq}]; dq = 1; } else dq = 0; if (T.gun && !dq) { r.gun = T.gun; if (!file && T.live && now - T.live.at < 1500 && T.live.at > T.took) { r.seen = normalizeCode(T.live.code); r.gun2 = T.live.code; } } else if (!file && T.live && now - T.live.at < 1500 && T.live.at > T.took) { r.live = T.live.code; r.liveNow = T.saw === normalizeCode(r.live) ? 1 : 0; if (r.liveNow) r.seen = T.saw; } }
  else if (T.gun) { if (r.gun && r.gun !== T.gun) r.gun2 = r.gun; r.gun = T.gun; }
  var redo = T.redo; T.took = now; T.back = ''; T.redo = 0; T.gun = T.gunq = ''; T.live = T.cand = null;
  var n = r.pics.length ? r.pics[r.pics.length - 1].n + 1 : 0, id = r.id + '/' + n, th = shrink(cv, Math.min(1, 150 / Math.max(cv.width, cv.height)));
  if (add && redo && r.not9 && r.pics.length) { drop9(r, r.pics.length); r.hand.code = 0; }
  var pc = odd ? {n: n, odd: 1} : {n: n}; pc.w9 = pc.t = now; r.pics.push(pc); r.st = 'read'; r.wait = 0; r.slow = 0; r.err = '';
  var t9 = '', re9 = add && redo; if (!r.th || re9 || r.not9) try { t9 = th.toDataURL('image/jpeg', .7); } catch (e) { tagErr(e); }
  if (!r.th || re9) r.th = t9; else if (r.not9 && t9) pc.th = t9;
  T.newest = r.id;
  T.all[r.id] = r; T.cv[id] = cv;
  keepCv();
  cv.toBlob(function (b) {
    if (!b) return stored('This device could not keep it.');
    buf(b, function (a) { if (!a) return stored('x'); put(r, {id: id, b: a}, stored); });
  }, 'image/jpeg', .85);
  function stored(e, gave) {
    delete r._new;
    if (e) { r._un = 1; T.full = 1; if (S.screen === 'tag') { S.msg = {cls: 'warn', text: 'This device could not keep the picture. Save this tag before you close the page.'}; if (!typing()) draw(); } }
    else if (tray && !gave) { signal('fresh'); if (S.screen === 'tag' && !S.card && !many) { S.msg = {cls: 'ok', text: add ? 'Its back is kept.' : 'Picture kept. Next tag.'}; if (!typing()) draw(); } }
    readNext();
  }
  if (!tray) openRec(r.id); else if (!many) { S.msg = null; draw(); }
}
function keepCv() { var k = Object.keys(T.cv); if (T.db) while (k.length > 3) delete T.cv[k.shift()]; }
function files(fl) {
  var l = [].slice.call(fl || []), i = 0;
  if (!l.length) return;
  var many = l.length > 1, bad = 0;
  (function next() {
    if (i >= l.length) { if (many) { S.msg = bad ? {cls: 'warn', text: bad + ' of the pictures could not be opened.'} : {cls: 'ok', text: l.length + ' pictures kept.'}; draw(); } return; }
    var u = URL.createObjectURL(l[i++]);
    imageOf(u, function (im) {
      var cv = im && drawn(im, im.naturalWidth, im.naturalHeight, 0, 0, im.naturalWidth, im.naturalHeight);
      URL.revokeObjectURL(u);
      if (many && !cv) bad++; else take(cv, many, 1);
      setTimeout(next, many ? 60 : 0);
    });
  })();
}
function fileBox(k) {
  if (T.f[k]) return T.f[k];
  var f = document.createElement('input');
  f.type = 'file'; f.accept = 'image/*'; f.id = 'tg_f' + k; f.style.display = 'none';
  if (k === 'cam') f.setAttribute('capture', 'environment'); else f.multiple = true;
  f.addEventListener('change', function () { var l = [].slice.call(f.files); f.value = ''; files(l); });
  document.body.appendChild(f);
  return T.f[k] = f;
}
function tick(v) {
  var now = Date.now();
  if (T.took > now) T.took = 0;
  if (T.tk || S.card || !v || !v.videoWidth || now < T.tkAt && T.tkAt < now + 5000) return;
  T.tk = 1;
  var end = function (l) { T.tk = 0; T.tkMs = Date.now() - now; T.tkAt = Date.now() + Math.min(2500, Math.max(150, T.tkMs * 2)); if (!S.card && S.screen === 'tag') seen(uniq(l)); };
  var d = own();
  if (d) return d.detect(v).then(function (l) { end(l.map(function (x) { return x.rawValue; })); }, function () { T.det = null; end([]); });
  if (!T.zx) { T.tk = 0; T.tkAt = now + 500; if (T.rd === 'on' || T.rd === 'bad') zxing(function () {}); return; }
  var c = shot(); if (!c) return end([]);
  zxRead(c.width > 1000 ? shrink(c, 1000 / c.width) : c, 0, end);
}
function seen(l) {
  var now = Date.now(), c = l.length === 1 ? l[0] : '';
  T.saw = c ? normalizeCode(c) : '';
  var o8 = T.all[T.newest]; if (T.saw || !(now - T.sawAt < 2500)) { if (!T.saw && o8 && o8.st === 'out') o8.seen = ''; if (T.saw) T.sawAt = now; }
  var many = l.length > 1; if (many) T.manyN = (T.manyN || 0) + 1; else T.manyN = 0;
  if (many ? T.manyN >= 2 && !T.pair : T.pair) { T.pair = many; T.live = many ? null : T.live; liveSay(); }
  if (!c) { if (T.live && now - T.live.at > 2500 && !T.live.gun) { T.live = null; liveSay(); } return; }
  if (T.live && normalizeCode(T.live.code) === normalizeCode(c)) { T.live.at = now; T.live.n++; }
  else if (T.cand && normalizeCode(T.cand) === normalizeCode(c)) { T.live = {code: c, at: now, n: 2, since: now, dup: dupOf(c) || seenIn(c)}; liveSay(); if (T.live.dup && !again9()) signal('wrong'); else signal('fresh'); }
  T.cand = c;
  if (T.auto && T.live && !T.live.dup && !T.live.done && !strange() && T.live.n >= 3 && now - T.live.since > 600) { T.live.done = 1; A.tagtake(); }
}
function seenIn(c) { var o = T.all[T.newest]; return o && o.seen && o.seen === normalizeCode(c) ? {tag: o.id, name: o.name || "A tag still to be read", st: o.st} : null; }
function strange() { var b = T.back && T.all[T.back], c = b && !b.only && (b.card.code || b.code); return c && T.live && normalizeCode(c) !== normalizeCode(T.live.code) ? b : null; }
function again9() { var b = T.back && T.all[T.back], n = b && !b.only && T.live ? normalizeCode(T.live.code) : ''; return !!n && [b.card.code, b.code, b.seen].concat(b.codes || []).some(function (x) { return x && normalizeCode(x) === n; }); }
function liveHtml() {
  var v = T.live, d = v && v.dup, sg = strange();
  if (again9() && !T.gun) return '<p class="tg-code">' + (T.redo ? 'This is the tag. Press Take the Picture.' : 'This is the side you did already. Turn it over and press Take the Picture.') + '</p>';
  if (sg) return '<div class="say warn">This barcode is not the one of <b>' + h(sg.name && sg.name.indexOf('?') < 0 ? sg.name : 'the tag before') + '</b>.' + btn('tagnext', 'It Is the Next Tag', 'go') + '</div>';
  var dt = doubt();
  if (dt && dt.st !== 'read') return '<div class="say warn">Barcode ' + h(T.gun) + ' is read. Is it on the tag you just took?' + btn('tagthat', 'Yes, It Is', 'go') + 'If not, take the picture of its tag now.</div>';
  if (T.gun) return '<p class="say ok">Barcode ' + h(T.gun) + ' is read. Now take the picture.</p>';
  if (!v && T.pair) return '<p class="tg-code">There are two barcodes in view. Show only one, or press Take the Picture.</p>';
  if (!v) return T.rd === 'down' && !T.none ? ring('The reader is coming onto this device (the first time only, about 8 MB). You can take pictures already.') : '';
  if (!d) return '<p class="tg-code">Barcode ' + h(v.code) + '</p>';
  var o = d.tag && T.all[d.tag] || T.all[T.last];
  if (o && (o.id === T.last || o.id === T.newest) && (d.tag === o.id || d.key && d.key === o.key)) return '<p class="tg-code">' + (o.st === 'send' || o.st === 'saved' ? 'This tag is saved. Hold up the next one.' : o.st === 'out' ? 'You threw this tag out. Hold up the next one, or press Take the Picture to take it again.' : 'This tag is kept. Hold up the next one.') + '</p>';
  return '<div class="say warn">' + dupWords(d) + (d.key ? btn('prodopen', 'Open It', '', d.key) : d.tag ? btn('tagopen', 'Open It', '', d.tag) : '') + '</div>';
}
function dupWords(d) { return d.tag ? 'You have this tag already: <b>' + h(d.name) + '</b>.' : 'It is on the list already: <b>' + h(d.name) + '</b>. ' + (/^\d/.test(String(d.have)) ? 'It has ' + h(d.have) + '.' : 'It is not counted yet.'); }
function liveSay() { var e = $('tg_live'); if (e) e.innerHTML = liveHtml(); }
function gunCode(c) {
  var g = goodCode(c), r = S.card && S.card.tag && T.all[S.card.tag];
  if (!g) { signal('misread'); return say('warn', 'That was a misread. Scan it again.'); }
  if (r) {
    if (r.st === 'send' || r.st === 'saved') return;
    var had = r.card.code ? [r.card.code] : r.hand.code ? [] : r.marks.code && r.marks.code.maybe.length > 1 ? r.marks.code.maybe : [], n9 = normalizeCode(g), d = dupOf(g, r.id);
    if (had.length && !had.some(function (x) { return normalizeCode(x) === n9; }) && goodCode(had[0])) {
      signal('wrong');
      if (d) return say('warn', 'That barcode is on ' + d.name + '. This tag stays as it is.');
      r.stay = r.card.code && shows(r, had[0]) ? had[0] : ''; r.gun2 = had[0]; r.gun = g; r.hand.code = 0; r.nodup = 0; r.card.code = ''; r.card.dup = ''; r.dup = null; r.gunx = '';
      if (r.st === 'have') r.st = r.pics.some(function (p) { return !p.lines; }) ? 'read' : 'ready';
      codesOf2(r); if (r.codes.length < 2) { r.codes = [g].concat(had); r.code = ''; }
      r.marks.code = {maybe: r.codes.slice(0, 4), why: 'Two barcodes were read for this tag. Tap the one of this item. Is the last one the next tag? Then save this one first.'};
      if (r.stay) { r.code = r.card.code = r.stay; r.codeSure = 1; r.marks.code = stayMark(r); }
      put(r); draw(); return readNext();
    }
    if (!r.card.code && r.st === 'read' && !r.hand.code && r.pics.length) { r.gun = g; r.card.code = g; r.nodup = 0; signal(d ? 'wrong' : 'good'); codesOf2(r); if (r.code) r.card.code = r.code; else r.card.code = ''; put(r); return draw(); }
    r.hand.code = 1; r.nodup = 0; r.card.code = g; r.codeSure = 1; delete r.marks.code; r.card.dup = '';
    signal(d ? 'wrong' : 'good'); if (d) { r.dup = d; if (r.st !== 'read') r.st = 'have'; } else { r.dup = null; if (r.st === 'have') r.st = 'ready'; }
    scans9(r); put(r); return draw();
  }
  var u = dupOf(g), o9 = T.all[T.newest];
  if (!u && o9 && ['read', 'ready', 'look'].indexOf(o9.st) >= 0 && !o9.card.code && !T.back && [o9.seen, o9.live, o9.gun].concat(o9.codes || []).some(function (x) { return x && normalizeCode(x) === normalizeCode(g); })) { if (!o9.gun) o9.gun = g; signal('good'); put(o9); S.msg = {cls: 'ok', text: 'That is the tag you just took. Now the next one.'}; if (!typing()) draw(); return; }
  signal(u ? 'wrong' : 'fresh');
  if (u) { T.gun = ''; T.gunq = ''; T.live = {code: g, at: Date.now(), n: 9, since: Date.now(), dup: u, gun: 1}; }
  else {
    T.gun = g; T.live = null; T.gunq = o9 && !T.back && bald(o9) ? o9.id : '';
    if (T.gunq) { o9.may9 = (o9.may9 || []).concat({c: g, w: 'a'}).slice(-4); if (o9.st !== 'read') { codesOf2(o9); fill(o9); judge(o9); } put(o9); }
  }
  S.msg = null; if (!typing()) draw(); else liveSay();
}
function argsOf(c) {
  var club = c.sec === 'Club Supplies', no = npMarks(c), name = shapeName(c.sec, c.parts || {}, no), size = npSize(c), o;
  if (club) return ['club', c.cat, name, size, c.code || ''];
  var kd = KIND_SECS.indexOf(c.sec) >= 0 ? npKindNow(c) : '', pbs = !boxedSec(c.sec) ? '' : String(perboxNum(c.perbox) || '');
  o = ['pro', c.sec, name, size, c.code || '', kd || '', pbs, c.onbox === '1', c.msrp || c.sell ? {msrp: String(c.msrp || ''), sell: String(c.sell || '')} : ''];
  if (no.length) o.push(no);
  return o;
}
function more(c) { return !!(c.sell && c.msrp) && priceNum(c.sell) > priceNum(c.msrp); }
function stops(r) {
  var c = r.card, club = c.sec === 'Club Supplies', x;
  if (!c.sec) return 'Pick where it goes first.';
  if (club && !c.cat) return 'Pick which part of Club Supplies first.';
  x = npMiss(c); if (x.length) return 'Fill in every part first. Still empty: ' + npWords(c, x) + '.';
  if (c.code && classifyScan(c.code).kind === 'misread') return 'That barcode has a wrong number in it. Check it against the picture, or empty the box.';
  if (!club) {
    x = [['MSRP', c.msrp], ['We Sell', c.sell]].filter(function (p) { return priceNum(p[1]) === null; })[0];
    if (x) return x[0] + ' "' + x[1] + '": ' + priceBad(x[1]);
    if (c.sell && !c.msrp) return 'Fill in MSRP too, or empty We Sell.';
    if (more(c) && r.over !== c.sell + '/' + c.msrp) { r.over = c.sell + '/' + c.msrp; return 'We Sell is more than MSRP. Look at both prices. If they are right, press Save again.'; }
  }
  var d = dupOf(c.code, r.id);
  if (d) { r.nodup = 0; r.dup = d; r.st = 'have'; return d.tag ? 'You have a tag with that barcode already.' : 'That barcode is on the list already.'; }
  var a = argsOf(c), nm = a.slice(0, 4).join('|').toLowerCase(), tw = list().filter(function (o) { return o.id !== r.id && (o.st === 'send' || o.st === 'saved' && Date.now() - o.end < 600000) && o.args && o.args.slice(0, 4).join('|').toLowerCase() === nm; })[0];
  if (tw) return 'You saved that one already: ' + tw.name + '.';
  if (owed(c).length) return 'Still reading: ' + owed(c).join(', ') + '. One moment.';
  if (npCheck(c).indexOf('data-a="newok"') < 0) return 'Answer the question above Save first.';
  if (r.st === 'read' && !c.code && !r.hand.code && !r.nocode && r.pics.some(function (p) { return !p.codes; })) { r.nocode = 1; return 'Its barcode is not read yet. Wait a moment, or tap Save again to leave it out.'; }
  return '';
}
function fullWords(r) { return 'This device is full. Keep this page open until ' + r.name + ' is on the sheet.'; }
function nearOf(c) { var n = shapeName(c.sec, c.parts || {}, npNo(c)); return (c.sec === 'Club Supplies' ? npClub(n) : likeLines(D.items, c.sec, n, npSize(c))).near.map(function (i) { return i.key; }); }
function commit(r) {
  var no = stops(r);
  if (no) { put(r); return no; }
  r.args = argsOf(r.card); r.name = npShown(r.card); r.err = ''; r.dup = null; r.marks = {};
  r.olds = (r.olds || []).concat(r.sat || []).slice(-6);
  r.near = nearOf(r.card);
  r.st = 'send'; r.lease = 0; r.next = 0; r.tries = 0; r.sat = Date.now();
  put(r, null, function (e) { if (e) { S.msg = {cls: 'warn', text: fullWords(r)}; msgShow(); } out(); });
  if (r.card.code && D.todo) D.todo = D.todo.filter(function (t) { return normalizeCode(t.code) !== normalizeCode(r.card.code); });
  return '';
}
function fresh(r) {
  var was = r._w; T.skip = '';
  pull(function () { var o = T.all[r.id]; if (o && o._w !== was && S.screen === 'tag') { signal('wrong'); S.msg = {cls: 'warn', text: (o.name || 'That tag') + ' was changed in another window. This is how it stands now.'}; draw(); } }, 0, 1);
}
function only() { return list().filter(function (r) { return waits(r) && (!T.db || r._un); }).length; }
function save(c) {
  var r = T.all[c.tag];
  if (!r || r.st === 'send' || r.st === 'saved') { S.card = null; return draw(); }
  if (c.dup) return;
  if (T.skip === r.id) return fresh(r);
  var no = commit(r);
  if (no) { say('warn', no); return msgShow(); }
  T.last = r.id; T.savedAt = Date.now();
  signal('good');
  var nx = T.run ? nextOpen(r.id) : null;
  S.card = null;
  S.msg = T.db && !r._un ? {cls: 'ok', text: 'Saved: ' + r.name + '.'} : r._un ? {cls: 'warn', text: fullWords(r)} : {cls: 'warn', text: 'Keep this page open until ' + r.name + ' is on the sheet. This browser keeps nothing.'};
  var tr = S.tagret, mine8 = tr && S.job && S.job.id === tr.jid && normalizeCode(r.card.code || '') === normalizeCode(tr.code);
  if (mine8) { tr.tag = r.id; if (T.db && !r._un) S.msg.text += ' One moment, then you are back in the Delivery.'; }
  if (nx && !mine8) return openRec(nx.id, S.msg);
  T.run = 0;
  draw(); top9();
}
function top9() { window.scrollTo(0, 0); if (HW) { clearTimeout(MSW_T); MSW_T = setTimeout(msgKeep, MSW_MS); MSW = {m: S.msg, s: S.screen, n: MSW_N, top: 1}; } }
function nextOpen(id) { var l = list().filter(function (r) { return r.id !== id && ['ready', 'look', 'have'].indexOf(r.st) >= 0; }); return l[l.length - 1] || null; }
function out() {
  if (T.sending || !D || !D.items || D.lim || !pinOK()) return;
  var now = Date.now(), r = list().filter(function (x) { return x.st === 'send' && !x.nw && !ahead(x.next, now) && !ahead(x.lease, now); }).pop();
  if (!r) return;
  T.sending = r.id;
  claim(r, function (ok) {
    if (!ok) { T.sending = ''; return pull(function () { paint(); }); }
    if (!pinOK()) { T.sending = ''; r.lease = 0; r.tries--; put(r); return; }
    var a = r.args.slice(0, 5).concat([PIN]);
    if (r.args[0] === 'pro') a = a.concat([r.args[5], r.args[6], r.args[7], false, false, r.args[8] || '']).concat(r.args[9] || r.near ? [r.args[9] || ''] : []);
    if (r.near) a = r.args[0] === 'club' ? a.concat(['', '', false, false, false, '', '', r.near]) : a.concat([r.near]);
    if (r.args[0] === 'club') a = ST(a);
    a.own = 1; a.uid = r.id; if (r.tries > 1) a.again = 1;
    paint();
    server('addProduct', a, function (v, got) { T.sending = ''; landed(r, v || {}, got); out(); }, function (m, lost) {
      T.sending = '';
      if (lost || m === BUSY_SHEET || m === FAULT_SAID || m === 'That PIN is not right' || /^Too many tries/.test(m) || !pinOK() || m === DEV_NONE || m === DEV_OFF) { r.lease = 0; r.next = Date.now() + Math.min(60000, 3000 * Math.pow(2, Math.min(5, r.tries - 1))); r.why = lost ? '' : m; put(r); paint(); return true; }
      refused(r, m); out();
      return true;
    }, WRITE_WAIT);
  });
}
function named() {
  if (!D || !D.items || !S.nq) return;
  var q; try { q = S.nq.concat(JSON.parse(ls('nq') || '[]') || []); } catch (e) { q = S.nq; }
  list().forEach(function (r) {
    if (r.st !== 'send' || !r.nw) return;
    var k = normalizeCode(r.nw), ln = lineOf(r.key);
    if (q.some(function (n) { return n && !n.ns && normalizeCode(n.code) === k; })) { r._h = 1; return; }
    r._g = r._g || Date.now();
    if (ln && findLine([ln], r.nw).length) {
      r.st = 'saved'; r.end = Date.now(); r.name = nameOf(ln); r.nw = ''; if (!S.job) S.saved = clock();
      r.err = priceOff({args: ['pro', '', '', '', '', '', '', '', r.card]}, ln);
      rmPics(r); put(r); return paint();
    }
    if (!r._h && !(D.sent > r._g)) return;
    r.err = 'Not saved: its barcode is not on ' + r.name + '. Open it and try again.'; r.nw = ''; r._h = r._g = 0; r.key = ''; r.nodup = 0; r.lease = 0; r.name = npShown(r.card);
    r.dup = dupOf(r.card.code, r.id); r.st = r.dup ? 'have' : 'look'; put(r);
    if (S.msg && /^NOT ATTACHED: /.test(S.msg.text)) { signal('wrong'); paint(); } else hers(r);
  });
}
function landed(r, v, got) {
  r.st = 'saved'; r.end = Date.now(); if (!S.job) S.saved = clock(); r.name = v.name || r.name; r.key = v.key || ''; r.why = ''; r.err = v.kindErr ? 'On the list, but its kind was not saved: ' + v.kindErr : v.other ? 'It is there as you saved it the first time. What you changed after that is not. Open it to change it.' : v.off || '';
  rmPics(r); put(r);
  if (v.other || v.off) { signal('wrong'); if (S.screen === 'tag' && !S.card) { S.msg = {cls: 'warn', text: r.name + ': ' + r.err}; if (!typing()) draw(); } }
  if (v.line) {
    lineIn(v.line);
    if (r.args[4]) lastSet(v.key);
    if (v.key) { S.lastNew = {key: v.key, at: Date.now()}; if (v.kind !== undefined) (D.kindOf = D.kindOf || {})[v.key] = v.kind; }
    quietRead();
  } else if (got) took(got, function () { paint(); back8(r); }); else quietRead();
  if (!back8(r)) paint();
}
function back8(r) {
  var t = S.tagret, k;
  if (!t || t.tag !== r.id || S.screen !== 'tag' || S.card || !S.job || S.job.id !== t.jid || S.hold || S.cw || !r.key || !lineOf(r.key)) return false;
  k = t.code; S.tagret = null; if (S.lkcam) { S.lkcam = 0; closeCam(); }
  S.screen = 'scan'; S.menu = ''; S.last = null; S.ans = null; S.msg = {cls: 'ok', text: 'Added: ' + r.name + '.'};
  onScan(k); window.scrollTo(0, 0); return true;
}
function refused(r, m) {
  var on = /^Already on |already on the list| is a line in .+ already\.$/.test(m);
  if (!on) { r.st = 'look'; r.err = m; r.lease = 0; if (/ has nearly this name\./.test(m)) { r.card.sure = 0; quietRead(); } put(r); return hers(r); }
  var a = []; a.own = 1;
  var tell2 = function () {
    var ln = mine(r);
    if (ln && r.tries > 1) return landed(r, {name: nameOf(ln), key: ln.key, off: priceOff(r, ln) || restOff(r, ln)});
    r.dup = dupOf(r.card.code, r.id) || {key: ln ? ln.key : '', name: ln ? nameOf(ln) : m.replace(/^(Already on |That line is already on the list: )| is a line in .+ already\.$/g, ''), have: ln ? haveOf(ln) : ''};
    r.st = 'have'; r.lease = 0; r.nodup = 0; put(r); hers(r);
  };
  server('getState', a, function (st) { watch(st, 'sheet'); took(st, tell2); }, function () { r.lease = 0; r.next = Date.now() + 5000; put(r); paint(); return true; });
}
function priceOff(r, ln) {
  var p = r.args[0] === 'pro' && r.args[8], m = p ? priceNum(p.msrp) : '', w = p ? priceNum(p.sell) : '', d = function (x) { return '$' + Number(x).toFixed(2); };
  if (typeof m === 'number' && ln.msrp !== m) return 'It is there ' + (typeof ln.msrp === 'number' ? 'at ' + d(ln.msrp) : 'with no price') + ', not at your ' + d(m) + '. Open it to change it.';
  if (typeof w === 'number' && w !== m && ln.sell !== w) return 'It is there, but not with your We Sell of ' + d(w) + '. Open it to change it.';
  if (typeof m === 'number' && w === '' && typeof ln.sell === 'number' && ln.sell < m) return 'It is there with a We Sell of ' + d(ln.sell) + ', and yours had none. Open it to change it.';
  return '';
}
function restOff(r, ln) {
  var a = r.args, n = a[4] && normalizeCode(a[4]), box = n && codeRows(ln).some(function (x) { return normalizeCode(bareCode(x)) === n && bareCode(x) !== String(x).trim(); }), k;
  if (a[0] !== 'pro') return '';
  if (a[6] && String(ln.perbox == null ? '' : ln.perbox) !== a[6]) return 'It is there with ' + (ln.perbox ? ln.perbox + ' in one box' : 'no box size') + ', not your ' + a[6] + '. Open it to change it.';
  if (n && (!!a[7] && boxedSec(a[1]) && !isCase(a[4])) !== !!box) return box ? 'Its barcode is there as the one of the box, not of one item.' : 'Its barcode is there as the one of one item, not of the box.';
  k = kindFor(ln, kindsNow(), D.kindOf);
  return a[5] && k !== a[5] ? 'It is there ' + (k ? 'as ' + k : 'without a kind') + ', not as ' + a[5] + '.' : '';
}
function mine(r) {
  var a = r.args, same = function (x, y) { return flatName(x) === flatName(y); }, bare1 = function (z) { return same(z, '—') ? '' : z; };
  var l = (a[0] === 'club' ? D.club.map(function (c) { return {key: c.key, item: c.item, size: '', codes: c.codes, club: 1, section: c.category}; }) : D.items).filter(function (i) { return same(i.section, a[1]) && same(i.item, a[2]) && (a[0] === 'club' || same(bare1(i.size), bare1(a[3]))); })[0];
  return l && (!a[4] || findLine([l], a[4]).length) ? l : null;
}
function hers(r) {
  signal('wrong');
  if (S.screen === 'tag' && !S.card) { S.msg = {cls: 'warn', text: (r.name || 'One tag') + ' was not saved. It is in the list below.'}; if (!typing()) return draw(); }
  paint();
}
var TAG_CSS = '.v-tag .cam{height:min(54vh,124vw)}.v-tag .cam video{width:100%;height:100%;object-fit:cover}.v-tag .cam .aim{inset:5%;width:auto;height:auto;left:5%;top:5%;right:5%;bottom:5%;transform:none;margin:0}.v-tag .cam .aim u{display:none}' +
  '.tg-take{min-height:76px;font-size:22px}.tg-dock{position:sticky;bottom:calc(8px + env(safe-area-inset-bottom));z-index:4}.tg-dock #tg_live{background:var(--page);border-radius:12px}.tg-dock .say{margin:6px 0}.tg-dock .tg-code{margin:0;padding:6px 10px}.tg-code{margin:8px 0;font-weight:700;color:var(--ok)}.tg-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tg-two button{margin:0}' +
  '.tgr{display:grid;grid-template-columns:64px 1fr;gap:12px;align-items:start;padding:12px 0;border-top:1px solid var(--line)}.tgr img,.tgr i{width:64px;height:64px;object-fit:cover;border-radius:8px;background:var(--soft);display:block}.tgr b{display:block;overflow-wrap:anywhere}.tgr span{display:block;color:var(--mute);margin-top:2px;overflow-wrap:anywhere}.tgr span.w{color:var(--warn);font-weight:700}.tgr span.o{color:var(--ok);font-weight:700}.tgr .tg-b{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}.tgr .tg-b button{margin:0;flex:1 1 90px;width:auto;min-height:48px;padding-left:12px;padding-right:12px}' +
  '.tg-pic{display:flex;gap:8px;overflow-x:auto;margin:0 0 6px}.tg-sum{line-height:1.35;overflow-wrap:anywhere}.tg-sum b{display:block}#np_chk .tg-gap{color:var(--warn);font-weight:700}.tg-pic{margin:0}.tg-pic img{height:84px;width:72px;object-fit:cover;border-radius:10px;border:1px solid var(--line);cursor:zoom-in;background:var(--soft)}.tg-pic.n2{max-width:112px}' +
  '.tg-big{position:fixed;inset:0;z-index:60;background:#000;overflow:auto;-webkit-overflow-scrolling:touch}.tg-big img{display:block;width:180%;max-width:none}.tg-big button{position:fixed;left:16px;right:16px;bottom:16px;width:auto;margin:0}' +
  '.in.tg-ask{border-color:var(--warn);background:var(--warnbg)}.tg-why{margin:6px 0 10px;color:var(--warn);font-weight:700}.tg-why.q9{color:var(--mute);font-weight:400}.tg-side{display:grid;grid-template-columns:auto 1fr;gap:8px;align-items:center}.tg-sb{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;grid-column:2}.tg-sb button{margin:0;min-height:64px;padding:4px 6px;font-size:15px;line-height:1.2;text-align:center}.tg-sb button:only-child{grid-column:1/-1}.tg-why .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.tg-why .chips button{width:auto;min-height:46px;margin:0;padding:8px 16px}' +
  '#np_chk.tg-stick{position:sticky;bottom:0;z-index:5;background:#fff;padding:8px 0 calc(8px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}#np_chk.tg-stick p{margin:0 0 6px}#np_chk.tg-stick button{margin:0}' +
  '.tg-st{display:flex;align-items:center;gap:10px;font-weight:700;margin:8px 0}.tg-tog{display:flex;gap:10px;margin:14px 0 4px}.tg-tog button{margin:0;min-height:48px}' +
  '@media (min-width:900px){.tg-2{display:grid;grid-template-columns:minmax(300px,440px) 1fr;gap:28px;align-items:start}.tg-side{position:sticky;top:12px;display:block}.tg-side .tg-pic,.tg-side .tg-pic.n2{flex-wrap:wrap;max-width:none;margin:0 0 8px}.tg-side .tg-pic img{height:auto;width:auto;max-width:100%;max-height:62vh}.tg-side .tg-pic.n2 img{max-width:48%}.v-tag .cam{height:min(60vh,330px);margin-right:0}.tgr{grid-template-columns:64px 1fr auto}.tgr .tg-b{grid-column:auto;min-width:300px}}' +
  '@media (max-height:480px) and (min-width:520px){.tg-tr{display:block}.tg-tr>div:first-child{display:grid;grid-template-columns:58% 1fr;gap:0 14px;align-items:start}.tg-tr>div:first-child>*{grid-column:1/-1}.tg-tr>div:first-child>.cam{grid-column:1;height:calc(100vh - 80px);max-height:none;margin-right:0}.tg-tr>div:first-child>.tg-dock{grid-column:2;position:static}}';
function css() { if (T.css) return; T.css = 1; var s = document.createElement('style'); s.textContent = TAG_CSS; document.head.appendChild(s); }
function ring(t) { return '<p class="tg-st"><i class="spin"></i>' + h(t) + '</p>'; }
function canCam() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
function rdHtml() {
  var n = list().filter(function (r) { return r.st === 'read'; }).length;
  if (T.none) return '<p class="say warn">This browser cannot read words from a picture. Fill in the boxes yourself beside the picture.</p>';
  if (T.rd === 'bad') return '<p class="say warn">The reader is not on this device yet: no Wi-Fi. Your pictures are kept, and are read when it is here.</p>' + btn('tagrd', 'Get the Reader Again');
  return T.mem ? '<p class="say warn">This browser keeps nothing. Save each tag before you close the page.</p>' : n && T.rd === 'start' ? ring('The reader is starting.') : '';
}
function outSay() {
  var l = list(), n = l.filter(function (r) { return r.st === 'send'; });
  if (!n.length) return '';
  var one = n.length === 1 ? '1 saved item is' : n.length + ' saved items are';
  if (D && D.lim) return '<p class="say warn">' + one + ' waiting. This device may not add products now. Give it back at the desk in Keys and devices, and they go by themselves.</p>';
  if (!pinOK()) return '<p class="say warn">' + one + ' waiting for your PIN.</p>' + btn('tag', 'Type Your PIN');
  return '<p class="tg-st"><i class="spin"></i>' + one + ' going to the sheet' + (n.some(function (r) { return r.tries > 1 || navigator.onLine === false; }) ? '. No answer yet - it is sent again by itself.' : '.') + '</p>';
}
function may9(c, k) { return k === 'code' || k === 'msrp' || k === 'sell' || k === 'cat' || (k === 'Size' ? ['Racquets', 'Strings', 'Shoes', 'Clothing'].indexOf(c.sec) < 0 : (LOOSE[c.sec] || []).indexOf(k) >= 0); }
function has9(c, k) { return !!(k === 'code' ? c.code : k === 'msrp' || k === 'sell' ? c[k] : k === 'Size' ? npSize(c) : k === 'cat' ? c.cat : (c.parts || {})[k]); }
function calm9(r, k) { var m = r.marks[k], c = r.card; return !!m && !m.other && k !== 'sec' && may9(c, k) && !has9(c, k) && !(k === 'code' && m.maybe.length > 1); }
function loud9(r) { return Object.keys(r.marks || {}).filter(function (k) { return !calm9(r, k); }); }
function gaps(c) {
  var r = T.all[c.tag], club = c.sec === 'Club Supplies', o = [], add = function (x) { if (o.indexOf(x) < 0) o.push(x); };
  if (!club && SIZED[c.sec] && !npSize(c) && (c.sec === 'Clothing' || c.sec === 'Shoes' || r && (r.marks.Size || r.st === 'read'))) add('Size');
  Object.keys(r && r.marks || {}).forEach(function (k) { if (['sec', 'code', 'msrp', 'sell', 'Size', 'Brand', 'Name', 'Model'].indexOf(k) < 0 && !(c.parts || {})[k]) add(k === 'Colour' ? 'Color' : k === 'Gen' || k === 'Pattern' || k === 'Part No.' ? 'Details' : k); });
  if (!club && !c.msrp) add('Price');
  if (!c.code) add('Barcode');
  return o;
}
function owed(c) { var r = T.all[c.tag]; return r && r.st === 'read' && !r.wait && !T.none && T.rd !== 'bad' && T.rd !== 'down' && r.pics.length ? gaps(c).filter(function (k) { return k === 'Size' || k === 'Price'; }) : []; }
function owedHtml(c) { var l = owed(c); return l.length ? '<p class="tg-st"><i class="spin"></i>Still reading: ' + h(l.join(', ')) + '. One moment.</p>' : ''; }
function others(c) { var r = T.all[c.tag], l = Object.keys(r && r.marks || {}).filter(function (k) { return r.marks[k].other && !r.marks[k].pack; }).map(function (k) { return k === 'Colour' ? 'Color' : k === 'msrp' ? 'Price' : k === 'sell' ? 'We Sell' : k; }); return l.length ? '<p class="tg-gap">Not as on the tag: ' + h(l.join(', ')) + '.</p>' : r && r.marks && r.marks.msrp && r.marks.msrp.pack ? '<p class="tg-gap">The price is the one of the other pack.</p>' : ''; }
function foot(c) {
  var pr = c.sec === 'Club Supplies' ? '' : c.msrp ? '$' + c.msrp + (c.sell ? ', we sell $' + c.sell : '') : 'no price';
  return '<p class="tg-sum"><b>' + h(packWhole(npShown(c))) + '</b>' + h([pr, c.code || 'no barcode'].filter(Boolean).join(' \u00b7 ')) + '</p>' + others(c) + (owedHtml(c) || btn('newok', 'Save & Next Tag', 'go'));
}
function clean(r) { return r.st === 'ready' && !loud9(r).length && npCheck(r.card).indexOf('data-a="newok"') >= 0 && !(r.card.sell && !r.card.msrp) && !more(r.card); }
function blanks(r) {
  var l = r.key && r.args && r.args[0] === 'pro' && D && lineOf(r.key); if (!l) return '';
  return [/^(Clothing|Shoes)$/.test(l.section) && !String(l.size == null ? '' : l.size).replace('\u2014', '').trim() && 'Size', typeof l.msrp !== 'number' && 'Price', !codesOf(l).length && 'Barcode'].filter(Boolean).join(', ');
}
function rowHtml(r) {
  var c = r.card, st = '', b = '', nm = r.name || (r.st === 'read' ? 'New tag' : 'No name yet'), pr = c.msrp ? ' · $' + c.msrp + (c.sell ? ', we sell $' + c.sell : '') : '';
  if (r.st === 'saved' && r.key && D && lineOf(r.key)) nm = nameOf(lineOf(r.key));
  if (r.st === 'read') { st = '<span>' + (T.reading === r.id ? 'Reading the words' : r.wait ? 'Waits for the reader' : 'Waits its turn') + '</span>'; b = btn('tagopen', 'Open', '', r.id); }
  else if (r.st === 'ready') { var cl = clean(r); st = '<span' + (cl ? '' : ' class="w"') + '>' + (cl ? 'Ready' : 'Look at it first') + h((c.code ? ' · ' + c.code : ' · no barcode') + (pr || (c.sec && c.sec !== 'Club Supplies' ? ' · no price' : ''))) + '</span>'; b = (cl ? btn('tagsave', 'Save', 'go', r.id) : '') + btn('tagopen', cl ? 'Open' : 'Review', cl ? '' : 'go', r.id) + btn('tagout', 'Throw Out', 'quiet', r.id); }
  else if (r.st === 'look') { st = '<span class="w">' + h(r.err) + '</span>'; b = btn('tagopen', 'Review', 'go', r.id) + btn('tagout', 'Throw Out', 'quiet', r.id); }
  else if (r.st === 'have') { nm = r.dup && r.dup.name || nm; st = '<span class="w">' + (r.dup && r.dup.tag ? 'You have this tag already' : 'On the list already') + '</span>'; b = btn('tagopen', 'Open', '', r.id) + btn('tagout', 'Throw Out', 'quiet', r.id); }
  else if (r.st === 'send') st = '<span>' + (T.sending === r.id ? 'Going to the sheet' : r.why ? h(r.why) : 'Saved here, waits for the sheet') + '</span>';
  else if (r.st === 'saved') { var off9 = r.key && D && D.sent >= r.end && !lineOf(r.key); st = (off9 ? '<span class="w">It was put on the list. It is not there under this name now.</span>' : '<span class="o">On the list</span>') + (r.err ? '<span class="w">' + h(r.err) + '</span>' : '') + (blanks(r) ? '<span class="w">Still empty: ' + h(blanks(r)) + '.</span>' : ''); b = (r.key && lineOf(r.key) ? btn('prodopen', 'Open It', '', r.key) : '') + (r.args && r.args[0] === 'pro' && SIZED[r.args[1]] ? btn('tagsame', 'Same Again, Other Size', '', r.id) : ''); }
  else { st = '<span>Thrown out</span>'; b = btn('tagundo', 'Put It Back', '', r.id); }
  return '<div class="tgr">' + (r.th ? '<img alt="" src="' + r.th + '">' : '<i></i>') + '<div><b>' + h(nm) + '</b>' + st + '</div>' + (b ? '<div class="tg-b">' + b + '</div>' : '') + '</div>';
}
function listHtml() {
  var l = list(), w = l.filter(function (r) { return ['read', 'ready', 'look', 'have'].indexOf(r.st) >= 0; }), s = l.filter(function (r) { return r.st === 'send' || r.st === 'saved'; }).sort(function (a, b) { return (b.end || 9e15) - (a.end || 9e15); }), o = l.filter(function (r) { return r.st === 'out'; });
  var k = w.filter(clean), all = S.all.tagl;
  return rdHtml() + outSay() + (w.length ? '<h2>Still to Save: ' + w.length + '</h2>' + (k.length > 1 ? btn('tagall', 'Save All ' + k.length + ' Ready', 'go', null, 'Look over their names and prices below first.') : '') + w.map(rowHtml).join('') : '') +
    (s.length ? '<h2>Saved</h2>' + (all ? s : s.slice(0, 6)).map(rowHtml).join('') + (s.length > 6 && !all ? btn('all', 'Show All ' + s.length, '', 'tagl') : '') : '') + (o.length ? '<h2>Thrown Out</h2>' + o.slice(0, 5).map(rowHtml).join('') : '');
}
function paint() {
  if (S.screen !== 'tag' || !T.up) return;
  if (PTR) { clearTimeout(T.pt); T.pt = setTimeout(paint, 250); return; }
  if (S.card) { var e = $('tg_st'), r = T.all[S.card.tag]; if (e && r) e.innerHTML = statHtml(r); return; }
  var l = $('tg_list'); if (l) l.innerHTML = listHtml();
}
function trayView() {
  var b = T.back && T.all[T.back], cam = S.lkcam && (S.cam || S.camTry || CAM.busy), sm = T.last && T.all[T.last], o = bar('Add Product', '', 1) + msg() + addBar('tag', '');
  if (b) o += '<p class="say ok">' + (T.redo ? 'Once more: the whole tag, flat and close, with no light shining on it.' : (b.only ? 'Now the tag of the other size: ' : 'Now the other side of: ') + h(b.name && b.name.indexOf('?') < 0 ? b.name : b.name && b.only ? b.name.replace(/ \u00b7 \?/g, '') : 'this tag')) + '</p>';
  o += '<div class="tg-2 tg-tr"><div>';
  if (cam) o += '<div class="cam" id="camslot"><div class="aim"><i></i><i></i><i></i><i></i><u></u></div><div class="cap" id="capt">' + camCap() + '</div><div class="tools" id="camx">' + camTools() + '</div></div><div class="tg-dock"><div id="tg_live" aria-live="polite">' + liveHtml() + '</div>' + btn('tagtake', 'Take the Picture', 'go tg-take') + '</div>';
  else o += '<div id="tg_live">' + liveHtml() + '</div>' + (canCam() ? btn('tagcam', 'Use the Camera', 'go tg-take') : btn('tagphone', 'Take a Picture', 'go tg-take'));
  if (!b && sm && sm.args && sm.args[0] === 'pro' && SIZED[sm.args[1]] && (sm.st === 'send' || sm.st === 'saved')) { o += btn('tagsame', 'Same Again, Other Size', '', sm.id, sm.name); var nr = near9(sm); if (nr.length) o += '<p class="now">Same again, in size:</p><div class="grid">' + nr.map(function (z) { return btn('tagclone', z, '', sm.id + '|' + z); }).join('') + '</div>'; }
  o += '<div class="tg-two">' + (canCam() && (TOUCH || S.camAsk) ? btn('tagphone', 'Use the Phone\'s Camera') : '') + btn('tagfile', 'Choose Pictures') + '</div>';
  if (b) o += btn('tagopen', b.only ? 'Pick the Size by Hand' : 'Never Mind', '', b.id) + (husk(b) ? btn('tagnot', 'Never Mind', 'quiet') : '');
  else {
    o += '<div class="tg-tog">' + btn('tagmany', 'One by One', T.many ? '' : 'on go', '') + btn('tagmany', 'Batch (10+ Tags)', T.many ? 'on go' : '', '1') + '</div>' +
      (cam ? btn('tagauto', T.auto ? 'Takes by Itself: On' : 'Takes by Itself: Off', 'quiet', null, T.auto ? 'Hold the tag still: once its barcode is read, the picture is taken.' : 'When it is on, the picture is taken once the barcode is read.') : '');
  }
  return o + '</div><div id="tg_list">' + listHtml() + '</div></div>';
}
function picsHtml(r) {
  var o = r.pics.map(function (p) { var id = r.id + '/' + p.n; return '<img data-a="tagbig" data-v="' + h(id) + '" data-tg="' + h(id) + '" alt="The picture of the tag" src="' + (T.url[id] || r.th || '') + '">'; }).join('');
  if (o) setTimeout(function () { r.pics.forEach(function (p) { showPic(r.id + '/' + p.n); }); }, 0);
  return o ? '<div class="tg-pic' + (r.pics.length > 1 ? ' n2' : '') + '">' + o + '</div>' : '';
}
function showPic(id) {
  if (T.url[id]) return;
  picOf(id, function (p) {
    if (!p || T.url[id]) return;
    Object.keys(T.url).forEach(function (k) { if (k.split('/')[0] !== id.split('/')[0]) { URL.revokeObjectURL(T.url[k]); delete T.url[k]; } });
    T.url[id] = URL.createObjectURL(new Blob([p.b], {type: 'image/jpeg'}));
    [].forEach.call(document.querySelectorAll('[data-tg="' + id + '"]'), function (e) { e.src = T.url[id]; });
  });
}
function statHtml(r) {
  if (r.st === 'read') return T.none || r.wait && T.rd === 'bad' ? rdHtml() : T.rd === 'down' ? ring('The reader is coming onto this device, the first time only. You can fill in the boxes already.') : ring('Reading the words. You can fill in the boxes already.');
  return r.err && !(/^No words/.test(r.err) && (blank(r) && (!r.card.sec || r.card.pick) || S.msg && S.msg.text === r.err)) ? '<p class="say warn">' + h(r.err) + '</p>' : '';
}
function markHtml(k, m, q) { return '<div class="tg-why' + (q ? ' q9' : '') + '" data-mk="' + h(k) + '">' + h(m.why || 'Not sure. Check it.') + (m.maybe.length ? '<div class="chips">' + m.maybe.map(function (v) { return btn('tagmaybe', (k === 'msrp' || k === 'sell' ? '$' : '') + v, '', k + '|' + v); }).join('') + '</div>' : '') + (k === 'Brand' ? '<div class="chips">' + btn('tagmaybe', 'No Brand on It', 'quiet', 'Brand|No Brand') + '</div>' : '') + '</div>'; }
function mark1(o, k, m, q) {
  var id = 'np_p' + (k === 'Gen' || k === 'Pattern' || k === 'Part No.' ? (o.indexOf('id="np_pRest"') >= 0 ? 'Rest' : k.replace(/[^A-Za-z]/g, '')) : k.replace(/[^A-Za-z]/g, '')), i = o.indexOf('data-a="npset" data-v="' + h(k) + '|'), j, e;
  if (i >= 0) { j = o.lastIndexOf('<div class="grid', i); return o.slice(0, j) + markHtml(k, m, q) + o.slice(j); }
  i = o.indexOf('<input id="' + id + '" class="in"'); if (i < 0) return o;
  e = o.indexOf('>', i); while (e >= 0 && o.slice(i, e).split('"').length % 2 === 0) e = o.indexOf('>', e + 1);
  return o.slice(0, i) + o.slice(i, e + 1).replace('class="in"', q ? 'class="in"' : 'class="in tg-ask"') + markHtml(k, m, q) + o.slice(e + 1);
}
function inBox(id, lab, v, ph, mode, m, k, q) {
  return '<div><label class="lab" for="' + id + '">' + h(lab) + '</label><input id="' + id + '" class="in' + (m && !q ? ' tg-ask' : '') + '" autocomplete="off" enterkeyhint="done" inputmode="' + mode + '" placeholder="' + h(ph) + '" value="' + h(v || '') + '">' + (m ? markHtml(k, m, q) : '') + '</div>';
}
function cardView(c) {
  var r = T.all[c.tag], head = bar('Add Product', '', 1) + addBar('tag', ''), o, side, i;
  if (!r) { S.card = null; return trayView(); }
  if (c.dup) return CARD.newp(c);
  if (r.st === 'send' || r.st === 'saved') { S.card = null; return trayView(); }
  side = '<div class="tg-side">' + picsHtml(r) + '<div class="tg-sb">' + btn('tagadd', !r.pics.length ? 'Take Its Picture' : r.pics.length > 1 ? 'Another Picture of It' : 'Take Its Other Side') + (r.pics.length && !(blank(r) && (!c.sec || c.pick)) ? btn('tagagain', 'Take It Again') : '') + btn('tagout', 'Throw Out', '', r.id) + '</div></div>';
  if (r.st === 'have' && r.dup) {
    o = '<div class="say warn">' + dupWords(r.dup) + '</div>' + (r.dup.key ? btn('prodopen', 'Open It', 'go', r.dup.key) : r.dup.tag ? btn('tagopen', 'Open That One', 'go', r.dup.tag) : '') +
      (r.dup.tag && r.pics.length && ['read', 'ready', 'look'].indexOf((T.all[r.dup.tag] || {}).st) >= 0 ? btn('tagfuse', 'Put the Two Together', '', null, 'The front and the back of one tag.') : '') + btn('tagout', 'Next Tag', r.dup.key || r.dup.tag ? '' : 'go', r.id, r.pics.length ? 'This picture is thrown out. Nothing is added twice.' : 'What you typed here is thrown out. Nothing is added twice.') +
      btn('taggo', 'It Is Another Item', 'quiet', null, 'The barcode is left out, and the words are read.');
    side = '<div class="tg-side">' + picsHtml(r) + (r.pics.length ? '' : btn('tagadd', 'Take Its Picture')) + '</div>';
    return head + msg() + '<div class="tg-2">' + side + '<div>' + o + '</div></div>' + bigHtml();
  }
  var mk = r.marks || {}, club = c.sec === 'Club Supplies';
  if (!c.sec || c.pick) {
    var ms = mk.sec ? mk.sec.maybe.map(function (s) { return s === 'Club' ? 'Club Supplies' : s; }) : [], all = npSecs();
    o = (blank(r) ? (S.msg && /^No words/.test(S.msg.text) || /^(The (barcode|words|picture)|One picture) /.test(r.err) ? '' : '<p class="say warn">No words could be read in this picture. Take it again nearer and in better light, or fill in the boxes yourself.</p>') + btn('tagagain', 'Take It Again', 'go') : '') + '<h2>Where Does It Go?</h2>' + (ms.length ? '<p class="q">It looks like one of these:</p><div class="grid">' + ms.map(function (s) { return btn('tagsec', secName(s), 'go', s); }).join('') + '</div><p class="q">Or:</p>' : '') +
      '<div class="grid">' + all.filter(function (s) { return ms.indexOf(s) < 0; }).map(function (s) { return btn('tagsec', secName(s), c.sec === s && !c.balls ? 'on' : '', s); }).join('') + (all.indexOf('Balls') < 0 ? btn('tagsec', 'Balls', c.balls ? 'on' : '', 'Balls') : '') + '</div>' + (c.balls ? '<label class="lab">Which balls?</label><div class="grid">' + btn('npballs', 'Pro Shop Cans', '', 'shop') + btn('npballs', 'Club or Court Cases', '', 'club') + '</div>' : '') + (c.pick ? btn('tagsec', 'Never Mind', 'quiet', c.sec) : '');
  } else {
    c.optMark = loud9(r).some(function (k) { return k !== 'sec' && may9(c, k); }) ? 1 : 0;
    o = CARD.newp(c);
    i = o.indexOf('Change any box.</p>'); if (i >= 0) o = o.slice(i + 19);
    o = o.replace(btn('npback', 'Back'), '');
    Object.keys(mk).forEach(function (k) { if (['sec', 'code', 'msrp', 'sell'].indexOf(k) < 0) o = mark1(o, k, mk[k], calm9(r, k)); });
    var far9 = c.code && r.gun && !mk.code && !r.hand.code && r.pics.length && r.st !== 'read' && normalizeCode(c.code) === normalizeCode(r.gun) && !shows(r, c.code) && !r.pics.some(function (p) { return (p.lines || []).some(function (l) { return String(l.text || '').replace(/\D/g, '').indexOf(String(c.code).replace(/\D/g, '').slice(-11)) >= 0; }); });
    var mine2 = inBox('tg_code', 'Barcode', c.code, 'Scan it or type it', 'numeric', mk.code, 'code', calm9(r, 'code')) + (far9 ? '<p class="q">From the scanner. The picture does not show it.</p>' : '') + (club ? '' : '<div class="grid">' + inBox('tg_msrp', 'MSRP', c.msrp, 'If it has one', 'decimal', mk.msrp, 'msrp', calm9(r, 'msrp')) + inBox('tg_sell', 'We Sell', c.sell, 'Only if it is less', 'decimal', mk.sell, 'sell', calm9(r, 'sell')) + '</div>');
    o = o.replace('<!--tg-->', function () { return mine2; });
    o = '<p class="q">It goes in <b>' + h(club ? 'Club Supplies' : secName(c.sec)) + '</b>. <button class="quiet2" data-a="tagpick">Change</button></p>' + (mk.sec && mk.sec.maybe.length ? '<p class="tg-why" data-mk="sec">The pictures do not agree on where it goes. Tap the right one.</p><div class="grid">' + mk.sec.maybe.map(function (s) { s = s === 'Club' ? 'Club Supplies' : s; return btn('tagsec', secName(s), '', s); }).join('') + '</div>' : '') + (r.notes && r.notes.length ? '<p class="q">' + h(r.notes.join(' ')) + '</p>' : '') + o;
  }
  o += '<h2>More</h2>' +
    (r.pics.length && T.key ? btn('tagbest', T.asking ? 'Reading It Again' : 'Read It Again, Better', '', null, 'A second reader looks at the picture. It leaves this device for that.') : '') +
    (T.paste === r.id ? '<label class="lab" for="tg_text">The words on the tag</label><textarea id="tg_text" class="in" rows="5" placeholder="Paste or type them here"></textarea>' + btn('tagtext', 'Fill the Boxes From These Words', 'go') : btn('tagpaste', 'Type or Paste the Tag\'s Words', 'quiet')) + (husk(r) ? btn('tagnot', 'Never Mind', 'quiet') : btn('taglater', 'Leave It for Later', 'quiet'));
  setTimeout(stick, 0);
  return head + msg() + '<div class="tg-2">' + side + '<div><div id="tg_st" aria-live="polite">' + statHtml(r) + '</div>' + o + '</div></div>' + bigHtml();
}
function blank(r) { return r.st !== 'read' && !r.paste && r.pics.length && r.pics.every(function (p) { return p.lines && wordsIn(p.best || p.lines) < 3; }); }
function bigHtml() { return T.big ? '<div class="tg-big"><img data-tg="' + h(T.big) + '" alt="The picture of the tag" src="' + (T.url[T.big] || '') + '">' + btn('tagbig', 'Close', 'go', '') + '</div>' : ''; }
function stick() { var e = $('np_chk'); if (e) e.className = /data-a="newok"/.test(e.innerHTML) && e.innerHTML.length < 900 || /Still to fill in/.test(e.innerHTML) ? 'tg-stick' : ''; var r = cardRec(), y = window.pageYOffset || 0; if (e && r && r.st !== 'read' && T.shown !== r.id && !typing()) { T.shown = r.id; if (y < 10) T.tapAt = Date.now(); } if (e && T.tapAt && Date.now() - T.tapAt < 1500) clear9(e); }
function clear9(e) {
  T.tapAt = 0; if (e.className !== 'tg-stick' || !e.getBoundingClientRect || !document.querySelectorAll) return;
  var top = e.getBoundingClientRect().top, l = document.querySelectorAll('.tg-why[data-mk]'), i, a, n, b;
  for (i = 0; i < l.length; i++) {
    a = l[i].getBoundingClientRect(); n = l[i].nextElementSibling; b = n && /^grid/.test(n.className) ? n.getBoundingClientRect() : a; if (!a.height || a.top < 0) continue;
    if (b.bottom > top - 8 && a.top < top + 60) window.scrollBy(0, Math.min(b.bottom - top + 12, a.top - 8));
    return;
  }
}
function view() {
  css();
  if (!T.up) return bar('Add Product', '') + msg() + addBar('tag', '') + '<p class="q">Opening - one moment.</p>';
  if (T.named && !S.card) {
    var n = T.all[T.named.id]; if (n && S.msg && /^Attached/.test(S.msg.text)) { n.st = 'send'; n.nw = n.card.code; n.key = T.named.key; n.name = nameOf(lineOf(n.key) || {item: n.name}); n.why = n.err = ''; n._h = (S.nq || []).some(function (x) { return normalizeCode(x.code) === normalizeCode(n.nw); }) ? 1 : 0; n.olds = (n.olds || []).concat(n.sat || []).slice(-6); n.sat = Date.now(); put(n); T.named = null; }
  }
  return S.card && S.card.tag ? cardView(S.card) : S.card ? CARD[S.card.t](S.card) : trayView();
}
function refresh(r) {
  if (S.screen !== 'tag') return;
  if (!S.card) return paint();
  if (S.card.tag !== r.id) return;
  var a = document.activeElement, on = a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.id && a.id !== 'lk';
  if (!on || r.st === 'have') return draw();
  var c = r.card;
  [].forEach.call(document.querySelectorAll('#app [data-np]'), function (e) {
    var k = e.getAttribute('data-np'), v = k === 'Size' ? c.size : k === 'Rest' ? npRest(c) : c.parts[k];
    if (e !== a && !r.hand[k]) { e.value = v || ''; e.defaultValue = v || ''; }
  });
  [['tg_code', 'code'], ['tg_msrp', 'msrp'], ['tg_sell', 'sell']].forEach(function (p) { var e = $(p[0]); if (e && e !== a && !r.hand[p[1]]) { e.value = c[p[1]] || ''; e.defaultValue = e.value; } });
  chk(); T.owe = 1; paint();
}
function chk() { var c = S.card, e = $('np_chk'), n = $('np_as'); if (!c || !c.sec) return; if (n) n.innerHTML = h(packWhole(npShown(c))); if (e) { e.innerHTML = npCheck(c); stick(); } }
function openRec(id, m) {
  var r = T.all[id];
  if (!r) return draw();
  if (r.st === 'send' || r.st === 'saved') { S.card = null; return draw(); }
  free(r);
  var g9 = T.back === id && !r.card.code ? T.gun : ''; if (T.gun && !g9 && !m && !dupOf(T.gun)) m = {cls: 'warn', text: 'Barcode ' + T.gun + ' was put away. Scan it again with its own tag.'}; T.gun = T.gunq = '';
  S.card = r.card; S.msg = m || null; S.sure = 0; T.big = 0; T.back = ''; T.paste = ''; r.card.pick = 0;
  if (T.key === null && r.pics.length) { T.key = false; var a = []; a.own = a.tag = 1; server('tagKey', a, function (v) { T.key = !!(v && v.key); if (T.key && S.card && S.card.tag && !typing()) draw(); }, function () { T.key = null; return true; }); }
  if (g9) gunCode(g9); else draw();
  window.scrollTo(0, 0);
  readNext();
}
function keepCard(now) {
  var c = S.card, r = c && c.tag && T.all[c.tag];
  if (!r || r.st === 'send' || r.st === 'saved') return;
  clearTimeout(T.kt);
  if (now === true) { if (r._w !== sig(r)) put(r); return; }
  T.kt = setTimeout(function () { if (r.st !== 'send' && r.st !== 'saved' && T.all[r.id] === r) { r.name = r.card.sec ? npShown(r.card) : r.name; put(r); } }, 350);
}
function cardRec() { return S.card && S.card.tag && T.all[S.card.tag] || null; }
function byHand(k) { var r = cardRec(); if (!r) return; r.hand[k] = 1; if (r.marks[k]) delete r.marks[k]; keepCard(); }
function late() { return T.savedAt && just(T.savedAt, 900); }
function just(t, ms) { var d = Date.now() - t; return d >= 0 && d < ms; }
document.addEventListener('click', function (e) { if (S.screen === 'tag' && late()) { e.preventDefault(); e.stopPropagation(); } }, true);
A.tagcam = function () { S.lkcam = 1; S.camTry = 1; ls('tagcam', '1'); S.msg = null; draw(); openCam(); };
A.tagphone = function () { fileBox('cam').click(); };
A.tagfile = function () { fileBox('pick').click(); };
A.tagtake = function () {
  if (T.took && just(T.took, 350) || late()) return;
  var c = shot();
  if (!c) return say('warn', 'The camera is still opening. One moment.');
  take(c);
};
A.tagnext = function () { T.back = ''; T.redo = 0; S.msg = null; A.tagtake(); };
A.tagthat = function () {
  var o = doubt(), g = T.gun; if (!o) return draw();
  T.gun = T.gunq = ''; o.gun = g; codesOf2(o); if (o.st !== 'read') { fill(o); judge(o); } put(o); scans9(o);
  signal('good'); S.msg = {cls: 'ok', text: 'It is on that tag now. Next tag.'}; draw();
};
A.tagmany = function (v) { T.many = v ? 1 : 0; ls('tagmany', v || ''); draw(); top9(); };
A.tagauto = function () { T.auto = T.auto ? 0 : 1; ls('tagauto', T.auto ? '1' : '0'); draw(); };
A.tagrd = function () { T.rd = ''; list().forEach(function (r) { r.wait = 0; }); reader(function () { readNext(); }); draw(); };
A.tagopen = function (v) { T.run = S.card ? 0 : 1; openRec(v); };
A.taghand = function () { if (late()) return; if (S.tagnp) { if (T.gun && !S.tagnp.code && !doubt()) S.tagnp.code = T.gun; T.gun = T.gunq = ''; T.run = 0; return A.newprod(); } var r = newRec(); delete r._new; r.st = 'ready'; if (doubt() || left()) { r.may9 = [{c: T.gun, w: 'b', q: T.gunq}]; r.marks.code = {maybe: [T.gun], why: 'Scanned after the picture of the tag before. Tap it if it is on this one.'}; } else if (T.gun) { r.gun = T.gun; r.card.code = T.gun; r.code = T.gun; r.codeSure = 1; } T.gun = T.gunq = ''; T.run = 0; put(r); openRec(r.id); };
A.tagsave = function (v) { var r = T.all[v]; if (!r || r.st !== 'ready') return; var no = commit(r); if (no) return openRec(v, {cls: 'warn', text: no}); T.last = r.id; T.savedAt = Date.now() - 400; signal('good'); say('ok', 'Saved: ' + r.name + '.'); };
A.tagall = function () {
  var l = list().filter(clean).reverse(), n = 0, bad = 0;
  l.forEach(function (r) { if (commit(r)) bad++; else n++; });
  signal(bad ? 'wrong' : 'good');
  say(bad ? 'warn' : 'ok', 'Saved: ' + n + '.' + (bad ? ' Still to look at: ' + bad + '.' : ''));
};
A.tagout = function (v) {
  var r = T.all[v]; if (!r || r.st === 'send' || r.st === 'saved') return;
  r.was = r.st; r.st = 'out'; r.end = T.sawAt = Date.now(); put(r);
  if (T.back === r.id) { T.back = ''; T.redo = 0; }
  list().forEach(function (x) { if (x.st === 'have' && x.dup && x.dup.tag === r.id) free(x); });
  readNext();
  var nx = T.run && S.card ? nextOpen(r.id) : null;
  var up9 = !!S.card; S.card = null; if (nx) return openRec(nx.id, {cls: 'ok', text: 'Thrown out. Here is the next one.'});
  S.msg = {cls: 'ok', text: 'Thrown out. It can be put back for a day.'}; draw(); if (up9) top9();
};
A.tagundo = function (v) { var r = T.all[v]; if (!r || r.st !== 'out') return; r.st = r.was === 'read' ? 'read' : 'ready'; if (r.st === 'ready') judge(r); put(r); S.msg = {cls: 'ok', text: 'It is back.'}; draw(); readNext(); };
A.taglater = function () { var r = cardRec(); keepCard(true); S.card = null; S.msg = r && (!T.db || r._un) ? {cls: 'warn', text: 'It waits in the list, but only while this page is open. Save it before you close the page.'} : {cls: 'ok', text: 'Kept. It waits in the list.'}; draw(); top9(); };
A.tagnot = function () { var r = cardRec() || T.back && T.all[T.back]; if (S.card) keepCard(true); if (r && !husk(r)) return S.card ? A.taglater() : openRec(r.id); T.back = ''; T.redo = 0; S.card = null; S.msg = null; if (r) gone(r); draw(); top9(); };
(function () { var was = A.reload; if (was) A.reload = function (v) { var n = only(); if (n && !(Date.now() - T.relAt < 15000)) { T.relAt = Date.now(); say('warn', (n === 1 ? 'A tag is' : n + ' tags are') + ' kept only in this page and would be lost. Save first and wait until the sheet has it. Tap again to reload all the same.'); return msgShow(); } was(v); }; })();
A.tagagain = function () { A.tagadd(); T.redo = 1; draw(); };
A.tagadd = function () { var r = cardRec(); if (!r) return; keepCard(true); T.redo = 0; T.back = r.id; S.card = null; S.msg = null; if (canCam() && !S.lkcam && (TOUCH || ls('tagcam'))) A.tagcam(); else draw(); top9(); };
A.tagpick = function () { S.card.pick = 1; draw(); window.scrollTo(0, 0); };
A.tagsec = function (v) {
  var r = cardRec(), c = S.card; if (!r || !v) return;
  if (v === 'Balls' && npSecs().indexOf(v) < 0) { c.balls = 1; S.msg = null; return draw(); }
  c.pick = 0; c.balls = 0;
  if (v !== c.sec) {
    Object.keys(c.no || {}).forEach(function (k) { delete r.hand[k]; }); c.no = {};
    var keep = c.parts, kp = r.kept = r.kept || {}; ['msrp', 'sell'].forEach(function (k) { if (r.hand[k] && c[k]) kp[k] = c[k]; }); if (r.hand.Size && c.size) kp.size = [c.sec, c.size];
    c.sec = v; r.hand.sec = 1; delete r.marks.sec; c.parts = {}; c.sure = 0; c.dup = '';
    (SHAPE[v] || ['Name']).forEach(function (k) { c.parts[k] = r.hand[k] ? keep[k] || '' : ''; });
    if (!SIZED[v] || !r.hand.Size) c.size = ''; if (!c.size) delete r.hand.Size;
    if (kp.size && kp.size[0] === v) { c.size = kp.size[1]; r.hand.Size = 1; }
    if (v === 'Club Supplies') { c.msrp = c.sell = ''; delete r.hand.msrp; delete r.hand.sell; } else ['msrp', 'sell'].forEach(function (k) { if (kp[k] && !c[k]) { c[k] = kp[k]; r.hand[k] = 1; } });
    fill(r);
  } else if (r.marks && r.marks.sec) { r.hand.sec = 1; delete r.marks.sec; if (r.st !== 'read') fill(r); }
  put(r); S.msg = null; draw(); window.scrollTo(0, 0);
};
A.tagmaybe = function (v) {
  var i = v.indexOf('|'), k = v.slice(0, i), x = v.slice(i + 1), c = S.card, r = cardRec(); if (!r) return;
  if (k === 'code') { c.code = x; r.codeSure = 1; r.dup = dupOf(x, r.id); if (r.dup && r.st !== 'read') r.st = 'have'; scans9(r); }
  else if (k === 'msrp' && !r.only && !c.sell && +c.msrp && +r.old9 === +x && +x > +c.msrp) { c.sell = c.msrp; c.msrp = x; byHand('sell'); }
  else if (k === 'msrp' && !c.sell && !c.msrp && !r.only && +r.old9 > +x && r.hand.sell !== 1) { c.msrp = r.old9; c.sell = x; byHand('sell'); }
  else if (k === 'msrp' || k === 'sell') { c[k] = x; if (k === 'sell' && +x === +c.msrp) c.sell = ''; } else if (k === 'Size') c.size = x; else c.parts[k] = x;
  c.sure = 0; S.msg = null; T.tapAt = Date.now(); byHand(k);
  if (k === 'Gender' && r.mw) pair9(r, 1);
  if (k === 'Brand' && r.st !== 'read') { fill(r); put(r); }
  draw();
};
A.taggo = function () { var r = cardRec(); if (!r) return; r.dup = null; r.nodup = 1; r.not9 = normalizeCode(r.code || r.card.code || ''); r.hand.code = 1; r.card.code = ''; r.code = ''; r.codes = []; r.gun = r.live = r.hint = r.stay = r.gun2 = ''; delete r.marks.code; r.st = r.pics.some(function (p) { return !p.lines; }) ? 'read' : 'ready'; if (r.st === 'ready') fill(r); r.nodup = 0; put(r); draw(); readNext(); };
function pack9(r) {
  var c = r.card, m = r.marks.msrp, rd = r.read || {}, k = /pack|set|reel|single|case|can|box|ball|each/i;
  if (m && m.pack) delete r.marks.msrp;
  if (r.size0 && c.size && c.size !== r.size0 && k.test(r.size0 + ' ' + c.size) && r.hand.msrp === 2 && +c.msrp && !r.marks.msrp && !r.marks.sell && !rd.msrp && !rd.sell && !(rd.ask || []).length) r.marks.msrp = {maybe: [String(c.msrp)], why: 'This is the price of the one before (' + r.size0 + '). Type the price of this one, or tap it if it is the same.', other: 1, pack: 1};
}
function mark9(r) {
  var e = $('tg_msrp'), m = r.marks.msrp, o = e && e.parentNode && e.parentNode.querySelector && e.parentNode.querySelector('.tg-why');
  if (!e || !e.insertAdjacentHTML) return;
  if (o) o.parentNode.removeChild(o);
  e.className = 'in' + (m ? ' tg-ask' : ''); if (m) e.insertAdjacentHTML('afterend', markHtml('msrp', m));
  keepCard();
}
function hersOver(r, o) {
  var h = r.hand || {}, a = r.card, c = o.card;
  if (h.sec === 1 && a.sec && o.hand.sec !== 1) { c.sec = a.sec; o.hand.sec = 1; }
  if (a.sec !== c.sec) return;
  Object.keys(h).forEach(function (k) {
    if (h[k] !== 1 || o.hand[k] === 1) return;
    if (k === 'msrp' || k === 'sell') { if (a[k]) { c[k] = a[k]; o.hand[k] = 1; } }
    else if (k === 'Size') { if (a.size) { c.size = a.size; o.hand.Size = 1; } }
    else if (k !== 'sec' && k !== 'code' && a.parts && a.parts[k]) { c.parts[k] = a.parts[k]; o.hand[k] = 1; }
  });
}
A.tagfuse = function () {
  var r = cardRec(), o = r && r.dup && T.all[r.dup.tag]; if (!o) return;
  var n = o.pics.length ? o.pics[o.pics.length - 1].n + 1 : 0, l = r.pics.slice(), i = 0;
  (function next() {
    if (i >= l.length) { r.st = 'out'; r.end = Date.now(); r.was = 'have'; put(r); hersOver(r, o); if (o.st !== 'read') { codesOf2(o); if (o.pics.every(function (p) { return p.lines; })) { fill(o); judge(o); } else o.st = 'read'; put(o); } return openRec(o.id, {cls: 'ok', text: 'The two pictures are one tag now.'}); }
    var p = l[i++];
    picOf(r.id + '/' + p.n, function (b) { if (!b) return next(); var q = JSON.parse(JSON.stringify(p)); q.n = n++; o.pics.push(q); if (!q.lines) o.st = 'read'; put(o, {id: o.id + '/' + q.n, b: b.b}, function () { next(); }); });
  })();
};
A.tagsize = function (v) {
  var o = T.all[v]; if (!o || !o.card) return;
  var r = newRec(), c = JSON.parse(JSON.stringify(o.card)); delete r._new;
  var ln = o.st === 'saved' && o.key && D && lineOf(o.key), sh = ln && SHAPE[ln.section], pt = ln && String(ln.item).split(' \u00b7 ');
  if (sh && pt.length === sh.length && c.sec !== 'Club Supplies') { if (ln.section !== c.sec) c.kind = c.kindSet = ''; c.sec = ln.section; c.parts = {}; sh.forEach(function (k, i) { c.parts[k] = pt[i]; }); var same9 = function (was, n) { return typeof n !== 'number' ? '' : was !== '' && +was === n ? was : String(n); }; c.msrp = same9(c.msrp, ln.msrp); c.sell = ln.sell === ln.msrp ? '' : same9(c.sell, ln.sell); }
  r.before = Object.assign({}, o.before || {}); Object.keys(o.read || {}).forEach(function (k) { if (!/^(msrp|sell|ask)$/.test(k) && o.read[k].length) r.before[k] = o.read[k]; });
  if (o.read && (o.read.msrp || (o.read.ask || []).length)) { r.before.msrp = o.read.msrp; r.before.sell = o.read.sell; r.before.ask = o.read.ask || []; r.before.m0 = String(c.msrp || ''); r.before.s0 = String(c.sell || ''); }
  r.size0 = c.size || ''; c.no = c.no || {}; delete c.no.Size; c.opt = 0; c.tag = r.id; c.code = ''; c.size = ''; c.dup = ''; c.onbox = ''; c.sure = 0; c.pick = 0;
  r.card = c; r.only = 1; r.st = 'ready'; ['sec', 'kind', 'msrp', 'sell'].concat(Object.keys(c.parts)).forEach(function (k) { if (k !== 'Gauge') r.hand[k] = 2; });
  if (ln && c.sec !== 'Club Supplies' && !(sh && pt.length === sh.length)) { r.ren = 'On your list this item is called \u201c' + ln.item + '\u201d now. Write it here the same way, or it stands there under two names.'; r.marks[c.parts.Model !== undefined ? 'Model' : 'Name'] = {maybe: [], why: r.ren}; }
  T.run = 0; put(r);
  openRec(r.id, {cls: 'ok', text: 'Same again. Pick the size, then scan its barcode or take its picture.'});
};
A.tagsame = function (v) { A.tagsize(v); if (canCam() && S.lkcam && cardRec()) { cardRec().name = npShown(S.card); A.tagadd(); } };
A.tagclone = function (v) {
  var i = String(v).indexOf('|'), z = String(v).slice(i + 1), r; A.tagsize(String(v).slice(0, i)); r = cardRec();
  if (!r || r.id === String(v).slice(0, i) || r.st !== 'ready') return;
  r.card.size = z; r.hand.Size = 1; delete r.marks.Size; pack9(r); keepCard();
  S.msg = {cls: 'ok', text: 'Same again, size ' + z + '. Scan its barcode or take its picture, then Save.'}; draw();
};
A.tagbig = function (v) { T.big = v || 0; draw(); if (v) showPic(v); };
A.tagpaste = function () { T.paste = S.card.tag; draw(); var e = $('tg_text'); if (e) e.focus(); };
A.tagtext = function () { var e = $('tg_text'), r = cardRec(), w = String(e && e.value || '').trim(); if (!r) return; if (!w) return say('warn', 'Paste the words first.'); r.paste = w.slice(0, 4000); T.paste = ''; r.err = ''; fill(r); if (r.st !== 'read') judge(r); put(r); S.msg = null; draw(); window.scrollTo(0, 0); };
A.tagbest = function () {
  var r = cardRec(); if (!r || T.asking) return;
  var l = r.pics.slice(), i = 0, bad = '';
  T.asking = 1; draw();
  (function next() {
    if (i >= l.length || bad) { T.asking = 0; if (['read', 'ready', 'look', 'have'].indexOf(r.st) < 0 || T.all[r.id] !== r) return S.screen === 'tag' && S.card ? draw() : paint();
      if (!bad) { r.err = ''; fill(r); if (r.st !== 'read') judge(r); } put(r); if (S.card === r.card) { S.msg = bad ? {cls: 'warn', text: bad} : {cls: 'ok', text: 'Read again.'}; draw(); } return; }
    var p = l[i++];
    picOf(r.id + '/' + p.n, function (b) {
      if (!b) return next();
      var a = [b64(b.b), PIN]; a.own = a.tag = 1;
      server('tagRead', a, function (v) { if (v && v.lines && v.lines.length) p.best = v.lines; else bad = v && v.why || 'The second reader read nothing.'; next(); }, function (m) { bad = m; next(); return true; }, 60000);
    });
  })();
};
function b64(a) { var u = new Uint8Array(a), s = '', i; for (i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); }
['npset', 'npkind', 'npwide', 'npnew', 'npundup', 'npdup', 'nponbox', 'npheld', 'nottag', 'npcat', 'optfold'].forEach(function (n) {
  var was = A[n]; if (!was) return;
  A[n] = function (v) { var r = cardRec(), k; if (r) { if (n === 'npset') { k = String(v).split('|')[0]; r.hand[k] = 1; delete r.marks[k]; } T.tapAt = Date.now(); if (n === 'npkind') r.hand.kind = 1; if (n === 'npwide') r.hand.Model = 1; if (n === 'npcat') { r.hand.cat = 1; delete r.marks.cat; } } was(v);
    if (r && n === 'nottag') { k = v === 'Width' ? 'Model' : v; if (S.card.no && S.card.no[v] || k === 'Model') { if (k !== 'Model' || S.card.parts.Model) r.hand[k] = 1; delete r.marks[v]; } else delete r.hand[k]; draw(); }
    if (r) { if (n === 'npset' && k === 'Size' && r.size0) { pack9(r); draw(); } if (n === 'npset' && k === 'Gender' && r.mw) { pair9(r, 1); draw(); } keepCard(); } };
});
(function () { var was = A.name; A.name = function (v) { var r = cardRec(); T.named = r ? {id: r.id, key: v} : null; if (r) { r.card.code = r.card.code || ''; if (!r.card.code) { S.card.dup = ''; return say('warn', 'It has no barcode to put on. Scan it first, or throw this tag out.'); } } was(v); }; })();
document.addEventListener('input', function (e) {
  var t = e.target, r = cardRec(), k = t && t.id; if (!r || !k) return;
  if (k === 'tg_code' || k === 'tg_msrp' || k === 'tg_sell') {
    var f = k.slice(3); r.card[f] = f === 'code' ? scanText(t.value) : String(t.value).replace(/^[$\s]*(\d+)\s+(\d\d)\s*$/, '$1.$2').replace(/[$\s]/g, '').replace(/^(\d*),(\d{1,2})$/, '$1.$2').replace(/,/g, '');
    r.hand[f] = 1; delete r.marks[f]; t.className = 'in';
    if (f === 'code') { r.codeSure = 1; r.nodup = 0; }
    chk(); keepCard();
  } else if (t.getAttribute && t.getAttribute('data-np')) { var n = t.getAttribute('data-np'); (n === 'Rest' ? ['Gen', 'Pattern', 'Part No.'] : [n]).forEach(function (x) { r.hand[x] = 1; delete r.marks[x]; }); t.className = 'in'; setTimeout(stick, 0); if (n === 'Size' && r.size0) setTimeout(function () { r.card.size = t.value; pack9(r); mark9(r); }, 0); keepCard(); }
  else return;
  var w = t.nextElementSibling; if (w && /tg-why/.test(w.className)) w.style.display = 'none';
  if (t.getAttribute('data-np') === 'Size' && (w = document.querySelector('.tg-why[data-mk="Size"]'))) w.style.display = 'none';
});
document.addEventListener('change', function (e) {
  var t = e.target, r = cardRec(); if (!r || !t) return;
  if (t.id === 'np_c') byHand('cat');
  if (t.id === 'tg_code' && r.st !== 'read') { var d = dupOf(r.card.code, r.id); if (d) { r.dup = d; r.st = 'have'; put(r); signal('wrong'); draw(); } }
});
document.addEventListener('focusout', function () { setTimeout(function () { if (T.owe && S.screen === 'tag' && cardRec() && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) { T.owe = 0; draw(); } }, 120); });
document.addEventListener('visibilitychange', function () { if (document.hidden) { keepCard(true); early9(); } else { pull(function () { paint(); out(); readNext(); }); } });
window.addEventListener('pagehide', function () { keepCard(true); early9(); });
function early9() { Object.keys(T.all).forEach(function (k) { var r = T.all[k]; if (r && r.st === 'read' && r.pics.some(function (p) { return p.w9; })) put(r); }); }
window.addEventListener('online', function () { list().forEach(function (r) { r.next = 0; if (r.st === 'read') r.wait = 0; }); out(); readNext(); });
window.addEventListener('storage', function (e) { if (e.key === NS + 'tagn' || e.key === NS + 'tagw') pull(paint); });
function start(then) {
  dbOpen(function () { pull(function () {
    T.many = +ls('tagmany') || 0; T.auto = ls('tagauto') === '0' ? 0 : 1;
    if (then) then();
    if (S.screen === 'tag') draw();
    out(); if (S.screen === 'tag') readNext();
  }); });
}
function open(code) {
  T.run = 0; T.back = ''; T.redo = 0; T.gun = T.gunq = ''; T.live = T.cand = null;
  if (code) { var g = goodCode(code); if (g) T.gun = g; }
  start(function () {
    if (navigator.storage && navigator.storage.persist && !T.ps) { T.ps = 1; try { navigator.storage.persist()['catch'](function () {}); } catch (e) {} }
    if (canCam() && !S.lkcam && S.screen === 'tag' && !S.card && (TOUCH || ls('tagcam'))) A.tagcam();
    reader(function () { readNext(); });
    if (T.gun && dupOf(T.gun)) gunCode(T.gun);
  });
}
setInterval(function () {
  var now = Date.now();
  if (S.screen === 'tag' && T.rd === 'bad' && !T.none && now - (T.rdAt || 0) > 30000 && navigator.onLine !== false && list().some(function (r) { return r.st === 'read'; })) { T.rdAt = now; reader(function () { readNext(); }); }
  if (T.lost && !T.rev && Math.abs(now - (T.unAt || 0)) > 20000) { T.unAt = now; revive(function () { if (T.db) { T.unAt = 0; T.mem = 0; } }); }
  if (T.db && Math.abs(now - (T.unAt || 0)) > 20000) { T.unAt = now; list().forEach(function (r) { if (r._un) put(r); }); }
  if (S.screen === 'tag') readNext();
  if (S.screen === 'tag' && D && T.dAt !== D.sent) { T.dAt = D.sent; paint(); }
  if (T.skip) { if (!S.card || S.card.tag !== T.skip) T.skip = ''; else if (!typing()) fresh(T.all[T.skip]); }
  named(); out();
  if (S.screen === 'tag' && S.lkcam && !S.card && now - ACT_AT > TAG_IDLE && now - T.took > TAG_IDLE) { S.lkcam = 0; closeCam(); S.msg = {cls: 'ok', text: 'The camera is off. Nothing happened for 3 minutes.'}; draw(); }
  if (T.ocr && !T.reading && now - T.useAt > TAG_IDLE) readerOff();
}, 2500);
function leave() {
  var r = cardRec(), g = T.gun && !doubt() ? T.gun : '', said = '';
  if (r) { keepCard(true); if (husk(r)) gone(r); else if (r.st !== 'send' && r.st !== 'saved') said = 'That tag is kept. It waits under Tag Photo.'; }
  T.gun = T.gunq = ''; T.run = 0;
  return {code: g, said: said};
}
window.RP_TAG = {view: view, open: open, tick: tick, code: gunCode, save: save, foot: foot, gap: others, waits: owedHtml, only: only, leave: leave, T: T};
start();
})();
