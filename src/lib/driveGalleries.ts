import { driveImage } from "./driveMedia";

/**
 * Complete, coherently ordered Google Drive photo galleries for every Jiwasa Travel tour.
 * - Includes 100% of unique, valid photographs from all Drive folders (184 unique photos total).
 * - Excludes only exact duplicate copies (`Copia de 519259422...` and `Copia de 519904497...` in Ruta del Café).
 * - Ordered with the strongest editorial cover photo first, followed by narrative progression.
 */

const toUrls = (ids: string[], width = 1400) => ids.map((id) => driveImage(id, width));

export const DRIVE_GALLERY_IDS = {
  // SENDA VERDE: all 34 unique photos (wildlife highlights, Jiwasa guides, Katari waterfall, butterflies)
  sendaVerde: [
    "1wujeHVS5dyn7CsdpWaKr4zlL_ZG9T4gJ", // #04 Jaguar walking in rainforest (Cover)
    "1n7alkNEYnb9-vBFZYO5noMq-32TOLTkx", // #01 Jaguar portrait
    "1nVwjuGvbJAcRE1TlILQ4LQj73uEo4E0V", // #09 Andean Spectacled Bear (Jucumari)
    "1_0aOrvjlw7Q_7my5Dxn5ATiWADWsU6WV", // #14 Blue-and-yellow Macaw
    "15yS95W0u3W0rPm4syyxBHPKLX5KVuVu0", // #19 Katari Waterfall with travelers
    "1SbdBdykU05GS1rhBabLHeUDqCYvf8MW4", // #11 Jiwasa guide with sanctuary group
    "1moz8YTaBzvFINF8KB28qCTXRnSatRA3_", // #18 Squirrel monkey
    "1PsWTBO01KJ_UhleIL885we0KQ84fnkcU", // #22 88 Butterfly (Diaethria) on hand
    "1GhhFKJ9cEU3WUph8hq_SptJ5wmjzQMZW", // #25 Katari Waterfall panoramic
    "1PmgOEAKXiPG2JhhJJmKA-GAwh4v5S1wY", // #30 Ocelot / margay resting on branch
    "1n2sPvnVpHNgYmgmGc8IKvt1-ybHIlXP5", // #31 Spectacled Bear in forest
    "1CZ1Vzg0-EaQrjSfsR2fBhL0bXx9sJhMW", // #32 Capuchin monkey on branch
    "1OWgQATSuSOMDhVhVCvadmyxwh8GxvbBs", // #33 Spectacled Bear portrait
    "114leX8a8JY3AkrWNut9_UaUw_xRELQ5g", // #06 Jaguar swimming
    "1m4yJ-B5x_1-l8fGTONwwJ68pcCRLRJBd", // #05 Amazon parrot close-up
    "1bpl92v4sKVvK75aFidQ30rQ42-OUTCnT", // #15 Green-and-yellow parrot
    "1y5Iwl7mr4uOm3W4XTrxnftwlfnBZPLQ2", // #26 Macaw perched
    "1E3YO0cNDfYM9F3Jv2UhB-B6Nig4lH24p", // #02 Jiwasa guide in sanctuary tunnel
    "1v8nKXMeBuqUhN0gZixSRvkvltQqPkveT", // #00 Spider monkeys above trail
    "1uZWfhyWyMp9NxjLJwwPQJdUY4Y5Y8Yqm", // #07 Howler monkey on branch
    "1uNsBUYSCoUR8oJeaEL0dMw03RV1rdeBo", // #08 Yacare caiman in pond
    "1dRc2_DVGpwem0XIV3KajrO4bj30h6h54", // #10 Spectacled bear enclosure
    "1hoXd7tPNCVrXvUJCYvDPTQeRgZgl0vfG", // #13 River turtles basking
    "1V2ABBNiHWuEOwWYbdIGbwqLPmdMf5KY1", // #20 Spider monkey feeding
    "1iDiXfBQkb9X7V1eO0ov7L4vtYKWckInT", // #21 Red-ring butterfly on hand
    "1dIoJJRWdhqDh24GmCefQ6u84znWdr4cN", // #23 Green malachite butterfly on finger
    "1sUb8nvtcdIUY-I-MrS8DsWaxguAPlRHG", // #24 Travelers beneath Katari waterfall
    "1AXo_xSEcJ39oU-d9xf29-_vVN1FAYe12", // #27 Hikers at Katari waterfall
    "1WSXtHZAgu-hVluVlsNUsGTTvw3nz0WDY", // #28 Forest walkway tunnel
    "1JFL2Ko3cvdM7xb-yZ5o7q3U5Vw5rOZDO", // #29 Traveler smiling with butterfly
    "1WdN7gkZDiXCZeyhBiVBAfaTVURk14B5I", // #03 Butterfly on orange flower
    "1sPCZJm4GNIU3Cxmt72TmckMBFbz_FYtN", // #17 Guide briefing in rainforest
    "19OiSKAMWYjlUQil-XIHyRgCKVsh-2M2X", // #16 PN-ANMI Cotapata trail sign
    "1jiaI7NHBWFKlrLDQ01blCxLNcdsYBVkN", // #12 Andean snow pass en route to Yungas
  ],

  // VUELO MÁGICO (TOUR DE MARIPOSAS): all 35 unique photos
  vueloMagico: [
    "1xxqdjdnr2M0Y5gkHn2wNLt6hghhTncJ9", // #23 Iridescent Blue Morpho (Cover)
    "1H5ifhBcfeQTNi2m7_os7t0HyWpU8JZ4g", // #00 Orange-black butterfly on leaf
    "1C__D-jEgTPQ2hbqfILlisQxkPpDKgG6K", // #14 Travelers with monarch on hand
    "1qBkwmax-c4v26oKMFvqGcZTm8AazjTQb", // #10 Owl butterfly (Caligo)
    "1U0CNS650tz2iy4MUZUtCtjzSHwTboDbx", // #05 Butterfly on bright orange flower
    "1FdT8qyyYCuwcDQfh0wy-pGlsIk4QgDBt", // #09 Pair of butterflies feeding
    "1dJGvf1NJBdt2Pv_OEtGOgmPp36eH8ETp", // #21 Flame butterfly on orange bloom
    "1_ahMXqxR5qpZ4UbKNnBtbseiEEGxEckI", // #24 Two butterflies perched on hands
    "1oCnv26fwllHz7Ayxxx8icHUpFUwQVckb", // #29 Dark velvet butterfly close-up
    "1C85km8a4ArL4x_G_YTyiQaqjXP362-yZ", // #32 Copper-green butterfly Jiwasa
    "1CsGtWSEyWpjRKZhoDk24Cl7xIP8UPNHT", // #01 Turquoise-wing butterfly
    "1J43iFBK5dBmUOVNCRaAvYp7kMlxEXb4M", // #02 Yellow butterfly beneath leaf
    "1aGPtEK9y2gK9-1fDwAiNtyp8xr4qRi7Z", // #03 Leaf-mimic butterfly on rock
    "14ZJuVhnwdWggvCzW4GpG4prQ5bDh9A7c", // #04 Owl butterfly on tree trunk
    "1lvuYSwXgHrCdq44y-ytkEkWfvQPdyXcA", // #06 Swallowtail butterfly
    "183FzZyyX-JBN3NxPBWpwfN_S4AXDvfqv", // #07 Golden chrysalis pupa
    "1hbvb-rUXydst16BqYi16I071slAEAULu", // #08 Traveler inspecting host plant
    "1l16osYpHxXY6a0O78KmP9a33llR6le-q", // #11 Child holding two butterflies
    "1NoBrumAK9qxVesRKHsR3NPOn_ddQj1x4", // #12 Garden nectar flowers
    "147kGvXIesIorGLhPHsekfzqRFirSL94c", // #13 Metallic blue hairstreak on finger
    "11JCC3iXdlY-MFmVVftB1s7HVC8pibinZ", // #15 Iridescent dark butterfly on finger
    "1LVYPH_GbQQXELOMsjoGJ2d8jePgKsstz", // #16 Clearwing orange butterfly
    "1VknLsVxobH-U4rydVdcBOTyomHlNybN6", // #17 Host plant seed pods
    "17444jzEgG4mhXJronRXg8JWu_UUR4dkx", // #18 Orange butterfly resting on hand
    "1jyjggFYysqkCenTio2_CNSnJ2rfxF9Xu", // #19 Black-white butterfly puddling
    "1IlndHsQ_E9uHRFKkuoI2c1lSkQxq5QBS", // #20 Camouflaged butterfly on stones
    "1xjmITPMPbOvqiP0c6oweabfrBZtT9lFT", // #22 Travelers photographing butterfly
    "1A7Amxpx4UnPKYY-AECrXoFN4CnsXSP2U", // #25 Crimson-patterned butterfly on palm
    "1-pjD0N2HzToaShqZ7Xxx9mK8xiyy9ktQ", // #26 Brown butterfly on fingertip
    "1097OeNu-ocCbg2BCfK8V_ZYcchTHojvW", // #27 Smiling traveler with blue butterfly
    "1YqydxBrKF3AjuhAB2gVYR6IJy4aJ7QS2", // #28 Joyful visitor with butterfly
    "1EXYNktANdAsKSkc93Vgjci24mLaIyfCC", // #30 Blue-black butterfly Jiwasa
    "1syeVbygnkxCEJ_ORXc0PEqMCZ3mVLo9_", // #31 Brown banded butterfly Jiwasa
    "1Kr_iLqVVDNCf7Cr72iEUe1h4HoA_hRxc", // #33 Skipper butterfly on hand
    "1oOOg_obYHfMJ-AX1xv9DtOhEfZ4GH5DN", // #34 Butterfly on open palm
  ],

  // GUARDAPARQUE POR UN DÍA (COTAPATA): all 15 unique photos
  guardaparque: [
    "1JGsS71sb7WRHnTtZHg3rghoT98yKVUbS", // #03 Rangers & visitors with Cotapata credentials (Cover)
    "1eCQbQHUi7MBiUbPP6sNOjsgMRjjIWHtR", // #05 Full ranger patrol line in highlands
    "1nfWMjqMPgI8dfb-mElxrKJrT-lCtdI66", // #00 Sillutinkara cloud forest patrol
    "13hV6iTXoKk5KXoGNT4a6x7fGlF_X0aMn", // #14 Wild hummingbird photographed in Cotapata
    "1FZ7CDBUiMHGWfWIr5qRXLX16DVtlOS_G", // #04 Cloud forest team group photo
    "1_TWFNiQmqjFRoGS9T0K5SDGdh_rbhEGB", // #09 Rangers & visitors walking moss forest
    "1JA3vTMvFcYxLYMMenJQLmW96EkwAVrf7", // #12 Field flora monitoring & logging
    "1rThrYzBpl2p-n7hKLIdozA26fSYgY2_7", // #08 Patrol pickup truck team
    "1oV-j4kS3tVNw9miEPszE2n2xCffltLmx", // #13 Field briefing at highland camp
    "1K_LwwoBl50YphekhcZrCeMmF7tZD_rAG", // #07 Group holding Cotapata emblem
    "1o_r3GAbRDjT6CG_2gnesNpCAhZBlyiRG", // #02 Mossy cloud forest walkway portrait
    "1zMRnXI5_xlho2ItOrRDAY-RneAIxuqtm", // #01 Ranger explaining misty mountain pass
    "1awKGKzVAlUnnBF7sWAiS-N5T-PB4FQLY", // #06 Hiking pre-Hispanic steep trail
    "10gbowbeYstGdE4DZ6qkTzMhRL_9Q3pNR", // #10 Morning orientation at La Cumbre
    "1CR_OlFazk3KYwyH4hbt3nzTs1ncr662r", // #11 Fire-prevention & gear check
  ],

  // RUTA DEL CAFÉ (FINCA SHANTI): all 30 unique photos (2 exact Copia duplicates excluded)
  rutaCafe: [
    "1_gLdJqMzntZctnLGfE1bmn3Pto8P7unI", // #13 Fresh ripe red coffee cherries in hands (Cover)
    "1D0A6qWRouHodPjYHX7AOiBu3GxJndS6G", // #12 Drying coffee cherries under Yungas sun
    "1o_lm_lq_lw3v-c_0q_lAHJKd769en0DT", // #18 Group at Finca Shanti drying beds
    "1cN-xDplsCPqi9Refmt5921hEEDOfva4T", // #16 Specialty coffee cupping session
    "1J1x2bfEZyV_D2oUdjqh5ua29BhSOyKuP", // #19 Hand-washing freshly pulped beans
    "1gh-2FhSIeTiedvUOc83iM2AdVwkIFAoT", // #23 Coffee specialist guide in plantation
    "1xaWUcxJislbrFFG_KTCGoQOtZ3u_YHLL", // #25 Sun-dried cherries close-up
    "1Ow3GrXSQCBnSc5WNsT4KRoowMqBO6uFO", // #30 Coffee tree branch with ripe fruit
    "1_ZkJcETevtShfOubwaUPGbnzQzOXo3ei", // #14 Community welcome group photo
    "1ub2p5hq4kddW7M6VG5622wpavJbKXtSz", // #15 Group inspecting coffee drying tent
    "1aw1aZiFNfLq32dDUab54lbEPmsldzVhd", // #17 Couple tasting coffee cherries
    "1jJoO-osBcDrNW2Ysjyaeqt0Q1wPw6333", // #20 Travelers smelling freshly ground coffee
    "14Gs8OsUnWQ807wLUAIiAfjLBJs0CSJvL", // #21 Pouring brewed specialty coffee
    "1YyswetAEeuh1fCWxgMQCNklr3eCvJmgy", // #22 Sprouting coffee seedlings nursery
    "1661Vw8yTFLodmP7ijfJhNaalOCA9J8vg", // #24 Solar drying terrace view
    "1OXsSZ53lwf4kqJd2eG6YRzDNU8_PndyN", // #26 Washed green parchment coffee beans
    "1mkLFKnB4eZ5R6x4rb34e2_ZHJanIHDNQ", // #27 Inside Finca Shanti drying shed
    "1-_SQ4pb2_Lc6E8L8wYyDVc_21ohrn_Cb", // #00 Roasted coffee beans in palm
    "1pSadJb_xJ2fr5qZxk2Iq1BACTtgszFrr", // #01 Sorting freshly roasted beans
    "1I9r-yBvrOJnHlI56T0Sfdohtf3GMicHP", // #02 Roasted bowls with farm view
    "1UtnJEhgyKW7R8oBuSuaqzL-Z8jQic7Wa", // #03 Solar drying tent tour
    "1Gza3WoQEEAP_VOuu3dJV78xydmEVzZeT", // #04 Artisanal clay roasting oven
    "1DRVp8RgKB8lJHk3RdstOjgXtiC9O3mNF", // #05 Drying beds & greenhouse
    "1dlnyogWoX76KzJKcf-1aYi0GJfF5WlS_", // #06 Traditional wood-fire roaster
    "1zUeL1n6mhi9Vjo623X2wxi8JZ94ja-I8", // #07 Roasting coffee over clay stove
    "18YL9IpJYXsU9UfbZGgh96FIe96jHL1aG", // #08 Three roast profiles display
    "1ssRHahWq2tTyGpRynVCpHeAtFeqAJoql", // #09 Shade-grown coffee canopy walk
    "1Vvi5AWii10Leh3pSL2kWhpSJbKDBwnm4", // #10 Explaining coffee processing
    "1lr48EgO7tab4IwbwiF0Zh-Qj5k0Wlvtl", // #11 Hands-on fruit pulping workshop
    "1pTRLp4XW-joiur3teeF-SDqOPQ9bCFnx", // #31 Specialty packaged Yungas coffee bags
  ],

  // CHARQUINI: all 12 unique photos
  charquini: [
    "1H0-fDlc3ycQk62MnjKjDmxOgvzrgvfhj", // #01 Emerald Lagoon & glacier wall (Cover)
    "1kRzgjJj8xS7PH0A7OfJO25VrKRJxs7Hg", // #03 Bolivian flag in front of glacier
    "169FJlIcc5UQmTbIdY_cLZkhfKYDiHJG4", // #08 Group jumping at Laguna Esmeralda
    "1b9aYyHyUiEzlQ341UaajiJBlADVXB-Kt", // #05 Silhouette with flag & snowy peak
    "1v_qw78XCvh_fuCnhHcAb0HWd5_Otj4iK", // #06 Group celebrating with flag
    "1cAcehGh3UeY45KaUdrZY9FP_mzFI3s3g", // #07 Summit cairn & Bolivian flag
    "1O_PwX0hkUpBZils8a562i5-ketXWL0cp", // #09 Overlooking turquoise glacier water
    "13eTx2-dwQtAnnCB0pMQI_K-LhjFpWKmq", // #04 Traveler on boulder by ice wall
    "1gUWnaLzCdnIpTITCgkIvgb2jgQrHZh6W", // #10 Alpine lake & snowy peaks
    "1ODimrMz9r9c6sFOvy4SvFDYTaDv0dIz_", // #11 Mountaineer facing glacial massif
    "1zRmH19oeTJkawm5TzFkMyTG7ghX32kyi", // #02 Turquoise lagoon & rock peak
    "1SlphE4ghXawPT-Dt6qfYVjbBhL677x2o", // #00 Arms raised on snowy boulder
  ],

  // CAMINO DE LA MUERTE: all 9 unique photos
  caminoMuerte: [
    "16zEJcjyXUw0H4f6CUuF-E6Vvjtlh90Yn", // #02 Sea of clouds viewpoint (Cover)
    "1_omtGr21f0eSJemnlFQYF7waVeOC1CJG", // #04 Misty waterfalls & Yungas cliffs
    "1fbF-GM4gzIlfOJEmXMOIOKe1Bq6Zl0rD", // #08 Iconic cross & Death Road bend
    "10n5U0PBXgrNek6Vg2kLLsJbvHwuX8gyM", // #05 Cliffside trail & waterfall
    "1GHCxBRPNgWMR8MJL2Ga54m79iYhdV1Eb", // #06 Towering canyon cascades
    "1wYxlEog2qXZOBGxJ4AenAVzCacKvyWnF", // #03 Viewpoint overlooking winding road
    "1orAxRmBF9L9f5FExDncqGyZ40muQ-GBM", // #01 Group beneath waterfall overhang
    "120HgFSOImllspjgxCcFay24vMfxHaGl9", // #07 Cloud forest wooden bridge
    "1vJXfWjkjn6SfYro9U9ooB22Q-JtawaCk", // #00 Group silhouette in Yungas mist
  ],

  // COPACABANA + ISLA DEL SOL: all 32 unique photos
  copacabana: [
    "15umsNWULTywO92g5F-AYtNIW9ynZLVRn", // #24 Aerial Copacabana bay (Cover)
    "1S7XqsgTceucgn1rMJOXTmMCydL46zRk9", // #02 Pilkokaina Inca Temple
    "1-r2UT_6sjGJxlbm_0yeDLAADLz3sDE5W", // #16 Lake boat cruising toward Cordillera Real
    "1ama2pt1dz74IPRAigF8X6F21EnJW8IUn", // #17 Boat approaching Sun Island
    "12VA2Ij8jAkXLJEukYioxkWsGpR4gGzpz", // #18 Breakfast overlooking Lake Titicaca
    "1L-z4BfKJCLiJqU0kT_0GmssThXsYJJLY", // #22 Basilica of Copacabana
    "186uYPvjMVjEZDw1iSllek8gbgj2ZPbVp", // #25 Sun Island ancient terraces
    "1vdn-j7J1oWdIvBiMDOfA0h1rzpmnDGQh", // #26 Inca ridge trail on Sun Island
    "1uSzYKWjh5hrAEHluFn-1z-DMqchjhIqX", // #20 Sacred Fountain of the Inca
    "1kldtXn4JamXA-TixaGqhn_0beSuEjZoM", // #31 Copacabana bay panorama
    "1mb2qisMSoJ_TOxU7aCsiHJ6_h7qU4c2Q", // #03 Deep blue waters & island vista
    "1FcaVu0T0Tno60MkIdYTXbLYUYXX7N-Ue", // #19 Travelers dining with lake panorama
    "13nRcaXAKx2G1FPM-knI0WYUCjaely9V0", // #23 Sanctuary of the Virgin of Copacabana
    "1DTjiurOQXtbV9Ixt7s9ACaXjyFkT0QdR", // #21 Inca stone stairway
    "1FVzVfioa2juyxr71abkBOoupoKASKv93", // #30 Yumani stone stairs
    "1deIKUbGaAsR7cS0GY1d1vogH_F-qwnsX", // #05 Private motorboat at dock
    "1XA0-hwYu69r-w-LsubIzhSOHQE265zdU", // #06 Coastal footpath on Sun Island
    "162Lkt0p_gRyAW8TXBwOJt7cfvgrheJ5j", // #07 Couple overlooking Titicaca
    "1UKUoERwvvZNBKmKkKu0dMtZ4fZXKHNau", // #08 Group hiking rocky island ridge
    "1PZ_gurKbzv9ezvtQ7iWn1BTZT9URMH8Q", // #09 Traveler framing Isla de la Luna
    "1sFBk64SwC9sXs8u9T58fXZudWHx7eEJ7", // #10 Panoramic blue lake overlook
    "1oRGxbU7-3O4eNdBRFshYXn5TQ4DaDI4S", // #11 Village lane down to Titicaca
    "1q0iibUhWdHQk7yFeeplLIOYQkAYGgz_a", // #12 Terraced hillside walk
    "10vyCHbPv5hZI893H6_miNd7hnmxyfoOp", // #13 Stone archway in Yumani
    "1oCMrWvwggDRAUrEqVTlj1I7BewvLxWGu", // #14 Group portrait at Titicaca pier
    "1uLtI3Lw3vcsh9rzwjGlneQVdvpDuh7ee", // #15 Copacabana lakeside promenade
    "1N9uYRIjhM_Rzo0yCV_GGaLZ3WPqDj4M0", // #00 Group at Strait of Tiquina
    "1VTRsZjVja_HSC315gNzOo4Uu7gI1oopy", // #01 Totora reed craft workshop
    "1JcZhWwJhzplI7gRr22FZDeagTf2Rrz1Q", // #04 Local cultural host & alpaca
    "1QVqMOdjbhmJmO3drAy-OeV0G4eeVDoIN", // #27 Group traditional lunch
    "1YzH5xYS7eB8fj-Bh9vv6lcq_IXat8Nfn", // #28 Fresh Lake Titicaca trout dish
    "1C-P_vmpX-1iI2sGDEUKxAyTg0_VDrO66", // #29 Lakeside gastronomy on floating deck
  ],

  // TIWANAKU: all 12 unique photos
  tiwanaku: [
    "1mFkcBH4SqUpw_TpkeOutsE34ljpHdVil", // #07 Kalasasaya Temple (Cover)
    "1o0VAu_9F0v-5IngzlSjCcaGtz4Bcne05", // #08 Gate of the Sun
    "1yXen0H4zx511CVa5WfsNGQToxceUcRMg", // #09 Bennett Monolith in Lithic Museum
    "105h2Bmmw6ofRIePLhTKKIBOg19qi13Ru", // #00 Puma Punku H-blocks carved stone
    "13l98UrBKC7TtWT1ulMVzOBi7jA5TPt0Z", // #11 Puma Punku megalithic platform
    "1AAFPMWiFZ2WWcYPeKwtOF2Jh9BnHfVp5", // #01 Ponce Monolith
    "181v0oWRJJsfrl0etRUZ-oyOE6XC9Fh44", // #10 Tiwanaku Ceramic Museum
    "1dlneieJRiuMM6zaHCzy7LVrklHJmkYTM", // #03 Gate of the Moon with traveler
    "1TzV7HGFIKlWdw3YJHJyUo_PxrweuoiUn", // #05 Group at Tiwanaku stone entrance
    "14F6QT84Pzmisjoi677JFZ5-SqfSri7_V", // #06 Kalasasaya stairway & Ponce monolith
    "1LpXQhFGY8B5eQBB9tkj2p_EDWSAQCI_h", // #02 Travelers at Puma Punku blocks
    "1sUUz-NrOPZKwuKuFWrvX--ZVKsDFqh0r", // #04 Traveler at Gate of the Sun
  ],

  // VALLE DE LAS ÁNIMAS: all 5 unique photos
  valleAnimas: [
    "1bcXSHS3OgldAgtlT7KrXHO3Hpm3jrh6a", // #00 Panoramic spires (Cover)
    "1CmpfAUbg_l0FIb5zP2RJaabUqbZyaN37", // #02 Guide walking trail through spires
    "1FMRlJwbUPPEhWt8_7VgD21Kru0L9vJur", // #03 Canyon path framed by spires
    "1GHfFOt9JC4-U24ZM7pqiGcDIg5BQ7aun", // #04 Couple overlooking La Paz & formations
    "1U6CbqTnm8t0nnLyZ2u03vrWPJzbatZKw", // #01 Towering eroded clay peaks
  ],

  // HUAYNA POTOSÍ: 4 high-altitude glaciated alpine peak photos (Drive folder has 0 photos)
  huaynaPotosi: [
    "1gUWnaLzCdnIpTITCgkIvgb2jgQrHZh6W", // Alpine lake & snowy Cordillera Real peaks
    "1ODimrMz9r9c6sFOvy4SvFDYTaDv0dIz_", // Mountaineer facing glacial snow wall
    "1zRmH19oeTJkawm5TzFkMyTG7ghX32kyi", // Glacier crest & high mountain rock
    "1SlphE4ghXawPT-Dt6qfYVjbBhL677x2o", // Summit rock celebration
  ],
} as const;

