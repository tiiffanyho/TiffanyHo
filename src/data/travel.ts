import chinaRock from '../components/images/travel/china-rock.avif'
import chinaAirport from '../components/images/travel/china-airport.avif'
import chinaCamp from '../components/images/travel/china-camp.avif'
import chinaGymCat from '../components/images/travel/china-gym-cat.avif'
import chinaPark from '../components/images/travel/china-park.avif'
import chinaStreetCat from '../components/images/travel/china-street-cat.avif'
import chinaSteps from '../components/images/travel/china-steps.avif'
import macauLighthouse from '../components/images/travel/macau-lighthouse.avif'
import macauView from '../components/images/travel/macau-view.avif'
import macauWaterfront from '../components/images/travel/macau-waterfront.avif'
import macauSkyline from '../components/images/travel/macau-skyline.avif'
import macauRuins from '../components/images/travel/macau-ruins.avif'
import macauShellShop from '../components/images/travel/macau-shell-shop.avif'
import macauStDominics from '../components/images/travel/macau-st-dominics.avif'
import japanKiyomizu from '../components/images/travel/japan-kiyomizu.avif'
import japanGlico from '../components/images/travel/japan-glico.avif'
import japanSukiyaki from '../components/images/travel/japan-sukiyaki.avif'
import japanPagoda from '../components/images/travel/japan-pagoda.avif'
import japanLanterns from '../components/images/travel/japan-lanterns.avif'
import japanMochi from '../components/images/travel/japan-mochi.avif'
import japanKyotoTower from '../components/images/travel/japan-kyoto-tower.avif'
import japanExpo from '../components/images/travel/japan-expo.avif'
import seattleLake from '../components/images/travel/seattle-lake.avif'
import seattleMuseum from '../components/images/travel/seattle-museum.avif'
import seattleNeedleBar from '../components/images/travel/seattle-needle-bar.avif'
import seattleMarket from '../components/images/travel/seattle-market.avif'
import seattleSigns from '../components/images/travel/seattle-signs.avif'
import seattleSnow from '../components/images/travel/seattle-snow.avif'
import seattleHarbour from '../components/images/travel/seattle-harbour.avif'
import seattleLeavenworth from '../components/images/travel/seattle-leavenworth.avif'
import seattleGingerbread from '../components/images/travel/seattle-gingerbread.avif'
import seattleDeer from '../components/images/travel/seattle-deer.avif'
import seattleBoardwalk from '../components/images/travel/seattle-boardwalk.avif'
import seattleMarina from '../components/images/travel/seattle-marina.avif'

/**
 * Places in the "traveling" popup (click the globe on the Home desk).
 * To add a trip: put its photos in components/images/travel/, import them here,
 * and add an entry. `ratio` is the photo's width / height. `when` and `note` are optional.
 */
export interface TripPhoto {
  src: string
  alt: string
  ratio: number
}

export interface Trip {
  place: string
  when?: string
  note?: string
  photos: TripPhoto[]
}

