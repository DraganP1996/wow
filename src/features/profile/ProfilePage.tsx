import { useAppDispatch, useAppSelector } from "@/shared/hooks";
import { ALL_LOCALES, type Locale } from "@/shared/types";
import { localeToLabel } from "@/shared/utils";
import { setLocale } from "./slice/profileSlice";
import { selectLocale } from "./slice/selectors";

const ProfilePage = () => {
  const dispatch = useAppDispatch();
  const selectedLocale = useAppSelector(selectLocale);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value as Locale;
    dispatch(setLocale(value));
  };

  return (
    <div>
      <h1> Select the language</h1>
      <select onChange={handleChange} value={selectedLocale}>
        {ALL_LOCALES.map((locale: string) => (
          <option key={locale} value={locale}>
            {localeToLabel(
              locale
                .replace("_", "-")
                .toLowerCase()
                .replace(/-[a-z]{2}$/, (m) => m.toUpperCase())
            )}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProfilePage;
