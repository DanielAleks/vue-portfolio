// Original blue-ink illustrations, combined with five distinct identity treatments.
const drawings = [
  {
    name: "Open horizon",
    ink: "M12 52 50 21 88 52 82 59 50 33 18 59Z M23 58H32V76H68V58H77V84H23Z",
    blue: "M39 54H61V76H39Z M44 59H56V71H44Z",
    details: "M8 87H92M36 87H64",
  },
  {
    name: "Cornerstone",
    ink: "M11 45 50 14 89 45 82 54 50 29 18 54Z M19 58H32V83H19Z M68 58H81V83H68Z",
    blue: "M38 43H62V83H38Z M44 49H56V76H44Z",
    details: "M10 88H90M38 88H62",
  },
  {
    name: "Front porch",
    ink: "M13 44 50 17 87 44 82 51 50 30 18 51Z M24 50H30V76H24Z M70 50H76V76H70Z M18 76H82V83H18Z",
    blue: "M35 44H65V76H35Z M42 50H58V76H42Z",
    details: "M10 86H90M31 38H69",
  },
  {
    name: "Lighthouse welcome",
    ink: "M41 19H59L63 28 68 78H32L37 28Z M29 78H71V85H29Z M34 25H66V30H34Z",
    blue: "M43 32H57V45H43Z M44 59H56V78H44Z M45 12H55V19H45Z",
    details: "M12 88H88M24 37 15 33M76 37 85 33",
  },
  {
    name: "Homeward ribbon",
    ink: "M7 56 50 18 93 56 85 62 50 32 15 62Z M23 62H31V81H69V62H77V88H23Z",
    blue: "M39 79Q37 63 50 61Q63 63 61 79Z",
    details: "M13 91H87M43 70Q50 65 57 70",
  },
  {
    name: "The courtyard",
    ink: "M15 42 38 24 48 32 62 20 85 40V82H73V46L62 37 50 47 38 38 27 47V82H15Z",
    blue: "M34 61H66V82H34Z M40 67H60V82H40Z",
    details: "M9 87H91M32 87H68",
  },
  {
    name: "Shelter in motion",
    ink: "M8 48 50 14 92 48 85 56 50 28 15 56Z M21 57H31V73H79V82H21Z",
    blue: "M33 59H67V68H33Z M42 48H58V57H42Z",
    details: "M10 88H90M33 87H64M33 73H66",
  },
  {
    name: "Twin roofs",
    ink: "M7 52 36 27 52 40 65 25 93 50 86 57 65 40 52 54 36 42 14 59Z M19 59H27V83H19Z M73 58H81V83H73Z",
    blue: "M35 60H65V83H35Z M42 67H58V83H42Z",
    details: "M10 88H90M30 88H70",
  },
  {
    name: "City to doorstep",
    ink: "M12 28H31V47L50 31 69 47V20H88V83H12Z",
    blue: "M32 55 50 40 68 55V83H32Z M43 62H57V83H43Z M18 36H24V43H18Z M76 29H82V36H76Z",
    details: "M7 88H93M18 53H24M76 45H82",
  },
  {
    name: "The welcoming arch",
    ink: "M17 84V48Q17 16 50 16T83 48V84H72V48Q72 27 50 27T28 48V84Z",
    blue: "M35 84V51Q35 36 50 36T65 51V84H56V55H44V84Z",
    details: "M9 89H91M45 45Q50 41 55 45",
  },
  {
    name: "Moving landscape",
    ink: "M8 45H53V69H8Z M53 51H72L84 61V69H53Z",
    blue: "M59 55H70L77 61H59Z M18 69A7 7 0 1 0 32 69A7 7 0 1 0 18 69 M60 69A7 7 0 1 0 74 69A7 7 0 1 0 60 69",
    details: "M13 78H86M18 84H76M17 39H45M24 34H41",
  },
  {
    name: "The shared journey",
    ink: "M11 76Q22 51 48 49Q70 47 82 27L91 36Q77 59 51 62Q31 64 24 84Z",
    blue: "M33 39 48 26 63 39V48H33Z M43 40H53V48H43Z",
    details: "M15 85Q25 70 41 67M57 55Q71 52 79 42",
  },
  {
    name: "Packed with possibility",
    ink: "M13 45 35 33 57 45V72L35 84 13 72Z M57 42 73 33 89 42V65L73 74 57 65Z",
    blue: "M13 45 35 56 57 45 35 33Z M57 42 73 50 89 42 73 33Z M24 26 41 17 58 26 41 35Z",
    details: "M35 56V84M73 50V74M28 40 48 51M63 39 79 47",
  },
  {
    name: "Bridge to home",
    ink: "M9 76Q16 49 34 49Q48 49 50 76H43Q41 58 34 58Q23 58 19 76Z M50 76Q52 49 66 49Q84 49 91 76H81Q77 58 66 58Q59 58 57 76Z",
    blue: "M36 43 50 30 64 43V53H36Z M46 46H54V53H46Z",
    details: "M8 81H92M16 87H84",
  },
  {
    name: "Path and pin",
    ink: "M50 10C29 10 20 25 20 42Q20 61 50 88Q80 61 80 42C80 25 71 10 50 10Z",
    blue: "M50 23A18 18 0 1 0 50 59A18 18 0 1 0 50 23",
    details: "M35 46 50 33 65 46M40 43V52H60V43M47 52V46H53V52M50 68V78",
  },
  {
    name: "Fresh canopy",
    ink: "M13 67Q18 42 38 37Q37 19 51 12Q65 20 62 37Q82 42 87 67H77Q72 49 50 49T23 67Z",
    blue: "M28 71 50 52 72 71V84H28Z M43 70H57V84H43Z",
    details: "M13 87H87M50 18V38M35 43 28 35M65 43 72 35",
  },
  {
    name: "New chapter",
    ink: "M10 24Q30 19 50 30Q70 19 90 24V76Q70 69 50 81Q30 69 10 76Z",
    blue: "M17 33Q31 29 46 36V68Q31 62 17 66Z M54 36Q69 29 83 33V66Q69 62 54 68Z",
    details: "M50 30V81M22 40Q31 38 40 42M60 42Q69 38 78 40M22 49Q31 47 40 51",
  },
  {
    name: "Steady hands",
    ink: "M9 62Q19 50 30 56L42 65H58L70 56Q81 50 91 62L72 78H28Z M32 48 50 31 68 48V61H32Z",
    blue: "M40 47H60V61H40Z M44 51H56V61H44Z",
    details: "M14 64 29 73M86 64 71 73M27 83H73",
  },
  {
    name: "Nested beginning",
    ink: "M8 47 50 13 92 47 85 54 50 26 15 54Z M20 58 50 34 80 58 73 64 50 46 27 64Z",
    blue: "M32 68 50 53 68 68V84H32Z M44 72H56V84H44Z",
    details: "M12 89H88",
  },
  {
    name: "North star home",
    ink: "M50 9 57 32 80 39 57 46 50 69 43 46 20 39 43 32Z",
    blue: "M21 71 50 49 79 71V86H21Z M41 69H59V86H41Z",
    details: "M12 89H88M50 15V24M27 40H36M64 40H73",
  },
];

