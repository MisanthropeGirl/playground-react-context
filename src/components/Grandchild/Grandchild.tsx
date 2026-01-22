import { useContext } from "react";
import { LanguageContext } from "../../app/LanguageContext";
import { languages } from "../../constants";

function Grandchild() {
  const chosenLanguage = useContext(LanguageContext);
  const output = chosenLanguage in languages ? languages[chosenLanguage] : "awaited";
  let comment = "";

  switch (chosenLanguage) {
    case "en":
      comment = "Congratulations!";
      break;
    case "en-us":
      comment = "Please remember to add your u's.";
      break;
    case "en-au":
      comment = "Shortening words to their first syllable and adding an 'o' is not acceptable.";
      break;
    case "fr":
      comment = "Merde!";
      break;
    case "de":
    case "it":
      comment = "Better luck next time.";
  }

  return (
    <div>
      Your chosen language is <i>{output}</i>
      <br />
      {comment}
    </div>
  );
}

export default Grandchild;