export const DRIVE_GALLERIES = {
  sendaVerde: toUrls([...DRIVE_GALLERY_IDS.sendaVerde]),
  vueloMagico: toUrls([...DRIVE_GALLERY_IDS.vueloMagico]),
  guardaparque: toUrls([...DRIVE_GALLERY_IDS.guardaparque]),
  rutaCafe: toUrls([...DRIVE_GALLERY_IDS.rutaCafe]),
  charquini: toUrls([...DRIVE_GALLERY_IDS.charquini]),
  caminoMuerte: toUrls([...DRIVE_GALLERY_IDS.caminoMuerte]),
  copacabana: toUrls([...DRIVE_GALLERY_IDS.copacabana]),
  tiwanaku: toUrls([...DRIVE_GALLERY_IDS.tiwanaku]),
  valleAnimas: toUrls([...DRIVE_GALLERY_IDS.valleAnimas]),
  huaynaPotosi: toUrls([...DRIVE_GALLERY_IDS.huaynaPotosi]),
};

/**
 * Curated multi-photo sets for each Biodiversity tab so travelers can explore multiple
 * real photographed Bolivian species per family.
 */
export const BIODIVERSITY_GALLERY_IDS: Record<string, string[]> = {
  mariposas: [
    "1xxqdjdnr2M0Y5gkHn2wNLt6hghhTncJ9", // Blue Morpho
    "1qBkwmax-c4v26oKMFvqGcZTm8AazjTQb", // Owl Butterfly
    "1PsWTBO01KJ_UhleIL885we0KQ84fnkcU", // 88 Butterfly
    "1H5ifhBcfeQTNi2m7_os7t0HyWpU8JZ4g", // Orange-black Yungas butterfly
    "183FzZyyX-JBN3NxPBWpwfN_S4AXDvfqv", // Golden chrysalis
    "1dJGvf1NJBdt2Pv_OEtGOgmPp36eH8ETp", // Flame butterfly on flower
  ],
  abejas: [
    "1U0CNS650tz2iy4MUZUtCtjzSHwTboDbx", // Yungas nectar flower & pollinator
    "1NoBrumAK9qxVesRKHsR3NPOn_ddQj1x4", // Native cloud forest blooms
    "1Ow3GrXSQCBnSc5WNsT4KRoowMqBO6uFO", // Shade-grown coffee blossoms & cherries
    "1VknLsVxobH-U4rydVdcBOTyomHlNybN6", // Native forest host flora
  ],
  aves: [
    "13hV6iTXoKk5KXoGNT4a6x7fGlF_X0aMn", // Cotapata wild hummingbird
    "1_0aOrvjlw7Q_7my5Dxn5ATiWADWsU6WV", // Blue-and-yellow Macaw
    "1m4yJ-B5x_1-l8fGTONwwJ68pcCRLRJBd", // Amazon Parrot
    "1y5Iwl7mr4uOm3W4XTrxnftwlfnBZPLQ2", // Macaw perched in forest
    "1bpl92v4sKVvK75aFidQ30rQ42-OUTCnT", // Cloud forest parrot
  ],
  mamiferos: [
    "1n7alkNEYnb9-vBFZYO5noMq-32TOLTkx", // Rescued Jaguar portrait
    "1nVwjuGvbJAcRE1TlILQ4LQj73uEo4E0V", // Andean Spectacled Bear (Jucumari)
    "1PmgOEAKXiPG2JhhJJmKA-GAwh4v5S1wY", // Ocelot / Margay on branch
    "1moz8YTaBzvFINF8KB28qCTXRnSatRA3_", // Squirrel Monkey
    "1OWgQATSuSOMDhVhVCvadmyxwh8GxvbBs", // Spectacled Bear close-up
    "1CZ1Vzg0-EaQrjSfsR2fBhL0bXx9sJhMW", // Capuchin Monkey
    "114leX8a8JY3AkrWNut9_UaUw_xRELQ5g", // Jaguar swimming
  ],
};
