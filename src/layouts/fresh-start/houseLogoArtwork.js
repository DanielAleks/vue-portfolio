const houses = [
  {
    name: "Classic gable",
    roof: "M12 48 50 17 88 48 M20 44V82H80V44",
    detail: "M42 82V58H58V82 M28 56H37V66H28Z M63 56H72V66H63Z",
  },
  {
    name: "The welcoming porch",
    roof: "M10 45 50 16 90 45 M19 43V80H81V43 M13 80H87",
    detail: "M35 80V52H65V80 M29 57V76 M71 57V76 M42 80V59H58V80 M19 51H81",
  },
  {
    name: "New chapter cottage",
    roof: "M10 50 46 20 68 39V26H78V47L89 56 M19 45V82H80V48",
    detail: "M30 56H42V68H30Z M58 82V56H70V82 M31 61H41 M36 56V68",
  },
  {
    name: "Sunrise roofline",
    roof: "M9 55 50 24 91 55 M19 50V81H81V50",
    detail: "M41 81V58H59V81 M28 58H36V67H28Z M64 58H72V67H64Z M38 18A12 12 0 0 1 62 18 M50 5V2",
  },
  {
    name: "Twin gables",
    roof: "M7 52 34 29 49 42 65 25 93 51 M16 48V82H84V48 M49 42V82",
    detail: "M26 58H39V70H26Z M60 82V57H73V82 M31 58V70 M26 64H39",
  },
  {
    name: "Rounded doorway",
    roof: "M12 49 50 19 88 49 M21 45V82H79V45",
    detail: "M36 82V61Q36 48 50 48T64 61V82 M45 82V64Q45 59 50 59T55 64V82 M29 58H33 M67 58H71",
  },
  {
    name: "Hillside home",
    roof: "M17 51 49 25 81 51 M24 46V73 M74 46V73 M10 82Q30 69 50 78T90 76",
    detail: "M39 74V57H57V78 M31 56H36V65H31Z M63 56H69V65H63Z M16 88Q37 78 55 85T85 83",
  },
  {
    name: "Key to home",
    roof: "M11 47 50 17 89 47 M21 43V82H79V43",
    detail: "M35 59A8 8 0 1 0 51 59A8 8 0 1 0 35 59 M51 59H70 M62 59V65 M67 59V63 M31 74H70",
  },
  {
    name: "Modern retreat",
    roof: "M10 47 50 19 90 47 M20 42V82H80V42 M13 82H87",
    detail: "M29 52H46V73H29Z M54 52H71V82H54Z M37 52V73 M29 62H46 M61 52V82",
  },
  {
    name: "Home and heart",
    roof: "M11 48 50 18 89 48 M20 44V82H80V44",
    detail: "M50 72C20 57 34 42 50 55C66 42 80 57 50 72Z M28 77H72",
  },
];

const treatments = [
  { name: "Gentle tide", wave: "M-20 0H50C44 18 56 33 51 50S45 83 50 100H-20Z", background: "light", color: "dark" },
  { name: "Soft current", wave: "M-20 0H47C56 16 57 33 50 50S43 82 50 100H-20Z", background: "white", color: "blue" },
  { name: "Quiet swell", wave: "M-20 0H53C47 20 44 31 50 50S57 83 50 100H-20Z", background: "light", color: "blue" },
  { name: "Blue horizon", wave: "M-20 0H50C57 15 56 34 50 50S43 82 50 100H-20Z", background: "white", color: "dark" },
  { name: "Drifting shore", wave: "M-20 0H49C45 16 48 34 53 50S56 83 50 100H-20Z", background: "light", color: "dark" },
];

export const houseLogoArtwork = houses.flatMap((house, index) =>
  treatments.map((treatment, variation) => ({
    ...house,
    treatment,
    number: 101 + index * treatments.length + variation,
    name: `${house.name} · ${treatment.name}`,
  }))
);
