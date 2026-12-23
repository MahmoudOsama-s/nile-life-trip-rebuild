"use client";

import Link from "next/link";
import { localePath, type Locale } from "../lib/i18n";
import { useLocale } from "../lib/i18n-client";

const PLACE_LINKS: [RegExp, string][] = [
  [/\b(Giza Pyramids|Pyramids of Giza|Great Pyramids|Pyramids)\b/, "/blog/ultimate-guide-to-visiting-the-pyramids-of-giza-tips-amp-highlights"],
  [/\b(Saqqara)\b/, "/blog/discover-saqqara-home-of-the-step-pyramid-of-djoser-amp-ancient-tombs"],
  [/\b(Memphis)\b/, "/blog/exploring-memphis-egypt-the-ancient-capital-amp-colossus-of-ramesses-ii"],
  [/\b(Dahshur)\b/, "/blog/dahshur-pyramids-guide-the-bent-pyramid-and-red-pyramid-experience"],
  [/\b(Grand Egyptian Museum|GEM)\b/, "/blog/grand-egyptian-museum-gem-visitor-guide-to-cairo-39-s-modern-landmark"],
  [/\b(National Museum of Egyptian Civilization|NMEC)\b/, "/blog/national-museum-of-egyptian-civilization-nmec-royal-mummies-guide"],
  [/\b(Khan el-Khalili)\b/, "/blog/khan-el-khalili-bazaar-shopping-coffeehouses-amp-islamic-cairo-guide"],
  [/\b(Coptic Cairo|Old Cairo)\b/, "/blog/coptic-cairo-amp-old-egypt-complete-guide-to-the-religious-complex"],
  [/\b(Nile Dinner Cruise|dinner cruise)\b/i, "/blog/nile-river-dinner-cruise-in-cairo-dining-shows-booking-guide"],
  [/\b(Cairo Tower)\b/, "/blog/cairo-tower-borg-el-qahira-panoramic-views-amp-dining-in-zamalek"],
  [/\b(Egyptian Museum)\b/, "/blog/egyptian-museum-in-tahrir-square-ancient-masterpieces-guide"],
  [/\b(Mohamed Ali Mosque|Alabaster Mosque)\b/, "/blog/mohamed-ali-mosque-the-alabaster-gem-of-cairo-citadel"],
  [/\b(Citadel of Saladin|Saladin Citadel|Citadel)\b/, "/blog/citadel-of-saladin-cairo-citadel-complete-visiting-guide"],
  [/\b(Qaitbay Citadel|Qaitbay)\b/, "/blog/citadel-of-qaitbay-alexandria-fortress-guide-visiting-tips"],
  [/\b(Bibliotheca Alexandrina|Alexandria Library)\b/, "/blog/bibliotheca-alexandrina-modern-library-cultural-center-guide"],
  [/\b(Montaza Palace|Montaza)\b/, "/blog/montaza-palace-and-gardens-alexandria-39-s-royal-seaside-retreat"],
  [/\b(Kom el Shoqafa|Catacombs)\b/, "/blog/catacombs-of-kom-el-shoqafa-underground-roman-wonder-in-alexandria"],
  [/\b(Pompey.s Pillar)\b/, "/blog/pompey-s-pillar-alexandria-ancient-roman-monolith-serapeum-ruins"],
  [/\b(Wekalet El Ghouri|Tanoura)\b/, "/blog/spinning-through-time-the-wekalet-el-ghouri-tanoura-show"],
  [/\b(Sphinx)\b/, "/blog/sphinx-of-giza-guide"],
  [/\b(Wadi El Rayan)\b/, "/blog/wadi-el-rayan-waterfalls-fayoum-guide"],
  [/\b(Tunis Village)\b/, "/blog/tunis-village-fayoum-pottery-guide"],
  [/\b(Lake Qarun)\b/, "/blog/lake-qarun-fayoum-guide"],
  [/\b(felucca)\b/i, "/blog/nile-felucca-ride-cairo-guide"],
  [/\b(El Fishawy)\b/, "/blog/el-fishawy-cafe-khan-el-khalili-guide"],
  [/\b(Downtown Cairo)\b/, "/blog/downtown-cairo-walking-guide"],
  [/\b(Step Pyramid)\b/, "/blog/step-pyramid-djoser-saqqara-guide"],
];

