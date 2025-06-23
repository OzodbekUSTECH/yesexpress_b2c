import { Minus, Plus } from "lucide-react";
import { productType } from "@/src/types";
import Image from "next/image";
import { formatNumberWithSpaces } from "@/src/helpers/formatNumberWithSpaces";
import { useLocale } from 'next-intl';

interface Props {
    product: productType;
}

const RestaurantCart = ({ product }: Props) => {
    const locale = useLocale();

    // Map locale to product name key
    const nameByLocale = {
        ru: product.name_ru,
        en: product.name_en,
        uz: product.name_uz
    };

    const productName = nameByLocale[locale as keyof typeof nameByLocale] || product.name_ru;

    return (
        <div className="bg-white w-full rounded-2xl p-2 2xl:p-4">
            <div className="flex flex-col items-center">
                <Image width={300} height={300} priority src={product.image} alt="food-img" />
                <div className="space-y-1 mt-2 w-full *:text-left">
                    <h4 className="text-3xl font-medium ">
                        {formatNumberWithSpaces(product.price_display)} sum
                    </h4>
                    <span className="block">{productName}</span>
                </div>
            </div>
            <div className="restaurant-cart-button select-none">
                <Plus />
                <span>Add</span>
            </div>
        </div>
    );
};

export default RestaurantCart;
