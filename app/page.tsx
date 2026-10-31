import LoadingWrapper from "./components/LoadingWrapper";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import HeroSlider from "./components/HeroSlider";
import CoffeeMenu from "./components/CoffeeMenu";
import FoodMenu from "./components/FoodMenu";
import LunchMenu from "./components/LunchMenu";
import DessertMenu from "./components/DessertMenu";
import MenuPdfBanner from "./components/MenuPdfBanner";
import OurPhilosophy from "./components/OurPhilosophy";
import Instagram from "./components/Instagram";
import NatuviewSection from "./components/NatuviewSection";
import ConceptSection from "./components/ConceptSection";
import VoiceSection from "./components/VoiceSection";
import VisitUs from "./components/VisitUs";
import CalendarSection from "./components/CalendarSection";
import Footer from "./components/Footer";
import TopMessageSection from "./components/TopMessageSection";
import ChristmasCakeSection from "./components/ChristmasCakeSection";
import { getMenuList } from "@/lib/menu";
import { getSettings, getSettingsNoCache } from "@/lib/settings";
import { getStoryContent } from "@/lib/story";
import { getInstagramPosts } from "@/lib/instagram";
import { getAboutContent } from "@/lib/about"
import { draftMode } from "next/headers";

export default async function Top({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string; draftKey?: string }>
}) {
  const params = await searchParams;
  const isPreview = params.preview === 'natti2026';
  const draftKey = params.draftKey;

  const { isEnabled } = await draftMode();
  const settingsData = await getSettingsNoCache();

  if (!settingsData?.isPublished && !isPreview && !isEnabled) {
    return (
      <div style={{
        backgroundColor: '#FAF7F2',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '24px',
      }}>
        <img src="/natti_logo.png" alt="natti coffee" style={{ width: '180px', height: 'auto' }} />
        <p style={{ fontSize: '1.25rem', fontWeight: 600, color: '#3a2e1e', letterSpacing: '0.1em' }}>Coming Soon</p>
        <p style={{ fontSize: '0.95rem', color: '#7a6a56', letterSpacing: '0.05em' }}>もうしばらくお待ちください</p>
      </div>
    );
  }

  const [drinkItems, foodItems, lunchItems, dessertItems, settings, story, posts, about] = await Promise.all([
    getMenuList('drink'),
    getMenuList('food'),
    getMenuList('lunch'),
    getMenuList('dessert'),
    getSettings(isEnabled ? draftKey : undefined),
    getStoryContent(),
    getInstagramPosts(),
    getAboutContent(),
  ]);

  return (
    <LoadingWrapper>
      <main style={{ backgroundColor: '#FAF7F2' }}>
        <AnnouncementBar
          businessHours={settings?.infoBusinessHours}
          closed={settings?.infoClosed}
        />
        <Header
          hasLunch={lunchItems.length > 0}
          hasDrink={drinkItems.length > 0}
          hasFood={foodItems.length > 0}
          hasDessert={dessertItems.length > 0}
        />
        <HeroSlider catchcopy={settings?.catchCopy} />
        <ChristmasCakeSection />
        <TopMessageSection
          topTitle={settings?.topTitle}
          topText={settings?.topText}
        />
        <OurPhilosophy
          storyImage={story?.topImage?.url}
          storyTitle={story?.topTitle}
          storyBody={story?.topSubTitle}
          aboutImage={about?.topImage?.url}
          aboutTitle={about?.topTitle}
          aboutBody={about?.topSubTitle}
        />
        <ConceptSection
          text={settings?.conceptText}
          images={[
            settings?.conceptImage1?.url,
            settings?.conceptImage2?.url,
            settings?.conceptImage3?.url,
            settings?.conceptImage4?.url,
          ].filter((url): url is string => Boolean(url))}
          concepInfoTitle={settings?.concepInfoTitle}
          concepInfoText={settings?.concepInfoText}
        />
        <VoiceSection />
        <LunchMenu items={lunchItems} />
        <CoffeeMenu items={drinkItems} drinkMenuImage={settings?.drinkIMenuImage} />
        <FoodMenu items={foodItems} />
        <DessertMenu items={dessertItems} dessertMenuImage={settings?.desertMenuImage} />
        <MenuPdfBanner menuPdfUrl={settings?.menuPdfUrl} />
        <Instagram posts={posts} />
        <NatuviewSection
          title={settings?.natuviewTitle}
          text={settings?.natuviewText}
          image={settings?.natuviewImage?.url}
        />
        <VisitUs
          address={settings?.infoAddress}
          tel={settings?.infoTel}
          businessHours={settings?.infoBusinessHours}
          closed={settings?.infoClosed}
          payment={settings?.infoPayment}
          seats={settings?.infoSeats}
          parking={settings?.infoParking}
          dog={settings?.infoDog}
          mapUrl={settings?.infoMap}
        />
        <CalendarSection image={settings?.calendarImage} />
        <Footer
          hasLunch={lunchItems.length > 0}
          hasDrink={drinkItems.length > 0}
          hasFood={foodItems.length > 0}
          hasDessert={dessertItems.length > 0}
        />
      </main>
    </LoadingWrapper>
  );
}