const treatments = [
  {
    name: "Horizon",
    background: "M10 86Q30 72 50 82T90 80V94H10Z",
    detail: "M13 19H32M68 19H87",
    style: "horizon",
  },
  {
    name: "Seal",
    background: "M50 3A47 47 0 1 0 50 97A47 47 0 1 0 50 3 M50 8A42 42 0 1 1 50 92A42 42 0 1 1 50 8",
    detail: "M14 50H20M80 50H86",
    style: "seal",
  },
  {
    name: "Daybreak",
    background: "M50 4A21 21 0 0 1 71 25H29A21 21 0 0 1 50 4Z",
    detail: "M18 19 23 23M82 19 77 23M50 3V0",
    style: "daybreak",
  },
  {
    name: "Framework",
    background: "M7 7H34V11H11V34H7Z M66 7H93V34H89V11H66Z M7 66H11V89H34V93H7Z M89 66H93V93H66V89H89Z",
    detail: "M37 9H63M37 91H63",
    style: "framework",
  },
  {
    name: "Forward",
    background: "M7 79Q25 70 39 78T66 78Q82 67 93 71V83Q80 79 69 86T38 86Q24 78 7 90Z",
    detail: "M9 25H25M75 25H91M84 20 91 25 84 30",
    style: "forward",
  },
];

export const logoArtwork = drawings.flatMap((drawing, index) =>
  treatments.map((treatment, variation) => ({
    ...drawing,
    treatment,
    number: index * treatments.length + variation + 1,
    name: `${drawing.name} · ${treatment.name}`,
  }))
);