export const trips: Trip[] = [
  {
    place: 'China',
    photos: [
      { src: chinaRock, alt: 'a boulder carved with a red 福 character above a green pond', ratio: 1400 / 1325 },
      { src: chinaCamp, alt: 'Tomorrow Camp lit up at dusk with the city and mountains behind', ratio: 1049 / 1400 },
      { src: chinaGymCat, alt: 'a fluffy cat wandering around the gym floor', ratio: 1049 / 1400 },
      { src: chinaPark, alt: 'a lit-up park pond at night with palms and willows reflected in the water', ratio: 1400 / 1254 },
      { src: chinaStreetCat, alt: 'a sleepy tabby cat lounging on a green stool outside a shop', ratio: 1049 / 1400 },
      { src: chinaAirport, alt: 'a sandwich and my laptop at the airport gate', ratio: 1049 / 1400 },
    ],
  },
  {
    place: 'Macau',
    photos: [
      { src: macauRuins, alt: 'me in front of the Ruins of St. Paul’s at night', ratio: 787 / 1400 },
      { src: macauLighthouse, alt: 'Guia Lighthouse and chapel under a cloudy sky', ratio: 1049 / 1400 },
      { src: macauSkyline, alt: 'the Cotai skyline over the wetlands from a lookout', ratio: 1400 / 1049 },
      { src: macauView, alt: 'the city from a hilltop with the sun behind the clouds', ratio: 1049 / 1400 },
      { src: macauWaterfront, alt: 'an old arched building on the waterfront with a bridge across the bay', ratio: 1400 / 1049 },
      { src: macauStDominics, alt: 'me walking across the wave-patterned square toward St. Dominic’s Church at night', ratio: 787 / 1400 },
      { src: chinaSteps, alt: 'me on the lantern-lit stone steps of an old street at night', ratio: 1049 / 1400 },
      { src: macauShellShop, alt: 'a seashell shop with shells and starfish hanging from a mirrored ceiling', ratio: 1049 / 1400 },
    ],
  },
  {
    place: 'Japan',
    photos: [
      { src: japanKiyomizu, alt: 'Kiyomizu-dera’s wooden stage over a sea of green trees, with sun rays through the clouds', ratio: 1049 / 1400 },
      { src: japanGlico, alt: 'the Glico running man sign and crowds in Dotonbori, Osaka', ratio: 1049 / 1400 },
      { src: japanSukiyaki, alt: 'a wagyu sukiyaki set with miso soup, rice and a raw egg', ratio: 1400 / 1049 },
      { src: japanPagoda, alt: 'the red three-story pagoda at Kiyomizu-dera under a cloudy blue sky', ratio: 1049 / 1400 },
      { src: japanLanterns, alt: 'paper lanterns glowing along the Dotonbori canal at night', ratio: 1049 / 1400 },
      { src: japanMochi, alt: 'matcha and chocolate mochi topped with whole strawberries', ratio: 787 / 1400 },
      { src: japanKyotoTower, alt: 'Kyoto Tower against a bright blue summer sky', ratio: 1049 / 1400 },
      { src: japanExpo, alt: 'the Grand Ring at Expo 2025 Osaka lit up over the water at night', ratio: 1049 / 1400 },
    ],
  },
  {
    place: 'Seattle',
    photos: [
      { src: seattleLake, alt: 'me by Lake Union with the Seattle skyline and Space Needle behind', ratio: 1400 / 1042 },
      { src: seattleMuseum, alt: 'planes hanging under the glass roof at the Museum of Flight', ratio: 1049 / 1400 },
      { src: seattleNeedleBar, alt: 'the view over the water and mountains from the bar at the top of the Space Needle', ratio: 1049 / 1400 },
      { src: seattleMarket, alt: 'the Public Market neon sign and clock at Pike Place', ratio: 1049 / 1400 },
      { src: seattleSigns, alt: 'vintage aviation signs in the Museum of Flight gift shop', ratio: 1049 / 1400 },
      { src: seattleBoardwalk, alt: 'a lit-up waterfront boardwalk at night', ratio: 1400 / 1049 },
      { src: seattleHarbour, alt: 'boats on Lake Union under a bright blue sky with the bridge behind', ratio: 1049 / 1400 },
      { src: seattleMarina, alt: 'a marina of boats with holiday lights at blue hour', ratio: 1049 / 1400 },
    ],
  },
  {
    place: 'Leavenworth',
    photos: [
      { src: seattleLeavenworth, alt: 'snowy alpine buildings and misty mountains in Leavenworth', ratio: 1049 / 1400 },
      { src: seattleSnow, alt: 'me in the falling snow on a lit-up street in Leavenworth', ratio: 787 / 1400 },
      { src: seattleGingerbread, alt: 'shelves of decorated gingerbread houses', ratio: 1049 / 1400 },
      { src: seattleDeer, alt: 'deer resting in a snowy yard', ratio: 1049 / 1400 },
    ],
  },
]

/** Places still on the list (shown under the trips when not empty). */
export const wishlist: string[] = []
