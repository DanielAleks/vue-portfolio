import drivewayWashing from "assets/images/fresh-start/driveway-washing.jpg";
import brokenDoor from "assets/images/fresh-start/broken-wood-door.jpg";
import gutterMaintenance from "assets/images/fresh-start/gutter-maintenance.jpg";
import pressureDetail from "assets/images/fresh-start/pressure-washing-detail.jpg";
import { paintingImage, windowCleaningImage } from "./serviceImages.js";

const flickr = (src, author, owner, id, license = "CC BY 2.0") => ({
  src,
  author,
  source: `https://www.flickr.com/photos/${owner}/${id}`,
  license,
  licenseUrl: license === "CC BY-SA 2.0"
    ? "https://creativecommons.org/licenses/by-sa/2.0/"
    : "https://creativecommons.org/licenses/by/2.0/",
});

export const homeServices = {
  "window-cleaning": {
    title: "Window cleaning",
    accent: "for a brighter home.",
    intro: "Clean windows can make a room feel brighter and more welcoming. Tell us about your windows and the kind of help your home needs.",
    overview: "Every home is different. We can talk through accessible interior and exterior windows, glass doors, and the details around them before agreeing on the work.",
    options: [
      { title: "Interior glass", text: "Discuss cleaning the inside of windows and glass doors, including the rooms you would like covered." },
      { title: "Exterior windows", text: "Talk through exterior glass, access, and any windows that need particular attention." },
      { title: "Frames and tracks", text: "Ask whether wiping frames, sills, or tracks can be included in your visit." },
    ],
    preparation: "Let us know how many windows you have, which floors they are on, and whether screens or hard-to-reach areas need attention. Clear space around windows where practical.",
    heroImage: { src: windowCleaningImage, author: "Dillon Wanner", source: "https://unsplash.com/photos/a-man-on-a-ladder-working-on-a-building-Geei_CUnPns", license: "Unsplash License", licenseUrl: "https://unsplash.com/license", alt: "A window cleaner working on a window in Denver" },
    imageDescriptions: [
      { title: "Cleaning a window", text: "A window cleaner washes glass at a home." },
      { title: "A brighter view", text: "Clean, welcoming windows can bring more light into a room." },
      { title: "Room to enjoy the light", text: "A sunny room with windows that connect the space to the outdoors." },
      { title: "Skylight attention", text: "An example of cleaning glass in a hard-to-reach location." },
      { title: "Windows and glass doors", text: "Large panes can be part of a home’s window-cleaning plan." },
      { title: "Exterior glass", text: "A home with expansive windows and a range of exterior access needs." },
    ],
    gallery: [
      flickr("https://live.staticflickr.com/65535/54590638431_81c9734124_b.jpg", "nenad53", "202780880@N02", "54590638431"),
      flickr("https://live.staticflickr.com/2038/5722262592_676d7c5c66_b.jpg", "storebukkebruse", "8536261@N07", "5722262592"),
      flickr("https://live.staticflickr.com/5221/5603360538_51f80d4eea_b.jpg", "storebukkebruse", "8536261@N07", "5603360538"),
      flickr("https://live.staticflickr.com/197/474493850_ca96b5b295_b.jpg", "erix!", "68387408@N00", "474493850"),
      flickr("https://live.staticflickr.com/2151/2107624809_18f59fe877_b.jpg", "aforero", "88824995@N00", "2107624809"),
      flickr("https://live.staticflickr.com/185/460841666_9dbb197272_b.jpg", "pnwra", "17573364@N00", "460841666"),
    ],
  },
  "pressure-washing": {
    title: "Pressure washing",
    accent: "for outdoor spaces.",
    intro: "Give outdoor surfaces some attention, from the path to your door to the space where you spend time outside.",
    overview: "Different surfaces need different care. We can discuss the material, its condition, and a suitable cleaning approach before any work begins.",
    options: [
      { title: "Driveways and paths", text: "Ask about refreshing concrete, walkways, and other accessible hard surfaces." },
      { title: "Patios and decks", text: "Discuss outdoor gathering spaces and the appropriate approach for their materials." },
      { title: "Exterior surfaces", text: "Share which areas around your home need attention so the scope can be assessed." },
    ],
    preparation: "Share photos of the areas, note any loose or damaged surfaces, and move outdoor furniture or fragile items out of the way if possible. Water access and suitability are confirmed in advance.",
    heroImage: { ...flickr("https://live.staticflickr.com/8149/29682794650_60fe81c119_b.jpg", "ppressurewash", "143920257@N08", "29682794650", "CC BY-SA 2.0"), src: pressureDetail, alt: "A pressure washer cleaning a strip of concrete" },
    imageDescriptions: [
      { title: "Driveway refresh", text: "An example of pressure washing an accessible residential driveway." },
      { title: "Concrete care", text: "A surface cleaner is used on a concrete driveway." },
      { title: "Working on hard surfaces", text: "Cleaning equipment moves across an outdoor concrete surface." },
      { title: "Deck cleaning", text: "A wooden deck receives attention with a washing wand." },
      { title: "Exterior surfaces", text: "An example of exterior cleaning around a building." },
      { title: "Outdoor gathering spaces", text: "A deck during cleaning, with its boards and railing in view." },
    ],
    gallery: [
      { src: drivewayWashing, author: "Decorative Concrete Kingdom", source: "https://www.flickr.com/photos/38041294@N05/6215666345", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
      flickr("https://live.staticflickr.com/3852/15041309731_844516221e_b.jpg", "Decorative Concrete Kingdom", "38041294@N05", "15041309731"),
      flickr("https://live.staticflickr.com/6215/6307622149_82a58a5dd4_b.jpg", "Decorative Concrete Kingdom", "38041294@N05", "6307622149"),
      flickr("https://live.staticflickr.com/1321/4730527302_8c3bc41043_b.jpg", "OlgerFallasPainting", "49364825@N02", "4730527302", "CC BY-SA 2.0"),
      flickr("https://live.staticflickr.com/1363/4729879005_caff6401d4.jpg", "OlgerFallasPainting", "49364825@N02", "4729879005", "CC BY-SA 2.0"),
      flickr("https://live.staticflickr.com/1201/4730523736_e023513b57_b.jpg", "OlgerFallasPainting", "49364825@N02", "4730523736", "CC BY-SA 2.0"),
    ],
  },
  painting: {
    title: "Interior & exterior painting",
    accent: "with a fresh perspective.",
    intro: "A fresh coat of paint can help a space feel more like home. Start with one room, a few touch-ups, or an exterior project.",
    overview: "We can discuss the surfaces involved, their condition, and the preparation needed for your project. Colors, materials, and the scope are agreed on before work starts.",
    options: [
      { title: "Interior spaces", text: "Talk about walls, rooms, and smaller updates that fit the way you use your home." },
      { title: "Exterior painting", text: "Ask about painting exterior surfaces and the preparation their condition may require." },
      { title: "Touch-ups and prep", text: "Discuss minor drywall touch-ups and surface preparation alongside your painting plans." },
    ],
    preparation: "Tell us which surfaces you have in mind, their approximate size, and whether there is peeling paint or visible damage. Share any color ideas and timing preferences.",
    heroImage: { src: paintingImage, alt: "A paint roller applying blue paint to a wall" },
    featureImage: flickr("https://live.staticflickr.com/7265/7464394134_b459eae809_b.jpg", "Louisville House Painters", "75859185@N03", "7464394134", "CC BY-SA 2.0"),
    comparisons: [
      { ...flickr("https://live.staticflickr.com/3093/3130967015_332649dbb9_b.jpg", "Kara Babcock", "60206297@N00", "3130967015"), title: "A fresh bedroom color", text: "A bedroom before and after a blue paint update." },
      { ...flickr("https://live.staticflickr.com/3093/3130967323_63a2027ea3_b.jpg", "Kara Babcock", "60206297@N00", "3130967323"), title: "A new look for a workspace", text: "Another view of the same room before and after painting." },
    ],
  },
  "carpentry-trim": {
    title: "Carpentry & trim",
    accent: "for the details that matter.",
    intro: "From worn trim to small repairs, thoughtful carpentry can help a room feel cared for and complete.",
    overview: "Tell us what needs attention and what you hope to keep or change. We can discuss the condition of the wood, the finish, and whether the project is a fit.",
    options: [
      { title: "Trim and molding", text: "Ask about repairing or refreshing baseboards, casing, and other trim around your home." },
      { title: "Doors and frames", text: "Discuss damaged wood around doors and the repair options suited to its condition." },
      { title: "Finishing details", text: "Talk through smaller carpentry projects and how the finished work should fit your space." },
    ],
    preparation: "Photos and measurements are helpful. Let us know where the damage is, whether moisture is involved, and if you would like the new work to match existing trim.",
    imageDescriptions: [
      { title: "Door repair", text: "Damaged wooden boards are an example of a repair to discuss." },
      { title: "Crown molding detail", text: "Trim adds a finished edge where walls meet the ceiling." },
      { title: "A finished ceiling edge", text: "Crown molding brings definition to a room." },
      { title: "Staircase trim", text: "Decorative molding follows the line of a staircase." },
      { title: "Door casing", text: "Trim around a doorway helps complete the surrounding space." },
      { title: "Wall molding", text: "Decorative trim adds detail along an interior wall." },
    ],
    gallery: [
      { src: brokenDoor, author: "Estormiz", source: "https://commons.wikimedia.org/wiki/File:Outbuilding_Karihaara_225_Kemi_20200715.jpg", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
      flickr("https://live.staticflickr.com/4144/5095250932_2385db5628_b.jpg", "The Finishing Company Richmond Va", "23141008@N06", "5095250932"),
      flickr("https://live.staticflickr.com/4089/5088103806_b22f6d6389_b.jpg", "The Finishing Company Richmond Va", "23141008@N06", "5088103806"),
      flickr("https://live.staticflickr.com/4129/5080021848_e31d604595_b.jpg", "The Finishing Company Richmond Va", "23141008@N06", "5080021848"),
      flickr("https://live.staticflickr.com/4013/5079517529_edf8134fb9_b.jpg", "The Finishing Company Richmond Va", "23141008@N06", "5079517529"),
      flickr("https://live.staticflickr.com/4132/5079427739_ea0f76b901_b.jpg", "The Finishing Company Richmond Va", "23141008@N06", "5079427739"),
    ],
  },
  "roof-gutter-maintenance": {
    title: "Roof & gutter maintenance",
    accent: "for the seasons ahead.",
    intro: "Routine attention to your roof and gutters can help you keep track of the areas that are easy to overlook.",
    overview: "Share your concerns about leaves, drainage, or visible wear. We can discuss the work, access, and whether a specialist is needed for your situation.",
    options: [
      { title: "Gutter upkeep", text: "Ask about clearing accumulated leaves and debris from accessible gutters." },
      { title: "Downspouts", text: "Discuss visible drainage concerns and areas where water does not seem to flow freely." },
      { title: "Roof concerns", text: "Tell us about visible wear or debris so the appropriate next step can be considered." },
    ],
    preparation: "Share the height and layout of your home, any known access difficulties, and photos of areas of concern. Work is subject to safe access, weather, and project suitability.",
    heroImage: { src: gutterMaintenance, author: "U.S. Fish and Wildlife Service", source: "https://commons.wikimedia.org/wiki/File:Cyrus_Brame_cleaning_gutters_(6086748364).jpg", license: "Public domain", licenseUrl: "https://commons.wikimedia.org/wiki/File:Cyrus_Brame_cleaning_gutters_(6086748364).jpg", alt: "Clearing a roof gutter" },
    imageDescriptions: [
      { title: "Gutter care", text: "A person tends to a gutter along a roofline." },
      { title: "Roofline maintenance", text: "A worker attends to a gutter from the roof." },
      { title: "Seasonal upkeep", text: "Clearing accumulated debris as part of routine maintenance." },
    ],
    gallery: [
      flickr("https://live.staticflickr.com/7270/7668832220_0986c9d6fe_b.jpg", "dee & tula monstah", "26168191@N00", "7668832220"),
      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Vihmaveerennide_puhastamine_Mustam%C3%A4el_Tallinnas_2025.jpg/960px-Vihmaveerennide_puhastamine_Mustam%C3%A4el_Tallinnas_2025.jpg", author: "Jurinero372", source: "https://commons.wikimedia.org/wiki/File:Vihmaveerennide_puhastamine_Mustam%C3%A4el_Tallinnas_2025.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
      flickr("https://live.staticflickr.com/5676/20687499300_281f75bfa5_b.jpg", "Tim Evanson", "23165290@N00", "20687499300", "CC BY-SA 2.0"),
    ],
  },
};
