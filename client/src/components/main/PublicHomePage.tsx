import React from "react";
import { useLocation } from "react-router-dom";
import CreateAccountOrLogIn from "../users/CreateAccountOrLogIn";
import AlphabetsList from "../alphabets/AlphabetsList";
import { useTranslation } from "../common/useTranslation";
import { useFeaturedAlphabetListings } from "../alphabets/useAlphabets";

export default function PublicHomePage() {
  const t = useTranslation();
  const alphabets = useFeaturedAlphabetListings();
  // Keyed on location.key so that clicking a link to "/" (e.g. the "Home" nav
  // link) while already here remounts the form and resets it to the login view.
  const location = useLocation();

  return (
    <div className="flex-row compPublicHomePage">
      <div>
        <CreateAccountOrLogIn key={location.key} />
      </div>
      <div>
        <h2>{t("Alphabet_charts")}</h2>
        <AlphabetsList alphabets={alphabets} moreLink />
      </div>
    </div>
  );
}
