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
	description_ru: string,
	description_uz: string,
	description_en: string,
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
	id: number,
	rating: number,
	is_liked: boolean,
	is_open_by_schedule: boolean,
	has_active_branch: boolean,
	category: categoryType,
	image: string,
	logo: string,
	address: { id: number, longitude: string, latitude: string },
	delivery_price: number,
	min_order_amount: number,
	package_addition_amount: number,
	package_amount: number,
	is_active: true,
	is_deleted: false,
	deleted_at: null,
	inn: string,
	pinfl: string,
	name: string,
	legal_name: string,
	endpoint_url: string |null,
	client_id: string | null,
	client_secret: string | null,
	is_open: boolean,
	position: number,
	phone_number: string,
	start_time: string,
	end_time: string,
	delivery_by_own: boolean,
	min_delivery_time: number,
	max_delivery_time: number,
	is_available: boolean,
	is_popular: boolean,
	is_holding: boolean,
	tax_percentage_restaurant_couriers: number,
	tax_percentage_self_pickup: number,
	description_ru: string,
	description_en: string,
	description_uz: string,
	deleted_user: null,
	category_set: categoryType[],
	product_set?: productType[]
}

export type products = {
	id: number;
	institutionID: number;
	name: string;
	price: number;
	img: string;
}

export type cookieToken = {
	data: {token: string, address: addressType} | null;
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
	file_type: string,
	institutions: institutionType[]
}

export type story = {
	id: number,
	title: string,
	image_stories_ru: string,
	image_stories_en: string,
	image_stories_uz: string,
	logo_stories_ru: string,
	logo_stories_en: string,
	logo_stories_uz: string,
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
	longitude: string | number,
	latitude: string | number,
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

export type itemGroupItemType = {
	"id": number,
	"product": number,
	"product_obj": {
		"id": number,
		"name_ru": string,
		"name_uz": string,
		"name_en": string,
		"image": string
	},
	"count": number,
	"options": any,
	"amount": number,
	"total_sum": number,
	"product_name_ru": string,
	"product_name_uz": string,
	"product_name_en": string
}

export type itemGroupType = {
	"institution": number,
	"institution_name": string,
	"institution_logo": string,
	"institution_address": {
		"id": number,
		"longitude": string,
		"latitude": string
	},
	"institution_branch": 61,
	"institution_branch_name": string,
	"items": itemGroupItemType[],
	"products_sum": number,
	"delivering_sum": number,
	"total_sum": number,
	"created_at": string,
	"updated_at": string
}

export type orderProductType = {
	"id": number,
	"name_ru": string,
	"name_uz": string,
	"name_en": string,
	"image": string,
	"count": number,
	"amount": number,
	"total": number,
	"options": any
}

export type orderType = {
	"id": number,
	"note": string,
	"item_groups": itemGroupType[],
	"products": orderProductType[],
	"institution": {
		"name": string,
		"logo": string,
		"min_delivery_time": number,
		"max_delivery_time": number,
		"branch": {
			"name": string,
			"is_open": true,
			"phone_number": string,
			"start_time":string,
			"end_time": string,
			"address": {
				"street": string,
				"reference_point": string,
				"latitude": string,
				"longitude": string
			}
		}
	},
	"payment_method": "cash" | "payme",
	"customer": number,
	"status": string,
	"is_paid": boolean,
	"address": number,
	"created_at": "2025-07-06T21:59:24.578380+05:00",
	"updated_at": "2025-07-06T21:59:59.988754+05:00",
	"discount_sum": 0,
	"products_sum": number,
	"delivering_sum": number,
	"total_sum": number,
	"preparing_time": number,
	"courier": number,
	"address_coordinates": addressType,
	"operator": string,
	"delivery_time": null,
	"payment": null,
	"card": null,
	"institution_feedback": null,
	"delivery_feedback": null,
	"package_amount": number,
	"package_quantity": number
}