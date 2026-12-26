import {
  DESTINATION_CARDS,
  DESTINATION_GROUPS,
  type DestinationCard,
  type DestinationCategory,
} from "@/lib/destination-catalogue";

type PhotoLicense =
  | "CC BY 2.0"
  | "CC BY 3.0"
  | "CC BY 4.0"
  | "CC BY-SA 2.0"
  | "CC BY-SA 3.0"
  | "CC BY-SA 4.0"
  | "CC0"
  | "Public domain";

export type DestinationPhoto = {
  src: string;
  alt: string;
  credit: string;
  license: PhotoLicense;
  licenseUrl: string;
  sourceUrl: string;
};

export type DestinationGuide = DestinationCard & {
  category: DestinationCategory;
  introduction: string;
  about: readonly string[];
  hero: DestinationPhoto;
  attractions: readonly {
    name: string;
    location: string;
    description: string;
    image: DestinationPhoto;
  }[];
  experiences: readonly {
    name: string;
    description: string;
  }[];
  itinerary: readonly {
    day: string;
    title: string;
    description: string;
  }[];
  bestTime: readonly {
    season: string;
    detail: string;
  }[];
  travelInfo: readonly {
    topic: string;
    detail: string;
  }[];
};

const LICENSE_URLS: Record<PhotoLicense, string> = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "Public domain": "https://commons.wikimedia.org/wiki/Commons:Licensing",
};

