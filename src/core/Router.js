import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import ContactPageFooter from '../components/ContactPageFooter';
import ScrollToTop from '../components/ScrollToTop';
import Seo from '../components/Seo';
import About from '../pages/About';
import NotFound from '../pages/NotFound';
import Landing from '../pages/Landing';
import Portforlio from '../pages/Portforlio';
import PortfolioProject from '../pages/PortfolioProject';
import Blog from '../pages/Blog';
import BasicTipsMarketMusic from '../pages/blog/BasicTipsMarketMusic';
import PackMyCartHelpsJamaicanSupermarkets from '../pages/blog/PackMyCartHelpsJamaicanSupermarkets';
import WebsitesAndAiForJamaicanSalonsBarbershops from '../pages/blog/WebsitesAndAiForJamaicanSalonsBarbershops';
import WebsitesAndAiForJamaicanRestaurantsCookshops from '../pages/blog/WebsitesAndAiForJamaicanRestaurantsCookshops';
import WebsiteDesignJamaicaPrice from '../pages/blog/WebsiteDesignJamaicaPrice';
import WhatsappChatbotForBusinessJamaica from '../pages/blog/WhatsappChatbotForBusinessJamaica';
import AiAutomationJamaica from '../pages/blog/AiAutomationJamaica';
import WebsitesAndAiForJamaicanFuneralHomesMemorials from '../pages/blog/WebsitesAndAiForJamaicanFuneralHomesMemorials';
import WebsitesAndAiForJamaicanAutoGaragesMechanics from '../pages/blog/WebsitesAndAiForJamaicanAutoGaragesMechanics';
import WebsiteRepairJamaica from '../pages/blog/WebsiteRepairJamaica';
import WebsitesAndAiForKingstonMedicalDentalClinics from '../pages/blog/WebsitesAndAiForKingstonMedicalDentalClinics';
import WebsitesAndAiForKingstonRealEstateAgents from '../pages/blog/WebsitesAndAiForKingstonRealEstateAgents';
import EcommerceWebsiteJamaica from '../pages/blog/EcommerceWebsiteJamaica';
import LandingPageKingston from '../pages/blog/LandingPageKingston';
import OnlineBookingSystemKingston from '../pages/blog/OnlineBookingSystemKingston';
import WebsitesAndAiForKingstonGymsFitnessTrainers from '../pages/blog/WebsitesAndAiForKingstonGymsFitnessTrainers';
import WebsiteMaintenanceKingston from '../pages/blog/WebsiteMaintenanceKingston';
import WebsitesAndAiForKingstonEventPlannersCaterers from '../pages/blog/WebsitesAndAiForKingstonEventPlannersCaterers';
import WebsitesAndAiForJamaicanTourOperatorsDrivers from '../pages/blog/WebsitesAndAiForJamaicanTourOperatorsDrivers';
import WebsitesAndAiForJamaicanHardwareStores from '../pages/blog/WebsitesAndAiForJamaicanHardwareStores';
import WebsitesAndAiForJamaicanGuesthousesVillas from '../pages/blog/WebsitesAndAiForJamaicanGuesthousesVillas';
import WebsitesAndAiForJamaicanCourierBarrelShipping from '../pages/blog/WebsitesAndAiForJamaicanCourierBarrelShipping';
import WebsitesAndAiForJamaicanContractorsTradesmen from '../pages/blog/WebsitesAndAiForJamaicanContractorsTradesmen';
import WebsitesAndAiForJamaicanCarWashesAutoDetailing from '../pages/blog/WebsitesAndAiForJamaicanCarWashesAutoDetailing';
import FixYourSystemsBeforeAiKingston from '../pages/blog/FixYourSystemsBeforeAiKingston';
import WebsitesAndAiForJamaicanBakeriesCafes from '../pages/blog/WebsitesAndAiForJamaicanBakeriesCafes';
import WebsitesAndAiForJamaicanPharmacies from '../pages/blog/WebsitesAndAiForJamaicanPharmacies';
import WebsitesAndAiForJamaicanPhotographersVideographers from '../pages/blog/WebsitesAndAiForJamaicanPhotographersVideographers';
import CrmDigitalToolsJamaicanMsmes from '../pages/blog/CrmDigitalToolsJamaicanMsmes';
import WebsitesAndAiForJamaicanCleaningServices from '../pages/blog/WebsitesAndAiForJamaicanCleaningServices';
import WebsitesAndAiForJamaicanDaycaresPreschools from '../pages/blog/WebsitesAndAiForJamaicanDaycaresPreschools';
import WebsitesAndAiForJamaicanVetsPetGroomers from '../pages/blog/WebsitesAndAiForJamaicanVetsPetGroomers';
import KingstonDeliveryBikeCrackdownDirectOrdering from '../pages/blog/KingstonDeliveryBikeCrackdownDirectOrdering';
import WebsitesAndAiForJamaicanLawFirmsAttorneys from '../pages/blog/WebsitesAndAiForJamaicanLawFirmsAttorneys';
import WebsitesAndAiForJamaicanChurchesCommunityOrganizations from '../pages/blog/WebsitesAndAiForJamaicanChurchesCommunityOrganizations';
import GoogleBusinessProfileAndLocalSeoInJamaica from '../pages/blog/GoogleBusinessProfileAndLocalSeoInJamaica';
import Contact from '../pages/Contact';
import Pay from '../pages/Pay';

