import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/shadcn/ui/dialog";
import { Form } from "@/shadcn/ui/form";
import FormInput from "@/ikon/components/form-fields/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shadcn/ui/select";
import { Card, CardContent } from "@/shadcn/ui/card";
import { useForm } from "react-hook-form";
import { TextButton } from "@/ikon/components/buttons";
import { Label } from "@/shadcn/ui/label";
import { requestSoftware } from "@/ikon/utils/api/softwareService/index";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AppFormDataSchema,
  AppFormData,
} from "@/app/(protected)/app-store/(apps-type)/components/request-app-modal/components/schema";

const countryCodeCurrencyJSON = {
  Afghanistan: {
    abbreviation: "AF",
    currency: "AFN",
  },
  Albania: {
    abbreviation: "AL",
    currency: "ALL",
  },
  Algeria: {
    abbreviation: "DZ",
    currency: "DZD",
  },
  "American Samoa": {
    abbreviation: "AS",
    currency: "USD",
  },
  Andorra: {
    abbreviation: "AD",
    currency: "EUR",
  },
  Angola: {
    abbreviation: "AO",
    currency: "AOA",
  },
  Anguilla: {
    abbreviation: "AI",
    currency: "USD",
  },
  Antarctica: {
    abbreviation: "AQ",
    currency: "USD",
  },
  "Antigua And Barbuda": {
    abbreviation: "AG",
    currency: "XCD",
  },
  Argentina: {
    abbreviation: "AR",
    currency: "ARS",
  },
  Armenia: {
    abbreviation: "AM",
    currency: "AMD",
  },
  Aruba: {
    abbreviation: "AW",
    currency: "AWG",
  },
  "Ascension Island": {
    abbreviation: "AC",
    currency: "USD",
  },
  Australia: {
    abbreviation: "AU",
    currency: "AUD",
  },
  Austria: {
    abbreviation: "AT",
    currency: "EUR",
  },
  Azerbaijan: {
    abbreviation: "AZ",
    currency: "AZN",
  },
  Bahamas: {
    abbreviation: "BS",
    currency: "BSD",
  },
  Bahrain: {
    abbreviation: "BH",
    currency: "BHD",
  },
  Bangladesh: {
    abbreviation: "BD",
    currency: "BDT",
  },
  Barbados: {
    abbreviation: "BB",
    currency: "BBD",
  },
  Belarus: {
    abbreviation: "BY",
    currency: "BYN",
  },
  Belgium: {
    abbreviation: "BE",
    currency: "EUR",
  },
  Belize: {
    abbreviation: "BZ",
    currency: "BZD",
  },
  Benin: {
    abbreviation: "BJ",
    currency: "XOF",
  },
  Bermuda: {
    abbreviation: "BM",
    currency: "USD",
  },
  Bhutan: {
    abbreviation: "BT",
    currency: "BTN",
  },
  Bolivia: {
    abbreviation: "BO",
    currency: "BOB",
  },
  "Bosnia And Herzegowina": {
    abbreviation: "BA",
    currency: "BAM",
  },
  Botswana: {
    abbreviation: "BW",
    currency: "BWP",
  },
  "Bouvet Island": {
    abbreviation: "BV",
    currency: "USD",
  },
  Brazil: {
    abbreviation: "BR",
    currency: "BRL",
  },
  "British Indian Ocean Territory": {
    abbreviation: "IO",
    currency: "USD",
  },
  "Brunei Darussalam": {
    abbreviation: "BN",
    currency: "BND",
  },
  Bulgaria: {
    abbreviation: "BG",
    currency: "BGN",
  },
  "Burkina Faso": {
    abbreviation: "BF",
    currency: "XOF",
  },
  Burundi: {
    abbreviation: "BI",
    currency: "BIF",
  },
  Cambodia: {
    abbreviation: "KH",
    currency: "KHR",
  },
  Cameroon: {
    abbreviation: "CM",
    currency: "XAF",
  },
  Canada: {
    abbreviation: "CA",
    currency: "CAD",
  },
  "Cape Verde": {
    abbreviation: "CV",
    currency: "CVE",
  },
  "Cayman Islands": {
    abbreviation: "KY",
    currency: "USD",
  },
  "Central African Republic": {
    abbreviation: "CF",
    currency: "XAF",
  },
  Chad: {
    abbreviation: "TD",
    currency: "XAF",
  },
  Chile: {
    abbreviation: "CL",
    currency: "CLP",
  },
  China: {
    abbreviation: "CN",
    currency: "CNY",
  },
  "Christmas Island": {
    abbreviation: "CX",
    currency: "USD",
  },
  "Cocos (Keeling) Islands": {
    abbreviation: "CC",
    currency: "USD",
  },
  Colombia: {
    abbreviation: "CO",
    currency: "COP",
  },
  Comoros: {
    abbreviation: "KM",
    currency: "KMF",
  },
  Congo: {
    abbreviation: "CG",
    currency: "USD",
  },
  "Congo, Democratic People's Republic": {
    abbreviation: "CD",
    currency: "USD",
  },
  "Cook Islands": {
    abbreviation: "CK",
    currency: "NZD",
  },
  "Costa Rica": {
    abbreviation: "CR",
    currency: "CRC",
  },
  "Cote d'Ivoire": {
    abbreviation: "CI",
    currency: "XOF",
  },
  "Croatia (local name: Hrvatska)": {
    abbreviation: "HR",
    currency: "HRK",
  },
  Cuba: {
    abbreviation: "CU",
    currency: "CUP",
  },
  Cyprus: {
    abbreviation: "CY",
    currency: "EUR",
  },
  "Czech Republic": {
    abbreviation: "CZ",
    currency: "CZK",
  },
  Denmark: {
    abbreviation: "DK",
    currency: "DKK",
  },
  Djibouti: {
    abbreviation: "DJ",
    currency: "DJF",
  },
  Dominica: {
    abbreviation: "DM",
    currency: "XCD",
  },
  "Dominican Republic": {
    abbreviation: "DO",
    currency: "DOP",
  },
  "East Timor": {
    abbreviation: "TP",
    currency: "USD",
  },
  Ecuador: {
    abbreviation: "EC",
    currency: "USD",
  },
  Egypt: {
    abbreviation: "EG",
    currency: "EGP",
  },
  "El Salvador": {
    abbreviation: "SV",
    currency: "USD",
  },
  "Equatorial Guinea": {
    abbreviation: "GQ",
    currency: "XAF",
  },
  Eritrea: {
    abbreviation: "ER",
    currency: "ERN",
  },
  Estonia: {
    abbreviation: "EE",
    currency: "EUR",
  },
  Ethiopia: {
    abbreviation: "ET",
    currency: "ETB",
  },
  "Falkland Islands (Malvinas)": {
    abbreviation: "FK",
    currency: "FKP",
  },
  "Faroe Islands": {
    abbreviation: "FO",
    currency: "DKK",
  },
  Fiji: {
    abbreviation: "FJ",
    currency: "FJD",
  },
  Finland: {
    abbreviation: "FI",
    currency: "EUR",
  },
  France: {
    abbreviation: "FR",
    currency: "EUR",
  },
  "French Guiana": {
    abbreviation: "GF",
    currency: "EUR",
  },
  "French Polynesia": {
    abbreviation: "PF",
    currency: "USD",
  },
  "French Southern Territories": {
    abbreviation: "TF",
    currency: "EUR",
  },
  Gabon: {
    abbreviation: "GA",
    currency: "XAF",
  },
  Gambia: {
    abbreviation: "GM",
    currency: "GMD",
  },
  Georgia: {
    abbreviation: "GE",
    currency: "GEL",
  },
  Germany: {
    abbreviation: "DE",
    currency: "EUR",
  },
  Ghana: {
    abbreviation: "GH",
    currency: "GHC",
  },
  Gibraltar: {
    abbreviation: "GI",
    currency: "GBP",
  },
  Greece: {
    abbreviation: "GR",
    currency: "EUR",
  },
  Greenland: {
    abbreviation: "GL",
    currency: "DKK",
  },
  Grenada: {
    abbreviation: "GD",
    currency: "XCD",
  },
  Guadeloupe: {
    abbreviation: "GP",
    currency: "USD",
  },
  Guam: {
    abbreviation: "GU",
    currency: "USD",
  },
  Guatemala: {
    abbreviation: "GT",
    currency: "GTQ",
  },
  Guernsey: {
    abbreviation: "GG",
    currency: "GBP",
  },
  Guinea: {
    abbreviation: "GN",
    currency: "GNF",
  },
  "Guinea-Bissau": {
    abbreviation: "GW",
    currency: "XOF",
  },
  Guyana: {
    abbreviation: "GY",
    currency: "GYD",
  },
  Haiti: {
    abbreviation: "HT",
    currency: "HTG",
  },
  "Heard And Mc Donald Islands": {
    abbreviation: "HM",
    currency: "USD",
  },
  Honduras: {
    abbreviation: "HN",
    currency: "HNL",
  },
  "Hong Kong": {
    abbreviation: "HK",
    currency: "HKD",
  },
  Hungary: {
    abbreviation: "HU",
    currency: "HUF",
  },
  Iceland: {
    abbreviation: "IS",
    currency: "ISK",
  },
  India: {
    abbreviation: "IN",
    currency: "INR",
  },
  Indonesia: {
    abbreviation: "ID",
    currency: "IDR",
  },
  "Iran (Islamic Republic Of)": {
    abbreviation: "IR",
    currency: "IRR",
  },
  Iraq: {
    abbreviation: "IQ",
    currency: "IQD",
  },
  Ireland: {
    abbreviation: "IE",
    currency: "EUR",
  },
  "Isle of Man": {
    abbreviation: "IM",
    currency: "GBP",
  },
  Israel: {
    abbreviation: "IL",
    currency: "ILS",
  },
  Italy: {
    abbreviation: "IT",
    currency: "EUR",
  },
  Jamaica: {
    abbreviation: "JM",
    currency: "JMD",
  },
  Japan: {
    abbreviation: "JP",
    currency: "JPY",
  },
  "Jersey (Island)": {
    abbreviation: "JE",
    currency: "GBP",
  },
  Jordan: {
    abbreviation: "JO",
    currency: "JOD",
  },
  Kazakhstan: {
    abbreviation: "KZ",
    currency: "USD",
  },
  Kenya: {
    abbreviation: "KE",
    currency: "KES",
  },
  Kiribati: {
    abbreviation: "KI",
    currency: "KZT",
  },
  "Korea, North": {
    abbreviation: "KP",
    currency: "KPW",
  },
  "Korea, South": {
    abbreviation: "KR",
    currency: "KRW",
  },
  Kuwait: {
    abbreviation: "KW",
    currency: "KWD",
  },
  Kyrgyzstan: {
    abbreviation: "KG",
    currency: "USD",
  },
  Laos: {
    abbreviation: "LA",
    currency: "LAK",
  },
  Latvia: {
    abbreviation: "LV",
    currency: "EUR",
  },
  Lebanon: {
    abbreviation: "LB",
    currency: "LBP",
  },
  Lesotho: {
    abbreviation: "LS",
    currency: "LSL",
  },
  Liberia: {
    abbreviation: "LR",
    currency: "LRD",
  },
  Libya: {
    abbreviation: "LY",
    currency: "LYD",
  },
  Liechtenstein: {
    abbreviation: "LI",
    currency: "CHF",
  },
  Lithuania: {
    abbreviation: "LT",
    currency: "EUR",
  },
  Luxembourg: {
    abbreviation: "LU",
    currency: "EUR",
  },
  Macau: {
    abbreviation: "MO",
    currency: "MOP",
  },
  Macedonia: {
    abbreviation: "MK",
    currency: "MKD",
  },
  Madagascar: {
    abbreviation: "MG",
    currency: "MGA",
  },
  Malawi: {
    abbreviation: "MW",
    currency: "MWK",
  },
  Malaysia: {
    abbreviation: "MY",
    currency: "MYR",
  },
  Maldives: {
    abbreviation: "MV",
    currency: "USD",
  },
  Mali: {
    abbreviation: "ML",
    currency: "XOF",
  },
  Malta: {
    abbreviation: "MT",
    currency: "EUR",
  },
  "Marshall Islands": {
    abbreviation: "MH",
    currency: "USD",
  },
  Martinique: {
    abbreviation: "MQ",
    currency: "EUR",
  },
  Mauritania: {
    abbreviation: "MR",
    currency: "MRO",
  },
  Mauritius: {
    abbreviation: "MU",
    currency: "MUR",
  },
  Mayotte: {
    abbreviation: "YT",
    currency: "EUR",
  },
  Mexico: {
    abbreviation: "MX",
    currency: "MXN",
  },
  Micronesia: {
    abbreviation: "FM",
    currency: "USD",
  },
  Moldova: {
    abbreviation: "MD",
    currency: "MDL",
  },
  Monaco: {
    abbreviation: "MC",
    currency: "EUR",
  },
  Mongolia: {
    abbreviation: "MN",
    currency: "MNT",
  },
  Montserrat: {
    abbreviation: "MS",
    currency: "XCD",
  },
  Morocco: {
    abbreviation: "MA",
    currency: "MAD",
  },
  Mozambique: {
    abbreviation: "MZ",
    currency: "MZN",
  },
  Myanmar: {
    abbreviation: "MM",
    currency: "MMK",
  },
  Namibia: {
    abbreviation: "NA",
    currency: "NAD",
  },
  Nauru: {
    abbreviation: "NR",
    currency: "AUD",
  },
  Nepal: {
    abbreviation: "NP",
    currency: "NPR",
  },
  Netherlands: {
    abbreviation: "NL",
    currency: "EUR",
  },
  "New Caledonia": {
    abbreviation: "NC",
    currency: "USD",
  },
  "New Zealand": {
    abbreviation: "NZ",
    currency: "NZD",
  },
  Nicaragua: {
    abbreviation: "NI",
    currency: "NIO",
  },
  Niger: {
    abbreviation: "NE",
    currency: "XOF",
  },
  Nigeria: {
    abbreviation: "NG",
    currency: "NGN",
  },
  Niue: {
    abbreviation: "NU",
    currency: "NZD",
  },
  "Norfolk Island": {
    abbreviation: "NF",
    currency: "AUD",
  },
  "Northern Mariana Islands": {
    abbreviation: "MP",
    currency: "USD",
  },
  Norway: {
    abbreviation: "NO",
    currency: "NOK",
  },
  Oman: {
    abbreviation: "OM",
    currency: "OMR",
  },
  Pakistan: {
    abbreviation: "PK",
    currency: "PKR",
  },
  Palau: {
    abbreviation: "PW",
    currency: "USD",
  },
  Palestine: {
    abbreviation: "PS",
    currency: "ILS",
  },
  Panama: {
    abbreviation: "PA",
    currency: "PAB",
  },
  "Papua New Guinea": {
    abbreviation: "PG",
    currency: "PGK",
  },
  Paraguay: {
    abbreviation: "PY",
    currency: "PYG",
  },
  Peru: {
    abbreviation: "PE",
    currency: "PEN",
  },
  Philippines: {
    abbreviation: "PH",
    currency: "PHP",
  },
  Pitcairn: {
    abbreviation: "PN",
    currency: "USD",
  },
  Poland: {
    abbreviation: "PL",
    currency: "PLN",
  },
  Portugal: {
    abbreviation: "PT",
    currency: "EUR",
  },
  "Puerto Rico": {
    abbreviation: "PR",
    currency: "USD",
  },
  Qatar: {
    abbreviation: "QA",
    currency: "QAR",
  },
  Reunion: {
    abbreviation: "RE",
    currency: "USD",
  },
  Romania: {
    abbreviation: "RO",
    currency: "RON",
  },
  Russia: {
    abbreviation: "RU",
    currency: "RUB",
  },
  Rwanda: {
    abbreviation: "RW",
    currency: "RWF",
  },
  "Saint Kitts And Nevis": {
    abbreviation: "KN",
    currency: "XCD",
  },
  "Saint Lucia": {
    abbreviation: "LC",
    currency: "XCD",
  },
  "Saint Vincent And The Grenadines": {
    abbreviation: "VC",
    currency: "XCD",
  },
  Samoa: {
    abbreviation: "WS",
    currency: "WST",
  },
  "San Marino": {
    abbreviation: "SM",
    currency: "EUR",
  },
  "Sao Tome And Principe": {
    abbreviation: "ST",
    currency: "STD",
  },
  "Saudi Arabia": {
    abbreviation: "SA",
    currency: "SAR",
  },
  Senegal: {
    abbreviation: "SN",
    currency: "XOF",
  },
  "Serbia and Montenegro": {
    abbreviation: "CS",
    currency: "EUR",
  },
  Seychelles: {
    abbreviation: "SC",
    currency: "SCR",
  },
  "Sierra Leone": {
    abbreviation: "SL",
    currency: "SLL",
  },
  Singapore: {
    abbreviation: "SG",
    currency: "SGD",
  },
  Slovakia: {
    abbreviation: "SK",
    currency: "EUR",
  },
  Slovenia: {
    abbreviation: "SI",
    currency: "EUR",
  },
  "Solomon Islands": {
    abbreviation: "SB",
    currency: "SBD",
  },
  Somalia: {
    abbreviation: "SO",
    currency: "SOS",
  },
  "South Africa": {
    abbreviation: "ZA",
    currency: "ZAR",
  },
  "South Georgia And The South Sandwich Islands": {
    abbreviation: "GS",
    currency: "USD",
  },
  Spain: {
    abbreviation: "ES",
    currency: "EUR",
  },
  "Sri Lanka": {
    abbreviation: "LK",
    currency: "LKR",
  },
  "St. Helena": {
    abbreviation: "SH",
    currency: "USD",
  },
  "St. Pierre And Miquelon": {
    abbreviation: "PM",
    currency: "USD",
  },
  Sudan: {
    abbreviation: "SD",
    currency: "SDG",
  },
  Suriname: {
    abbreviation: "SR",
    currency: "SRD",
  },
  "Svalbard And Jan Mayen Islands": {
    abbreviation: "SJ",
    currency: "USD",
  },
  Swaziland: {
    abbreviation: "SZ",
    currency: "SZL",
  },
  Sweden: {
    abbreviation: "SE",
    currency: "SEK",
  },
  Switzerland: {
    abbreviation: "CH",
    currency: "CHF",
  },
  "Syrian Arab Republic": {
    abbreviation: "SY",
    currency: "SYP",
  },
  Taiwan: {
    abbreviation: "TW",
    currency: "TWD",
  },
  Tajikistan: {
    abbreviation: "TJ",
    currency: "TJS",
  },
  Tanzania: {
    abbreviation: "TZ",
    currency: "TZS",
  },
  Thailand: {
    abbreviation: "TH",
    currency: "THB",
  },
  Togo: {
    abbreviation: "TG",
    currency: "XOF",
  },
  Tokelau: {
    abbreviation: "TK",
    currency: "USD",
  },
  Tonga: {
    abbreviation: "TO",
    currency: "TOP",
  },
  "Trinidad And Tobago": {
    abbreviation: "TT",
    currency: "TTD",
  },
  Tunisia: {
    abbreviation: "TN",
    currency: "TND",
  },
  Turkey: {
    abbreviation: "TR",
    currency: "TRY",
  },
  Turkmenistan: {
    abbreviation: "TM",
    currency: "TMT",
  },
  "Turks And Caicos Islands": {
    abbreviation: "TC",
    currency: "USD",
  },
  Tuvalu: {
    abbreviation: "TV",
    currency: "AUD",
  },
  "U.S. Minor Outlying Islands": {
    abbreviation: "UM",
    currency: "USD",
  },
  Uganda: {
    abbreviation: "UG",
    currency: "UGX",
  },
  Ukraine: {
    abbreviation: "UA",
    currency: "UAH",
  },
  "United Arab Emirates": {
    abbreviation: "AE",
    currency: "AED",
  },
  "United Kingdom": {
    abbreviation: "UK",
    currency: "GBP",
  },
  "United States": {
    abbreviation: "US",
    currency: "USD",
  },
  Uruguay: {
    abbreviation: "UY",
    currency: "UYU",
  },
  Uzbekistan: {
    abbreviation: "UZ",
    currency: "UZS",
  },
  Vanuatu: {
    abbreviation: "VU",
    currency: "VUV",
  },
  "Vatican City": {
    abbreviation: "VA",
    currency: "EUR",
  },
  Venezuela: {
    abbreviation: "VE",
    currency: "VEF",
  },
  Vietnam: {
    abbreviation: "VN",
    currency: "VND",
  },
  "Virgin Islands (British)": {
    abbreviation: "VG",
    currency: "USD",
  },
  "Virgin Islands (U.S.)": {
    abbreviation: "VI",
    currency: "USD",
  },
  "Wallis And Futuna Islands": {
    abbreviation: "WF",
    currency: "USD",
  },
  "Western Sahara": {
    abbreviation: "EH",
    currency: "USD",
  },
  Yemen: {
    abbreviation: "YE",
    currency: "YER",
  },
  Zambia: {
    abbreviation: "ZM",
    currency: "ZMW",
  },
  Zimbabwe: {
    abbreviation: "ZW",
    currency: "USD",
  },
};
const currencyItems = Object.entries(countryCodeCurrencyJSON).map(
  ([country, { currency }], index) => ({
    label: `${country} - ${currency}`,
    value: `${country} - ${currency}`,
  })
);
const initialFormData: AppFormData = {
  appName: "",
  appCategory: "engineering",
  appScope: "",
  appCurrency: "",
  expectedBudget: 0,
  appDescription: "",
  appLogo: null,
  appIcon: "",
  expectedStartDate: new Date(),
  expectedEndDate: new Date(),
};