const PLACE_LINKS_ES: [RegExp, string][] = [
  [/\b(Pirámides de Guiza|Pirámides|pirámides)\b/, "/blog/ultimate-guide-to-visiting-the-pyramids-of-giza-tips-amp-highlights"],
  [/\b(Pirámide Escalonada)\b/, "/blog/step-pyramid-djoser-saqqara-guide"],
  [/\b(Saqqara)\b/, "/blog/discover-saqqara-home-of-the-step-pyramid-of-djoser-amp-ancient-tombs"],
  [/\b(Menfis)\b/, "/blog/exploring-memphis-egypt-the-ancient-capital-amp-colossus-of-ramesses-ii"],
  [/\b(Dahshur)\b/, "/blog/dahshur-pyramids-guide-the-bent-pyramid-and-red-pyramid-experience"],
  [/\b(Gran Museo Egipcio|GEM)\b/, "/blog/grand-egyptian-museum-gem-visitor-guide-to-cairo-39-s-modern-landmark"],
  [/\b(Museo Nacional de la Civilización Egipcia|NMEC)\b/, "/blog/national-museum-of-egyptian-civilization-nmec-royal-mummies-guide"],
  [/\b(Khan el-Khalili)\b/, "/blog/khan-el-khalili-bazaar-shopping-coffeehouses-amp-islamic-cairo-guide"],
  [/\b(El Cairo copto|El Cairo antiguo)\b/, "/blog/coptic-cairo-amp-old-egypt-complete-guide-to-the-religious-complex"],
  [/\b(crucero con cena por el Nilo|crucero con cena)\b/i, "/blog/nile-river-dinner-cruise-in-cairo-dining-shows-booking-guide"],
  [/\b(Torre de El Cairo)\b/, "/blog/cairo-tower-borg-el-qahira-panoramic-views-amp-dining-in-zamalek"],
  [/\b(Museo Egipcio)\b/, "/blog/egyptian-museum-in-tahrir-square-ancient-masterpieces-guide"],
  [/\b(Mezquita de Mohamed Alí|mezquita de alabastro)\b/i, "/blog/mohamed-ali-mosque-the-alabaster-gem-of-cairo-citadel"],
  [/\b(Ciudadela de Saladino|Ciudadela)\b/, "/blog/citadel-of-saladin-cairo-citadel-complete-visiting-guide"],
  [/\b(Ciudadela de Qaitbay|Qaitbay)\b/, "/blog/citadel-of-qaitbay-alexandria-fortress-guide-visiting-tips"],
  [/\b(Biblioteca de Alejandría)\b/, "/blog/bibliotheca-alexandrina-modern-library-cultural-center-guide"],
  [/\b(Palacio de Montaza|Montaza)\b/, "/blog/montaza-palace-and-gardens-alexandria-39-s-royal-seaside-retreat"],
  [/\b(Catacumbas de Kom el Shoqafa|Kom el Shoqafa|catacumbas)\b/i, "/blog/catacombs-of-kom-el-shoqafa-underground-roman-wonder-in-alexandria"],
  [/\b(Columna de Pompeyo)\b/, "/blog/pompey-s-pillar-alexandria-ancient-roman-monolith-serapeum-ruins"],
  [/\b(Wekalet El Ghouri|Tanoura)\b/, "/blog/spinning-through-time-the-wekalet-el-ghouri-tanoura-show"],
  [/\b(Gran Esfinge|Esfinge)\b/, "/blog/sphinx-of-giza-guide"],
  [/\b(Wadi El Rayan)\b/, "/blog/wadi-el-rayan-waterfalls-fayoum-guide"],
  [/\b(pueblo de Tunis)\b/i, "/blog/tunis-village-fayoum-pottery-guide"],
  [/\b(lago Qarun)\b/i, "/blog/lake-qarun-fayoum-guide"],
  [/\b(feluca)\b/i, "/blog/nile-felucca-ride-cairo-guide"],
  [/\b(El Fishawy)\b/, "/blog/el-fishawy-cafe-khan-el-khalili-guide"],
  [/\b(centro de El Cairo)\b/i, "/blog/downtown-cairo-walking-guide"],
];
const PLACE_LINKS_FR: [RegExp, string][] = [
  [/\b(Pyramides de Guizeh|Pyramides|pyramides)\b/, "/blog/ultimate-guide-to-visiting-the-pyramids-of-giza-tips-amp-highlights"],
  [/\b(Pyramide à degrés)\b/, "/blog/step-pyramid-djoser-saqqara-guide"],
  [/\b(Saqqarah)\b/, "/blog/discover-saqqara-home-of-the-step-pyramid-of-djoser-amp-ancient-tombs"],
  [/\b(Memphis)\b/, "/blog/exploring-memphis-egypt-the-ancient-capital-amp-colossus-of-ramesses-ii"],
  [/\b(Dahchour)\b/, "/blog/dahshur-pyramids-guide-the-bent-pyramid-and-red-pyramid-experience"],
  [/\b(Grand Musée égyptien|GEM)\b/, "/blog/grand-egyptian-museum-gem-visitor-guide-to-cairo-39-s-modern-landmark"],
  [/\b(Musée national de la civilisation égyptienne|NMEC)\b/, "/blog/national-museum-of-egyptian-civilization-nmec-royal-mummies-guide"],
  [/\b(Khan el-Khalili)\b/, "/blog/khan-el-khalili-bazaar-shopping-coffeehouses-amp-islamic-cairo-guide"],
  [/\b(Caire copte|Vieux Caire)\b/, "/blog/coptic-cairo-amp-old-egypt-complete-guide-to-the-religious-complex"],
  [/\b(croisière-dîner sur le Nil|croisière-dîner)\b/i, "/blog/nile-river-dinner-cruise-in-cairo-dining-shows-booking-guide"],
  [/\b(Tour du Caire)\b/, "/blog/cairo-tower-borg-el-qahira-panoramic-views-amp-dining-in-zamalek"],
  [/\b(Musée égyptien)\b/, "/blog/egyptian-museum-in-tahrir-square-ancient-masterpieces-guide"],
  [/\b(mosquée Mohammed Ali|mosquée d’albâtre)\b/i, "/blog/mohamed-ali-mosque-the-alabaster-gem-of-cairo-citadel"],
  [/\b(Citadelle de Saladin|Citadelle)\b/, "/blog/citadel-of-saladin-cairo-citadel-complete-visiting-guide"],
  [/\b(Citadelle de Qaïtbaï|Qaïtbaï)\b/, "/blog/citadel-of-qaitbay-alexandria-fortress-guide-visiting-tips"],
  [/\b(Bibliothèque d’Alexandrie)\b/, "/blog/bibliotheca-alexandrina-modern-library-cultural-center-guide"],
  [/\b(palais de Montaza|Montaza)\b/i, "/blog/montaza-palace-and-gardens-alexandria-39-s-royal-seaside-retreat"],
  [/\b(catacombes de Kom el-Chougafa|Kom el-Chougafa|catacombes)\b/i, "/blog/catacombs-of-kom-el-shoqafa-underground-roman-wonder-in-alexandria"],
  [/\b(colonne de Pompée)\b/i, "/blog/pompey-s-pillar-alexandria-ancient-roman-monolith-serapeum-ruins"],
  [/\b(Wekalet El Ghouri|Tanoura)\b/, "/blog/spinning-through-time-the-wekalet-el-ghouri-tanoura-show"],
  [/\b(Grand Sphinx|Sphinx)\b/, "/blog/sphinx-of-giza-guide"],
  [/\b(oued El Rayan|Wadi El Rayan)\b/i, "/blog/wadi-el-rayan-waterfalls-fayoum-guide"],
  [/\b(village de Tunis)\b/i, "/blog/tunis-village-fayoum-pottery-guide"],
  [/\b(lac Qaroun)\b/i, "/blog/lake-qarun-fayoum-guide"],
  [/\b(felouque)\b/i, "/blog/nile-felucca-ride-cairo-guide"],
  [/\b(El Fishawy)\b/, "/blog/el-fishawy-cafe-khan-el-khalili-guide"],
  [/\b(centre-ville du Caire)\b/i, "/blog/downtown-cairo-walking-guide"],
];
const PLACE_LINKS_RU: [RegExp, string][] = [
  [/(?<![\p{L}])(ступенчат\p{L}* пирамид\p{L}*(?: Джосера)?|пирамид\p{L}* Джосера)(?![\p{L}])/iu, "/blog/step-pyramid-djoser-saqqara-guide"],
  [/(?<![\p{L}])(пирамид\p{L}* Гизы|Велик\p{L}* пирамид\p{L}*|пирамиды|пирамид|пирамидам|пирамидами|пирамидах)(?![\p{L}])/iu, "/blog/ultimate-guide-to-visiting-the-pyramids-of-giza-tips-amp-highlights"],
  [/(?<![\p{L}])(Саккар\p{L}*)(?![\p{L}])/iu, "/blog/discover-saqqara-home-of-the-step-pyramid-of-djoser-amp-ancient-tombs"],
  [/(?<![\p{L}])(Мемфис\p{L}*)(?![\p{L}])/iu, "/blog/exploring-memphis-egypt-the-ancient-capital-amp-colossus-of-ramesses-ii"],
  [/(?<![\p{L}])(Дахшур\p{L}*)(?![\p{L}])/iu, "/blog/dahshur-pyramids-guide-the-bent-pyramid-and-red-pyramid-experience"],
  [/(?<![\p{L}])(Больш\p{L}* Египетск\p{L}* музе\p{L}*|GEM)(?![\p{L}])/iu, "/blog/grand-egyptian-museum-gem-visitor-guide-to-cairo-39-s-modern-landmark"],
  [/(?<![\p{L}])(Национальн\p{L}* музе\p{L}* египетской цивилизации|NMEC)(?![\p{L}])/iu, "/blog/national-museum-of-egyptian-civilization-nmec-royal-mummies-guide"],
  [/(?<![\p{L}])(Хан эль-Халили|Хан-эль-Халили)(?![\p{L}])/iu, "/blog/khan-el-khalili-bazaar-shopping-coffeehouses-amp-islamic-cairo-guide"],
  [/(?<![\p{L}])(коптск\p{L}* Каир\p{L}*|Стар\p{L}* Каир\p{L}*)(?![\p{L}])/iu, "/blog/coptic-cairo-amp-old-egypt-complete-guide-to-the-religious-complex"],
  [/(?<![\p{L}])(ужин-круиз\p{L}* по Нилу|ужин-круиз\p{L}*)(?![\p{L}])/iu, "/blog/nile-river-dinner-cruise-in-cairo-dining-shows-booking-guide"],
  [/(?<![\p{L}])(Каирск\p{L}* башн\p{L}*)(?![\p{L}])/iu, "/blog/cairo-tower-borg-el-qahira-panoramic-views-amp-dining-in-zamalek"],
  [/(?<![\p{L}])(Египетск\p{L}* музе\p{L}*)(?![\p{L}])/iu, "/blog/egyptian-museum-in-tahrir-square-ancient-masterpieces-guide"],
  [/(?<![\p{L}])(мечет\p{L}* Мухаммеда Али|алебастров\p{L}* мечет\p{L}*)(?![\p{L}])/iu, "/blog/mohamed-ali-mosque-the-alabaster-gem-of-cairo-citadel"],
  [/(?<![\p{L}])(Цитадел\p{L}* Саладина|Цитадел\p{L}*)(?![\p{L}])/iu, "/blog/citadel-of-saladin-cairo-citadel-complete-visiting-guide"],
  [/(?<![\p{L}])(крепост\p{L}* Кайт-Бей|Кайт-Бей)(?![\p{L}])/iu, "/blog/citadel-of-qaitbay-alexandria-fortress-guide-visiting-tips"],
  [/(?<![\p{L}])(Александрийск\p{L}* библиотек\p{L}*)(?![\p{L}])/iu, "/blog/bibliotheca-alexandrina-modern-library-cultural-center-guide"],
  [/(?<![\p{L}])(двор\p{L}* Монтаза|Монтаза|Монтаз\p{L}*)(?![\p{L}])/iu, "/blog/montaza-palace-and-gardens-alexandria-39-s-royal-seaside-retreat"],
  [/(?<![\p{L}])(катакомб\p{L}* Ком-эш-Шукафа|Ком-эш-Шукафа|катакомб\p{L}*)(?![\p{L}])/iu, "/blog/catacombs-of-kom-el-shoqafa-underground-roman-wonder-in-alexandria"],
  [/(?<![\p{L}])(колонн\p{L}* Помпея)(?![\p{L}])/iu, "/blog/pompey-s-pillar-alexandria-ancient-roman-monolith-serapeum-ruins"],
  [/(?<![\p{L}])(Векалет эль-Гури|Векалет-эль-Гури|танур\p{L}*)(?![\p{L}])/iu, "/blog/spinning-through-time-the-wekalet-el-ghouri-tanoura-show"],
  [/(?<![\p{L}])(Больш\p{L}* Сфинкс\p{L}*|Сфинкс\p{L}*)(?![\p{L}])/iu, "/blog/sphinx-of-giza-guide"],
  [/(?<![\p{L}])(Вади-эль-Райян|Вади эль-Райян)(?![\p{L}])/iu, "/blog/wadi-el-rayan-waterfalls-fayoum-guide"],
  [/(?<![\p{L}])(деревн\p{L}* Тунис)(?![\p{L}])/iu, "/blog/tunis-village-fayoum-pottery-guide"],
  [/(?<![\p{L}])(озер\p{L}* Карун)(?![\p{L}])/iu, "/blog/lake-qarun-fayoum-guide"],
  [/(?<![\p{L}])(фелуг\p{L}*)(?![\p{L}])/iu, "/blog/nile-felucca-ride-cairo-guide"],
  [/(?<![\p{L}])(Эль-Фишави|эль-Фишави)(?![\p{L}])/iu, "/blog/el-fishawy-cafe-khan-el-khalili-guide"],
  [/(?<![\p{L}])(центр\p{L}* Каира)(?![\p{L}])/iu, "/blog/downtown-cairo-walking-guide"],
];
const PLACE_LINKS_TR: [RegExp, string][] = [
  [/(?<![\p{L}])(Basamaklı Piramit|basamaklı piramit)(?![\p{L}])/iu, "/blog/step-pyramid-djoser-saqqara-guide"],
  [/(?<![\p{L}])(Giza piramitleri|Giza Piramitleri|piramitler|piramitleri|piramitlere|piramitlerde)(?![\p{L}])/iu, "/blog/ultimate-guide-to-visiting-the-pyramids-of-giza-tips-amp-highlights"],
  [/(?<![\p{L}])(Sakkara)(?![\p{L}])/iu, "/blog/discover-saqqara-home-of-the-step-pyramid-of-djoser-amp-ancient-tombs"],
  [/(?<![\p{L}])(Memphis)(?![\p{L}])/iu, "/blog/exploring-memphis-egypt-the-ancient-capital-amp-colossus-of-ramesses-ii"],
  [/(?<![\p{L}])(Dahşur)(?![\p{L}])/iu, "/blog/dahshur-pyramids-guide-the-bent-pyramid-and-red-pyramid-experience"],
  [/(?<![\p{L}])(Büyük Mısır Müzesi|GEM)(?![\p{L}])/iu, "/blog/grand-egyptian-museum-gem-visitor-guide-to-cairo-39-s-modern-landmark"],
  [/(?<![\p{L}])(Ulusal Mısır Medeniyeti Müzesi|NMEC)(?![\p{L}])/iu, "/blog/national-museum-of-egyptian-civilization-nmec-royal-mummies-guide"],
  [/(?<![\p{L}])(Han el-Halili)(?![\p{L}])/iu, "/blog/khan-el-khalili-bazaar-shopping-coffeehouses-amp-islamic-cairo-guide"],
  [/(?<![\p{L}])(Kıpti Kahire|Eski Kahire)(?![\p{L}])/iu, "/blog/coptic-cairo-amp-old-egypt-complete-guide-to-the-religious-complex"],
  [/(?<![\p{L}])(akşam yemekli Nil turu|akşam yemekli tekne turu)(?![\p{L}])/iu, "/blog/nile-river-dinner-cruise-in-cairo-dining-shows-booking-guide"],
  [/(?<![\p{L}])(Kahire Kulesi)(?![\p{L}])/iu, "/blog/cairo-tower-borg-el-qahira-panoramic-views-amp-dining-in-zamalek"],
  [/(?<![\p{L}])(Mısır Müzesi)(?![\p{L}])/iu, "/blog/egyptian-museum-in-tahrir-square-ancient-masterpieces-guide"],
  [/(?<![\p{L}])(Muhammed Ali Camii|Kaymak Taşı Camii)(?![\p{L}])/iu, "/blog/mohamed-ali-mosque-the-alabaster-gem-of-cairo-citadel"],
  [/(?<![\p{L}])(Selahaddin Kalesi|Kahire Kalesi)(?![\p{L}])/iu, "/blog/citadel-of-saladin-cairo-citadel-complete-visiting-guide"],
  [/(?<![\p{L}])(Kayıtbay Kalesi|Kayıtbay)(?![\p{L}])/iu, "/blog/citadel-of-qaitbay-alexandria-fortress-guide-visiting-tips"],
  [/(?<![\p{L}])(İskenderiye Kütüphanesi|iskenderiye kütüphanesi)(?![\p{L}])/iu, "/blog/bibliotheca-alexandrina-modern-library-cultural-center-guide"],
  [/(?<![\p{L}])(Montaza Sarayı|Montaza)(?![\p{L}])/iu, "/blog/montaza-palace-and-gardens-alexandria-39-s-royal-seaside-retreat"],
  [/(?<![\p{L}])(Kom eş-Şukafa|katakomplar|katakompları)(?![\p{L}])/iu, "/blog/catacombs-of-kom-el-shoqafa-underground-roman-wonder-in-alexandria"],
  [/(?<![\p{L}])(Pompey Sütunu)(?![\p{L}])/iu, "/blog/pompey-s-pillar-alexandria-ancient-roman-monolith-serapeum-ruins"],
  [/(?<![\p{L}])(Wekalet el-Ghouri|tanoura|Tanoura)(?![\p{L}])/iu, "/blog/spinning-through-time-the-wekalet-el-ghouri-tanoura-show"],
  [/(?<![\p{L}])(Büyük Sfenks|Sfenks)(?![\p{L}])/iu, "/blog/sphinx-of-giza-guide"],
  [/(?<![\p{L}])(Vadi el-Rayan|Wadi El Rayan)(?![\p{L}])/iu, "/blog/wadi-el-rayan-waterfalls-fayoum-guide"],
  [/(?<![\p{L}])(Tunus köyü)(?![\p{L}])/iu, "/blog/tunis-village-fayoum-pottery-guide"],
  [/(?<![\p{L}])(Karun Gölü)(?![\p{L}])/iu, "/blog/lake-qarun-fayoum-guide"],
  [/(?<![\p{L}])(feluka)(?![\p{L}])/iu, "/blog/nile-felucca-ride-cairo-guide"],
  [/(?<![\p{L}])(El-Fişavi|El Fishawy)(?![\p{L}])/iu, "/blog/el-fishawy-cafe-khan-el-khalili-guide"],
  [/(?<![\p{L}])(Kahire şehir merkezi|şehir merkezi)(?![\p{L}])/iu, "/blog/downtown-cairo-walking-guide"],
];
const PLACE_LINKS_DE: [RegExp, string][] = [
  [/(?<![\p{L}])(Stufenpyramide(?: von Djoser| des Djoser)?|Pyramide des Djoser)(?![\p{L}])/iu, "/blog/step-pyramid-djoser-saqqara-guide"],
  [/(?<![\p{L}])(Pyramiden von Gizeh|Pyramiden)(?![\p{L}])/iu, "/blog/ultimate-guide-to-visiting-the-pyramids-of-giza-tips-amp-highlights"],
  [/(?<![\p{L}])(Sakkara)(?![\p{L}])/iu, "/blog/discover-saqqara-home-of-the-step-pyramid-of-djoser-amp-ancient-tombs"],
  [/(?<![\p{L}])(Memphis)(?![\p{L}])/iu, "/blog/exploring-memphis-egypt-the-ancient-capital-amp-colossus-of-ramesses-ii"],
  [/(?<![\p{L}])(Dahschur|Dahshur)(?![\p{L}])/iu, "/blog/dahshur-pyramids-guide-the-bent-pyramid-and-red-pyramid-experience"],
  [/(?<![\p{L}])(Groß\p{L}* Ägyptisch\p{L}* Museum\p{L}*|GEM)(?![\p{L}])/iu, "/blog/grand-egyptian-museum-gem-visitor-guide-to-cairo-39-s-modern-landmark"],
  [/(?<![\p{L}])(Nationalmuseum\p{L}* der ägyptischen Zivilisation|NMEC)(?![\p{L}])/iu, "/blog/national-museum-of-egyptian-civilization-nmec-royal-mummies-guide"],
  [/(?<![\p{L}])(Khan el-Khalili|Khan-el-Khalili)(?![\p{L}])/iu, "/blog/khan-el-khalili-bazaar-shopping-coffeehouses-amp-islamic-cairo-guide"],
  [/(?<![\p{L}])(Koptisch\p{L}* Kairo\p{L}*|Alt-Kairo\p{L}*)(?![\p{L}])/iu, "/blog/coptic-cairo-amp-old-egypt-complete-guide-to-the-religious-complex"],
  [/(?<![\p{L}])(Abendessen-Kreuzfahrt auf dem Nil|Abendessen-Kreuzfahrt|Abendkreuzfahrt auf dem Nil)(?![\p{L}])/iu, "/blog/nile-river-dinner-cruise-in-cairo-dining-shows-booking-guide"],
  [/(?<![\p{L}])(Kairoer Turm\p{L}*)(?![\p{L}])/iu, "/blog/cairo-tower-borg-el-qahira-panoramic-views-amp-dining-in-zamalek"],
  [/(?<![\p{L}])(Ägyptisch\p{L}* Museum\p{L}*)(?![\p{L}])/iu, "/blog/egyptian-museum-in-tahrir-square-ancient-masterpieces-guide"],
  [/(?<![\p{L}])(Mohammed-Ali-Moschee|Mohammed Ali Moschee|Alabastermoschee)(?![\p{L}])/iu, "/blog/mohamed-ali-mosque-the-alabaster-gem-of-cairo-citadel"],
  [/(?<![\p{L}])(Qaitbay-Zitadelle|Zitadelle von Qaitbay|Qaitbay)(?![\p{L}])/iu, "/blog/citadel-of-qaitbay-alexandria-fortress-guide-visiting-tips"],
  [/(?<![\p{L}])(Zitadelle von Saladin|Saladin-Zitadelle|Zitadelle)(?![\p{L}])/iu, "/blog/citadel-of-saladin-cairo-citadel-complete-visiting-guide"],
  [/(?<![\p{L}])(Bibliotheca Alexandrina|Bibliothek von Alexandria|Bibliothek von Alexandrien)(?![\p{L}])/iu, "/blog/bibliotheca-alexandrina-modern-library-cultural-center-guide"],
  [/(?<![\p{L}])(Montaza-Palast\p{L}*|Montaza)(?![\p{L}])/iu, "/blog/montaza-palace-and-gardens-alexandria-39-s-royal-seaside-retreat"],
  [/(?<![\p{L}])(Katakomben von Kom el-Schukafa|Kom el-Schukafa|Kom el Shoqafa|Katakomben)(?![\p{L}])/iu, "/blog/catacombs-of-kom-el-shoqafa-underground-roman-wonder-in-alexandria"],
  [/(?<![\p{L}])(Pompeius-Säule|Pompejussäule)(?![\p{L}])/iu, "/blog/pompey-s-pillar-alexandria-ancient-roman-monolith-serapeum-ruins"],
  [/(?<![\p{L}])(Wekalet El Ghouri|Tanoura|Tanura)(?![\p{L}])/iu, "/blog/spinning-through-time-the-wekalet-el-ghouri-tanoura-show"],
  [/(?<![\p{L}])(Groß\p{L}* Sphinx|Sphinx)(?![\p{L}])/iu, "/blog/sphinx-of-giza-guide"],
  [/(?<![\p{L}])(Wadi el-Rayan)(?![\p{L}])/iu, "/blog/wadi-el-rayan-waterfalls-fayoum-guide"],
  [/(?<![\p{L}])(Tunis-Dorf\p{L}*|Dorf Tunis)(?![\p{L}])/iu, "/blog/tunis-village-fayoum-pottery-guide"],
  [/(?<![\p{L}])(Qarun-See\p{L}*)(?![\p{L}])/iu, "/blog/lake-qarun-fayoum-guide"],
  [/(?<![\p{L}])(Feluke\p{L}*)(?![\p{L}])/iu, "/blog/nile-felucca-ride-cairo-guide"],
  [/(?<![\p{L}])(El Fishawy)(?![\p{L}])/iu, "/blog/el-fishawy-cafe-khan-el-khalili-guide"],
  [/(?<![\p{L}])(Innenstadt von Kairo|Innenstadt Kairos|Kairoer Innenstadt)(?![\p{L}])/iu, "/blog/downtown-cairo-walking-guide"],
];
function autoLink(text: string, keyBase: string, locale: Locale) {
  for (const [re, href] of locale === "es" ? PLACE_LINKS_ES : locale === "fr" ? PLACE_LINKS_FR : locale === "ru" ? PLACE_LINKS_RU : locale === "tr" ? PLACE_LINKS_TR : locale === "de" ? PLACE_LINKS_DE : PLACE_LINKS) {
    const m = text.match(re);
    if (m && m.index !== undefined) {
      return [<span key={keyBase+"a"}>{text.slice(0, m.index)}</span>, <Link key={keyBase+"b"} href={localePath(locale, href)} className="font-bold text-gold underline">{m[0]}</Link>, <span key={keyBase+"c"}>{text.slice(m.index + m[0].length)}</span>];
    }
  }
  return text;
}
// Renders simple markdown: **bold**, *italic*, [text](url), line breaks, "- " bullets
export default function RichText({ text, className = "" }: { text: string | null; className?: string }) {
  const locale = useLocale();
  if (!text) return null;
  const cleaned = text.replace(/([^*\n])\s*-\s+(?=[A-ZÁÉÍÓÚÑÀ-ŸÄА-ЯЁİŞĞÜÖÇ])/g, "$1\n- ").replace(/\*\*\s*-\s+/g, "**\n- ");
  const lines = cleaned.split("\n");
  return (
    <div className={className}>
      {lines.map((line, i) => {
        const trimmed = line.trim();
        const bullet = trimmed.startsWith("- ") || trimmed.startsWith("•");
        const content = bullet ? trimmed.replace(/^[-•]\s*/, "") : line;
        const parts = content.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
        const rendered = parts.map((part, j) => {
          if (part.startsWith("**")) return <strong key={j} className="font-bold text-nile">{autoLink(part.slice(2, -2), `${i}-${j}`, locale)}</strong>;
          if (part.startsWith("*")) return <em key={j}>{part.slice(1, -1)}</em>;
          const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (m) return m[2].startsWith("/") ? <Link key={j} href={localePath(locale, m[2])} className="font-bold text-gold underline">{m[1]}</Link> : <a key={j} href={m[2]} target="_blank" rel="noopener noreferrer" className="font-bold text-gold underline">{m[1]}</a>;
          return <span key={j}>{autoLink(part, `${i}-${j}`, locale)}</span>;
        });
        if (!content.trim()) return <div key={i} className="h-3" />;
        return bullet ? <p key={i} className="ml-1 flex gap-2"><span className="font-bold text-gold">•</span><span>{rendered}</span></p> : <p key={i} className="mb-2">{rendered}</p>;
      })}
    </div>
  );
}
