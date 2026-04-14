export interface ThaiLetter {
  id: string;
  letter: string;
  ipa: string;
  example: string;
  exampleTranslation: string;
}

export const thaiAlphabet: string[] = [
  'ก', 'ข', 'ฃ', 'ค', 'ฅ', 'ฆ', 'ง', 'จ', 'ฉ', 'ช', 'ซ', 'ฌ', 'ญ', 'ฎ', 'ฏ', 'ฐ', 'ฑ', 'ฒ', 'ณ', 'ด',
  'ต', 'ถ', 'ท', 'ธ', 'น', 'บ', 'ป', 'ผ', 'ฝ', 'พ', 'ฟ', 'ภ', 'ม', 'ย', 'ร', 'ล', 'ว', 'ศ', 'ษ', 'ส',
  'ห', 'ฬ', 'อ', 'ฮ'
];

export const thaiConsonants: ThaiLetter[] = [
  { id: 'c1', letter: 'ก', ipa: 'k', example: 'ไก่', exampleTranslation: '鸡 (Chicken)' },
  { id: 'c2', letter: 'ข', ipa: 'kh', example: 'ไข่', exampleTranslation: '蛋 (Egg)' },
  { id: 'c3', letter: 'ฃ', ipa: 'kh', example: 'ขวด', exampleTranslation: '瓶子 (Bottle)' },
  { id: 'c4', letter: 'ค', ipa: 'kh', example: 'ควาย', exampleTranslation: '水牛 (Buffalo)' },
  { id: 'c5', letter: 'ฅ', ipa: 'kh', example: 'คน', exampleTranslation: '人 (Person)' },
  { id: 'c6', letter: 'ฆ', ipa: 'kh', example: 'ระฆัง', exampleTranslation: '钟 (Bell)' },
  { id: 'c7', letter: 'ง', ipa: 'ng', example: 'งู', exampleTranslation: '蛇 (Snake)' },
  { id: 'c8', letter: 'จ', ipa: 'ch', example: 'จาน', exampleTranslation: '盘子 (Plate)' },
  { id: 'c9', letter: 'ฉ', ipa: 'ch', example: 'ฉิ่ง', exampleTranslation: '铙钹 (Cymbals)' },
];

export const thaiVowels: ThaiLetter[] = [
  { id: 'v1', letter: '-ะ', ipa: 'a', example: 'จะ', exampleTranslation: '将 (Will)' },
  { id: 'v2', letter: '-า', ipa: 'aa', example: 'มา', exampleTranslation: '来 (Come)' },
  { id: 'v3', letter: 'ิ', ipa: 'i', example: 'กิน', exampleTranslation: '吃 (Eat)' },
  { id: 'v4', letter: 'ี', ipa: 'ii', example: 'ดี', exampleTranslation: '好 (Good)' },
  { id: 'v5', letter: 'ึ', ipa: 'ue', example: 'นึก', exampleTranslation: '想 (Think)' },
  { id: 'v6', letter: 'ื', ipa: 'uee', example: 'มือ', exampleTranslation: '手 (Hand)' },
];
