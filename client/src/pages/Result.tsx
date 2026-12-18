import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAppStore } from "../store/useAppStore";
import RestaurantCard from "../components/RestaurantCard";
import { googleMapsRestaurantRoute } from "../lib/googleMaps";
import { t, useLanguage } from "../lib/language";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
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
    completeCurrentMeal,
    recommendations,
    favorites,
    toggleFavorite,
    findRestaurantsForCurrentMeal,
    searchOrigin,
    restaurants,
    searching,
    searchError,
  } = useAppStore();
  const language = useLanguage();
  const [evidenceIndex, setEvidenceIndex] = useState(0);
  useEffect(() => {
    setEvidenceIndex(0);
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

  const { meal, score } = currentMeal;
  // Recommendation already uses the same score order and labels its first card
  // “Best evidence”; reuse that exact ranked record on the meal decision page.
  const bestEvidence = recommendations[evidenceIndex] ?? recommendations[0];

  if (searchOrigin && (searching || (restaurants.length === 0 && !searchError))) {
    return <div className="min-h-[60vh] max-w-3xl mx-auto flex flex-col items-center justify-center gap-4 text-center" role="status" aria-live="polite">
      <div className="w-12 h-12 rounded-full border-4 border-primary-light border-t-primary animate-spin" />
      <h1 className="text-xl font-extrabold">{language === "th" ? "กำลังค้นหาร้านที่เหมาะกับคุณ" : "Finding the best nearby restaurant"}</h1>
      <p className="text-sm text-muted">{language === "th" ? "กำลังโหลดและจัดอันดับข้อมูลร้านจริง โปรดรอสักครู่" : "Loading and ranking real nearby places. Please wait."}</p>
    </div>;
  }

  if (!searchOrigin) {
    return <div className="min-h-[60vh] max-w-3xl mx-auto flex flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-xl font-extrabold">{language === "th" ? "เลือกตำแหน่งเพื่อค้นหาร้านใกล้คุณ" : "Choose a location to find nearby restaurants"}</h1>
      <p className="text-sm text-muted">{language === "th" ? "เราจะแสดงผลการตัดสินใจหลังค้นหาร้านเสร็จ" : "Your food decision will appear after the restaurant search finishes."}</p>
      <button type="button" onClick={() => navigate("/")} className="btn btn-primary">{language === "th" ? "เลือกตำแหน่ง" : "Choose location"}</button>
    </div>;
  }

  function tryAnother() {
    if (recommendations.length > 1) {
      setEvidenceIndex((index) => (index + 1) % recommendations.length);
      return;
    }
    navigate("/recommendation");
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
          <h1 className="text-xl font-extrabold">{t("Best evidence", language)}</h1>
        </div>
        <span className="badge bg-primary-light text-primary-dark">{bestEvidence ? `${bestEvidence.score}% match` : `AI Match ${score}%`}</span>
      </div>

      {bestEvidence ? <>
        <p className="text-sm text-muted">{language === "th" ? `ร้านที่เหมาะกับเมนู ${meal.nameTh} มากที่สุดจากข้อมูลร้านใกล้เคียง` : `Top nearby match for ${meal.name}.`}</p>
        <RestaurantCard restaurant={bestEvidence} isFavorite={favorites.includes(bestEvidence.id)} onToggleFavorite={toggleFavorite} ribbon={t("Best evidence", language)} />
      </> : <div className="card p-6 text-center"><h2 className="font-bold">{language === "th" ? "ไม่พบร้านที่เข้ากันในบริเวณนี้" : "No compatible restaurants found nearby"}</h2><p className="text-sm text-muted mt-2">{searchError || (language === "th" ? "ลองเปลี่ยนตำแหน่งหรือขยายระยะค้นหา" : "Try another location or increase the search radius.")}</p><button type="button" onClick={() => navigate("/recommendation")} className="btn btn-primary mt-4">{t("Find nearby restaurants", language)}</button></div>}
      <div className="grid sm:grid-cols-2 gap-3">
        <button type="button" onClick={() => navigate(searchOrigin ? "/recommendation" : "/")} className="btn btn-primary py-3">
          <FontAwesomeIcon icon={faLocationDot} />{t("Find nearby restaurants", language)}
        </button>
        {bestEvidence && <a href={googleMapsRestaurantRoute(bestEvidence, searchOrigin)} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="btn btn-ghost py-3">
          <FontAwesomeIcon icon={faMapLocationDot} />{t("Google Maps route", language)} · {bestEvidence.name}
        </a>}
        <button type="button" onClick={tryAnother} className="btn btn-dark py-3"><FontAwesomeIcon icon={faShuffle} />{t("Try another", language)}</button>
        <button type="button" onClick={saveMeal} className="btn btn-ghost"><FontAwesomeIcon icon={faHeart} />{t("Save meal", language)}</button>
        <button type="button" onClick={dislikeCurrentMeal} className="btn btn-ghost"><FontAwesomeIcon icon={faThumbsDown} />{t("Not interested", language)}</button>
      </div>
    </div>
  );
}
