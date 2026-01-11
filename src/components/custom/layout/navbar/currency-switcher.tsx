import { Globe } from "lucide-react";
import { useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useActiveChannel } from "@/components/custom/cart/channel-context";
import { setSessionLocale } from "@/lib/session";
import { Route } from "@/routes/__root";

interface CurrencySwitcherProps {
  availableCountries: { id: string; code: string; name: string }[];
}

export function CurrencySwitcher({
  availableCountries,
}: CurrencySwitcherProps) {
  const activeChannel = useActiveChannel();
  const context = Route.useRouteContext();
  // Safe access to locale in case context is not fully matched yet (though it should be)
  const locale = (context as any).locale;
  const router = useRouter();

  const currentCurrency =
    locale?.currencyCode || activeChannel?.defaultCurrencyCode;
  // const currentLanguage = locale?.languageCode || activeChannel?.defaultLanguageCode;

  const handleSelect = async (country: { code: string }) => {
    // Simple heuristic mapping - in a real app this should come from API or config
    let currencyCode = activeChannel?.defaultCurrencyCode;
    let languageCode = activeChannel?.defaultLanguageCode;

    if (country.code === "US") {
      currencyCode = "USD";
      languageCode = "en";
    } else if (country.code === "GB") {
      currencyCode = "GBP";
      languageCode = "en";
    } else if (country.code === "DE") {
      currencyCode = "EUR";
      languageCode = "de";
    } else if (country.code === "JP") {
      currencyCode = "JPY";
      languageCode = "ja";
    } else if (country.code === "AU") {
      currencyCode = "AUD";
      languageCode = "en";
    }

    // Verify if supported by channel, otherwise fallback to default
    if (
      activeChannel?.availableCurrencyCodes &&
      !activeChannel.availableCurrencyCodes.includes(currencyCode!)
    ) {
      currencyCode = activeChannel.defaultCurrencyCode;
    }
    if (
      activeChannel?.availableLanguageCodes &&
      !activeChannel.availableLanguageCodes.includes(languageCode!)
    ) {
      languageCode = activeChannel.defaultLanguageCode;
    }

    await setSessionLocale({
      currencyCode: currencyCode!,
      languageCode: languageCode!,
    });

    // Refresh to apply new headers
    router.invalidate();
  };

  if (!availableCountries?.length) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2">
          <Globe className="h-4 w-4" />
          <span className="hidden md:inline-block">{currentCurrency}</span>
          <span className="sr-only">Switch Currency/Language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {availableCountries.map((country) => (
          <DropdownMenuItem
            key={country.id}
            onClick={() => handleSelect(country)}
          >
            <span className="mr-2">{country.code}</span>
            {country.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
