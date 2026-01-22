import { useState, type ChangeEvent, type JSX } from "react";
import { LanguageContext } from "../../app/LanguageContext";
import { languages } from "../../constants";

interface ParentProps {
  children?: JSX.Element;
}

function Parent({ children }: ParentProps) {
  const [chosenLanguage, setChosenLanguage] = useState<string>("");

  const handleLanguageChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setChosenLanguage(e.target.value);
  };

  return (
    <LanguageContext.Provider value={chosenLanguage}>
      <div>
        <label htmlFor="language-picker">Pick a language</label>
        <br />
        <select name="language" id="language-picker" onChange={handleLanguageChange}>
          <option>(None selected)</option>
          {Object.entries(languages).map(([key, value]) => {
            return (
              <option key={key} value={key}>
                {value}
              </option>
            );
          })}
        </select>
      </div>
      {children}
    </LanguageContext.Provider>
  );
}

export default Parent;
