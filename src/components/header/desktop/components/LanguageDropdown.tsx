'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { DropdownMenuGroup } from "@radix-ui/react-dropdown-menu";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import {useDispatch} from "react-redux";
import {setLoading} from "@/src/lib/store/features/loaderSlice";
import {useTranslations} from "next-intl";

const LanguageDropdown = () => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const t = useTranslations('header')

  const supportedLanguages = [
    { lang: "Русский", locale: "ru" },
    { lang: "English", locale: "en" },
    { lang: "O'zbekcha", locale: "uz" },
  ];

  const changeLocale = (newLocale: string) => {
    dispatch(setLoading(true));
    const segments = pathname.split('/');
    segments[1] = newLocale; // assumes /[locale]/... structure
    const newPath = segments.join('/');
    router.replace(newPath);
  };

  return (
      <DropdownMenu>
        <DropdownMenuTrigger className="flex flex-col items-center gap-0.5 cursor-pointer px-2 py-3 rounded-2xl hover:bg-gray-100 transition-all duration-200">
          <Globe />
          <span className={'max-xl:hidden'}>{t('language')}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="rounded-xl py-2">
          <DropdownMenuGroup>
            {supportedLanguages.map((item, index) => (
                <DropdownMenuItem
                    key={index}
                    onClick={() => changeLocale(item.locale)}
                    className="w-[130px]"
                >
                  <span className="text-lg">{item.lang}</span>
                </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
  );
};

export default LanguageDropdown;