import React from "react";
import Loading from "@/app/(protected)/app-store/(apps-type)/loading";
import { Button } from "@/shadcn/ui/button";
import AppLogoComponent from "@/app/(protected)/app-store/(apps-type)/components/app-logo-modal";
import FormDateInput from "@/ikon/components/form-fields/date-input";
import FormTextarea from "@/ikon/components/form-fields/textarea";
import { Input } from "@/shadcn/ui/input";
import ComboboxInput from "@/ikon/components/combobox-input";
import FormComboboxInput from "@/ikon/components/form-fields/combobox-input";

export default function RequestAppModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: (state: boolean) => void;
  isCalledfromEdit?: boolean;
  softwareId?: string;
}) {
  const form = useForm<AppFormData>({
    resolver: zodResolver(AppFormDataSchema),
    defaultValues: initialFormData,
  });
  const [formData, setFormData] = useState<AppFormData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const [appLogoModalOpen, setAppLogoModalOpen] = useState(false);
  const [appLogoResourceId, setAppLogoResourceId] = useState("");
  const [videoResourceId, setVideoResourceId] = useState("");
  const [searchTerm, setSearchTerm] = React.useState("");
  // Reset form data when modal opens
  useEffect(() => {
    const fetchSoftwareDetails = async () => {
      if (open) {
        form.reset();
        // setIsLoading(true);
        setSearchTerm("");
        setFormData(initialFormData);
        // setIsLoading(false);
      }
    };
    fetchSoftwareDetails();
  }, [open]);

  const handleChange = (field: keyof AppFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      handleChange("appLogo", event.target.files[0]);
    }
  };

  const onSubmit = async (data: AppFormData) => {
    const softwareData = {
      softwareName: data.appName,
      softwareDescription: data.appDescription,
      price: data.expectedBudget,
      currency: data.appCurrency,
      // logoResourceId: data.appLogo,
      logoResourceId: appLogoResourceId,

      icon: formData.appIcon,
      link: "",
      videoResources: [videoResourceId],
      // softwareScope: data.appScope, //being sent now
      // softwareVersion: data.appVersion,
      // softwareCategory: data.appCategory,
      // softwareStatus: data.appStatus,
      // softwareVisibility: data.accessibility,
      // softwareOwner: accountId,
      // softwareDeveloper: accountId,
      // softwareManager: accountId,
      // softwareExpectedStartDate: data.expectedStartDate,
      // softwareExpectedEndDate: data.expectedEndDate,
    };

    try {
      const message = await requestSoftware(softwareData);
      if (message?.status === "success") {
        toast.success(
          `App ${softwareData.softwareName} requested successfully!`
        );
        onClose(false);
      } else {
        throw new Error("Request failed");
      }
    } catch (error) {
      toast.error(`There was an error requesting the app.`);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent
          className="max-w-5xl"
          onInteractOutside={(event) => event.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>Request App</DialogTitle>
          </DialogHeader>

          {isLoading ? (
            <div className="space-y-4 h-[50vh] overflow-y-auto p-4">
              <Loading />
            </div>
          ) : (
            <Card>
              <CardContent className="space-y-4 h-[50vh] overflow-y-auto p-4">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex flex-col gap-2"
                  >
                    {/* <form  className="flex flex-col gap-2"> */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormInput
                        formControl={form.control}
                        name="appName"
                        label="App Name *"
                        placeholder="Enter App Name"
                      />
                      <div className="space-y-2">
                        <Label>App Category</Label>
                        <Select
                          value={formData.appCategory}
                          onValueChange={(value) =>
                            handleChange("appCategory", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="App Category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="engineering">
                              Engineering
                            </SelectItem>
                            <SelectItem value="consulting">
                              Consulting
                            </SelectItem>
                            <SelectItem value="data-management">
                              Data Management
                            </SelectItem>
                            <SelectItem value="it-infrastructure">
                              IT Infrastructure
                            </SelectItem>
                            <SelectItem value="energy">Energy</SelectItem>
                            <SelectItem value="services">Services</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <FormTextarea
                      formControl={form.control}
                      name={"appDescription"}
                      label="App Description *"
                      placeholder="Enter App Description"
                    />
                    <FormTextarea
                      formControl={form.control}
                      name={"appScope"}
                      label="App Scope "
                      placeholder="Enter App Scope"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <FormComboboxInput
                          placeholder="App Currency *"
                          items={currencyItems}
                          name={"appCurrency"}
                          formControl={form.control}
                          label="Currency *"
                          // value={formData.appCurrency}
                          onSelect={(value) =>
                            handleChange("appCurrency", value)
                          }
                        />
                      </div>
                      <FormInput
                        formControl={form.control}
                        name="expectedBudget"
                        label="Expected Budget"
                        type="number"
                        placeholder="Enter Expected Budget"
                        value={formData.expectedBudget || ""}
                        onChange={(e) =>
                          handleChange("expectedBudget", Number(e.target.value))
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <FormDateInput
                          formControl={form.control}
                          name="expectedStartDate"
                          label="Expected Start Date"
                          placeholder="Expected Start Date"
                        />
                      </div>
                      <FormDateInput
                        formControl={form.control}
                        name="expectedEndDate"
                        label="Expected End Date"
                        placeholder="Expected End Date"
                      />
                    </div>

                    <Button
                      type="button"
                      onClick={() => setAppLogoModalOpen(true)}
                    >
                      Upload App Logo
                    </Button>
                    <TextButton
                      className="mt-3 text-sm ml-auto block"
                      size={"sm"}
                      // onClick={onSubmit}
                      type="submit"
                    >
                      Save
                    </TextButton>
                  </form>
                </Form>
              </CardContent>
            </Card>
          )}

          <DialogFooter>
            {/* <TextButton
              className="mt-3"
              onClick={form.handleSubmit(onSubmit)}
              type="submit"
            >
              Save
            </TextButton> */}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AppLogoComponent
        isAppLogoDialogOpen={appLogoModalOpen}
        onCloseAppLogoDialog={() => setAppLogoModalOpen(false)}
        onAppIconSelection={handleChange}
        selectedIcon={formData.appIcon}
        setAppLogoResourceId={setAppLogoResourceId}
        setVideoResourceId={setVideoResourceId}
      />
    </>
  );
}
