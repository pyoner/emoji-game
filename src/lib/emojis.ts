export type Emoji = {
	symbol: string;
	category: string;
	name: string;
	langs: {
		en: string;
		ru: string;
		es: string;
	};
};

export const emojis: Emoji[] = [
	// Animals
	{
		symbol: '🐱',
		category: 'animals',
		name: 'Cat Face',
		langs: { en: 'Cat Face', ru: 'Кошачья морда', es: 'Cara de gato' }
	},
	{
		symbol: '🐶',
		category: 'animals',
		name: 'Dog Face',
		langs: { en: 'Dog Face', ru: 'Собачья морда', es: 'Cara de perro' }
	},
	{
		symbol: '🦊',
		category: 'animals',
		name: 'Fox',
		langs: { en: 'Fox', ru: 'Лиса', es: 'Zorro' }
	},
	{
		symbol: '🐼',
		category: 'animals',
		name: 'Panda',
		langs: { en: 'Panda', ru: 'Панда', es: 'Panda' }
	},
	{
		symbol: '🐨',
		category: 'animals',
		name: 'Koala',
		langs: { en: 'Koala', ru: 'Коала', es: 'Koala' }
	},
	{
		symbol: '🐯',
		category: 'animals',
		name: 'Tiger Face',
		langs: { en: 'Tiger Face', ru: 'Тигриная морда', es: 'Cara de tigre' }
	},
	{
		symbol: '🦁',
		category: 'animals',
		name: 'Lion',
		langs: { en: 'Lion', ru: 'Лев', es: 'León' }
	},
	{
		symbol: '🐷',
		category: 'animals',
		name: 'Pig Face',
		langs: { en: 'Pig Face', ru: 'Свинья', es: 'Cara de cerdo' }
	},
	{
		symbol: '🐸',
		category: 'animals',
		name: 'Frog',
		langs: { en: 'Frog', ru: 'Лягушка', es: 'Rana' }
	},
	{
		symbol: '🐙',
		category: 'animals',
		name: 'Octopus',
		langs: { en: 'Octopus', ru: 'Осьминог', es: 'Pulpo' }
	},
	{
		symbol: '🦋',
		category: 'animals',
		name: 'Butterfly',
		langs: { en: 'Butterfly', ru: 'Бабочка', es: 'Mariposa' }
	},
	{
		symbol: '🐞',
		category: 'animals',
		name: 'Lady Beetle',
		langs: { en: 'Lady Beetle', ru: 'Божья коровка', es: 'Mariquita' }
	},
	{
		symbol: '🦎',
		category: 'animals',
		name: 'Lizard',
		langs: { en: 'Lizard', ru: 'Ящерица', es: 'Lagarto' }
	},
	{
		symbol: '🦕',
		category: 'animals',
		name: 'Sauropod',
		langs: { en: 'Sauropod', ru: 'Завропод', es: 'Saurópodo' }
	},
	{
		symbol: '🦖',
		category: 'animals',
		name: 'T-Rex',
		langs: { en: 'T-Rex', ru: 'Ти-Рекс', es: 'T-Rex' }
	},
	{
		symbol: '🐵',
		category: 'animals',
		name: 'Monkey Face',
		langs: { en: 'Monkey Face', ru: 'Обезьянья морда', es: 'Cara de mono' }
	},
	{
		symbol: '🐒',
		category: 'animals',
		name: 'Monkey',
		langs: { en: 'Monkey', ru: 'Обезьяна', es: 'Mono' }
	},
	{
		symbol: '🦍',
		category: 'animals',
		name: 'Gorilla',
		langs: { en: 'Gorilla', ru: 'Горилла', es: 'Gorila' }
	},
	{
		symbol: '🦧',
		category: 'animals',
		name: 'Orangutan',
		langs: { en: 'Orangutan', ru: 'Орангутан', es: 'Orangután' }
	},
	{
		symbol: '🐅',
		category: 'animals',
		name: 'Tiger',
		langs: { en: 'Tiger', ru: 'Тигр', es: 'Tigre' }
	},
	{
		symbol: '🐆',
		category: 'animals',
		name: 'Leopard',
		langs: { en: 'Leopard', ru: 'Леопард', es: 'Leopardo' }
	},
	{
		symbol: '🐻',
		category: 'animals',
		name: 'Bear',
		langs: { en: 'Bear', ru: 'Медведь', es: 'Oso' }
	},
	{
		symbol: '🐻‍❄️',
		category: 'animals',
		name: 'Polar Bear',
		langs: { en: 'Polar Bear', ru: 'Белый медведь', es: 'Oso polar' }
	},
	{
		symbol: '🐕',
		category: 'animals',
		name: 'Dog',
		langs: { en: 'Dog', ru: 'Собака', es: 'Perro' }
	},
	{
		symbol: '🐩',
		category: 'animals',
		name: 'Poodle',
		langs: { en: 'Poodle', ru: 'Пудель', es: 'Caniche' }
	},
	{
		symbol: '🐕‍🦺',
		category: 'animals',
		name: 'Service Dog',
		langs: { en: 'Service Dog', ru: 'Служебная собака', es: 'Perro de servicio' }
	},
	{
		symbol: '🦮',
		category: 'animals',
		name: 'Guide Dog',
		langs: { en: 'Guide Dog', ru: 'Поводырь', es: 'Perro guía' }
	},
	{
		symbol: '🐺',
		category: 'animals',
		name: 'Wolf',
		langs: { en: 'Wolf', ru: 'Волк', es: 'Lobo' }
	},
	{
		symbol: '🦌',
		category: 'animals',
		name: 'Deer',
		langs: { en: 'Deer', ru: 'Олень', es: 'Ciervo' }
	},
	{
		symbol: '🦏',
		category: 'animals',
		name: 'Rhinoceros',
		langs: { en: 'Rhinoceros', ru: 'Носорог', es: 'Rinoceronte' }
	},
	{
		symbol: '🦛',
		category: 'animals',
		name: 'Hippopotamus',
		langs: { en: 'Hippopotamus', ru: 'Бегемот', es: 'Hipopótamo' }
	},
	{
		symbol: '🐘',
		category: 'animals',
		name: 'Elephant',
		langs: { en: 'Elephant', ru: 'Слон', es: 'Elefante' }
	},
	{
		symbol: '🦣',
		category: 'animals',
		name: 'Mammoth',
		langs: { en: 'Mammoth', ru: 'Мамонт', es: 'Mamut' }
	},
	{
		symbol: '🦒',
		category: 'animals',
		name: 'Giraffe',
		langs: { en: 'Giraffe', ru: 'Жираф', es: 'Jirafa' }
	},
	{
		symbol: '🦘',
		category: 'animals',
		name: 'Kangaroo',
		langs: { en: 'Kangaroo', ru: 'Кенгуру', es: 'Canguro' }
	},
	{
		symbol: '🦬',
		category: 'animals',
		name: 'Bison',
		langs: { en: 'Bison', ru: 'Бизон', es: 'Bisonte' }
	},
	{
		symbol: '🐃',
		category: 'animals',
		name: 'Water Buffalo',
		langs: { en: 'Water Buffalo', ru: 'Буйвол', es: 'Búfalo de agua' }
	},
	{
		symbol: '🐂',
		category: 'animals',
		name: 'Ox',
		langs: { en: 'Ox', ru: 'Бык', es: 'Buey' }
	},
	{
		symbol: '🐄',
		category: 'animals',
		name: 'Cow',
		langs: { en: 'Cow', ru: 'Корова', es: 'Vaca' }
	},
	{
		symbol: '🐎',
		category: 'animals',
		name: 'Horse',
		langs: { en: 'Horse', ru: 'Лошадь', es: 'Caballo' }
	},
	{
		symbol: '🐖',
		category: 'animals',
		name: 'Pig',
		langs: { en: 'Pig', ru: 'Свинья', es: 'Cerdo' }
	},
	{
		symbol: '🐗',
		category: 'animals',
		name: 'Boar',
		langs: { en: 'Boar', ru: 'Кабан', es: 'Jabalí' }
	},
	{
		symbol: '🐏',
		category: 'animals',
		name: 'Ram',
		langs: { en: 'Ram', ru: 'Баран', es: 'Carnero' }
	},
	{
		symbol: '🐑',
		category: 'animals',
		name: 'Ewe',
		langs: { en: 'Ewe', ru: 'Овца', es: 'Oveja' }
	},
	{
		symbol: '🐐',
		category: 'animals',
		name: 'Goat',
		langs: { en: 'Goat', ru: 'Коза', es: 'Cabra' }
	},
	{
		symbol: '🐪',
		category: 'animals',
		name: 'Camel',
		langs: { en: 'Camel', ru: 'Верблюд', es: 'Camello' }
	},
	{
		symbol: '🐫',
		category: 'animals',
		name: 'Two-Hump Camel',
		langs: { en: 'Two-Hump Camel', ru: 'Верблюд с двумя горбами', es: 'Camello bactriano' }
	},
	{
		symbol: '🐿️',
		category: 'animals',
		name: 'Chipmunk',
		langs: { en: 'Chipmunk', ru: 'Бурундук', es: 'Ardilla listada' }
	},
	{
		symbol: '🦔',
		category: 'animals',
		name: 'Hedgehog',
		langs: { en: 'Hedgehog', ru: 'Ёж', es: 'Erizo' }
	},
	{
		symbol: '🐁',
		category: 'animals',
		name: 'Mouse',
		langs: { en: 'Mouse', ru: 'Мышь', es: 'Ratón' }
	},
	{
		symbol: '🐀',
		category: 'animals',
		name: 'Rat',
		langs: { en: 'Rat', ru: 'Крыса', es: 'Rata' }
	},
	{
		symbol: '🦡',
		category: 'animals',
		name: 'Badger',
		langs: { en: 'Badger', ru: 'Барсук', es: 'Tejón' }
	},
	{
		symbol: '🦨',
		category: 'animals',
		name: 'Skunk',
		langs: { en: 'Skunk', ru: 'Скунс', es: 'Mofeta' }
	},
	{
		symbol: '🦝',
		category: 'animals',
		name: 'Raccoon',
		langs: { en: 'Raccoon', ru: 'Енот', es: 'Mapache' }
	},
	{
		symbol: '🦫',
		category: 'animals',
		name: 'Beaver',
		langs: { en: 'Beaver', ru: 'Бобр', es: 'Castor' }
	},
	{
		symbol: '🦦',
		category: 'animals',
		name: 'Otter',
		langs: { en: 'Otter', ru: 'Выдра', es: 'Nutria' }
	},
	{
		symbol: '🦥',
		category: 'animals',
		name: 'Sloth',
		langs: { en: 'Sloth', ru: 'Ленивец', es: 'Perezoso' }
	},
	{
		symbol: '🐓',
		category: 'animals',
		name: 'Rooster',
		langs: { en: 'Rooster', ru: 'Петух', es: 'Gallo' }
	},
	{
		symbol: '🦃',
		category: 'animals',
		name: 'Turkey',
		langs: { en: 'Turkey', ru: 'Индейка', es: 'Pavo' }
	},
	{
		symbol: '🦚',
		category: 'animals',
		name: 'Peacock',
		langs: { en: 'Peacock', ru: 'Павлин', es: 'Pavo real' }
	},
	{
		symbol: '🦜',
		category: 'animals',
		name: 'Parrot',
		langs: { en: 'Parrot', ru: 'Попугай', es: 'Loro' }
	},
	{
		symbol: '🦉',
		category: 'animals',
		name: 'Owl',
		langs: { en: 'Owl', ru: 'Сова', es: 'Búho' }
	},
	{
		symbol: '🦅',
		category: 'animals',
		name: 'Eagle',
		langs: { en: 'Eagle', ru: 'Орёл', es: 'Águila' }
	},
	{
		symbol: '🕊️',
		category: 'animals',
		name: 'Dove',
		langs: { en: 'Dove', ru: 'Голубь', es: 'Paloma' }
	},
	{
		symbol: '🐧',
		category: 'animals',
		name: 'Penguin',
		langs: { en: 'Penguin', ru: 'Пингвин', es: 'Pingüino' }
	},
	{
		symbol: '🐦',
		category: 'animals',
		name: 'Bird',
		langs: { en: 'Bird', ru: 'Птица', es: 'Pájaro' }
	},
	{
		symbol: '🐤',
		category: 'animals',
		name: 'Baby Chick',
		langs: { en: 'Baby Chick', ru: 'Цыплёнок', es: 'Pollito' }
	},
	{
		symbol: '🐣',
		category: 'animals',
		name: 'Hatching Chick',
		langs: {
			en: 'Hatching Chick',
			ru: 'Вылупляющийся цыплёнок',
			es: 'Pollito rompiendo el cascarón'
		}
	},
	{
		symbol: '🐥',
		category: 'animals',
		name: 'Front-Facing Baby Chick',
		langs: { en: 'Front-Facing Baby Chick', ru: 'Цыплёнок анфас', es: 'Pollito de frente' }
	},
	{
		symbol: '🦆',
		category: 'animals',
		name: 'Duck',
		langs: { en: 'Duck', ru: 'Утка', es: 'Pato' }
	},
	{
		symbol: '🦢',
		category: 'animals',
		name: 'Swan',
		langs: { en: 'Swan', ru: 'Лебедь', es: 'Cisne' }
	},
	{
		symbol: '🦩',
		category: 'animals',
		name: 'Flamingo',
		langs: { en: 'Flamingo', ru: 'Фламинго', es: 'Flamenco' }
	},
	{
		symbol: '🦤',
		category: 'animals',
		name: 'Dodo',
		langs: { en: 'Dodo', ru: 'Додо', es: 'Dodo' }
	},
	{
		symbol: '🦭',
		category: 'animals',
		name: 'Seal',
		langs: { en: 'Seal', ru: 'Тюлень', es: 'Foca' }
	},
	{
		symbol: '🐋',
		category: 'animals',
		name: 'Whale',
		langs: { en: 'Whale', ru: 'Кит', es: 'Ballena' }
	},
	{
		symbol: '🐳',
		category: 'animals',
		name: 'Spouting Whale',
		langs: { en: 'Spouting Whale', ru: 'Кит с фонтаном', es: 'Ballena con chorro' }
	},
	{
		symbol: '🐬',
		category: 'animals',
		name: 'Dolphin',
		langs: { en: 'Dolphin', ru: 'Дельфин', es: 'Delfín' }
	},
	{
		symbol: '🦈',
		category: 'animals',
		name: 'Shark',
		langs: { en: 'Shark', ru: 'Акула', es: 'Tiburón' }
	},
	{
		symbol: '🐟',
		category: 'animals',
		name: 'Fish',
		langs: { en: 'Fish', ru: 'Рыба', es: 'Pez' }
	},
	{
		symbol: '🐠',
		category: 'animals',
		name: 'Tropical Fish',
		langs: { en: 'Tropical Fish', ru: 'Тропическая рыба', es: 'Pez tropical' }
	},
	{
		symbol: '🐡',
		category: 'animals',
		name: 'Blowfish',
		langs: { en: 'Blowfish', ru: 'Иглобрюх', es: 'Pez globo' }
	},
	{
		symbol: '🦑',
		category: 'animals',
		name: 'Squid',
		langs: { en: 'Squid', ru: 'Кальмар', es: 'Calamar' }
	},
	{
		symbol: '🦐',
		category: 'animals',
		name: 'Shrimp',
		langs: { en: 'Shrimp', ru: 'Креветка', es: 'Camarón' }
	},
	{
		symbol: '🦞',
		category: 'animals',
		name: 'Lobster',
		langs: { en: 'Lobster', ru: 'Омар', es: 'Langosta' }
	},
	{
		symbol: '🦀',
		category: 'animals',
		name: 'Crab',
		langs: { en: 'Crab', ru: 'Краб', es: 'Cangrejo' }
	},
	{
		symbol: '🦪',
		category: 'animals',
		name: 'Oyster',
		langs: { en: 'Oyster', ru: 'Устрица', es: 'Ostra' }
	},
	{
		symbol: '🐚',
		category: 'animals',
		name: 'Spiral Shell',
		langs: { en: 'Spiral Shell', ru: 'Спиральная ракушка', es: 'Caracola' }
	},
	{
		symbol: '🐌',
		category: 'animals',
		name: 'Snail',
		langs: { en: 'Snail', ru: 'Улитка', es: 'Caracol' }
	},
	{
		symbol: '🐊',
		category: 'animals',
		name: 'Crocodile',
		langs: { en: 'Crocodile', ru: 'Крокодил', es: 'Cocodrilo' }
	},
	{
		symbol: '🐢',
		category: 'animals',
		name: 'Turtle',
		langs: { en: 'Turtle', ru: 'Черепаха', es: 'Tortuga' }
	},
	{
		symbol: '🐍',
		category: 'animals',
		name: 'Snake',
		langs: { en: 'Snake', ru: 'Змея', es: 'Serpiente' }
	},
	{
		symbol: '🦗',
		category: 'animals',
		name: 'Cricket',
		langs: { en: 'Cricket', ru: 'Сверчок', es: 'Grillo' }
	},
	{
		symbol: '🕷️',
		category: 'animals',
		name: 'Spider',
		langs: { en: 'Spider', ru: 'Паук', es: 'Araña' }
	},
	{
		symbol: '🕸️',
		category: 'animals',
		name: 'Spider Web',
		langs: { en: 'Spider Web', ru: 'Паутина', es: 'Telaraña' }
	},
	{
		symbol: '🦂',
		category: 'animals',
		name: 'Scorpion',
		langs: { en: 'Scorpion', ru: 'Скорпион', es: 'Escorpión' }
	},
	{
		symbol: '🦟',
		category: 'animals',
		name: 'Mosquito',
		langs: { en: 'Mosquito', ru: 'Комар', es: 'Mosquito' }
	},
	{
		symbol: '🦠',
		category: 'animals',
		name: 'Microbe',
		langs: { en: 'Microbe', ru: 'Микроб', es: 'Microbio' }
	},
	{
		symbol: '🐛',
		category: 'animals',
		name: 'Bug',
		langs: { en: 'Bug', ru: 'Жук', es: 'Bicho' }
	},
	{
		symbol: '🐜',
		category: 'animals',
		name: 'Ant',
		langs: { en: 'Ant', ru: 'Муравей', es: 'Hormiga' }
	},
	{
		symbol: '🐝',
		category: 'animals',
		name: 'Honeybee',
		langs: { en: 'Honeybee', ru: 'Пчела', es: 'Abeja' }
	},
	{
		symbol: '🪲',
		category: 'animals',
		name: 'Beetle',
		langs: { en: 'Beetle', ru: 'Жук', es: 'Escarabajo' }
	},

	// Food
	{
		symbol: '🍕',
		category: 'food',
		name: 'Pizza',
		langs: { en: 'Pizza', ru: 'Пицца', es: 'Pizza' }
	},
	{
		symbol: '🍔',
		category: 'food',
		name: 'Hamburger',
		langs: { en: 'Hamburger', ru: 'Гамбургер', es: 'Hamburguesa' }
	},
	{
		symbol: '🍟',
		category: 'food',
		name: 'French Fries',
		langs: { en: 'French Fries', ru: 'Картофель фри', es: 'Papas fritas' }
	},
	{
		symbol: '🌭',
		category: 'food',
		name: 'Hot Dog',
		langs: { en: 'Hot Dog', ru: 'Хот-дог', es: 'Perro caliente' }
	},
	{
		symbol: '🍿',
		category: 'food',
		name: 'Popcorn',
		langs: { en: 'Popcorn', ru: 'Попкорн', es: 'Palomitas' }
	},
	{
		symbol: '🥓',
		category: 'food',
		name: 'Bacon',
		langs: { en: 'Bacon', ru: 'Бекон', es: 'Tocino' }
	},
	{
		symbol: '🥚',
		category: 'food',
		name: 'Egg',
		langs: { en: 'Egg', ru: 'Яйцо', es: 'Huevo' }
	},
	{
		symbol: '🧇',
		category: 'food',
		name: 'Waffle',
		langs: { en: 'Waffle', ru: 'Вафля', es: 'Gofre' }
	},
	{
		symbol: '🥞',
		category: 'food',
		name: 'Pancakes',
		langs: { en: 'Pancakes', ru: 'Блины', es: 'Panqueques' }
	},
	{
		symbol: '🧀',
		category: 'food',
		name: 'Cheese Wedge',
		langs: { en: 'Cheese Wedge', ru: 'Кусок сыра', es: 'Queso' }
	},
	{
		symbol: '🍖',
		category: 'food',
		name: 'Meat on Bone',
		langs: { en: 'Meat on Bone', ru: 'Мясо на кости', es: 'Carne con hueso' }
	},
	{
		symbol: '🍗',
		category: 'food',
		name: 'Poultry Leg',
		langs: { en: 'Poultry Leg', ru: 'Куриная ножка', es: 'Pierna de pollo' }
	},
	{
		symbol: '🥩',
		category: 'food',
		name: 'Cut of Meat',
		langs: { en: 'Cut of Meat', ru: 'Кусок мяса', es: 'Corte de carne' }
	},
	{
		symbol: '🥪',
		category: 'food',
		name: 'Sandwich',
		langs: { en: 'Sandwich', ru: 'Сэндвич', es: 'Sándwich' }
	},
	{
		symbol: '🌮',
		category: 'food',
		name: 'Taco',
		langs: { en: 'Taco', ru: 'Тако', es: 'Taco' }
	},

	// Faces
	{
		symbol: '😀',
		category: 'faces',
		name: 'Grinning Face',
		langs: { en: 'Grinning Face', ru: 'Улыбающееся лицо', es: 'Cara sonriente' }
	},
	{
		symbol: '😂',
		category: 'faces',
		name: 'Face with Tears of Joy',
		langs: {
			en: 'Face with Tears of Joy',
			ru: 'Лицо со слезами радости',
			es: 'Cara llorando de la risa'
		}
	},
	{
		symbol: '🥰',
		category: 'faces',
		name: 'Smiling Face with Hearts',
		langs: {
			en: 'Smiling Face with Hearts',
			ru: 'Улыбающееся лицо с сердечками',
			es: 'Cara sonriente con corazones'
		}
	},
	{
		symbol: '😎',
		category: 'faces',
		name: 'Smiling Face with Sunglasses',
		langs: {
			en: 'Smiling Face with Sunglasses',
			ru: 'Улыбающееся лицо в очках',
			es: 'Cara sonriente con gafas de sol'
		}
	},
	{
		symbol: '🤓',
		category: 'faces',
		name: 'Nerd Face',
		langs: { en: 'Nerd Face', ru: 'Ботаник', es: 'Cara de empollón' }
	},
	{
		symbol: '🥳',
		category: 'faces',
		name: 'Partying Face',
		langs: { en: 'Partying Face', ru: 'Веселящееся лицо', es: 'Cara de fiesta' }
	},
	{
		symbol: '😴',
		category: 'faces',
		name: 'Sleeping Face',
		langs: { en: 'Sleeping Face', ru: 'Спящее лицо', es: 'Cara durmiendo' }
	},
	{
		symbol: '🤔',
		category: 'faces',
		name: 'Thinking Face',
		langs: { en: 'Thinking Face', ru: 'Задумчивое лицо', es: 'Cara pensando' }
	},
	{
		symbol: '🤗',
		category: 'faces',
		name: 'Hugging Face',
		langs: { en: 'Hugging Face', ru: 'Обнимашки', es: 'Cara abrazando' }
	},
	{
		symbol: '🤭',
		category: 'faces',
		name: 'Face with Hand Over Mouth',
		langs: {
			en: 'Face with Hand Over Mouth',
			ru: 'Лицо с рукой у рта',
			es: 'Cara con mano sobre la boca'
		}
	},
	{
		symbol: '🥺',
		category: 'faces',
		name: 'Pleading Face',
		langs: { en: 'Pleading Face', ru: 'Умоляющее лицо', es: 'Cara suplicante' }
	},
	{
		symbol: '😱',
		category: 'faces',
		name: 'Face Screaming in Fear',
		langs: { en: 'Face Screaming in Fear', ru: 'Испуганное лицо', es: 'Cara gritando de miedo' }
	},
	{
		symbol: '🤯',
		category: 'faces',
		name: 'Exploding Head',
		langs: { en: 'Exploding Head', ru: 'Взрыв мозга', es: 'Cabeza explotando' }
	},
	{
		symbol: '😇',
		category: 'faces',
		name: 'Smiling Face with Halo',
		langs: {
			en: 'Smiling Face with Halo',
			ru: 'Улыбающееся лицо с нимбом',
			es: 'Cara sonriente con halo'
		}
	},
	{
		symbol: '🤠',
		category: 'faces',
		name: 'Cowboy Hat Face',
		langs: { en: 'Cowboy Hat Face', ru: 'Ковбойская шляпа', es: 'Cara con sombrero de vaquero' }
	},

	// Activities
	{
		symbol: '⚽',
		category: 'activities',
		name: 'Soccer Ball',
		langs: { en: 'Soccer Ball', ru: 'Футбольный мяч', es: 'Balón de fútbol' }
	},
	{
		symbol: '🏀',
		category: 'activities',
		name: 'Basketball',
		langs: { en: 'Basketball', ru: 'Баскетбол', es: 'Baloncesto' }
	},
	{
		symbol: '🏈',
		category: 'activities',
		name: 'American Football',
		langs: { en: 'American Football', ru: 'Американский футбол', es: 'Fútbol americano' }
	},
	{
		symbol: '⚾',
		category: 'activities',
		name: 'Baseball',
		langs: { en: 'Baseball', ru: 'Бейсбол', es: 'Béisbol' }
	},
	{
		symbol: '🎾',
		category: 'activities',
		name: 'Tennis',
		langs: { en: 'Tennis', ru: 'Теннис', es: 'Tenis' }
	},
	{
		symbol: '🏐',
		category: 'activities',
		name: 'Volleyball',
		langs: { en: 'Volleyball', ru: 'Волейбол', es: 'Voleibol' }
	},
	{
		symbol: '🏉',
		category: 'activities',
		name: 'Rugby Football',
		langs: { en: 'Rugby Football', ru: 'Регби', es: 'Rugby' }
	},
	{
		symbol: '🎱',
		category: 'activities',
		name: 'Pool 8 Ball',
		langs: { en: 'Pool 8 Ball', ru: 'Бильярдный шар', es: 'Bola 8' }
	},
	{
		symbol: '🏓',
		category: 'activities',
		name: 'Ping Pong',
		langs: { en: 'Ping Pong', ru: 'Настольный теннис', es: 'Ping pong' }
	},
	{
		symbol: '🏸',
		category: 'activities',
		name: 'Badminton',
		langs: { en: 'Badminton', ru: 'Бадминтон', es: 'Bádminton' }
	},
	{
		symbol: '🏒',
		category: 'activities',
		name: 'Ice Hockey',
		langs: { en: 'Ice Hockey', ru: 'Хоккей', es: 'Hockey sobre hielo' }
	},
	{
		symbol: '🏑',
		category: 'activities',
		name: 'Field Hockey',
		langs: { en: 'Field Hockey', ru: 'Хоккей на траве', es: 'Hockey sobre césped' }
	},
	{
		symbol: '🥍',
		category: 'activities',
		name: 'Lacrosse',
		langs: { en: 'Lacrosse', ru: 'Лакросс', es: 'Lacrosse' }
	},
	{
		symbol: '🏏',
		category: 'activities',
		name: 'Cricket Game',
		langs: { en: 'Cricket Game', ru: 'Крикет', es: 'Cricket' }
	},
	{
		symbol: '🥅',
		category: 'activities',
		name: 'Goal Net',
		langs: { en: 'Goal Net', ru: 'Ворота', es: 'Portería' }
	},

	// Nature
	{
		symbol: '🌈',
		category: 'nature',
		name: 'Rainbow',
		langs: { en: 'Rainbow', ru: 'Радуга', es: 'Arcoíris' }
	},
	{
		symbol: '☀️',
		category: 'nature',
		name: 'Sun',
		langs: { en: 'Sun', ru: 'Солнце', es: 'Sol' }
	},
	{
		symbol: '⛅',
		category: 'nature',
		name: 'Sun Behind Cloud',
		langs: { en: 'Sun Behind Cloud', ru: 'Солнце за облаком', es: 'Sol detrás de nube' }
	},
	{
		symbol: '❄️',
		category: 'nature',
		name: 'Snowflake',
		langs: { en: 'Snowflake', ru: 'Снежинка', es: 'Copo de nieve' }
	},
	{
		symbol: '🌧️',
		category: 'nature',
		name: 'Cloud with Rain',
		langs: { en: 'Cloud with Rain', ru: 'Облако с дождём', es: 'Nube con lluvia' }
	},
	{
		symbol: '⚡',
		category: 'nature',
		name: 'High Voltage',
		langs: { en: 'High Voltage', ru: 'Высокое напряжение', es: 'Alto voltaje' }
	},
	{
		symbol: '🔥',
		category: 'nature',
		name: 'Fire',
		langs: { en: 'Fire', ru: 'Огонь', es: 'Fuego' }
	},
	{
		symbol: '💧',
		category: 'nature',
		name: 'Droplet',
		langs: { en: 'Droplet', ru: 'Капля', es: 'Gota' }
	},
	{
		symbol: '🌊',
		category: 'nature',
		name: 'Water Wave',
		langs: { en: 'Water Wave', ru: 'Волна', es: 'Ola' }
	},
	{
		symbol: '🌸',
		category: 'nature',
		name: 'Cherry Blossom',
		langs: { en: 'Cherry Blossom', ru: 'Цветущая вишня', es: 'Flor de cerezo' }
	},
	{
		symbol: '🌺',
		category: 'nature',
		name: 'Hibiscus',
		langs: { en: 'Hibiscus', ru: 'Гибискус', es: 'Hibisco' }
	},
	{
		symbol: '🌵',
		category: 'nature',
		name: 'Cactus',
		langs: { en: 'Cactus', ru: 'Кактус', es: 'Cactus' }
	},
	{
		symbol: '🎄',
		category: 'nature',
		name: 'Christmas Tree',
		langs: { en: 'Christmas Tree', ru: 'Новогодняя ёлка', es: 'Árbol de Navidad' }
	},
	{
		symbol: '🌲',
		category: 'nature',
		name: 'Evergreen Tree',
		langs: { en: 'Evergreen Tree', ru: 'Вечнозелёное дерево', es: 'Árbol perenne' }
	},
	{
		symbol: '🌴',
		category: 'nature',
		name: 'Palm Tree',
		langs: { en: 'Palm Tree', ru: 'Пальма', es: 'Palmera' }
	},

	// Objects
	{
		symbol: '📱',
		category: 'objects',
		name: 'Mobile Phone',
		langs: { en: 'Mobile Phone', ru: 'Мобильный телефон', es: 'Teléfono móvil' }
	},
	{
		symbol: '💻',
		category: 'objects',
		name: 'Laptop',
		langs: { en: 'Laptop', ru: 'Ноутбук', es: 'Portátil' }
	},
	{
		symbol: '⌨️',
		category: 'objects',
		name: 'Keyboard',
		langs: { en: 'Keyboard', ru: 'Клавиатура', es: 'Teclado' }
	},
	{
		symbol: '🖥️',
		category: 'objects',
		name: 'Desktop Computer',
		langs: { en: 'Desktop Computer', ru: 'Компьютер', es: 'Computadora de escritorio' }
	},
	{
		symbol: '🖨️',
		category: 'objects',
		name: 'Printer',
		langs: { en: 'Printer', ru: 'Принтер', es: 'Impresora' }
	},
	{
		symbol: '📷',
		category: 'objects',
		name: 'Camera',
		langs: { en: 'Camera', ru: 'Камера', es: 'Cámara' }
	},
	{
		symbol: '📹',
		category: 'objects',
		name: 'Video Camera',
		langs: { en: 'Video Camera', ru: 'Видеокамера', es: 'Cámara de video' }
	},
	{
		symbol: '🎥',
		category: 'objects',
		name: 'Movie Camera',
		langs: { en: 'Movie Camera', ru: 'Кинокамера', es: 'Cámara de cine' }
	},
	{
		symbol: '💡',
		category: 'objects',
		name: 'Light Bulb',
		langs: { en: 'Light Bulb', ru: 'Лампочка', es: 'Bombilla' }
	},
	{
		symbol: '🔋',
		category: 'objects',
		name: 'Battery',
		langs: { en: 'Battery', ru: 'Батарея', es: 'Batería' }
	},
	{
		symbol: '🔌',
		category: 'objects',
		name: 'Electric Plug',
		langs: { en: 'Electric Plug', ru: 'Вилка', es: 'Enchufe eléctrico' }
	},
	{
		symbol: '🕯️',
		category: 'objects',
		name: 'Candle',
		langs: { en: 'Candle', ru: 'Свеча', es: 'Vela' }
	},
	{
		symbol: '💎',
		category: 'objects',
		name: 'Gem Stone',
		langs: { en: 'Gem Stone', ru: 'Драгоценный камень', es: 'Gema' }
	},
	{
		symbol: '🔮',
		category: 'objects',
		name: 'Crystal Ball',
		langs: { en: 'Crystal Ball', ru: 'Хрустальный шар', es: 'Bola de cristal' }
	},
	{
		symbol: '🎁',
		category: 'objects',
		name: 'Wrapped Gift',
		langs: { en: 'Wrapped Gift', ru: 'Подарок', es: 'Regalo envuelto' }
	}
];

export const categoryInfo: Record<string, { id: string; name: string; icon: string }> = {
	animals: { id: 'animals', name: 'Animals', icon: '🐱' },
	food: { id: 'food', name: 'Food', icon: '🍕' },
	faces: { id: 'faces', name: 'Faces', icon: '😀' },
	activities: { id: 'activities', name: 'Activities', icon: '⚽' },
	nature: { id: 'nature', name: 'Nature', icon: '🌈' },
	objects: { id: 'objects', name: 'Objects', icon: '📱' }
};

export function getCategories() {
	return Object.values(categoryInfo);
}

export function getRandomEmoji(categoryId: string): Emoji | null {
	const categoryEmojis = emojis.filter((e) => e.category === categoryId);
	if (categoryEmojis.length === 0) return null;
	const randomIndex = Math.floor(Math.random() * categoryEmojis.length);
	return categoryEmojis[randomIndex];
}