function commonsPhoto(
  src: string,
  fileName: string,
  alt: string,
  credit: string,
  license: PhotoLicense,
): DestinationPhoto {
  return {
    src,
    alt,
    credit,
    license,
    licenseUrl: LICENSE_URLS[license],
    sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName).replace(/%20/g, "_")}`,
  };
}

const photos = {
  kashmirTulips: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Red_and_Yellow_Tulips.JPG/1920px-Red_and_Yellow_Tulips.JPG",
    "Red_and_Yellow_Tulips.JPG",
    "Spring tulips in Srinagar's garden landscape",
    "Abdars",
    "CC BY-SA 3.0",
  ),
  dalLake: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Dal_Lake_Hazratbal_Srinagar.jpg/1920px-Dal_Lake_Hazratbal_Srinagar.jpg",
    "Dal_Lake_Hazratbal_Srinagar.jpg",
    "Dal Lake and its tree-lined islands in Srinagar",
    "Suhail Skindar Sofi",
    "CC BY-SA 4.0",
  ),
  gulmargTemple: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Ancient_Temple%2C_Gulmarg.jpg/1920px-Ancient_Temple%2C_Gulmarg.jpg",
    "Ancient_Temple,_Gulmarg.jpg",
    "A historic temple in Gulmarg",
    "Anurag Kumar",
    "CC BY-SA 4.0",
  ),
  pahalgamRiver: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/LiddarRiverJhelum.jpeg/1920px-LiddarRiverJhelum.jpeg",
    "LiddarRiverJhelum.jpeg",
    "The Lidder River flowing through the Pahalgam region",
    "Wikimedia Commons contributor",
    "CC0",
  ),
  goaCoast: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/BeachFun.jpg/1920px-BeachFun.jpg",
    "BeachFun.jpg",
    "A quiet cove on Goa's southern coast",
    "Sam 8393",
    "CC BY-SA 4.0",
  ),
  goaBasilica: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Front_Elevation_of_Basilica_of_Bom_Jesus.jpg/1920px-Front_Elevation_of_Basilica_of_Bom_Jesus.jpg",
    "Front_Elevation_of_Basilica_of_Bom_Jesus.jpg",
    "The Basilica of Bom Jesus in Old Goa",
    "iMahesh",
    "CC BY-SA 4.0",
  ),
  dudhsagarFalls: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Doodhsagar_Fall.jpg/1920px-Doodhsagar_Fall.jpg",
    "Doodhsagar_Fall.jpg",
    "Water cascading at Dudhsagar Falls",
    "Hsp wiki",
    "CC BY-SA 4.0",
  ),
  palolemBeach: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Palolem_Beach%2C_South_Goa.jpg/1920px-Palolem_Beach%2C_South_Goa.jpg",
    "Palolem_Beach,_South_Goa.jpg",
    "The crescent shoreline at Palolem Beach",
    "iMahesh",
    "CC BY-SA 4.0",
  ),
  keralaHouseboat: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Boathouse_%287063399547%29.jpg/1920px-Boathouse_%287063399547%29.jpg",
    "Boathouse_(7063399547).jpg",
    "A houseboat on Kerala's backwaters",
    "Saad Faruque",
    "CC BY-SA 2.0",
  ),
  alappuzhaBoat: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Alappuzha_Boat_Beauty_W.jpg/1920px-Alappuzha_Boat_Beauty_W.jpg",
    "Alappuzha_Boat_Beauty_W.jpg",
    "A boat travelling through the Alappuzha backwaters",
    "Augustus Binu",
    "CC BY-SA 3.0",
  ),
  munnar: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Munnar_Overview.jpg/1920px-Munnar_Overview.jpg",
    "Munnar_Overview.jpg",
    "A wide view across Munnar and its green hills",
    "Kondephy",
    "CC BY-SA 4.0",
  ),
  fortKochi: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Kochi%2C_Fishing_nets_at_sunset%2C_Kerala%2C_India.jpg/1920px-Kochi%2C_Fishing_nets_at_sunset%2C_Kerala%2C_India.jpg",
    "Kochi,_Fishing_nets_at_sunset,_Kerala,_India.jpg",
    "Chinese fishing nets at sunset in Fort Kochi",
    "Vyacheslav Argenberg",
    "CC BY 4.0",
  ),
  tharDesert: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Thar_Khuri.jpg/1920px-Thar_Khuri.jpg",
    "Thar_Khuri.jpg",
    "Camels crossing the Thar Desert near Jaisalmer",
    "Wikimedia Commons contributor",
    "CC BY-SA 3.0",
  ),
  amberFort: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/20191219_Fort_Amber%2C_Amer%2C_Jaipur_0955_9481.jpg/1920px-20191219_Fort_Amber%2C_Amer%2C_Jaipur_0955_9481.jpg",
    "20191219_Fort_Amber,_Amer,_Jaipur_0955_9481.jpg",
    "Amber Fort overlooking Maotha Lake near Jaipur",
    "Jakub Hałun",
    "CC BY-SA 4.0",
  ),
  jaisalmerFort: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Jaisalmer_forteresse.jpg/1920px-Jaisalmer_forteresse.jpg",
    "Jaisalmer_forteresse.jpg",
    "The historic fort above Jaisalmer",
    "Gérard Janot",
    "CC BY-SA 3.0",
  ),
  lakePichola: commonsPhoto(
    "https://upload.wikimedia.org/wikipedia/commons/d/d2/Udaipur_Lake_India.JPG",
    "Udaipur_Lake_India.JPG",
    "Lake Pichola in Udaipur",
    "Uri Sittan Tripo",
    "CC BY-SA 3.0",
  ),
  kulluValley: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Kullu_Valley_near_Manali%2C_Himachal_Pradesh%2C_India.jpg/1920px-Kullu_Valley_near_Manali%2C_Himachal_Pradesh%2C_India.jpg",
    "Kullu_Valley_near_Manali,_Himachal_Pradesh,_India.jpg",
    "Mountain peaks rising beyond the Kullu Valley",
    "UnpetitproleX",
    "CC BY-SA 4.0",
  ),
  shimla: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg/1920px-Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg",
    "Landscape_of_Shimla_,_Himachal_Pradesh.jpg",
    "Hills and buildings across Shimla",
    "Navneet Sharma",
    "CC BY-SA 4.0",
  ),
  dharamshala: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Dharamshala_03_%28Cropped%29.jpg/1920px-Dharamshala_03_%28Cropped%29.jpg",
    "Dharamshala_03_(Cropped).jpg",
    "A view across Dharamshala in the Himalayan foothills",
    "Amit Phulera",
    "CC BY-SA 4.0",
  ),
  manaliCity: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Manali_City.jpg/1920px-Manali_City.jpg",
    "Manali_City.jpg",
    "Manali town set among Himalayan slopes",
    "Neerajsinghazm",
    "CC BY-SA 4.0",
  ),
  hidimbaTemple: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hidimba_Devi_Temple_-_North-east_View_-_Manali_2014-05-11_2648-2649.TIF/lossy-page1-1920px-Hidimba_Devi_Temple_-_North-east_View_-_Manali_2014-05-11_2648-2649.TIF.jpg",
    "Hidimba_Devi_Temple_-_North-east_View_-_Manali_2014-05-11_2648-2649.TIF",
    "The timber architecture of Hidimba Devi Temple in Manali",
    "Biswarup Ganguly",
    "CC BY 3.0",
  ),
  solangValley: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Solang_Valley_%2CManali%2C_Himachal_Pardes%2C_India.JPG/1920px-Solang_Valley_%2CManali%2C_Himachal_Pardes%2C_India.JPG",
    "Solang_Valley_,Manali,_Himachal_Pardes,_India.JPG",
    "The mountain landscape of Solang Valley",
    "Harvinder Chandigarh",
    "CC BY-SA 4.0",
  ),
  rohtangPass: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Snow_capped_Mountains_near_Rohtang_Pass%2C_Kullu-Manali.jpg/1920px-Snow_capped_Mountains_near_Rohtang_Pass%2C_Kullu-Manali.jpg",
    "Snow_capped_Mountains_near_Rohtang_Pass,_Kullu-Manali.jpg",
    "Snow-covered peaks near Rohtang Pass",
    "Anjalichauhan525",
    "CC BY-SA 4.0",
  ),
  andamanReef: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/The_Coral_Reef_at_the_Andaman_Islands.jpg/1920px-The_Coral_Reef_at_the_Andaman_Islands.jpg",
    "The_Coral_Reef_at_the_Andaman_Islands.jpg",
    "Coral reef life around the Andaman Islands",
    "Ritiks",
    "CC BY-SA 3.0",
  ),
  radhanagarBeach: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Radha_Nagar_beach%2C_Havelock_Island%2C_Andamn%2C_India-_Sun_set_view.jpg/1920px-Radha_Nagar_beach%2C_Havelock_Island%2C_Andamn%2C_India-_Sun_set_view.jpg",
    "Radha_Nagar_beach,_Havelock_Island,_Andamn,_India-_Sun_set_view.jpg",
    "Sunset along Radhanagar Beach on Swaraj Dweep",
    "Harvinder Chandigarh",
    "CC BY-SA 4.0",
  ),
  cellularJail: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Front_View_of_Cellular_Jail%2C_Port_Blair.JPG/1920px-Front_View_of_Cellular_Jail%2C_Port_Blair.JPG",
    "Front_View_of_Cellular_Jail,_Port_Blair.JPG",
    "The Cellular Jail in Port Blair",
    "Jomesh",
    "CC BY 3.0",
  ),
  neilIsland: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Keshet_neal_island_india.jpg/1920px-Keshet_neal_island_india.jpg",
    "Keshet_neal_island_india.jpg",
    "A natural rock arch on Shaheed Dweep",
    "Dorhodor",
    "CC BY-SA 3.0",
  ),
  nohkalikaiFalls: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/NohKaLikai_Falls_V2_Wiki.jpg/1920px-NohKaLikai_Falls_V2_Wiki.jpg",
    "NohKaLikai_Falls_V2_Wiki.jpg",
    "Nohkalikai Falls dropping into a green plunge pool",
    "Vikramjit Kakati",
    "CC BY-SA 4.0",
  ),
  rootBridge: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Living_root_bridges%2C_Nongriat_village%2C_Meghalaya.jpg/1920px-Living_root_bridges%2C_Nongriat_village%2C_Meghalaya.jpg",
    "Living_root_bridges,_Nongriat_village,_Meghalaya.jpg",
    "A living root bridge in Nongriat village",
    "Arshiya Urveeja Bose",
    "CC BY 2.0",
  ),
  umngotRiver: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Umngot_river%2C_Dawki.jpg/1920px-Umngot_river%2C_Dawki.jpg",
    "Umngot_river,_Dawki.jpg",
    "The Umngot River near Dawki",
    "Vikramjit Kakati",
    "CC BY-SA 4.0",
  ),
  abbeyFalls: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Abbey_Falls_New.jpg/1920px-Abbey_Falls_New.jpg",
    "Abbey_Falls_New.jpg",
    "Water falling through a forested landscape at Abbey Falls",
    "Santhoshkumar Sugumar",
    "CC BY-SA 4.0",
  ),
  talakaveri: commonsPhoto(
    "https://upload.wikimedia.org/wikipedia/commons/b/b9/Thalakkaveri_Temple%2C_Karnataka.jpg",
    "Thalakkaveri_Temple,_Karnataka.jpg",
    "The temple area at Talakaveri in the Brahmagiri hills",
    "Pranchiyettan",
    "CC BY-SA 3.0",
  ),
  rajasSeat: commonsPhoto(
    "https://upload.wikimedia.org/wikipedia/commons/c/c6/Raja_seat_madikeri.JPG",
    "Raja_seat_madikeri.JPG",
    "A view from Raja's Seat in Madikeri",
    "Amarrg",
    "Public domain",
  ),
  uluwatuTemple: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Pura_Luhur_Uluwatu_2017-08-17_%2834%29.jpg/1920px-Pura_Luhur_Uluwatu_2017-08-17_%2834%29.jpg",
    "Pura_Luhur_Uluwatu_2017-08-17_(34).jpg",
    "Uluwatu Temple above Bali's southern coastline",
    "Paskuu",
    "CC BY-SA 4.0",
  ),
  ubud: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Ubud_%2849818456887%29.jpg/1920px-Ubud_%2849818456887%29.jpg",
    "Ubud_(49818456887).jpg",
    "A street scene in Ubud, Bali",
    "Jorge Franganillo",
    "CC BY 2.0",
  ),
  nusaPenida: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Broken_Bay%2C_Nusa_Penida.jpg/1920px-Broken_Bay%2C_Nusa_Penida.jpg",
    "Broken_Bay,_Nusa_Penida.jpg",
    "The coastal cliffs and cove at Broken Beach, Nusa Penida",
    "Georgi Kovachev",
    "CC BY-SA 4.0",
  ),
  grandPalace: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/0005574_-_Wat_Phra_Kaew_006.jpg/1920px-0005574_-_Wat_Phra_Kaew_006.jpg",
    "0005574_-_Wat_Phra_Kaew_006.jpg",
    "Ornate architecture at Bangkok's Grand Palace complex",
    "Preecha.MJ",
    "CC BY-SA 4.0",
  ),
  watArun: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg/1920px-%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg",
    "เจดีย์ประธานทรงปรางค์วัดอรุณ2.jpg",
    "The central prang of Wat Arun beside the Chao Phraya River",
    "Mastertongapollo",
    "CC BY-SA 4.0",
  ),
  karonBeach: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Karonbeach_2004.jpg/1920px-Karonbeach_2004.jpg",
    "Karonbeach_2004.jpg",
    "Karon Beach on Phuket's western coast",
    "Photographer not identified on source page",
    "CC BY-SA 3.0",
  ),
  gardensByBay: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Supertree_Grove%2C_Gardens_by_the_Bay%2C_Singapore_-_20120712-02.jpg/1920px-Supertree_Grove%2C_Gardens_by_the_Bay%2C_Singapore_-_20120712-02.jpg",
    "Supertree_Grove,_Gardens_by_the_Bay,_Singapore_-_20120712-02.jpg",
    "Supertrees at Gardens by the Bay in Singapore",
    "Shiny Things.",
    "CC BY 2.0",
  ),
  marinaBay: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Marina_Bay_Sands_%28I%29.jpg/1920px-Marina_Bay_Sands_%28I%29.jpg",
    "Marina_Bay_Sands_(I).jpg",
    "Marina Bay Sands across Singapore's waterfront",
    "Supanut Arunoprayote",
    "CC BY 4.0",
  ),
  singaporeChinatown: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Aerial_perspective_of_Singapore%27s_Chinatown.jpg/1920px-Aerial_perspective_of_Singapore%27s_Chinatown.jpg",
    "Aerial_perspective_of_Singapore's_Chinatown.jpg",
    "An aerial view of Singapore's Chinatown",
    "Bob Tan",
    "CC BY-SA 4.0",
  ),
  burjKhalifa: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg/1920px-Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg",
    "Burj_Khalifa_(worlds_tallest_building)_and_the_Dubai_skyline_(25781049892).jpg",
    "Burj Khalifa above the Dubai skyline",
    "imran shahabuddin",
    "CC BY 2.0",
  ),
  dubaiCreek: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/The_view_of_Dubai_Creek.jpg/1920px-The_view_of_Dubai_Creek.jpg",
    "The_view_of_Dubai_Creek.jpg",
    "Boats and buildings along Dubai Creek",
    "Phil6007",
    "CC BY-SA 4.0",
  ),
  dubaiDunes: commonsPhoto(
    "https://upload.wikimedia.org/wikipedia/commons/7/70/Dunes_in_the_Dubai_Desert_Conservation.jpg",
    "Dunes_in_the_Dubai_Desert_Conservation.jpg",
    "Dunes in the Dubai Desert Conservation Reserve",
    "Mlewis114",
    "CC0",
  ),
  maldivesAerial: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Aerial_shot_of_a_small_island_on_a_coral_reef_in_the_Maldives.jpg/1920px-Aerial_shot_of_a_small_island_on_a_coral_reef_in_the_Maldives.jpg",
    "Aerial_shot_of_a_small_island_on_a_coral_reef_in_the_Maldives.jpg",
    "A small Maldivian island surrounded by a coral reef",
    "Dr. Ondřej Havelka",
    "CC BY-SA 4.0",
  ),
  bathalaIsland: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Bathala_%28Maldives%29_2.jpg/1920px-Bathala_%28Maldives%29_2.jpg",
    "Bathala_(Maldives)_2.jpg",
    "Bathala island viewed from above",
    "Gzzz",
    "CC BY-SA 4.0",
  ),
  maleAerial: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Mal%C3%A9.jpg/1920px-Mal%C3%A9.jpg",
    "Malé.jpg",
    "An aerial view of Malé",
    "Shahee Ilyas",
    "CC BY-SA 3.0",
  ),
  hulhumaleAerial: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Malediven_R%C3%BCckflug_Hulhumale_6.jpg/1920px-Malediven_R%C3%BCckflug_Hulhumale_6.jpg",
    "Malediven_Rückflug_Hulhumale_6.jpg",
    "Hulhumalé seen from an aircraft",
    "Zairon",
    "CC BY-SA 4.0",
  ),
  matterhorn: commonsPhoto(
    "https://upload.wikimedia.org/wikipedia/commons/6/60/Matterhorn_from_Domh%C3%BCtte_-_2.jpg",
    "Matterhorn_from_Domhütte_-_2.jpg",
    "The Matterhorn rising above the surrounding Alps",
    "chil / Camptocamp.org; derivative by Zacharie Grossen",
    "CC BY-SA 3.0",
  ),
  lakeLucerne: commonsPhoto(
    "https://upload.wikimedia.org/wikipedia/commons/9/94/Vierwaldstaettersee.jpg",
    "Vierwaldstaettersee.jpg",
    "Lake Lucerne seen from Mount Pilatus",
    "Ttrainer",
    "CC BY-SA 3.0",
  ),
  lauterbrunnen: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/1_lauterbrunnen_valley_wengen_2022.jpg/1920px-1_lauterbrunnen_valley_wengen_2022.jpg",
    "1_lauterbrunnen_valley_wengen_2022.jpg",
    "Lauterbrunnen Valley and the village of Wengen",
    "Chensiyuan",
    "CC BY-SA 4.0",
  ),
  haLongBay: commonsPhoto(
    "https://upload.wikimedia.org/wikipedia/commons/2/2d/Halong_Bay_in_Vietnam.jpg",
    "Halong_Bay_in_Vietnam.jpg",
    "Limestone islands rising from the waters of Ha Long Bay",
    "Thomas Hirsch / User:Ravn",
    "CC BY-SA 3.0",
  ),
  baiChay: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Bai_Chay_beach%2C_Ha_Long%2C_Vietnam%2C_20240129_0915_3958.jpg/1920px-Bai_Chay_beach%2C_Ha_Long%2C_Vietnam%2C_20240129_0915_3958.jpg",
    "Bai_Chay_beach,_Ha_Long,_Vietnam,_20240129_0915_3958.jpg",
    "Bai Chay beach beside Ha Long Bay",
    "Jakub Hałun",
    "CC BY 4.0",
  ),
  hanoi: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Hanoi_skyline_with_Ba_Vi_Mountain.jpg/1920px-Hanoi_skyline_with_Ba_Vi_Mountain.jpg",
    "Hanoi_skyline_with_Ba_Vi_Mountain.jpg",
    "Hanoi's skyline with Ba Vì Mountain in the distance",
    "Quangnlnhe182394",
    "CC0",
  ),
  kualaLumpur: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Bukit_Bintang_Junction_in_2023.jpg/1920px-Bukit_Bintang_Junction_in_2023.jpg",
    "Bukit_Bintang_Junction_in_2023.jpg",
    "The Bukit Bintang district in Kuala Lumpur",
    "Renek78",
    "CC0",
  ),
  batuCaves: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Batu_Caves_stairs_2022-05.jpg/1920px-Batu_Caves_stairs_2022-05.jpg",
    "Batu_Caves_stairs_2022-05.jpg",
    "The staircase leading to Batu Caves",
    "Chainwit.",
    "CC BY-SA 4.0",
  ),
  kualaLumpurTower: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Kuala_Lumpur_Tower_20250822_%281%29.jpg/1920px-Kuala_Lumpur_Tower_20250822_%281%29.jpg",
    "Kuala_Lumpur_Tower_20250822_(1).jpg",
    "Kuala Lumpur Tower viewed from Merdeka 118",
    "DvTor8303",
    "CC0",
  ),
  langkawi: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Eagle_square_at_Kuah_Langkawi.jpg/1920px-Eagle_square_at_Kuah_Langkawi.jpg",
    "Eagle_square_at_Kuah_Langkawi.jpg",
    "Eagle Square at Kuah on Langkawi",
    "Ttt.Osakanman",
    "CC BY-SA 4.0",
  ),
  eiffelTower: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/1920px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg",
    "Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
    "The Eiffel Tower in Paris",
    "Benh LIEU SONG",
    "Public domain",
  ),
  colosseum: commonsPhoto(
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/1920px-Colosseo_2020.jpg",
    "Colosseo_2020.jpg",
    "The Colosseum in Rome",
    "FeaturedPics",
    "CC BY-SA 4.0",
  ),
} satisfies Record<string, DestinationPhoto>;

type GuideContent = Omit<DestinationGuide, keyof DestinationCard | "category">;

const guideContent: Record<string, GuideContent> = {
  kashmir: {
    introduction:
      "Pair the houseboats and gardens of Srinagar with the open mountain scenery of Gulmarg and Pahalgam.",
    about: [
      "Kashmir's valley landscape sits between the Pir Panjal and Himalayan ranges, with the Jhelum River, alpine meadows and mountain lakes shaping its character.",
      "Travellers often combine Srinagar's historic neighbourhoods and gardens with time in the higher valleys. The experience changes with the season, so road access and local conditions should guide the route.",
    ],
    hero: photos.kashmirTulips,
    attractions: [
      {
        name: "Dal Lake",
        location: "Srinagar",
        description:
          "A central part of Srinagar's landscape, known for its lakeside neighbourhoods, houseboats and views toward the surrounding mountains.",
        image: photos.dalLake,
      },
      {
        name: "Gulmarg",
        location: "Baramulla district",
        description:
          "A high-altitude meadow destination whose scenery shifts from green summer slopes to snow-covered winter landscapes.",
        image: photos.gulmargTemple,
      },
      {
        name: "Pahalgam",
        location: "Anantnag district",
        description:
          "A mountain town beside the Lidder River, often used as a base for valley walks and nearby viewpoints.",
        image: photos.pahalgamRiver,
      },
    ],
    experiences: [
      { name: "Lakeside Srinagar", description: "Explore the lakefront, gardens and older quarters at an unhurried pace." },
      { name: "Mountain scenery", description: "Build in time for meadow and valley landscapes around Gulmarg and Pahalgam." },
      { name: "Local food and craft", description: "Discover regional cuisine and locally made crafts through independent shops and eateries." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Srinagar", description: "Settle in and take a gentle first look around the lakeside." },
      { day: "Day 2", title: "Srinagar in depth", description: "Explore gardens, lake views and the city's historic districts." },
      { day: "Day 3", title: "Gulmarg", description: "Travel toward Gulmarg for mountain scenery, subject to seasonal access." },
      { day: "Day 4", title: "Pahalgam", description: "Continue to the Lidder Valley for a slower day among river and mountain views." },
      { day: "Day 5", title: "Return journey", description: "Travel back toward Srinagar for departure arrangements." },
    ],
    bestTime: [
      { season: "Spring", detail: "Gardens and valley landscapes begin to green; temperatures can still vary." },
      { season: "Summer", detail: "A popular period for milder valley weather, with busy roads and visitor areas." },
      { season: "Autumn and winter", detail: "Autumn brings changing foliage; winter can bring snow and weather-related travel disruption." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Srinagar is the main air gateway; road journeys connect the valley with other parts of the region when routes are open." },
      { topic: "Getting around", detail: "Plan for private or shared road transfers between towns and check journey conditions before setting out." },
      { topic: "Stays and planning", detail: "Options include city hotels and houseboats in Srinagar. Confirm current local guidance, access and weather before travel." },
    ],
  },
  goa: {
    introduction:
      "Balance Goa's Arabian Sea beaches with Old Goa's heritage, inland waterways and the forested Western Ghats.",
    about: [
      "Goa is a small state on India's western coast, where a long shoreline meets river estuaries and the foothills of the Western Ghats.",
      "Its character varies by area: beach communities, market towns and historic Old Goa offer different rhythms. A thoughtful visit can leave room for both the coast and the inland landscape.",
    ],
    hero: photos.goaCoast,
    attractions: [
      {
        name: "Basilica of Bom Jesus",
        location: "Old Goa",
        description: "A landmark church within Old Goa's historic complex and a notable example of the region's colonial-era architecture.",
        image: photos.goaBasilica,
      },
      {
        name: "Dudhsagar Falls",
        location: "Bhagwan Mahavir Wildlife Sanctuary area",
        description: "A multi-tiered waterfall in a forested landscape; access arrangements can vary by season and conditions.",
        image: photos.dudhsagarFalls,
      },
      {
        name: "Palolem Beach",
        location: "South Goa",
        description: "A sheltered crescent of sand with a quieter coastal feel than many of the state's busier beach areas.",
        image: photos.palolemBeach,
      },
    ],
    experiences: [
      { name: "Coastal days", description: "Choose a beach area that suits the pace and atmosphere you prefer." },
      { name: "Heritage walks", description: "Spend time among Old Goa's churches and historic streets." },
      { name: "Inland nature", description: "Explore river and forest landscapes with current access and weather advice." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive and settle in", description: "Choose a coastal base and keep the first day light." },
      { day: "Day 2", title: "Old Goa", description: "Visit the historic church district and nearby heritage sites." },
      { day: "Day 3", title: "A day by the sea", description: "Spend time at a beach suited to your preferred pace." },
      { day: "Day 4", title: "Inland landscapes", description: "Consider a nature outing, checking local access and seasonal conditions first." },
      { day: "Day 5", title: "A slower coastal morning", description: "Leave time for a final walk, meal or market visit before departure." },
    ],
    bestTime: [
      { season: "November to February", detail: "Generally drier and popular for beach visits; expect more visitors in peak holiday periods." },
      { season: "March to May", detail: "Hotter conditions and quieter beaches; plan outdoor activities around the heat." },
      { season: "Monsoon months", detail: "Rain transforms the inland landscape, while sea conditions and some outdoor access may change." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Goa is served by air and rail connections; choose the arrival point based on your coastal base." },
      { topic: "Getting around", detail: "Taxis and locally arranged transfers are useful between beaches and inland sights; allow for road traffic." },
      { topic: "Stays and planning", detail: "Accommodation ranges from town hotels to beach-area stays. Check beach flags, weather and activity access locally." },
    ],
  },
  kerala: {
    introduction:
      "Move between Kerala's backwaters, tea-growing hills and coastal heritage for a journey with changing landscapes.",
    about: [
      "Kerala runs along India's southwestern coast, with the Arabian Sea on one side and the Western Ghats rising inland. Backwaters, beaches, forests and hill country create distinct travel regions.",
      "A route can link places such as Alappuzha, Munnar and Fort Kochi, but distances and winding hill roads reward a considered pace rather than trying to cover everything at once.",
    ],
    hero: photos.keralaHouseboat,
    attractions: [
      {
        name: "Alappuzha backwaters",
        location: "Alappuzha district",
        description: "A network of canals, lakes and waterways where village life and water travel are closely connected.",
        image: photos.alappuzhaBoat,
      },
      {
        name: "Munnar",
        location: "Idukki district",
        description: "A hill destination surrounded by tea-growing slopes and the higher landscapes of the Western Ghats.",
        image: photos.munnar,
      },
      {
        name: "Fort Kochi",
        location: "Kochi",
        description: "A historic waterfront neighbourhood known for its layered architecture and distinctive Chinese fishing nets.",
        image: photos.fortKochi,
      },
    ],
    experiences: [
      { name: "Backwater journey", description: "See the waterways from a locally operated boat, choosing a route and duration with the operator." },
      { name: "Hill-country views", description: "Explore Munnar's tea landscapes and nearby viewpoints at a relaxed pace." },
      { name: "Coastal heritage", description: "Walk around Fort Kochi's waterfront, galleries and historic streets." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Kochi", description: "Settle in and explore Fort Kochi's waterfront." },
      { day: "Day 2", title: "Travel to the hills", description: "Make the road journey toward Munnar and pause at viewpoints as conditions allow." },
      { day: "Day 3", title: "Munnar", description: "Spend a full day among tea landscapes and nearby nature areas." },
      { day: "Day 4", title: "Alappuzha", description: "Travel to the backwaters and explore the waterways at a locally suitable pace." },
      { day: "Day 5", title: "Departure", description: "Return toward your departure point with time allowed for road conditions." },
    ],
    bestTime: [
      { season: "October to March", detail: "Often favoured for more comfortable sightseeing weather after the main rains." },
      { season: "April and May", detail: "Warmer conditions on the coast; higher hill areas can feel cooler." },
      { season: "Monsoon season", detail: "Heavy rain brings lush scenery, but can affect road journeys and outdoor plans." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Kochi and Thiruvananthapuram are major air gateways, with rail connections serving several towns." },
      { topic: "Getting around", detail: "Road transfers are common between regions; hill routes can take longer than map distances suggest." },
      { topic: "Stays and planning", detail: "Options include city hotels, hill stays and backwater accommodation. Confirm boat operators and weather-dependent access." },
    ],
  },
  rajasthan: {
    introduction:
      "Follow a route through Rajasthan's forts, old city quarters, lakefronts and the wide horizons of the Thar Desert.",
    about: [
      "Rajasthan is India's largest state by area, spanning desert landscapes, the Aravalli hills and historic cities shaped by princely-era architecture.",
      "The distances between Jaipur, Jaisalmer and Udaipur are considerable, so a good itinerary focuses on a few places rather than rushing through the state.",
    ],
    hero: photos.tharDesert,
    attractions: [
      {
        name: "Amber Fort",
        location: "Amer, near Jaipur",
        description: "A hilltop fort complex overlooking Maotha Lake, with courtyards, gates and palace spaces to explore.",
        image: photos.amberFort,
      },
      {
        name: "Jaisalmer Fort",
        location: "Jaisalmer",
        description: "A historic fort rising above the desert city, with lived-in lanes and sandstone architecture.",
        image: photos.jaisalmerFort,
      },
      {
        name: "Lake Pichola",
        location: "Udaipur",
        description: "A lake at the heart of Udaipur, framed by ghats, palaces and the city's old quarters.",
        image: photos.lakePichola,
      },
    ],
    experiences: [
      { name: "Fort and palace visits", description: "Explore historic architecture with time to understand each city's distinct setting." },
      { name: "Desert landscapes", description: "Plan an excursion from Jaisalmer with a responsible local operator and seasonal guidance." },
      { name: "Old-city evenings", description: "Leave space for markets, regional food and views from public lakefronts." },
    ],
    itinerary: [
      { day: "Day 1", title: "Jaipur", description: "Arrive and explore the Pink City's central neighbourhoods." },
      { day: "Day 2", title: "Amer and Jaipur", description: "Visit Amber Fort and continue with a city landmark or market." },
      { day: "Day 3", title: "Travel west", description: "Take a planned transfer toward Jaisalmer, allowing for the long distance." },
      { day: "Day 4", title: "Jaisalmer", description: "Explore the fort and old city; consider a desert outing if conditions suit." },
      { day: "Day 5", title: "Udaipur or onward travel", description: "Continue only if the route and available travel time make sense for your trip." },
    ],
    bestTime: [
      { season: "October to March", detail: "Cooler conditions are generally more comfortable for city and desert sightseeing." },
      { season: "April to June", detail: "Very hot weather is common; plan outdoor visits early and seek current heat guidance." },
      { season: "Monsoon months", detail: "Rainfall varies across the state and can change the look and feel of different regions." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Jaipur, Jodhpur and Udaipur have air connections; rail and road links connect the state's cities." },
      { topic: "Getting around", detail: "Intercity trains and pre-arranged road transfers are common options; distances can be long." },
      { topic: "Stays and planning", detail: "Choose accommodation near the sights that matter to you and check fort opening conditions locally." },
    ],
  },
  "himachal-pradesh": {
    introduction:
      "Discover Himachal Pradesh through hill towns, river valleys and the changing scenery of the western Himalayas.",
    about: [
      "Himachal Pradesh is a Himalayan state of steep valleys, forested slopes and high mountain terrain. Its towns and landscapes vary widely with elevation and season.",
      "Shimla, Dharamshala and the Kullu Valley offer different ways into the region. Road journeys can be slow, and weather or landslides may affect access, so flexibility matters.",
    ],
    hero: photos.kulluValley,
    attractions: [
      {
        name: "Shimla",
        location: "Shimla district",
        description: "A hill city with colonial-era streets, ridge-top views and access to surrounding mountain landscapes.",
        image: photos.shimla,
      },
      {
        name: "Dharamshala",
        location: "Kangra district",
        description: "A hillside town set against the Dhauladhar range, with Tibetan cultural institutions and walking routes nearby.",
        image: photos.dharamshala,
      },
      {
        name: "Kullu Valley",
        location: "Kullu district",
        description: "A broad river valley with orchards, mountain settlements and routes toward higher country.",
        image: photos.kulluValley,
      },
    ],
    experiences: [
      { name: "Hill-town walks", description: "Explore pedestrian streets and viewpoints in Shimla or Dharamshala." },
      { name: "Valley landscapes", description: "Take time in the Kullu Valley and its riverside and orchard scenery." },
      { name: "Local culture", description: "Visit local markets and cultural sites with respect for community customs." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Shimla", description: "Settle in and explore the central ridge and nearby streets." },
      { day: "Day 2", title: "Shimla surroundings", description: "Take a gentle day for local viewpoints and heritage areas." },
      { day: "Day 3", title: "Travel through the hills", description: "Make the road journey toward the Kullu Valley with stops as conditions allow." },
      { day: "Day 4", title: "Kullu Valley", description: "Explore the valley at a relaxed pace or continue toward another chosen base." },
      { day: "Day 5", title: "Departure", description: "Allow extra time for mountain roads on the return journey." },
    ],
    bestTime: [
      { season: "March to June", detail: "A popular period for hill-town visits and milder daytime conditions." },
      { season: "July to September", detail: "Monsoon rainfall can affect mountain roads and outdoor plans; check conditions before travel." },
      { season: "October to February", detail: "Clearer, colder days are possible, with snow in some higher areas during winter." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Road and rail links serve the lower hills; regional airports and onward road transfers depend on your chosen base." },
      { topic: "Getting around", detail: "Mountain roads are winding and journey times vary. Use experienced local drivers for longer routes." },
      { topic: "Stays and planning", detail: "Choose a smaller number of bases and check weather, road status and seasonal access before setting out." },
    ],
  },
  manali: {
    introduction:
      "Make Manali your base for the Beas Valley, cedar forests and mountain routes, with each day shaped by the season.",
    about: [
      "Manali sits in the Kullu Valley beside the Beas River, with forested slopes and high mountain terrain close by. The town is a gateway to several distinct landscapes rather than a single viewpoint.",
      "The area draws visitors for outdoor scenery, local temples and seasonal snow. Road access, high-pass openings and activity availability can change with weather, so check current conditions.",
    ],
    hero: photos.manaliCity,
    attractions: [
      {
        name: "Hidimba Devi Temple",
        location: "Old Manali",
        description: "A distinctive timber temple set among cedar trees, dedicated to Hidimbi Devi.",
        image: photos.hidimbaTemple,
      },
      {
        name: "Solang Valley",
        location: "North of Manali",
        description: "A mountain valley known for open views and seasonal outdoor activities, subject to weather and local operation.",
        image: photos.solangValley,
      },
      {
        name: "Rohtang Pass",
        location: "Pir Panjal range",
        description: "A high mountain pass whose access is seasonal and regulated; road status should be checked in advance.",
        image: photos.rohtangPass,
      },
    ],
    experiences: [
      { name: "Forest and riverside walks", description: "Explore lower-elevation paths and the Beas Valley at a comfortable pace." },
      { name: "Mountain viewpoints", description: "Choose a suitable route with local guidance and check weather before departure." },
      { name: "Old Manali", description: "Spend time around the older settlement, its lanes and nearby temple sites." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Manali", description: "Settle in and take an easy walk around the town." },
      { day: "Day 2", title: "Manali heritage", description: "Visit Hidimba Devi Temple and explore Old Manali." },
      { day: "Day 3", title: "Solang Valley", description: "Head toward the valley for views or locally available seasonal activities." },
      { day: "Day 4", title: "A flexible mountain day", description: "Consider a higher route only if it is open and conditions are suitable." },
      { day: "Day 5", title: "Departure", description: "Leave a generous buffer for the return road journey." },
    ],
    bestTime: [
      { season: "March to June", detail: "Milder weather and green valley scenery; popular dates can be busy." },
      { season: "July to September", detail: "Monsoon rain can disrupt roads and outdoor plans; check local advisories." },
      { season: "December to February", detail: "Cold weather and snow are possible, but high-pass access is not assured." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Manali is reached by road from the region's transport hubs; road conditions affect journey times." },
      { topic: "Getting around", detail: "Local taxis and arranged transfers are useful for nearby valleys; confirm pass access and permits where required." },
      { topic: "Stays and planning", detail: "The town has a range of stays. Pack for changing temperatures and avoid assuming snow or high-road access." },
    ],
  },
  andaman: {
    introduction:
      "Plan an island journey around the Andamans' beaches, coral waters and Port Blair's layered history.",
    about: [
      "The Andaman and Nicobar Islands are an archipelago in the Bay of Bengal, known for tropical forests, beaches and surrounding marine ecosystems.",
      "Travel between islands depends on boat schedules and sea conditions. A realistic plan leaves room for transfers and prioritizes conservation and local guidance around reefs and protected areas.",
    ],
    hero: photos.andamanReef,
    attractions: [
      {
        name: "Radhanagar Beach",
        location: "Swaraj Dweep",
        description: "A broad sandy beach on Swaraj Dweep, valued for its open shoreline and sunset views.",
        image: photos.radhanagarBeach,
      },
      {
        name: "Cellular Jail",
        location: "Port Blair",
        description: "A former colonial prison and a major memorial site documenting India's freedom struggle.",
        image: photos.cellularJail,
      },
      {
        name: "Shaheed Dweep",
        location: "South Andaman Sea",
        description: "A smaller island destination with beaches, coastal formations and access to nearby marine scenery.",
        image: photos.neilIsland,
      },
    ],
    experiences: [
      { name: "Beach time", description: "Choose a beach based on your preferred atmosphere and current sea conditions." },
      { name: "Reef and marine life", description: "Use permitted, responsible operators and follow local guidance to protect coral." },
      { name: "Island history", description: "Set aside time for Port Blair's museums and memorial sites." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Port Blair", description: "Settle in and visit Cellular Jail if arrival timing allows." },
      { day: "Day 2", title: "Port Blair", description: "Explore the city's historic sites and prepare for the island transfer." },
      { day: "Day 3", title: "Swaraj Dweep", description: "Travel by scheduled ferry and enjoy a beach visit subject to conditions." },
      { day: "Day 4", title: "Shaheed Dweep", description: "Continue by ferry if schedules align, or use the day for island exploration." },
      { day: "Day 5", title: "Return and depart", description: "Build a transfer buffer before onward flights or connections." },
    ],
    bestTime: [
      { season: "November to April", detail: "Often preferred for calmer conditions and outdoor activities, though sea and weather still vary." },
      { season: "May to September", detail: "Rain and rougher seas can affect ferry operations and outdoor plans." },
      { season: "Any season", detail: "Follow local beach flags and marine advisories, and avoid touching or standing on coral." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Port Blair is the main air gateway; island connections are primarily by scheduled ferry." },
      { topic: "Getting around", detail: "Ferry availability and sea conditions shape inter-island travel. Keep the final night near your departure point." },
      { topic: "Stays and planning", detail: "Accommodation is available on the main visitor islands; check current entry rules and protected-area restrictions." },
    ],
  },
  meghalaya: {
    introduction:
      "Explore Meghalaya's high plateaus, rain-fed waterfalls, living root bridges and clear river valleys.",
    about: [
      "Meghalaya is a state in northeast India whose Khasi, Jaintia and Garo hill regions bring together forested plateaus, deep valleys and seasonal waterfalls.",
      "The landscape is strongly shaped by rainfall. Road conditions and waterfall levels change through the year, and reaching some living root bridges involves steep, lengthy walks.",
    ],
    hero: photos.umngotRiver,
    attractions: [
      {
        name: "Nohkalikai Falls",
        location: "Near Sohra (Cherrapunji)",
        description: "A high plunge waterfall near Sohra, whose flow and appearance vary with rainfall and season.",
        image: photos.nohkalikaiFalls,
      },
      {
        name: "Living root bridges",
        location: "Nongriat, East Khasi Hills",
        description: "Bridges grown and maintained from tree roots over many years; reaching Nongriat requires a substantial stair descent and climb.",
        image: photos.rootBridge,
      },
      {
        name: "Umngot River",
        location: "Dawki, West Jaintia Hills",
        description: "A river valley near the Bangladesh border, known for clear water in suitable seasonal conditions.",
        image: photos.umngotRiver,
      },
    ],
    experiences: [
      { name: "Waterfall viewpoints", description: "Visit after checking rainfall, visibility and safe access at the chosen site." },
      { name: "Root-bridge walks", description: "Take a guided route suited to your fitness and allow time for the steep steps." },
      { name: "River landscapes", description: "Explore Dawki and nearby river scenery with local advice on water conditions." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Shillong", description: "Settle in and explore the hill city's central area." },
      { day: "Day 2", title: "Sohra and waterfalls", description: "Travel to the plateau edge and visit viewpoints according to weather." },
      { day: "Day 3", title: "Nongriat walk", description: "Plan a full day for the root bridges, with a guide and realistic walking pace." },
      { day: "Day 4", title: "Dawki and the river", description: "Continue east for river scenery, checking current water and road conditions." },
      { day: "Day 5", title: "Return to Shillong", description: "Allow time for the road journey and a flexible departure plan." },
    ],
    bestTime: [
      { season: "October to April", detail: "Generally drier and easier for road travel, though waterfall flows may be lower." },
      { season: "May to September", detail: "The monsoon brings dramatic greenery and water, but can complicate travel and visibility." },
      { season: "All year", detail: "Check local forecasts, road conditions and trail safety before visiting remote viewpoints." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Shillong is reached by road from Guwahati, the nearest major air and rail gateway." },
      { topic: "Getting around", detail: "Road transfers are the practical way between hill destinations; allow generous time for winding routes." },
      { topic: "Stays and planning", detail: "Use a small number of overnight bases. Arrange local guides for strenuous walks and respect community rules." },
    ],
  },
  coorg: {
    introduction:
      "Slow down in Kodagu's forested hills, where waterfalls, viewpoints and the upper reaches of the Cauvery shape the landscape.",
    about: [
      "Kodagu, commonly called Coorg, is a hilly district in Karnataka's Western Ghats. Its landscape includes evergreen forest, coffee-growing areas and river headwaters.",
      "Madikeri is a convenient base for nearby sights, while Talakaveri and other hill routes take more planning. Monsoon rain can make some walks and roads less predictable.",
    ],
    hero: photos.abbeyFalls,
    attractions: [
      {
        name: "Abbey Falls",
        location: "Near Madikeri",
        description: "A waterfall in a forested setting, reached by a short walk from the visitor access area.",
        image: photos.abbeyFalls,
      },
      {
        name: "Talakaveri",
        location: "Brahmagiri hills",
        description: "A revered site in the Brahmagiri hills associated with the source of the Cauvery River.",
        image: photos.talakaveri,
      },
      {
        name: "Raja's Seat",
        location: "Madikeri",
        description: "A public viewpoint overlooking the surrounding hills and valleys near Madikeri.",
        image: photos.rajasSeat,
      },
    ],
    experiences: [
      { name: "Waterfall and forest walks", description: "Choose marked paths and follow local advice, especially after rain." },
      { name: "Hill viewpoints", description: "Visit Madikeri and Brahmagiri viewpoints for wide views over the Western Ghats." },
      { name: "Local food", description: "Try regional Kodava dishes at local eateries and ask about seasonal ingredients." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Madikeri", description: "Settle in and visit Raja's Seat around the day's cooler hours." },
      { day: "Day 2", title: "Abbey Falls and surroundings", description: "Explore nearby forest and waterfall scenery with current access guidance." },
      { day: "Day 3", title: "Talakaveri", description: "Travel into the Brahmagiri hills and allow time for the return road." },
      { day: "Day 4", title: "A slow local day", description: "Keep the day open for a local walk, food or a nature visit." },
      { day: "Day 5", title: "Departure", description: "Return by road, allowing for weather and traffic." },
    ],
    bestTime: [
      { season: "October to March", detail: "Often comfortable for hill walks and sightseeing after the main rains." },
      { season: "April to May", detail: "Warmer conditions, with green landscapes and seasonal showers possible." },
      { season: "June to September", detail: "Heavy monsoon rain makes the hills lush but may affect trails and road access." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Coorg is reached by road from nearby Karnataka and Kerala cities; there is no major airport in the district." },
      { topic: "Getting around", detail: "Local road transfers are useful between Madikeri and dispersed attractions." },
      { topic: "Stays and planning", detail: "Madikeri and surrounding areas offer different styles of stays. Check trail, waterfall and road conditions after rain." },
    ],
  },
  bali: {
    introduction:
      "Combine Bali's temple headlands, inland cultural centres and neighbouring island coastlines at a pace that leaves room to explore.",
    about: [
      "Bali is an Indonesian island shaped by volcanic landscapes, tropical coastlines and a distinctive Hindu cultural tradition visible in temples and ceremonies.",
      "The island's regions feel different: southern beaches, Ubud's arts and green surroundings, and the offshore scenery of Nusa Penida each call for separate time and transport planning.",
    ],
    hero: photos.uluwatuTemple,
    attractions: [
      {
        name: "Uluwatu Temple",
        location: "South Bali",
        description: "A sea temple on a steep headland above the Indian Ocean; visitors should follow local temple etiquette.",
        image: photos.uluwatuTemple,
      },
      {
        name: "Ubud",
        location: "Gianyar Regency",
        description: "An inland centre for Balinese arts, markets and nearby rice-growing landscapes.",
        image: photos.ubud,
      },
      {
        name: "Broken Beach",
        location: "Nusa Penida",
        description: "A coastal rock formation on Nusa Penida, reached by a separate island transfer and local road journey.",
        image: photos.nusaPenida,
      },
    ],
    experiences: [
      { name: "Temple and cultural visits", description: "Visit temples respectfully and check any ceremony or visitor-access guidance." },
      { name: "Inland walks", description: "Explore Ubud's nearby green landscapes with a local guide or established walking route." },
      { name: "Island coastline", description: "Set aside a full transfer window for Nusa Penida and follow local sea and road advice." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in South Bali", description: "Settle near your preferred coastal base." },
      { day: "Day 2", title: "Uluwatu", description: "Visit the temple headland and nearby coastline with time for local customs." },
      { day: "Day 3", title: "Travel inland", description: "Move to Ubud and explore its central streets and arts scene." },
      { day: "Day 4", title: "Ubud surroundings", description: "Choose a cultural visit or countryside walk suited to the weather." },
      { day: "Day 5", title: "Nusa Penida or departure", description: "Add the island only if ferry schedules and the overall trip length allow." },
    ],
    bestTime: [
      { season: "April to October", detail: "The drier season is often favoured for beach and outdoor plans." },
      { season: "November to March", detail: "The wetter season brings tropical showers and can change sea and road conditions." },
      { season: "Year-round", detail: "Expect regional differences and plan around local ceremonies, traffic and coastal conditions." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Ngurah Rai International Airport serves Bali, with road transfers to different island regions." },
      { topic: "Getting around", detail: "Road travel can take time in busy areas; use licensed local transport and allow transfer buffers." },
      { topic: "Stays and planning", detail: "Accommodation is spread across distinct areas. Check ferry operations before planning Nusa Penida." },
    ],
  },
  thailand: {
    introduction:
      "Bring together Bangkok's riverside temples and a southern beach stay, or focus on one region for a slower trip.",
    about: [
      "Thailand combines a central plain and major urban centres with northern highlands and long coastlines on the Andaman Sea and Gulf of Thailand.",
      "The country's regions are diverse and distances can be significant. A focused itinerary—rather than attempting every highlight—makes room for local food, temples and the coast.",
    ],
    hero: photos.grandPalace,
    attractions: [
      {
        name: "Grand Palace",
        location: "Bangkok",
        description: "A historic royal complex with ornate buildings and the Temple of the Emerald Buddha; dress and entry rules apply.",
        image: photos.grandPalace,
      },
      {
        name: "Wat Arun",
        location: "Bangkok",
        description: "A landmark Buddhist temple beside the Chao Phraya River, known for its central prang.",
        image: photos.watArun,
      },
      {
        name: "Karon Beach",
        location: "Phuket",
        description: "A long west-coast beach with open sea views; check flags and surf conditions before swimming.",
        image: photos.karonBeach,
      },
    ],
    experiences: [
      { name: "Temple and river visits", description: "Explore Bangkok's temples with modest clothing and respect for active religious spaces." },
      { name: "Street and market food", description: "Discover regional dishes at local markets and neighbourhood eateries." },
      { name: "Coastal downtime", description: "Choose a beach base and check seasonal sea conditions before water activities." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Bangkok", description: "Settle in and take an easy evening near your accommodation." },
      { day: "Day 2", title: "Historic Bangkok", description: "Visit the Grand Palace area and nearby riverside landmarks." },
      { day: "Day 3", title: "A different city rhythm", description: "Explore a neighbourhood market or museum and enjoy the river at a relaxed pace." },
      { day: "Day 4", title: "Travel south", description: "Continue to a chosen coast or island, checking current transport options." },
      { day: "Day 5", title: "Beach day", description: "Leave room for a slow day and follow local sea and weather advice." },
    ],
    bestTime: [
      { season: "November to February", detail: "Often cooler and drier in many regions, though local conditions differ." },
      { season: "March to May", detail: "Hot weather is common; plan city sightseeing around the heat." },
      { season: "May to October", detail: "Monsoon patterns affect regions differently; sea conditions can limit some coastal activities." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Bangkok is a major international gateway, with regional flights and rail routes serving other destinations." },
      { topic: "Getting around", detail: "Use licensed taxis, public transport and established intercity services; leave time for transfers." },
      { topic: "Stays and planning", detail: "Choose city and beach bases around your route. Check temple visiting rules and current marine advisories." },
    ],
  },
  singapore: {
    introduction:
      "Explore Singapore through its waterfront skyline, gardens and neighbourhoods, all within a compact city-state.",
    about: [
      "Singapore is a city-state at the southern end of the Malay Peninsula, with a dense urban core alongside parks, gardens and coastal reserves.",
      "Its neighbourhoods reflect multiple cultural influences, and efficient public transport makes it possible to experience architecture, food and green spaces without long intercity transfers.",
    ],
    hero: photos.gardensByBay,
    attractions: [
      {
        name: "Gardens by the Bay",
        location: "Marina Bay",
        description: "A large horticultural attraction with conservatories and the distinctive Supertree Grove.",
        image: photos.gardensByBay,
      },
      {
        name: "Marina Bay",
        location: "Central Singapore",
        description: "A waterfront district of promenades, skyline views and public spaces around the bay.",
        image: photos.marinaBay,
      },
      {
        name: "Chinatown",
        location: "Central Area",
        description: "A historic neighbourhood with temples, shophouses, markets and a lively food scene.",
        image: photos.singaporeChinatown,
      },
    ],
    experiences: [
      { name: "Urban gardens", description: "Move between Gardens by the Bay and the city's public parks and green corridors." },
      { name: "Neighbourhood food", description: "Try hawker centres and local dishes while exploring different districts." },
      { name: "Waterfront evenings", description: "Walk the bayfront and take in the city after the day's heat." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive and explore nearby", description: "Settle in and take a first walk around your neighbourhood." },
      { day: "Day 2", title: "Gardens and Marina Bay", description: "Spend time at the gardens and waterfront precinct." },
      { day: "Day 3", title: "Chinatown and the central districts", description: "Explore heritage streets, museums and local food." },
      { day: "Day 4", title: "A green-city day", description: "Choose a park, garden or coastal reserve for a slower day outdoors." },
      { day: "Day 5", title: "Departure", description: "Keep time for a final meal or neighbourhood visit before leaving." },
    ],
    bestTime: [
      { season: "Year-round", detail: "Singapore has a tropical climate, with warm temperatures and rain possible in every season." },
      { season: "Drier spells", detail: "Outdoor plans can feel more comfortable, but brief showers remain possible." },
      { season: "Rainy periods", detail: "Use covered links and indoor attractions as flexible alternatives to outdoor plans." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Changi Airport connects Singapore with international destinations." },
      { topic: "Getting around", detail: "The MRT and buses cover much of the city; walking is useful within neighbourhoods." },
      { topic: "Stays and planning", detail: "Hotels and serviced stays are available across different districts; compare transit access and check current entry requirements." },
    ],
  },
  dubai: {
    introduction:
      "Pair Dubai's contemporary skyline and creek-side history with the open desert landscape beyond the city.",
    about: [
      "Dubai is an emirate on the Persian Gulf coast of the United Arab Emirates. Its urban districts sit alongside older trading areas, waterfronts and desert landscapes.",
      "The city is spread out and summer heat can be intense. A comfortable visit balances indoor and outdoor time and uses reputable local operators for desert excursions.",
    ],
    hero: photos.burjKhalifa,
    attractions: [
      {
        name: "Burj Khalifa",
        location: "Downtown Dubai",
        description: "A prominent skyscraper in the Downtown district, surrounded by public promenades and city attractions.",
        image: photos.burjKhalifa,
      },
      {
        name: "Dubai Creek",
        location: "Old Dubai",
        description: "A historic waterway between Deira and Bur Dubai, with traditional boat crossings and nearby souks.",
        image: photos.dubaiCreek,
      },
      {
        name: "Desert landscapes",
        location: "Outside the city",
        description: "The surrounding desert offers a different landscape from the city; choose responsible operators and follow safety guidance.",
        image: photos.dubaiDunes,
      },
    ],
    experiences: [
      { name: "Architecture and skyline", description: "Explore the city's contemporary districts and public viewpoints." },
      { name: "Old Dubai", description: "Walk around the creek, souks and historic neighbourhoods." },
      { name: "Desert outing", description: "Arrange a regulated excursion with a reputable operator and weather-aware planning." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Dubai", description: "Settle in and keep the first evening close to your base." },
      { day: "Day 2", title: "Downtown", description: "Explore the Downtown district and its skyline and public spaces." },
      { day: "Day 3", title: "Old Dubai", description: "Visit the creek-side neighbourhoods and traditional markets." },
      { day: "Day 4", title: "Desert or coast", description: "Choose an excursion suited to the season and your interests." },
      { day: "Day 5", title: "Flexible city day", description: "Leave time for a museum, shopping district or slower waterfront walk." },
    ],
    bestTime: [
      { season: "November to March", detail: "Cooler weather is often more comfortable for outdoor sightseeing." },
      { season: "April and October", detail: "Shoulder-season heat can still be strong; plan outdoor time carefully." },
      { season: "May to September", detail: "Very high temperatures are common; prioritize indoor activities and hydration." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Dubai International Airport is a major international gateway." },
      { topic: "Getting around", detail: "Metro, taxis and arranged transfers serve different parts of the spread-out city." },
      { topic: "Stays and planning", detail: "Hotels and serviced apartments are common city options; choose an area around your plans and check local customs and excursion safety." },
    ],
  },
  maldives: {
    introduction:
      "Shape an island stay around the Maldives' coral atolls, marine life and clear-water landscapes, with transfers planned carefully.",
    about: [
      "The Maldives is a low-lying island country in the Indian Ocean, formed from coral atolls and small islands. Reefs are central to both its scenery and fragile marine environment.",
      "Travel often involves a domestic flight, speedboat or seaplane transfer, depending on the island. Transfer schedules and weather matter, so the route should be confirmed before finalizing arrival and departure plans.",
    ],
    hero: photos.maldivesAerial,
    attractions: [
      {
        name: "Malé",
        location: "North Malé Atoll",
        description: "The compact capital offers a glimpse of everyday city life, mosques, markets and the waterfront.",
        image: photos.maleAerial,
      },
      {
        name: "Bathala island",
        location: "Ari Atoll",
        description: "A small island within a coral atoll, illustrating the scale and reef-fringed character of the archipelago.",
        image: photos.bathalaIsland,
      },
      {
        name: "Hulhumalé",
        location: "North Malé Atoll",
        description: "A planned island city near the capital, with a long shoreline and views across the atoll.",
        image: photos.hulhumaleAerial,
      },
    ],
    experiences: [
      { name: "Reef discovery", description: "Snorkel or dive only with responsible operators and follow reef-protection guidance." },
      { name: "Island time", description: "Choose a local island or resort-island stay based on the experience and transfer needs you prefer." },
      { name: "Water and sandbank outings", description: "Plan these with local operators and check sea conditions and environmental rules." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive near Malé", description: "Keep the first night close to the airport if your onward transfer timing requires it." },
      { day: "Day 2", title: "Transfer to your island", description: "Continue by the pre-arranged boat, domestic flight or seaplane transfer." },
      { day: "Day 3", title: "Reef and island day", description: "Choose a guided marine activity or a relaxed shoreline day." },
      { day: "Day 4", title: "Local island or lagoon", description: "Explore at a gentle pace, following local customs and marine guidance." },
      { day: "Day 5", title: "Return transfer", description: "Allow generous time between the island transfer and any international departure." },
    ],
    bestTime: [
      { season: "November to April", detail: "Often drier and sunnier, though weather and sea conditions can vary." },
      { season: "May to October", detail: "The southwest monsoon can bring more rain and rougher seas, with regional variation." },
      { season: "Year-round", detail: "Follow marine advisories and avoid touching coral or disturbing wildlife." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "International arrivals use Velana International Airport near Malé; onward transfers depend on the island." },
      { topic: "Getting around", detail: "Boats and domestic flights connect islands. Confirm transfer windows and baggage rules with operators." },
      { topic: "Stays and planning", detail: "Stays range from locally run guesthouses to resort islands. Verify inclusions and transfer costs directly; none are assumed here." },
    ],
  },
  switzerland: {
    introduction:
      "Connect alpine viewpoints, lake towns and mountain villages, choosing a route that gives each region time to breathe.",
    about: [
      "Switzerland's landscape includes the Alps, the Jura and a network of lakes and valleys. Towns and regions differ in language, scenery and seasonal character.",
      "Rail journeys can make scenic travel part of the experience, while mountain lifts and trails have seasonal schedules. Check local timetables and weather before planning a high-altitude day.",
    ],
    hero: photos.matterhorn,
    attractions: [
      {
        name: "Matterhorn",
        location: "Valais, near Zermatt",
        description: "One of the best-known Alpine peaks, viewed from the car-free mountain town of Zermatt and surrounding routes.",
        image: photos.matterhorn,
      },
      {
        name: "Lake Lucerne",
        location: "Central Switzerland",
        description: "A branching lake surrounded by mountains, with lakeside towns and boat connections.",
        image: photos.lakeLucerne,
      },
      {
        name: "Lauterbrunnen Valley",
        location: "Bernese Oberland",
        description: "A glacial valley framed by steep cliffs, waterfalls and access routes to nearby mountain villages.",
        image: photos.lauterbrunnen,
      },
    ],
    experiences: [
      { name: "Scenic rail journeys", description: "Use regional trains to connect towns and enjoy changing mountain and lake views." },
      { name: "Lake and village walks", description: "Choose marked paths suited to the season and your walking experience." },
      { name: "Mountain viewpoints", description: "Check lift operations, trail conditions and weather before heading to higher elevations." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Lucerne", description: "Explore the old town and lakeside at an easy pace." },
      { day: "Day 2", title: "Lake Lucerne", description: "Take a lakefront walk or a scheduled boat journey." },
      { day: "Day 3", title: "Travel to the Bernese Oberland", description: "Continue by rail and settle into a valley base." },
      { day: "Day 4", title: "Lauterbrunnen or nearby villages", description: "Choose a valley walk or mountain excursion based on weather and season." },
      { day: "Day 5", title: "Zermatt or onward", description: "Add the Matterhorn region only if the route and available time suit." },
    ],
    bestTime: [
      { season: "June to September", detail: "Many high trails and mountain services operate, though conditions vary by elevation." },
      { season: "December to March", detail: "Winter brings snow sports and colder weather; mountain access remains weather-dependent." },
      { season: "Spring and autumn", detail: "Quieter shoulder periods can have changing conditions and reduced seasonal services." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "International airports and cross-border rail serve the country; choose arrival based on the planned route." },
      { topic: "Getting around", detail: "Regional trains, buses and boats connect many destinations; check current timetables and fares." },
      { topic: "Stays and planning", detail: "Options range from city hotels to mountain-area guesthouses; plan around seasonal demand and verify trail or lift status locally." },
    ],
  },
  vietnam: {
    introduction:
      "Travel from northern bays and old city quarters to Hanoi, while allowing room for the country's long distances.",
    about: [
      "Vietnam stretches along the eastern edge of mainland Southeast Asia, bringing together northern highlands, a long central coastline and southern river deltas.",
      "Climate and seasons vary substantially from north to south. A route focused on one region can be more comfortable than trying to cross the country in a short visit.",
    ],
    hero: photos.haLongBay,
    attractions: [
      {
        name: "Ha Long Bay",
        location: "Quảng Ninh province",
        description: "A seascape of limestone islands and sheltered waters; choose a licensed operator and follow local environmental rules.",
        image: photos.haLongBay,
      },
      {
        name: "Bai Chay",
        location: "Ha Long city",
        description: "A coastal district and beach area near Ha Long Bay, useful as a mainland base for exploring the region.",
        image: photos.baiChay,
      },
      {
        name: "Hanoi",
        location: "Northern Vietnam",
        description: "The capital is known for its historic quarters, lakes, museums and varied street-food culture.",
        image: photos.hanoi,
      },
    ],
    experiences: [
      { name: "Bay scenery", description: "Explore Ha Long Bay by a reputable operator, checking vessel standards and environmental practices." },
      { name: "Historic city walks", description: "Explore Hanoi's old streets and museums with time for local food." },
      { name: "Regional cuisine", description: "Try dishes associated with the region you visit; flavours vary across the country." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Hanoi", description: "Settle in and take an easy introduction to the city." },
      { day: "Day 2", title: "Hanoi", description: "Explore the old quarter, a museum or lakeside neighbourhood." },
      { day: "Day 3", title: "Travel to Ha Long", description: "Continue east and check your chosen bay excursion's departure details." },
      { day: "Day 4", title: "Ha Long Bay", description: "Spend the day on the water with an established local operator." },
      { day: "Day 5", title: "Return or continue", description: "Allow time for the return journey or an onward regional connection." },
    ],
    bestTime: [
      { season: "Northern Vietnam", detail: "Autumn and spring are often comfortable for city and bay visits; winter can be cool and misty." },
      { season: "Central and southern regions", detail: "Rainy and dry periods differ by region; check destination-specific seasonal guidance." },
      { season: "Year-round", detail: "Typhoons and heavy rain can affect coastal travel; monitor local forecasts." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Hanoi and Ho Chi Minh City are major international gateways, with domestic services linking regions." },
      { topic: "Getting around", detail: "Use established rail, bus and flight services for longer routes; city travel is best planned around traffic." },
      { topic: "Stays and planning", detail: "City hotels, local guesthouses and coastal stays vary by region; choose a focused route and check visa, weather and operator details." },
    ],
  },
  malaysia: {
    introduction:
      "Combine Kuala Lumpur's city energy with cultural heritage and a slower island setting, across Malaysia's distinct regions.",
    about: [
      "Malaysia comprises Peninsular Malaysia and the states of Sabah and Sarawak on Borneo. Its cities, rainforest, islands and cultural communities make it a varied destination.",
      "Regional distances are significant, and a cross-country itinerary may involve domestic flights. Select a few connected places and check seasonal weather on each coast.",
    ],
    hero: photos.kualaLumpur,
    attractions: [
      {
        name: "Kuala Lumpur Tower",
        location: "Kuala Lumpur",
        description: "A communications tower and city landmark with views across the capital's urban landscape.",
        image: photos.kualaLumpurTower,
      },
      {
        name: "Batu Caves",
        location: "Selangor, north of Kuala Lumpur",
        description: "A limestone hill with cave temples and a prominent staircase; modest dress and respectful conduct are appropriate.",
        image: photos.batuCaves,
      },
      {
        name: "Langkawi",
        location: "Kedah",
        description: "An island group in the Andaman Sea with beaches, forested hills and coastal viewpoints.",
        image: photos.langkawi,
      },
    ],
    experiences: [
      { name: "City and food", description: "Explore Kuala Lumpur's neighbourhoods and diverse food traditions." },
      { name: "Cultural landmarks", description: "Visit religious and heritage sites with attention to local customs." },
      { name: "Island landscapes", description: "Plan time for beaches and forested scenery on Langkawi or another chosen island." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Kuala Lumpur", description: "Settle in and explore the area around your accommodation." },
      { day: "Day 2", title: "Kuala Lumpur", description: "Visit a city landmark, market or neighbourhood food area." },
      { day: "Day 3", title: "Batu Caves and the city", description: "Visit Batu Caves and continue with a relaxed city afternoon." },
      { day: "Day 4", title: "Travel to Langkawi", description: "Continue by the available air or sea connection that suits your route." },
      { day: "Day 5", title: "Island day", description: "Spend time on the coast or choose a locally guided nature outing." },
    ],
    bestTime: [
      { season: "West coast", detail: "Often drier from roughly November to March, though conditions vary from year to year." },
      { season: "East coast", detail: "Monsoon patterns differ; some islands and services may close during the wetter months." },
      { season: "Year-round", detail: "Malaysia is tropical, with heat and showers possible throughout the year." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Kuala Lumpur is a major international gateway; regional airports serve other parts of the country." },
      { topic: "Getting around", detail: "Rail and road links serve the peninsula; flights or boats may be needed for islands and Borneo." },
      { topic: "Stays and planning", detail: "City hotels, heritage-town guesthouses and island stays are common options; check coast-specific monsoon periods and regional connections." },
    ],
  },
  europe: {
    introduction:
      "Build a multi-country European journey around a few well-connected cities, with time for local pace and regional scenery.",
    about: [
      "Europe is a broad region of countries with distinct languages, cultures, landscapes and entry rules. A trip can move from major historic cities to mountain or coastal regions.",
      "There is no single Europe itinerary or unified travel season. Choose the countries that fit your interests, confirm border and visa requirements for your passport, and leave time for transport between regions.",
    ],
    hero: photos.eiffelTower,
    attractions: [
      {
        name: "Eiffel Tower",
        location: "Paris, France",
        description: "A landmark in central Paris, with nearby riverfront walks and public gardens.",
        image: photos.eiffelTower,
      },
      {
        name: "Colosseum",
        location: "Rome, Italy",
        description: "An ancient amphitheatre and major archaeological site in the heart of Rome.",
        image: photos.colosseum,
      },
      {
        name: "Swiss Alps",
        location: "Switzerland",
        description: "A mountain region with villages, lakes and trails whose access depends on weather and season.",
        image: photos.matterhorn,
      },
    ],
    experiences: [
      { name: "Historic city walks", description: "Explore architecture and museums at a human pace, with time for neighbourhoods." },
      { name: "Regional rail", description: "Connect nearby countries by rail where it suits the route and current timetable." },
      { name: "Mountain or coastal scenery", description: "Add a landscape-focused stop based on the season and your preferred pace." },
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Paris", description: "Settle in and explore a nearby neighbourhood." },
      { day: "Day 2", title: "Paris", description: "Choose a museum, river walk or city landmark." },
      { day: "Day 3", title: "Travel to another region", description: "Continue by a suitable rail or air connection after checking schedules." },
      { day: "Day 4", title: "A second city or landscape", description: "Explore a historic centre or add time in a nearby mountain region." },
      { day: "Day 5", title: "Continue or depart", description: "Keep this route flexible; longer multi-country trips need more travel days." },
    ],
    bestTime: [
      { season: "Spring", detail: "Milder days and changing landscapes, with regional variation and possible rain." },
      { season: "Summer", detail: "Longer days and busy visitor periods; reserve popular transport and attractions in advance." },
      { season: "Autumn and winter", detail: "Cooler weather and shorter daylight; mountain and coastal conditions vary considerably." },
    ],
    travelInfo: [
      { topic: "Getting there", detail: "Major cities have international airports and rail links; choose gateways around your route." },
      { topic: "Getting around", detail: "Rail, local transit and regional flights are options; check current schedules and cross-border requirements." },
      { topic: "Stays and planning", detail: "Accommodation varies from city hotels to rural guesthouses. Entry requirements differ by nationality and country; confirm visas and local rules before travel." },
    ],
  },
};

export function getDestinationGuide(slug: string): DestinationGuide | undefined {
  const card = DESTINATION_CARDS.find((destination) => destination.slug === slug);
  const guide = guideContent[slug];
  if (!card || !guide) return undefined;

  const group = DESTINATION_GROUPS.find(({ destinations }) =>
    destinations.some((destination) => destination.slug === slug),
  );
  if (!group) return undefined;

  return {
    ...card,
    ...guide,
    category: group.id,
  };
}
