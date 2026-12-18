import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAppStore } from "../store/useAppStore";
import MealArtwork from "../components/MealArtwork";
import RestaurantCard from "../components/RestaurantCard";
import { googleMapsMealRoute } from "../lib/googleMaps";
import { t, useLanguage } from "../lib/language";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faHeart,
  faLocationDot,
  faMapLocationDot,
  faShuffle,
  faThumbsDown,
} from "@fortawesome/free-solid-svg-icons";

export default function Result() {
  const navigate = useNavigate();
  const {
    currentMeal,
    likeCurrentMeal,
    dislikeCurrentMeal,
    recommendMeal,
    completeCurrentMeal,
    recommendations,
    favorites,
    toggleFavorite,
    findRestaurantsForCurrentMeal,
    searchOrigin,
    restaurants,
    searching,
  } = useAppStore();
  const language = useLanguage();
  useEffect(() => {
    if (currentMeal && searchOrigin && restaurants.length === 0 && !searching) void findRestaurantsForCurrentMeal();
  }, [currentMeal?.meal.id, searchOrigin?.lat, searchOrigin?.lng]);

  if (!currentMeal) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-center">
        <p className="text-muted">{language === "th" ? "ยังไม่มีเมนูแนะนำ" : "No meal recommendation yet."}</p>
        <Link to="/" className="btn btn-primary">{language === "th" ? "เริ่มเลือกเมนู" : "Choose a meal"}</Link>
      </div>
    );
  }

  const { meal, score, reasons, scoreBreakdown } = currentMeal;
  // Recommendation already uses the same score order and labels its first card
  // “Best evidence”; reuse that exact ranked record on the meal decision page.
  const bestEvidence = recommendations[0];

  function tryAnother() {
    recommendMeal(true);
  }

  function saveMeal() {
    likeCurrentMeal();
    completeCurrentMeal();
    navigate("/diary");
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-5 pb-6">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => navigate("/")} aria-label="ย้อนกลับ" className="w-9 h-9 rounded-full border border-slate-200">←</button>
        <div className="flex-1">
          <p className="text-xs font-bold text-primary uppercase tracking-wide">AI food decision</p>
          <h1 className="text-xl font-extrabold">{t("เมนูที่เหมาะกับคุณ", language)}</h1>
        </div>
        <span className="badge bg-primary-light text-primary-dark">AI Match {score}%</span>
      </div>

      <article className="card overflow-hidden grid md:grid-cols-[280px_1fr]">
        <MealArtwork meal={meal} className="h-56 md:h-full min-h-[250px]" />
        <div className="p-5 flex flex-col gap-4">
          <div>
            <h2 className="text-2xl font-extrabold">{meal.nameTh}</h2>
            <p className="text-sm text-muted">{meal.name}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="badge bg-subtle text-ink">{meal.category}</span>
            {meal.tastes.map((taste) => <span key={taste} className="badge bg-subtle text-ink">{taste}</span>)}
            {meal.cuisines.map((cuisine) => <span key={cuisine} className="badge bg-subtle text-ink">{cuisine}</span>)}
          </div>
          <p className="text-sm"><strong>{t("Typical meal estimate:", language)}</strong> ฿{meal.priceRange[0]}–{meal.priceRange[1]}</p>
          <div>
            <h3 className="font-bold text-sm mb-2">{t("Why it matches", language)}</h3>
            <ul className="space-y-1.5 text-sm text-muted">
              {reasons.map((reason) => <li key={reason}><FontAwesomeIcon icon={faCheck} className="mr-2 text-success" />{reason}</li>)}
            </ul>
          </div>
          <details className="text-xs text-muted">
            <summary className="cursor-pointer font-semibold text-ink">{t("How the score was calculated", language)}</summary>
            <div className="grid grid-cols-5 gap-1 mt-2 text-center">
              {Object.entries(scoreBreakdown).map(([label, value]) => (
                <div key={label} className="bg-subtle rounded p-2"><strong className="block text-ink">{value}</strong>{label}</div>
              ))}
            </div>
          </details>
        </div>
      </article>

      {bestEvidence && <section className="flex flex-col gap-2"><div><h2 className="font-extrabold text-lg">{t("Best evidence", language)}</h2><p className="text-xs text-muted">{language === "th" ? "ร้านจริงที่มีหลักฐานตรงกับเมนูนี้มากที่สุด" : "The real nearby venue with the strongest evidence for this meal."}</p></div><RestaurantCard restaurant={bestEvidence} isFavorite={favorites.includes(bestEvidence.id)} onToggleFavorite={toggleFavorite} ribbon={t("Best evidence", language)} /></section>}
      {!bestEvidence && searchOrigin && <p className="card p-4 text-sm text-muted">{searching ? (language === "th" ? "กำลังค้นหาร้านใกล้เคียง…" : "Finding nearby restaurants…") : (language === "th" ? "ยังไม่มีผลร้านอาหาร กดค้นหาร้านใกล้เคียงเพื่อโหลดข้อมูลจริง" : "No restaurant matches loaded yet. Find nearby restaurants to load live results.")}</p>}

      {!searchOrigin && (
        <p className="card p-3 text-sm text-muted">Choose a location on Home before finding nearby restaurants.</p>
      )}
      <div className="grid sm:grid-cols-2 gap-3">
        <button type="button" onClick={() => navigate(searchOrigin ? "/recommendation" : "/")} className="btn btn-primary py-3">
          <FontAwesomeIcon icon={faLocationDot} />{t("Find nearby restaurants", language)}
        </button>
        <a href={googleMapsMealRoute(meal.nameTh, searchOrigin)} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="btn btn-ghost py-3">
          <FontAwesomeIcon icon={faMapLocationDot} />{t("Google Maps route", language)}
        </a>
        <button type="button" onClick={tryAnother} className="btn btn-dark py-3"><FontAwesomeIcon icon={faShuffle} />{t("Try another", language)}</button>
        <button type="button" onClick={saveMeal} className="btn btn-ghost"><FontAwesomeIcon icon={faHeart} />{t("Save meal", language)}</button>
        <button type="button" onClick={dislikeCurrentMeal} className="btn btn-ghost"><FontAwesomeIcon icon={faThumbsDown} />{t("Not interested", language)}</button>
      </div>
    </div>
  );
}
