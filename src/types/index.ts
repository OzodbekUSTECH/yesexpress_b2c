export interface Address {
	id: number;
	street: string;
	city: string;
	postalCode: string;
	country: string;
}

export interface FAQ {
	question: string;
	answer: string;
}

export interface Notification {
	id: number;
	title: string;
	message: string;
	isRead: boolean;
}

export interface Order {
	id: string;
	status: "Ожидается" | "В пути" | "Доставлен";
	address: string;
	createdAt: Date;
	total: number;
}

export interface PaymentMethod {
	id: number;
	cardNumber: string;
	expiryDate: string;
	cardHolder: string;
}

export interface ProfileData {
	name: string,
	email: string,
	phone: string,
	avatar: string,
}

export interface verificationCode {
	phone_number: string,
}

export interface userVerification {
	phone_number: string,
	code: string,
}

export type optionItemType = {
	id: number,
	title_ru: string,
	title_uz: string,
	title_en: string,
	adding_price: number,
	is_default: boolean
}

export type optionsType = {
	id: number,
	title_ru: string,
	title_uz: string,
	title_en: string,
	is_required: boolean,
	items: optionItemType[]
}

export type productType = {
	id: number,
	url: string,
	name_ru: string,
	name_uz: string,
	name_en: string,
	image:string,
	price: number,
	old_price: number | null,
	price_display: number,
	options: optionsType[]
	status: string,
	institution: number,
}

export type categoryType = {
	id: number,
	name_ru: string,
	name_uz: string,
	name_en: string,
	product_set: productType[],
	is_active: boolean
}



export type institutionType = {
	id: number | null,
	name: string | null,
	image: string,
	rating: number,
	category_set: categoryType[]
}

export type products = {
	id: number;
	institutionID: number;
	name: string;
	price: number;
	img: string;
}

export type cookieToken = {
	token: string | null;
	auth: boolean | null;
}

export type userType = {
	first_name: string | null;
	last_name: string | null;
	phone_number: string | null;
	token: string | null;
}

export type CartItem = {
	id: number;
	name: string;
	image: string;
	price: number;
	quantity: number;
	options: number[];
};

export type bannerType = {
	img_ru: string,
	img_uz: string,
	img_en: string,
	is_active: boolean,
	position: number,
	start_date: string,
	end_date: string,
	title_ru: string,
	title_uz: string,
	title_en: string,
	description: string,
	category: null,
	file_type: string
}

export type story = {
	id: number,
	title: string,
	image_stories_ru: string,
	image_stories_en: string,
	image_stories_uz: string,
	created_at: string,
	url_link: string | null,
	institution_data: {
		id: number,
		name: string,
		logo: string,
	},
	file_type: "image" | "video"
}

export type institutionCategory = {
	id: number,
	title_ru: string,
	title_uz: string,
	title_en: string,
	icon: null,
	image: string
}

export type addressType = {
	id: number,
	name: string,
	region: number,
	street: string,
	flat_number: number,
	floor: number,
	longitude: string,
	latitude: string,
	is_current: boolean,
	reference_point: string
}

export type cardType = {
	id: number,
	token: string | null,
	expires: string,
	hidden_number: string,
	owner: number,
	name: string,
}

export type promoType = {
	name: string,
	description: string,
	sum: number,
	code: string,
	min_order_sum: number,
	start_date: string,
	end_date: string
}

export type promoError = {
	promo_code: string[]
}