export default function Router() {
    const location = useLocation();
  return (
    <><Seo /><ScrollToTop /><Routes location={location} key={location.pathname}>
        <Route path='/' element={<Landing />} />
        <Route path='/portfolio' element={<Portforlio />} />
        <Route path='/portfolio/:slug' element={<PortfolioProject />} />
        <Route path='/resume' element={<Landing />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/blog/basic-tips-market-music' element={<BasicTipsMarketMusic />} />
        <Route path='/blog/pack-my-cart-helps-jamaican-supermarkets' element={<PackMyCartHelpsJamaicanSupermarkets />} />
        <Route path='/blog/websites-and-ai-for-jamaican-salons-barbershops' element={<WebsitesAndAiForJamaicanSalonsBarbershops />} />
        <Route path='/blog/websites-and-ai-for-jamaican-restaurants-cookshops' element={<WebsitesAndAiForJamaicanRestaurantsCookshops />} />
        <Route path='/blog/website-design-jamaica-price' element={<WebsiteDesignJamaicaPrice />} />
        <Route path='/blog/whatsapp-chatbot-for-business-jamaica' element={<WhatsappChatbotForBusinessJamaica />} />
        <Route path='/blog/ai-automation-jamaica' element={<AiAutomationJamaica />} />
        <Route path='/blog/websites-and-ai-for-jamaican-funeral-homes-memorials' element={<WebsitesAndAiForJamaicanFuneralHomesMemorials />} />
        <Route path='/blog/websites-and-ai-for-jamaican-auto-garages-mechanics' element={<WebsitesAndAiForJamaicanAutoGaragesMechanics />} />
        <Route path='/blog/website-repair-jamaica' element={<WebsiteRepairJamaica />} />
        <Route path='/blog/websites-and-ai-for-kingston-real-estate-agents' element={<WebsitesAndAiForKingstonRealEstateAgents />} />
        <Route path='/blog/websites-and-ai-for-kingston-medical-dental-clinics' element={<WebsitesAndAiForKingstonMedicalDentalClinics />} />
        <Route path='/blog/ecommerce-website-jamaica' element={<EcommerceWebsiteJamaica />} />
        <Route path='/blog/landing-page-kingston' element={<LandingPageKingston />} />
        <Route path='/blog/online-booking-system-kingston' element={<OnlineBookingSystemKingston />} />
        <Route path='/blog/websites-and-ai-for-kingston-gyms-fitness-trainers' element={<WebsitesAndAiForKingstonGymsFitnessTrainers />} />
        <Route path='/blog/website-maintenance-kingston' element={<WebsiteMaintenanceKingston />} />
        <Route path='/blog/websites-and-ai-for-kingston-event-planners-caterers' element={<WebsitesAndAiForKingstonEventPlannersCaterers />} />
        <Route path='/blog/websites-and-ai-for-jamaican-tour-operators-drivers' element={<WebsitesAndAiForJamaicanTourOperatorsDrivers />} />
        <Route path='/blog/websites-and-ai-for-jamaican-hardware-stores' element={<WebsitesAndAiForJamaicanHardwareStores />} />
        <Route path='/blog/websites-and-ai-for-jamaican-guesthouses-villas' element={<WebsitesAndAiForJamaicanGuesthousesVillas />} />
        <Route path='/blog/websites-and-ai-for-jamaican-courier-barrel-shipping' element={<WebsitesAndAiForJamaicanCourierBarrelShipping />} />
        <Route path='/blog/websites-and-ai-for-jamaican-contractors-tradesmen' element={<WebsitesAndAiForJamaicanContractorsTradesmen />} />
        <Route path='/blog/websites-and-ai-for-jamaican-car-washes-auto-detailing' element={<WebsitesAndAiForJamaicanCarWashesAutoDetailing />} />
        <Route path='/blog/fix-your-systems-before-ai-kingston' element={<FixYourSystemsBeforeAiKingston />} />
        <Route path='/blog/websites-and-ai-for-jamaican-bakeries-cafes' element={<WebsitesAndAiForJamaicanBakeriesCafes />} />
        <Route path='/blog/websites-and-ai-for-jamaican-pharmacies' element={<WebsitesAndAiForJamaicanPharmacies />} />
        <Route path='/blog/websites-and-ai-for-jamaican-photographers-videographers' element={<WebsitesAndAiForJamaicanPhotographersVideographers />} />
        <Route path='/blog/crm-digital-tools-jamaican-msmes' element={<CrmDigitalToolsJamaicanMsmes />} />
        <Route path='/blog/websites-and-ai-for-jamaican-cleaning-services' element={<WebsitesAndAiForJamaicanCleaningServices />} />
        <Route path='/blog/websites-and-ai-for-jamaican-daycares-preschools' element={<WebsitesAndAiForJamaicanDaycaresPreschools />} />
        <Route path='/blog/websites-and-ai-for-jamaican-vets-pet-groomers' element={<WebsitesAndAiForJamaicanVetsPetGroomers />} />
        <Route path='/blog/kingston-delivery-bike-crackdown-direct-ordering' element={<KingstonDeliveryBikeCrackdownDirectOrdering />} />
        <Route path='/blog/websites-and-ai-for-jamaican-law-firms-attorneys' element={<WebsitesAndAiForJamaicanLawFirmsAttorneys />} />
        <Route path='/blog/websites-and-ai-for-jamaican-churches-community-organizations' element={<WebsitesAndAiForJamaicanChurchesCommunityOrganizations />} />
        <Route path='/blog/google-business-profile-and-local-seo-in-jamaica' element={<GoogleBusinessProfileAndLocalSeoInJamaica />} />
        <Route path="/about" element={<About />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pay" element={<Pay />} />
        <Route path="*" element={<NotFound />} />
    </Routes>
    <ContactPageFooter />
    </>
  )
}
