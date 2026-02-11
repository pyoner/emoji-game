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
