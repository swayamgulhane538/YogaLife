/**
 * YogaLife App - Comprehensive Pose Training Details (All 25 Asanas)
 * Provides authentic bilingual English & Hindi:
 * - Benefits
 * - Correct Body Posture (Alignment)
 * - Common Mistakes
 * - Safety Precautions
 * - Beginner & Advanced Variations
 * - Breathing Instructions & Duration
 */

export interface PoseTrainingDetails {
  benefits: { en: string[]; hi: string[] };
  alignment: { en: string[]; hi: string[] };
  commonMistakes: { en: string[]; hi: string[] };
  precautions: { en: string[]; hi: string[] };
  beginnerVariation: { en: string; hi: string };
  advancedVariation: { en: string; hi: string };
  breathingGuide: { en: string; hi: string };
}

export const POSE_TRAINING_DETAILS: Record<string, PoseTrainingDetails> = {
  tadasana: {
    benefits: {
      en: [
        'Improves upright posture and natural spinal alignment',
        'Strengthens thighs, knees, ankles, and core stabilizers',
        'Reduces flat feet and builds balanced body awareness',
        'Establishes steady breathing and mental calm',
      ],
      hi: [
        'रीढ़ की हड्डी और शारीरिक मुद्रा में सुधार करता है',
        'जांघों, घुटनों, टखनों और कोर को मजबूती देता है',
        'शारीरिक संतुलन और जागरूकता बढ़ाता है',
        'संतुलित श्वास और मानसिक शांति प्रदान करता है',
      ],
    },
    alignment: {
      en: [
        'Distribute weight evenly across heels, big toe mounds, and pinky toe mounds',
        'Engage thighs gently, lift kneecaps, and keep pelvis neutral',
        'Draw shoulder blades down and widen across the collarbones',
        'Crown of the head reaches straight up with chin parallel to the mat',
      ],
      hi: [
        'दोनों पैरों के पंजों और एड़ियों पर समान वजन रखें',
        'जांघों को सक्रिय करें और श्रोणि को तटस्थ रखें',
        'कंधों को पीछे और नीचे की ओर शिथिल रखें',
        'सिर सीधा ऊपर की ओर और ठोड़ी फर्श के समानांतर रखें',
      ],
    },
    commonMistakes: {
      en: [
        'Locking knees backward or dumping weight onto the heels',
        'Flaring the lower ribs forward and arching the lower back',
        'Hunching shoulders upward toward the ears',
      ],
      hi: [
        'घुटनों को पीछे की ओर लॉक करना या केवल एड़ियों पर वजन डालना',
        'कमर को अनावश्यक आगे झुकाना',
        'कंधों को कानों की तरफ ऊपर चढ़ाना',
      ],
    },
    precautions: {
      en: ['Keep feet hip-width apart if feeling dizzy or unstable'],
      hi: ['चक्कर या अस्थिरता महसूस हो तो पैरों में थोड़ा अंतर रखें'],
    },
    beginnerVariation: {
      en: 'Stand with heels and shoulder blades lightly touching a flat wall for posture feedback.',
      hi: 'सही मुद्रा समझने के लिए शुरुआत में दीवार के सहारे खड़े हों।',
    },
    advancedVariation: {
      en: 'Close your eyes softly or lift onto your tiptoes (Urdhva Tadasana) to challenge balance.',
      hi: 'संतुलन बढ़ाने के लिए आंखें बंद करके या पंजों पर ऊपर उठकर (ऊर्ध्व ताड़ासन) अभ्यास करें।',
    },
    breathingGuide: {
      en: 'Slow nasal inhales expanding the ribcage; grounding exhales down through the feet.',
      hi: 'नाक से गहरी सांस लेकर छाती फैलाएं और सांस छोड़ते हुए पैरों पर स्थिरता महसूस करें।',
    },
  },

  vrikshasana: {
    benefits: {
      en: [
        'Enhances balance, neuromuscular coordination, and concentration',
        'Strengthens standing leg calves, ankles, and hip stabilizers',
        'Opens the lifted hip and stretches inner groin muscles',
      ],
      hi: [
        'संतुलन, एकाग्रता और मानसिक स्थिरता बढ़ाता है',
        'पैर, टखने और कूल्हे की मांसपेशियों को मजबूत बनाता है',
        'कूल्हों और जांघों के अंदरूनी हिस्से को खोलता है',
      ],
    },
    alignment: {
      en: [
        'Press lifted sole firmly into inner thigh or calf—never directly against the knee joint',
        'Keep both hip bones level and facing straight ahead',
        'Lengthen torso upward and soften gaze on a fixed drishti point',
      ],
      hi: [
        'उठे हुए पैर का तलवा जांघ या पिंडली पर रखें—घुटने पर बिल्कुल न रखें',
        'दोनों कूल्हों को सामने की ओर एक स्तर पर रखें',
        'रीढ़ को सीधा खींचें और सामने किसी स्थिर बिंदु पर दृष्टि टिकाएं',
      ],
    },
    commonMistakes: {
      en: [
        'Pressing the lifted foot sideways directly onto the knee joint',
        'Letting the standing hip pop outward to the side',
      ],
      hi: [
        'पैर का दबाव सीधे घुटने के जोड़ पर डालना',
        'खड़े पैर के कूल्हे को बाहर की तरफ लटका देना',
      ],
    },
    precautions: {
      en: ['Avoid holding breath; keep arms at heart center if shoulder pain or high BP is present'],
      hi: ['उच्च रक्तचाप या कंधे में दर्द होने पर हाथ छाती के सामने ही रखें'],
    },
    beginnerVariation: {
      en: 'Rest toes lightly on the floor with heel against ankle, or keep fingertips near a wall.',
      hi: 'शुरुआत में पंजे जमीन पर और एड़ी टखने से सटाकर रखें या दीवार का सहारा लें।',
    },
    advancedVariation: {
      en: 'Interlace palms overhead and slowly shift gaze upward or close eyes for 3 breaths.',
      hi: 'हाथ ऊपर जोड़कर दृष्टि को आकाश की ओर ले जाएं या आंखें बंद कर संतुलन साधें।',
    },
    breathingGuide: {
      en: 'Steady, rhythmic breathing; avoid holding the breath while balancing.',
      hi: 'संतुलन बनाते समय सांस को रोकें नहीं, सामान्य व लयबद्ध सांस लें।',
    },
  },

  trikonasana: {
    benefits: {
      en: [
        'Deeply stretches hamstrings, groins, hips, and side waist',
        'Opens chest and shoulders while toning oblique muscles',
        'Improves digestion and relieves mild back stiffness',
      ],
      hi: [
        'जांघों, कूल्हों और कमर के किनारों में गहरा खिंचाव लाता है',
        'छाती और कंधों को खोलता है तथा कमर को मजबूत करता है',
        'पाचन में सुधार और पीठ की जकड़न दूर करता है',
      ],
    },
    alignment: {
      en: [
        'Keep both legs straight without hyperextending the front knee',
        'Hinge from the front hip crease so both sides of the waist stay long',
        'Stack top shoulder directly above bottom shoulder as if between two glass panes',
      ],
      hi: [
        'दोनों पैरों को सीधा रखें लेकिन घुटने को लॉक न करें',
        'कमर के दोनों किनारों को लंबा रखते हुए कूल्हे से झुकें',
        'ऊपरी कंधे को निचले कंधे की सीध में ऊपर रखें',
      ],
    },
    commonMistakes: {
      en: [
        'Rounding the top shoulder forward just to touch the floor with the hand',
        'Collapsing the upper torso toward the front thigh',
      ],
      hi: [
        'जमीन छूने की जल्दबाजी में ऊपर का कंधा आगे की तरफ झुका लेना',
        'छाती को नीचे की ओर मोड़ देना',
      ],
    },
    precautions: {
      en: ['Look straight ahead or down instead of upward if experiencing neck strain'],
      hi: ['गर्दन में दर्द हो तो ऊपर देखने के बजाय सामने या नीचे देखें'],
    },
    beginnerVariation: {
      en: 'Rest the lower hand on a yoga block or firmly against your shin.',
      hi: 'निचले हाथ को फर्श के बजाय योग ब्लॉक या अपनी पिंडली पर टिकाएं।',
    },
    advancedVariation: {
      en: 'Reach top arm overhead alongside your ear (Utthita Trikonasana extension) or bind behind back.',
      hi: 'ऊपरी भुजा को कान के पास से आगे बढ़ाकर पार्श्व खिंचाव गहरा करें।',
    },
    breathingGuide: {
      en: 'Inhale to lengthen spine; exhale as you hinge laterally into the triangle.',
      hi: 'सांस भरकर रीढ़ लंबी करें और सांस छोड़ते हुए साइड में झुकें।',
    },
  },

  'virabhadrasana-1': {
    benefits: {
      en: [
        'Builds lower-body power in quadriceps, glutes, and calves',
        'Stretches hip flexors, chest, lungs, and shoulders',
        'Cultivates determination, balance, and full-body stamina',
      ],
      hi: [
        'जांघों, नितंबों और पैरों में शक्ति और सहनशक्ति बढ़ाता है',
        'कूल्हों के अगले हिस्से, छाती और कंधों को खोलता है',
        'एकाग्रता और शारीरिक ऊर्जा का विकास करता है',
      ],
    },
    alignment: {
      en: [
        'Front knee bends cleanly over the ankle (90 degrees), never past the toes',
        'Back heel stays grounded with back leg straight and strong',
        'Square hips and shoulders forward, lifting ribcage away from pelvis',
      ],
      hi: [
        'आगे का घुटना टखने के ठीक ऊपर 90 डिग्री पर मुड़ा रहे',
        'पीछे वाला पैर बिल्कुल सीधा और एड़ी जमीन पर टिकी रहे',
        'कूल्हों और छाती को सामने की दिशा में सीधा रखें',
      ],
    },
    commonMistakes: {
      en: [
        'Allowing the front knee to collapse inward or drift far past the ankle',
        'Over-arching the lower back by dropping the pelvis forward',
      ],
      hi: [
        'आगे के घुटने का अंदर की तरफ झुकना या पंजों से आगे निकल जाना',
        'कमर के निचले हिस्से को ज्यादा मोड़ना',
      ],
    },
    precautions: {
      en: ['Keep hands on hips or at heart center if experiencing shoulder discomfort'],
      hi: ['कंधों में तकलीफ हो तो हाथों को कमर या छाती के सामने रखें'],
    },
    beginnerVariation: {
      en: 'Shorten your stance slightly and widen feet sideways for easier balance.',
      hi: 'संतुलन के लिए दोनों पैरों के बीच की लंबाई थोड़ी कम और चौड़ाई अधिक रखें।',
    },
    advancedVariation: {
      en: 'Deepen the front thigh parallel to the floor and gaze gently upward toward joined thumbs.',
      hi: 'आगे की जांघ को फर्श के समानांतर लाएं और जुड़ी हुई हथेलियों की ओर देखें।',
    },
    breathingGuide: {
      en: 'Inhale sweeping arms upward; exhale sinking gently into the front lunge.',
      hi: 'सांस भरकर हाथ ऊपर उठाएं और सांस छोड़ते हुए घुटने को मोड़ें।',
    },
  },

  'virabhadrasana-2': {
    benefits: {
      en: [
        'Strengthens thighs, ankles, shoulders, and back',
        'Opens inner thighs, hips, and chest deeply',
        'Improves endurance and postural focus',
      ],
      hi: [
        'जांघों, टखनों, कंधों और पीठ को मजबूत करता है',
        'कूल्हों और जांघों के अंदरूनी हिस्से को खोलता है',
        'सहनशक्ति और एकाग्रता में वृद्धि करता है',
      ],
    },
    alignment: {
      en: [
        'Front knee tracks directly over second toe; back outer foot edge presses down',
        'Torso stays strictly vertical centered directly between both hips',
        'Arms extend actively at shoulder height; gaze softly over front middle finger',
      ],
      hi: [
        'आगे का घुटना पंजों की सीध में रहे और पीछे का पैर मजबूती से टिका रहे',
        'धड़ बिल्कुल सीधा और दोनों कूल्हों के बीच संतुलित रहे',
        'दोनों हाथ कंधों के बराबर सीधे रहें और नजर आगे की उंगलियों पर टिकाएं',
      ],
    },
    commonMistakes: {
      en: [
        'Leaning the upper torso forward toward the bent front leg',
        'Letting the back arm droop lower than shoulder level',
      ],
      hi: [
        'धड़ को आगे वाले पैर की ओर झुका देना',
        'पीछे वाले हाथ का कंधे से नीचे लटक जाना',
      ],
    },
    precautions: {
      en: ['Avoid dropping hips deeper than comfortable if knee discomfort occurs'],
      hi: ['घुटनों में दर्द हो तो ज्यादा नीचे न बैठें'],
    },
    beginnerVariation: {
      en: 'Keep a slightly shallower front knee bend and rest hands on waist first.',
      hi: 'शुरुआत में घुटने को कम मोड़ें और हाथों को कमर पर रखकर मुद्रा साधें।',
    },
    advancedVariation: {
      en: 'Hold for 60 seconds with front thigh completely horizontal and micro-lift in pelvic floor.',
      hi: 'आगे की जांघ को पूरी तरह समानांतर रखते हुए 60 सेकंड तक स्थिर रखें।',
    },
    breathingGuide: {
      en: 'Deep, calm breaths widening across the collarbones on each inhale.',
      hi: 'हर श्वास के साथ छाती को फैलाएं और श्वास छोड़ते हुए स्थिर रहें।',
    },
  },

  'adho-mukha-svanasana': {
    benefits: {
      en: [
        'Elongates the entire spine, hamstrings, calves, and Achilles tendons',
        'Strengthens arms, shoulders, wrists, and upper back',
        'Calms the brain and relieves fatigue as a gentle inversion',
      ],
      hi: [
        'रीढ़, जांघों के पीछे और पिंडलियों में पूरा खिंचाव देता है',
        'भुजाओं, कंधों और कलाइयों को मजबूत बनाता है',
        'मस्तिष्क को शांत करता है और थकान दूर करता है',
      ],
    },
    alignment: {
      en: [
        'Spread all ten fingers wide and press evenly through index knuckles and palms',
        'Prioritize a long, straight spine over touching heels to the floor',
        'Wrap triceps slightly back and relax neck between upper arms',
      ],
      hi: [
        'दसों उंगलियों को फैलाकर हथेलियों को चटाई पर मजबूती से दबाएं',
        'एड़ियों को टिकाने से ज्यादा रीढ़ को सीधा रखने पर ध्यान दें',
        'गर्दन को ढीला छोड़ें और नजर पैरों के बीच रखें',
      ],
    },
    commonMistakes: {
      en: [
        'Rounding the lower back because hamstrings are tight and knees are forced straight',
        'Collapsing shoulders up toward the ears',
      ],
      hi: [
        'जांघों में जकड़न होने पर भी घुटने जबरदस्ती सीधे रखना जिससे पीठ गोल हो जाए',
        'कंधों को कानों की ओर सिकोड़ना',
      ],
    },
    precautions: {
      en: ['Avoid or shorten holds with carpal tunnel syndrome or late-stage pregnancy'],
      hi: ['कलाई में गंभीर दर्द या गर्भावस्था की अंतिम अवस्था में सावधानी बरतें'],
    },
    beginnerVariation: {
      en: 'Bend both knees generously and lift heels high so your spine stays long and straight.',
      hi: 'पीठ को सीधा रखने के लिए शुरुआत में घुटनों को हल्का मोड़कर और एड़ियों को थोड़ा उठाकर रखें।',
    },
    advancedVariation: {
      en: 'Lower heels cleanly to mat and lift one leg smoothly into Three-Legged Dog.',
      hi: 'एड़ियों को पूरी तरह जमीन पर टिकाकर एक पैर को ऊपर उठाएं (एक पाद अधोमुख श्वानासन)।',
    },
    breathingGuide: {
      en: 'Exhale while pressing hips back and up; breathe smoothly for 5-8 deep cycles.',
      hi: 'सांस छोड़ते हुए कूल्हों को ऊपर और पीछे धकेलें, फिर 5-8 गहरी सांसें लें।',
    },
  },

  bhujangasana: {
    benefits: {
      en: [
        'Strengthens spinal erector muscles and improves posture',
        'Opens chest, lungs, and anterior shoulders',
        'Stimulates abdominal organs and relieves mild lower-back stiffness',
      ],
      hi: [
        'रीढ़ की मांसपेशियों को मजबूत बनाता है',
        'छाती, फेफड़ों और कंधों को खोलता है',
        'पाचन को सक्रिय करता है और कमर की जकड़न कम करता है',
      ],
    },
    alignment: {
      en: [
        'Press pubic bone and tops of feet firmly into the mat',
        'Keep elbows tucked softly close to your ribs, shoulders away from ears',
        'Lift chest using upper-back strength rather than locking elbows straight',
      ],
      hi: [
        'पैरों के ऊपरी हिस्से और पेल्विस को जमीन पर टिकाकर रखें',
        'कोहनियों को पसलियों के पास रखें और कंधों को कानों से दूर रखें',
        'हाथों पर सारा जोर देने के बजाय पीठ की ताकत से छाती उठाएं',
      ],
    },
    commonMistakes: {
      en: [
        'Shrugging shoulders up around the ears and hyperextending the neck',
        'Jamming into the lower lumbar spine by straightening arms completely',
      ],
      hi: [
        'कंधों को ऊपर कानों तक सिकोड़ लेना और गर्दन को झटका देना',
        'कोहनियों को पूरा सीधा करके निचली कमर पर अनावश्यक दबाव डालना',
      ],
    },
    precautions: {
      en: ['Skip during pregnancy or acute herniated disc flare-ups'],
      hi: ['गर्भावस्था या कमर की स्लिप डिस्क की गंभीर समस्या में न करें'],
    },
    beginnerVariation: {
      en: 'Practice Baby Cobra (low lift, light hands) or Sphinx Pose on forearms.',
      hi: 'शुरुआत में कोहनियों को जमीन पर रखकर (स्फ़िंक्स मुद्रा) या हल्का ऊपर उठकर अभ्यास करें।',
    },
    advancedVariation: {
      en: 'Lift into full Bhujangasana with subtle throat opening and strong glute-thigh engagement.',
      hi: 'छाती को अधिक खोलते हुए पूर्ण भुजंगासन में रुकें और रीढ़ का लचीलापन बढ़ाएं।',
    },
    breathingGuide: {
      en: 'Inhale slowly to curl chest upward; exhale softly while stabilizing.',
      hi: 'सांस भरते हुए छाती ऊपर उठाएं और धीरे-धीरे सांस लेते रहें।',
    },
  },

  balasana: {
    benefits: {
      en: [
        'Gently stretches hips, thighs, ankles, and lower back',
        'Calms the nervous system and relieves neck and mental tension',
        'Serves as a safe restorative resting pose anytime during practice',
      ],
      hi: [
        'कूल्हों, जांघों, टखनों और निचली कमर को आरामदायक खिंचाव देता है',
        'तंत्रिका तंत्र को शांत कर तनाव और थकान दूर करता है',
        'योग सत्र के बीच विश्राम करने का सबसे सुरक्षित आसन है',
      ],
    },
    alignment: {
      en: [
        'Sink hips gently back toward heels while lengthening torso forward',
        'Rest forehead softly on mat or stacked fists',
        'Relax shoulders, jaw, and facial muscles completely',
      ],
      hi: [
        'कूल्हों को एड़ियों की ओर टिकाएं और धड़ को आगे लंबा करें',
        'माथे को जमीन या किसी तकिये पर आराम से टिकाएं',
        'कंधों और चेहरे की मांसपेशियों को पूरी तरह ढीला छोड़ दें',
      ],
    },
    commonMistakes: {
      en: ['Forcing hips down onto heels when knees feel strained'],
      hi: ['घुटनों में दर्द होने पर भी कूल्हों को जबरदस्ती एड़ियों तक दबाना'],
    },
    precautions: {
      en: ['Widen knees apart if pregnant or if knees/abdomen feel compressed'],
      hi: ['घुटनों में तकलीफ हो तो घुटनों के बीच दूरी रखें या मोड़ा हुआ कंबल रखें'],
    },
    beginnerVariation: {
      en: 'Place a folded blanket under ankles or between thighs and calves for knee relief.',
      hi: 'घुटनों को आराम देने के लिए जांघों और पिंडलियों के बीच तकिया या कंबल रखें।',
    },
    advancedVariation: {
      en: 'Walk fingertips farther forward (Extended Child’s Pose) or wrap arms beside shins for deep shoulder release.',
      hi: 'हथेलियों को और आगे बढ़ाकर कंधों का विस्तार करें या भुजाओं को शरीर के बगल में विश्राम दें।',
    },
    breathingGuide: {
      en: 'Long diaphragmatic inhales into the back ribs; complete softening on exhales.',
      hi: 'पीठ के निचले हिस्से में गहरी सांस लें और सांस छोड़ते हुए शरीर ढीला छोड़ें।',
    },
  },

  vajrasana: {
    benefits: {
      en: [
        'Aids digestion—one of the few poses ideal even after meals',
        'Improves pelvic blood circulation and strengthens ankle/knee ligaments gently',
        'Stabilizes the spine for meditation and pranayama',
      ],
      hi: [
        'पाचन शक्ति बढ़ाता है—भोजन के बाद भी किया जा सकने वाला एकमात्र प्रमुख आसन',
        'पैरों और कमर में रक्त संचार को बेहतर बनाता है',
        'ध्यान और प्राणायाम के लिए मेरूदंड को सीधा रखता है',
      ],
    },
    alignment: {
      en: [
        'Keep big toes touching lightly behind you with heels slightly parted under glutes',
        'Rest spine tall and balanced over pelvis; palms soft on thighs',
      ],
      hi: [
        'पीछे दोनों पैरों के अंगूठे मिले रहें और एड़ियों के बीच हल्की दूरी पर नितंब टिकाएं',
        'रीढ़ की हड्डी बिल्कुल सीधी और हथेलियां जांघों पर आराम से रखें',
      ],
    },
    commonMistakes: {
      en: ['Slumping the lower back forward or letting knees splay unevenly'],
      hi: ['कमर को आगे झुकाकर बैठना या घुटनों को असमान फैलाना'],
    },
    precautions: {
      en: ['Avoid or pad well if suffering from acute knee osteoarthritis or ankle injury'],
      hi: ['घुटने या टखने में गंभीर चोट हो तो इस आसन से बचें'],
    },
    beginnerVariation: {
      en: 'Place a yoga block or rolled towel between heels and hips to reduce knee flexion.',
      hi: 'घुटनों का दबाव कम करने के लिए एड़ियों और कूल्हों के बीच तकिया रखें।',
    },
    advancedVariation: {
      en: 'Combine with Pranayama (Anulom Vilom) for 3–5 minutes of meditative stillness.',
      hi: 'इसे प्राणायाम और ध्यान के साथ 3-5 मिनट तक स्थिर रखें।',
    },
    breathingGuide: {
      en: 'Slow, abdominal breathing keeping shoulders still.',
      hi: 'कंधों को हिलाए बिना शांत और गहरी उदर श्वास लें।',
    },
  },

  padmasana: {
    benefits: {
      en: [
        'Deeply opens hips and stretches ankles and knees',
        'Anchors the body firmly for deep meditation and pranayama',
        'Awakens spinal steadiness and calms mental restlessness',
      ],
      hi: [
        'कूल्हों को गहराई से खोलता है और टखनों में लचीलापन लाता है',
        'गहरे ध्यान और प्राणायाम के लिए शरीर को स्थिर आधार देता है',
        'मन की चंचलता कम कर एकाग्रता बढ़ाता है',
      ],
    },
    alignment: {
      en: [
        'Rotate from the hip joints—never wrench or twist from the knees',
        'Sit high on sitting bones with spine rising effortlessly',
        'Heels rest comfortably near lower belly, soles turned upward',
      ],
      hi: [
        'पैरों को घुटनों के बजाय कूल्हों के जोड़ से मोड़कर लाएं',
        'रीढ़ को सीधा रखें और दोनों एड़ियों को नाभि के पास जांघों पर टिकाएं',
        'दोनों हाथ ज्ञान मुद्रा में घुटनों पर रखें',
      ],
    },
    commonMistakes: {
      en: ['Forcing the foot up by twisting the knee joint instead of warming the hips first'],
      hi: ['कूल्हों को खोले बिना घुटने पर जोर लगाकर पैर ऊपर रखना'],
    },
    precautions: {
      en: ['Never practice if knee pain occurs; switch immediately to Sukhasana'],
      hi: ['घुटनों में जरा भी दर्द हो तो तुरंत सुखासन में बैठ जाएं'],
    },
    beginnerVariation: {
      en: 'Practice Half Lotus (Ardha Padmasana) with only one foot resting on the opposite thigh.',
      hi: 'शुरुआत में अर्ध-पद्मासन (एक पैर जांघ पर और दूसरा नीचे) का अभ्यास करें।',
    },
    advancedVariation: {
      en: 'Hold upright with Mula Bandha and Ujjayi breathing, or transition into Baddha Padmasana.',
      hi: 'उज्जायी प्राणायाम या बद्ध पद्मासन के साथ अभ्यास को गहरा करें।',
    },
    breathingGuide: {
      en: 'Smooth, effortless nasal breathing; lengthen spine on every inhale.',
      hi: 'सहज और धीमी श्वास लें; हर श्वास के साथ रीढ़ को हल्का ऊपर उठाएं।',
    },
  },

  sukhasana: {
    benefits: {
      en: [
        'Encourages relaxed hip opening and comfortable spinal posture',
        'Reduces stress and prepares the mind for breathwork and meditation',
      ],
      hi: [
        'कूल्हों को आराम से खोलता है और रीढ़ को सीधा रखता है',
        'तनाव कम करता है और ध्यान के लिए मन को शांत करता है',
      ],
    },
    alignment: {
      en: [
        'Cross shins comfortably so knees sit lower than or level with hips',
        'Keep spine tall, chest open, and hands soft in Chin Mudra',
      ],
      hi: [
        'पैरों को आरामदायक पालथी में रखें ताकि घुटने कूल्हों से नीचे या बराबर रहें',
        'रीढ़ सीधी और हाथ चिन मुद्रा में घुटनों पर रखें',
      ],
    },
    commonMistakes: {
      en: ['Slouching backward onto the tailbone with rounded shoulders'],
      hi: ['पीठ को पीछे की ओर झुकाकर गोल कर लेना'],
    },
    precautions: {
      en: ['Elevate hips on a cushion if lower back rounds'],
      hi: ['कमर गोल हो रही हो तो कूल्हों के नीचे कुशन या तकिया रखें'],
    },
    beginnerVariation: {
      en: 'Sit on a folded blanket or meditation cushion to tilt the pelvis gently forward.',
      hi: 'सही मुद्रा के लिए मुड़े हुए कंबल या कुशन पर बैठें।',
    },
    advancedVariation: {
      en: 'Practice alternating shin cross evenly and extend stillness to 10+ minutes.',
      hi: 'दोनों तरफ से पैरों का क्रम बदलकर 10 मिनट तक ध्यान में बैठें।',
    },
    breathingGuide: {
      en: 'Equal-length calm inhales and exhales.',
      hi: 'समान अवधि के शांत श्वास और प्रश्वास का अभ्यास करें।',
    },
  },

  'setu-bandhasana': {
    benefits: {
      en: [
        'Strengthens glutes, hamstrings, and lower back muscles',
        'Opens chest, shoulders, and hip flexors while stimulating thyroid circulation',
      ],
      hi: [
        'नितंबों, जांघों और कमर की मांसपेशियों को मजबूत बनाता है',
        'छाती और कंधों को खोलता है तथा रक्त संचार सुधारता है',
      ],
    },
    alignment: {
      en: [
        'Keep feet hip-width apart and parallel, directly underneath your knees',
        'Press evenly through heels and shoulders—keep neck neutral, never turn head sideways',
      ],
      hi: [
        'पैर कूल्हों के बराबर चौड़ाई पर घुटनों के ठीक नीचे समानांतर रखें',
        'गर्दन को बिल्कुल सीधा रखें और कंधों व एड़ियों से शरीर को ऊपर उठाएं',
      ],
    },
    commonMistakes: {
      en: [
        'Allowing knees to splay wide apart while lifting hips',
        'Turning the head sideways while weight is on the shoulders',
      ],
      hi: [
        'कमर उठाते समय घुटनों का बाहर की तरफ खुल जाना',
        'आसन में रहते हुए गर्दन को दाएं-बाएं घुमाना',
      ],
    },
    precautions: {
      en: ['Avoid if recovering from neck or cervical spine injury'],
      hi: ['गर्दन की गंभीर चोट होने पर अभ्यास न करें'],
    },
    beginnerVariation: {
      en: 'Place a yoga block underneath your sacrum for Supported Bridge Pose.',
      hi: 'आरामदायक अभ्यास के लिए कमर के नीचे योग ब्लॉक रखकर सहारा लें।',
    },
    advancedVariation: {
      en: 'Interlace fingers beneath your back, tuck shoulder blades together, or lift one leg vertically.',
      hi: 'पीठ के नीचे उंगलियां फंसाकर कंधों को पास लाएं या एक पैर ऊपर उठाएं।',
    },
    breathingGuide: {
      en: 'Inhale lifting hips and chest; breathe smoothly into the expanded ribcage.',
      hi: 'सांस भरते हुए कमर ऊपर उठाएं और छाती में गहरी सांस लेते रहें।',
    },
  },

  dhanurasana: {
    benefits: {
      en: [
        'Stretches the entire front body—chest, abs, shoulders, and hip flexors',
        'Strengthens back muscles, relieves slouching, and stimulates digestion',
      ],
      hi: [
        'छाती, पेट, कंधों और जांघों में संपूर्ण खिंचाव लाता है',
        'पीठ की मांसपेशियों को मजबूत कर पाचन में सुधार करता है',
      ],
    },
    alignment: {
      en: [
        'Keep thighs and knees hip-width apart—do not let knees flare wide',
        'Kick shins backward into your hands so backbend lifts naturally from legs and spine',
      ],
      hi: [
        'घुटनों और जांघों को समानांतर रखें, बाहर न फैलने दें',
        'पैरों को पीछे और ऊपर की ओर खींचें जिससे छाती स्वाभाविक रूप से उठे',
      ],
    },
    commonMistakes: {
      en: ['Splaying knees wide apart and holding breath while lifting'],
      hi: ['घुटनों को बहुत ज्यादा फैलाना और उठते समय सांस रोक लेना'],
    },
    precautions: {
      en: ['Avoid during pregnancy, hernia, high BP, or recent abdominal/back surgery'],
      hi: ['गर्भावस्था, हर्निया, उच्च रक्तचाप या हाल की सर्जरी में इसका अभ्यास न करें'],
    },
    beginnerVariation: {
      en: 'Use a yoga strap looped around your ankles, or lift one leg at a time (Ardha Dhanurasana).',
      hi: 'शुरुआत में टखनों में योग बेल्ट फंसाएं या एक समय में एक पैर से अभ्यास करें।',
    },
    advancedVariation: {
      en: 'Draw knees closer together and rock gently forward and back with breath.',
      hi: 'घुटनों को पास रखते हुए गहरे धनुषाकार खिंचाव में स्थिर रहें।',
    },
    breathingGuide: {
      en: 'Inhale deeply to lift chest and thighs; steady rhythmic breathing while holding.',
      hi: 'गहरी सांस लेकर शरीर ऊपर उठाएं और मुद्रा में शांत श्वास बनाए रखें।',
    },
  },

  paschimottanasana: {
    benefits: {
      en: [
        'Deeply stretches hamstrings, calves, and entire spinal column',
        'Soothes the nervous system, relieves mild anxiety, and stimulates abdominal organs',
      ],
      hi: [
        'रीढ़ की हड्डी, जांघों के पीछे और पिंडलियों को गहरा खिंचाव देता है',
        'मन को शांत कर तनाव कम करता है और पाचन सुधारता है',
      ],
    },
    alignment: {
      en: [
        'Hinge forward from your hip sockets with a long spine before lowering head',
        'Keep feet flexed gently upward and shoulders away from ears',
      ],
      hi: [
        'सिर झुकाने से पहले रीढ़ को सीधा रखकर कूल्हों के जोड़ से आगे झुकें',
        'पंजों को ऊपर तानें और कंधों को ढीला रखें',
      ],
    },
    commonMistakes: {
      en: ['Pulling hard with arms and rounding the upper back to force forehead to knees'],
      hi: ['जबरदस्ती हाथों से खींचकर पीठ को गोल करना और माथा घुटनों से सटाना'],
    },
    precautions: {
      en: ['Keep knees bent with a rounded-back guard if experiencing lumbar disc sensitivity'],
      hi: ['कमर में स्लिप डिस्क की समस्या हो तो घुटनों को हल्का मोड़कर और पीठ सीधी रखकर करें'],
    },
    beginnerVariation: {
      en: 'Bend knees slightly or loop a strap around your feet to keep your lower back long.',
      hi: 'शुरुआत में घुटनों को हल्का मोड़ें या पैरों में स्ट्रैप/तौलिया फंसाकर झुकें।',
    },
    advancedVariation: {
      en: 'Clasp wrists past the soles of your feet while keeping belly touching thighs.',
      hi: 'पेट को जांघों से सटाते हुए पंजों के आगे से कलाइयों को पकड़ें।',
    },
    breathingGuide: {
      en: 'Inhale to lengthen spine upward; exhale to fold incrementally deeper.',
      hi: 'सांस भरकर रीढ़ को लंबा करें और सांस छोड़ते हुए धीरे-धीरे आगे झुकें।',
    },
  },

  ustrasana: {
    benefits: {
      en: [
        'Expands chest, lungs, throat, and hip flexors powerfully',
        'Counteracts desk slouching and energizes the body and mind',
      ],
      hi: [
        'छाती, फेफड़ों, गले और जांघों को गहराई से खोलता है',
        'झुके हुए कंधों और खराब पोस्चर को सुधारकर ऊर्जा बढ़ाता है',
      ],
    },
    alignment: {
      en: [
        'Keep thighs strictly vertical—press hips gently forward over knees',
        'Lift breastbone high toward ceiling before reaching hands back to heels',
      ],
      hi: [
        'जांघों को घुटनों के ऊपर बिल्कुल सीधा 90 डिग्री रखें, पीछे न झुकने दें',
        'छाती को ऊपर आकाश की ओर उठाने के बाद ही हाथ एड़ियों पर रखें',
      ],
    },
    commonMistakes: {
      en: [
        'Collapsing hips backward behind knees and compressing the lower back',
        'Dropping the head suddenly backward without neck support',
      ],
      hi: [
        'कूल्हों को घुटनों के पीछे खिसका देना जिससे कमर में दर्द हो',
        'गर्दन को अचानक बिना नियंत्रण के पीछे गिरा देना',
      ],
    },
    precautions: {
      en: ['Avoid if suffering from severe neck/back injury or uncontrolled blood pressure'],
      hi: ['गर्दन या कमर में गंभीर चोट या अनियंत्रित रक्तचाप हो तो न करें'],
    },
    beginnerVariation: {
      en: 'Tuck your toes under to raise heels higher, or keep hands supporting lower back.',
      hi: 'शुरुआत में पैरों के पंजे मोड़कर एड़ियों को ऊंचा करें या हाथ कमर पर ही रखें।',
    },
    advancedVariation: {
      en: 'Flatten tops of feet on mat and walk hands smoothly down soles while thighs remain vertical.',
      hi: 'पंजे सपाट जमीन पर रखकर पूर्ण उष्ट्रासन में छाती का विस्तार करें।',
    },
    breathingGuide: {
      en: 'Inhale lifting heart upward; breathe softly into upper chest during hold.',
      hi: 'सांस भरते हुए छाती ऊपर उठाएं और मुद्रा में धीमी श्वास लेते रहें।',
    },
  },

  natarajasana: {
    benefits: {
      en: [
        'Improves dynamic balance, grace, and mental concentration',
        'Stretches quadriceps, shoulders, chest, and hip flexors simultaneously',
      ],
      hi: [
        'संतुलन, लचीलापन और एकाग्रता को बढ़ाता है',
        'जांघों, कंधों, छाती और कमर में एक साथ खिंचाव देता है',
      ],
    },
    alignment: {
      en: [
        'Root firmly through standing foot and keep standing knee micro-soft',
        'Kick raised foot backward and upward into the hand rather than pulling excessively',
      ],
      hi: [
        'खड़े पैर को जमीन पर दृढ़ता से टिकाएं',
        'पीछे के पैर को हाथ से जबरदस्ती खींचने के बजाय पैर को ऊपर की ओर धकेलें',
      ],
    },
    commonMistakes: {
      en: ['Twisting the lifted hip wide open toward the ceiling'],
      hi: ['उठे हुए पैर के कूल्हे को बहुत ज्यादा बाहर की तरफ घुमा देना'],
    },
    precautions: {
      en: ['Practice near a wall if ankle stability is limited'],
      hi: ['टखने में कमजोरी या असंतुलन हो तो दीवार के पास अभ्यास करें'],
    },
    beginnerVariation: {
      en: 'Use a yoga strap around the back ankle and keep front hand resting on a chair or wall.',
      hi: 'शुरुआत में पीछे के टखने में योग बेल्ट फंसाएं और सामने दीवार का सहारा लें।',
    },
    advancedVariation: {
      en: 'Flip grip overhead (shoulder rotation) to clasp the foot with both hands.',
      hi: 'कंधों को घुमाकर दोनों हाथों से पीछे के पैर को सिर के ऊपर पकड़ें।',
    },
    breathingGuide: {
      en: 'Inhale as torso lifts and foot presses back; keep gaze and breath steady.',
      hi: 'सांस भरते हुए पैर को ऊपर उठाएं और सामने दृष्टि स्थिर रखकर शांत सांस लें।',
    },
  },

  garudasana: {
    benefits: {
      en: [
        'Strengthens ankles, calves, knees, and hips while stretching upper back and shoulders',
        'Sharpens concentration and improves joint stability',
      ],
      hi: [
        'टखनों, पिंडलियों और घुटनों को मजबूत करता है तथा कंधों का तनाव मिटाता है',
        'एकाग्रता और जोड़ों की स्थिरता में सुधार करता है',
      ],
    },
    alignment: {
      en: [
        'Keep hips squared straight ahead and torso upright above pelvis',
        'Press wrapped forearms forward slightly and lift elbows to shoulder height',
      ],
      hi: [
        'कूल्हों को सामने की ओर सीधा और धड़ को लंबवत रखें',
        'कोहनियों को कंधों की ऊंचाई पर उठाकर आगे की तरफ हल्का खींचें',
      ],
    },
    commonMistakes: {
      en: ['Leaning chest forward over wrapped knees and twisting pelvis sideways'],
      hi: ['छाती को आगे झुका लेना और कूल्हों को तिरछा कर लेना'],
    },
    precautions: {
      en: ['Do not force the double ankle wrap if knees feel twisted'],
      hi: ['घुटनों में खिंचाव लगे तो पंजे को पिंडली के पीछे जबरदस्ती न फंसाएं'],
    },
    beginnerVariation: {
      en: 'Rest the toes of the crossed top leg lightly on the mat outside the standing foot.',
      hi: 'शुरुआत में ऊपर वाले पैर के अंगूठे को जमीन पर टिकाकर संतुलन बनाएं।',
    },
    advancedVariation: {
      en: 'Sink deeper into standing thigh and gently fold elbows toward top knee (Sleeping Eagle).',
      hi: 'जांघों को अधिक मोड़ते हुए स्थिरता बढ़ाएं और 45 सेकंड तक रुकें।',
    },
    breathingGuide: {
      en: 'Inhale into the space between shoulder blades; exhale sinking steadily.',
      hi: 'कंधों के बीच के हिस्से में गहरी सांस भरें और संतुलन बनाए रखें।',
    },
  },

  naukasana: {
    benefits: {
      en: [
        'Strengthens deep abdominal muscles, hip flexors, and lower spine',
        'Improves digestion, core endurance, and postural balance',
      ],
      hi: [
        'पेट की गहरी मांसपेशियों और कमर को सशक्त बनाता है',
        'पाचन सुधारता है और कोर स्टैमिना बढ़ाता है',
      ],
    },
    alignment: {
      en: [
        'Balance cleanly on sitting bones—never roll backward onto the tailbone',
        'Keep chest lifted and collarbones broad so spine stays long and straight',
      ],
      hi: [
        'नितंबों की हड्डियों पर संतुलन बनाएं, पीठ को गोल न होने दें',
        'छाती को खुला और मेरूदंड को बिल्कुल सीधा रखें',
      ],
    },
    commonMistakes: {
      en: ['Collapsing the chest and rounding the lower back into a C-shape'],
      hi: ['कमर को गोल कर लेना और छाती को सिकोड़ लेना'],
    },
    precautions: {
      en: ['Skip during pregnancy, menstruation, or acute lower-back pain'],
      hi: ['गर्भावस्था या कमर में तेज दर्द के समय यह आसन न करें'],
    },
    beginnerVariation: {
      en: 'Keep knees bent with shins parallel to floor (Half Boat) or hold lightly behind thighs.',
      hi: 'शुरुआत में घुटने मोड़कर पिंडलियां फर्श के समानांतर रखें या हाथों से जांघों के नीचे सहारा लें।',
    },
    advancedVariation: {
      en: 'Hold full V-shape for 45–60 seconds or flow smoothly into Low Boat (Ardha Navasana).',
      hi: 'पैरों और धड़ को सीधा V आकार में रखकर 45-60 सेकंड तक रोकें।',
    },
    breathingGuide: {
      en: 'Keep breathing steadily—never hold your breath during core engagement.',
      hi: 'पेट को सक्रिय रखते हुए भी सांस को रोकें नहीं, नियमित सांस लेते रहें।',
    },
  },

  sarvangasana: {
    benefits: {
      en: [
        'Promotes venous return and gentle thyroid/endocrine stimulation',
        'Relieves tired legs, boosts energy, and calms the nervous system',
      ],
      hi: [
        'संपूर्ण शरीर में रक्त संचार और थायरॉइड ग्रंथि के कार्य को संतुलित करता है',
        'पैरों की थकान मिटाता है और तंत्रिका तंत्र को शांत करता है',
      ],
    },
    alignment: {
      en: [
        'Bear weight across upper arms, shoulders, and elbows—never on neck vertebrae',
        'Stack ankles, hips, and shoulders in one clean vertical line; never turn head sideways',
      ],
      hi: [
        'शरीर का भार गर्दन पर नहीं बल्कि कंधों और ऊपरी भुजाओं पर रखें',
        'टखनों, कूल्हों और कंधों को एक सीधी रेखा में रखें और गर्दन बिल्कुल न घुमाएं',
      ],
    },
    commonMistakes: {
      en: ['Turning the head to look around or pressing weight directly into the neck'],
      hi: ['मुद्रा के दौरान गर्दन को इधर-उधर घुमाना या सारा वजन गर्दन पर डालना'],
    },
    precautions: {
      en: ['Contraindicated with neck injury, glaucoma, high blood pressure, or during menstruation'],
      hi: ['गर्दन की चोट, उच्च रक्तचाप या ग्लूकोमा में इसका अभ्यास बिल्कुल न करें'],
    },
    beginnerVariation: {
      en: 'Practice Legs-Up-the-Wall (Viparita Karani) or place folded blankets under shoulders to protect the neck.',
      hi: 'गर्दन की सुरक्षा के लिए कंधों के नीचे मुड़ा कंबल रखें या दीवार के सहारे पैर ऊपर उठाएं।',
    },
    advancedVariation: {
      en: 'Release hands upward along thighs (Niralamba Sarvangasana) once alignment is rock steady.',
      hi: 'संतुलन मजबूत होने पर निरालंब सर्वांगासन या पद्मासन के साथ अभ्यास करें।',
    },
    breathingGuide: {
      en: 'Slow, calm diaphragmatic breaths keeping the throat relaxed.',
      hi: 'गले को ढीला रखकर शांत और धीमी श्वास लें।',
    },
  },

  halasana: {
    benefits: {
      en: [
        'Decompresses and stretches the entire spine, shoulders, and hamstrings',
        'Calms the brain, reduces fatigue, and stimulates abdominal organs',
      ],
      hi: [
        'पूरी रीढ़ की हड्डी, कंधों और जांघों के पीछे गहरा खिंचाव देता है',
        'तनाव व थकान कम करता है और आंतरिक अंगों को सक्रिय करता है',
      ],
    },
    alignment: {
      en: [
        'Keep neck perfectly still with natural cervical curve—weight stays on shoulders',
        'Lift hips vertically over shoulders while toes reach gently behind the head',
      ],
      hi: [
        'गर्दन को बिल्कुल स्थिर रखें और वजन कंधों पर बनाए रखें',
        'कूल्हों को ऊपर उठाए रखते हुए पंजों को आराम से सिर के पीछे ले जाएं',
      ],
    },
    commonMistakes: {
      en: ['Allowing hips to sag toward the face and collapsing onto the cervical spine'],
      hi: ['कूल्हों को नीचे गिराकर गर्दन पर दबाव डालना'],
    },
    precautions: {
      en: ['Avoid with cervical disc issues, high BP, glaucoma, or neck stiffness'],
      hi: ['गर्दन में दर्द, सर्वाइकल या उच्च रक्तचाप होने पर इस आसन से बचें'],
    },
    beginnerVariation: {
      en: 'Lower feet onto a chair or stack of blocks behind your head instead of the floor.',
      hi: 'शुरुआत में पैरों को फर्श के बजाय सिर के पीछे रखी कुर्सी या योग ब्लॉक पर टिकाएं।',
    },
    advancedVariation: {
      en: 'Bend knees around ears into Karnapidasana (Ear Pressure Pose) with calm breathing.',
      hi: 'घुटनों को मोड़कर कानों के पास लाते हुए कर्णपीड़ासन का अभ्यास करें।',
    },
    breathingGuide: {
      en: 'Smooth abdominal breathing without straining the throat.',
      hi: 'गले पर दबाव डाले बिना धीमी और सहज सांस लेते रहें।',
    },
  },

  'ardha-matsyendrasana': {
    benefits: {
      en: [
        'Restores spinal rotational mobility and massages digestive organs',
        'Stretches outer hips, glutes, and shoulders evenly',
      ],
      hi: [
        'रीढ़ की हड्डी का लचीलापन बढ़ाता है और पाचन अंगों को सक्रिय करता है',
        'कूल्हों और कंधों की जकड़न को दूर करता है',
      ],
    },
    alignment: {
      en: [
        'Keep both sitting bones rooted evenly on the mat—do not lean onto back hand',
        'Lengthen spine straight upward on inhale before rotating on exhale',
      ],
      hi: [
        'दोनों नितंब जमीन पर बराबर टिके रहें, पीछे वाले हाथ पर सारा वजन न डालें',
        'सांस भरकर रीढ़ लंबी करें और सांस छोड़ते हुए कमर से घुमाव दें',
      ],
    },
    commonMistakes: {
      en: ['Slumping the lower back while forcing the neck to twist farther than the chest'],
      hi: ['कमर को गोल रखकर केवल गर्दन को जबरदस्ती पीछे मोड़ना'],
    },
    precautions: {
      en: ['Practice open gentle twist if pregnant or recovering from spinal disc injury'],
      hi: ['गर्भावस्था या रीढ़ की चोट में हल्का और खुला घुमाव ही करें'],
    },
    beginnerVariation: {
      en: 'Keep the bottom leg extended straight forward instead of tucking the heel under.',
      hi: 'शुरुआत में नीचे वाले पैर को मोड़ने के बजाय सामने सीधा फैलाकर रखें।',
    },
    advancedVariation: {
      en: 'Thread arm inside lifted knee and clasp hands behind back in a full bind.',
      hi: 'घुटने के बाहर से हाथ निकालकर पीठ के पीछे दूसरे हाथ को पकड़ें।',
    },
    breathingGuide: {
      en: 'Inhale to grow taller; exhale to deepen the twist from the waist.',
      hi: 'सांस भरकर सीधा उठें और सांस छोड़ते हुए नाभि से घुमाव बढ़ाएं।',
    },
  },

  shavasana: {
    benefits: {
      en: [
        'Integrates the nervous system benefits of your entire yoga practice',
        'Lowers heart rate, reduces cortisol, and induces deep restorative relaxation',
      ],
      hi: [
        'पूरे योग अभ्यास के लाभ को शरीर और मन में समाहित करता है',
        'हृदय गति और तनाव कम कर गहरी मानसिक शांति देता है',
      ],
    },
    alignment: {
      en: [
        'Lie symmetrically on your back with feet falling naturally outward',
        'Rest arms comfortably away from sides, palms open upward, shoulder blades tucked flat',
      ],
      hi: [
        'पीठ के बल बिल्कुल सीधे लेट जाएं और पैरों को स्वाभाविक रूप से बाहर गिरने दें',
        'हाथों को शरीर से थोड़ी दूरी पर हथेलियां ऊपर रखते हुए ढीला छोड़ें',
      ],
    },
    commonMistakes: {
      en: ['Fidgeting or skipping Shavasana altogether after active poses'],
      hi: ['जल्दबाजी में शवासन को छोड़ देना या बार-बार हिलना'],
    },
    precautions: {
      en: ['Place a bolster under knees if lower back feels strained flat on floor'],
      hi: ['कमर में हल्का दर्द महसूस हो तो घुटनों के नीचे तकिया रख लें'],
    },
    beginnerVariation: {
      en: 'Keep knees bent with feet wide and knees resting lightly together.',
      hi: 'शुरुआत में घुटनों को मोड़कर और आपस में टिकाकर भी विश्राम कर सकते हैं।',
    },
    advancedVariation: {
      en: 'Practice systematic Yoga Nidra body-scan awareness for 5–10 minutes without falling asleep.',
      hi: 'बिना सोए हुए 5-10 मिनट तक प्रत्येक अंग पर सजगता (योग निद्रा) का अभ्यास करें।',
    },
    breathingGuide: {
      en: 'Completely effortless, natural breath; observe each exhale releasing weight into the earth.',
      hi: 'बिल्कुल सहज और प्राकृतिक श्वास लें; हर प्रश्वास के साथ शरीर जमीन पर छोड़ें।',
    },
  },

  'surya-namaskar': {
    benefits: {
      en: [
        'Conditions the entire musculoskeletal system and cardiovascular endurance in 12 seamless postures',
        'Synchronizes breath with dynamic movement to awaken energy and warmth',
      ],
      hi: [
        '12 आसनों की श्रृंखला से पूरे शरीर की मांसपेशियों और हृदय को सशक्त बनाता है',
        'सांस और गति के तालमेल से शरीर में ऊर्जा, लचीलापन और स्फूर्ति लाता है',
      ],
    },
    alignment: {
      en: [
        'Move rhythmically between postures—never rush transitions or skip breath cues',
        'Keep knees tracking safely in lunges and shoulders stacked cleanly over wrists in Plank',
      ],
      hi: [
        'प्रत्येक आसन के बीच सांस की लय के साथ सहजता से बदलें',
        'प्लैंक और लंज में घुटनों व कलाइयों का सही संरेखण बनाए रखें',
      ],
    },
    commonMistakes: {
      en: ['Holding breath during fast transitions or letting hips sag in Plank'],
      hi: ['तेज गति में सांस रोक लेना या प्लैंक में कमर को नीचे लटका देना'],
    },
    precautions: {
      en: ['Modify with knees-down Chaturanga or slower pace if fatigued or recovering from injury'],
      hi: ['थकान या कमजोरी महसूस हो तो धीमी गति से और घुटनों के सहारे अभ्यास करें'],
    },
    beginnerVariation: {
      en: 'Step one foot back at a time and lower knees to the mat before lowering chest.',
      hi: 'शुरुआत में एक-एक पैर पीछे ले जाएं और छाती झुकाने से पहले घुटने चटाई पर टिकाएं।',
    },
    advancedVariation: {
      en: 'Flow smoothly through 6–12 rhythmic rounds matching one breath per posture.',
      hi: 'प्रत्येक मुद्रा को एक सांस से जोड़ते हुए 6 से 12 चक्र निरंतर करें।',
    },
    breathingGuide: {
      en: 'Inhale on upward/opening poses; exhale on forward folds and downward transitions.',
      hi: 'ऊपर उठने व छाती खोलने वाले आसनों में श्वास लें, आगे झुकने वाले आसनों में श्वास छोड़ें।',
    },
  },

  uttanasana: {
    benefits: {
      en: [
        'Releases tension in hamstrings, calves, lower back, and neck',
        'Increases fresh blood flow toward the brain and reduces mental fatigue',
      ],
      hi: [
        'जांघों के पीछे, पिंडलियों, कमर और गर्दन के तनाव को दूर करता है',
        'मस्तिष्क में रक्त संचार बढ़ाकर मानसिक थकान कम करता है',
      ],
    },
    alignment: {
      en: [
        'Pivot forward from hip joints rather than rounding the waist',
        'Let crown of head hang heavy toward the floor while knees stay micro-soft',
      ],
      hi: [
        'कमर मोड़ने के बजाय कूल्हों के जोड़ से आगे झुकें',
        'सिर और गर्दन को पूरी तरह ढीला नीचे लटकने दें',
      ],
    },
    commonMistakes: {
      en: ['Locking knees rigidly backward and pulling forcefully on calves'],
      hi: ['घुटनों को सख्त लॉक कर लेना और पैरों को जबरदस्ती खींचना'],
    },
    precautions: {
      en: ['Rise slowly with bent knees to avoid dizziness if blood pressure is low'],
      hi: ['निम्न रक्तचाप हो तो घुटने मोड़कर बहुत धीरे-धीरे ऊपर उठें'],
    },
    beginnerVariation: {
      en: 'Bend knees generously so torso rests comfortably on thighs, or place hands on yoga blocks.',
      hi: 'शुरुआत में घुटने मोड़कर पेट को जांघों पर टिकाएं या हाथों के नीचे ब्लॉक रखें।',
    },
    advancedVariation: {
      en: 'Keep legs straight, shift weight slightly forward into balls of feet, and clasp behind ankles.',
      hi: 'पैरों को सीधा रखकर वजन हल्का सा पंजों की ओर लाएं और टखनों के पीछे पकड़ें।',
    },
    breathingGuide: {
      en: 'Inhale halfway lift to lengthen spine; exhale folding softly down.',
      hi: 'सांस भरकर रीढ़ को आधा सीधा करें और सांस छोड़ते हुए नीचे झुकें।',
    },
  },

  marjariasana: {
    benefits: {
      en: [
        'Mobilizes and lubricates every vertebra along the spinal column',
        'Relieves lower-back stiffness and coordinates deep breathing smoothly',
      ],
      hi: [
        'रीढ़ की प्रत्येक कशेरुका को लचीला और स्वस्थ बनाता है',
        'पीठ व गर्दन की जकड़न दूर करता है और श्वास को गहरा बनाता है',
      ],
    },
    alignment: {
      en: [
        'Align wrists directly beneath shoulders and knees directly beneath hips',
        'Initiate each spinal wave from the tailbone, ending softly at the crown of the head',
      ],
      hi: [
        'कलाइयां कंधों के ठीक नीचे और घुटने कूल्हों के ठीक नीचे रखें',
        'प्रत्येक गति की शुरुआत निचली कमर से करते हुए धीरे-धीरे गर्दन तक ले जाएं',
      ],
    },
    commonMistakes: {
      en: ['Moving only the neck rapidly while keeping the mid-back rigid'],
      hi: ['पीठ को स्थिर रखकर केवल गर्दन को तेजी से ऊपर-नीचे करना'],
    },
    precautions: {
      en: ['Pad knees on a folded blanket or rest on forearms if wrists are sensitive'],
      hi: ['कलाई में दर्द हो तो कोहनियों पर आ जाएं या घुटनों के नीचे कंबल रखें'],
    },
    beginnerVariation: {
      en: 'Keep movements slow and gentle within a comfortable mid-range spinal curve.',
      hi: 'रीढ़ को केवल आरामदायक सीमा तक ही मोड़ें और गति धीमी रखें।',
    },
    advancedVariation: {
      en: 'Add slow pelvic circles or Thread-the-Needle shoulder twists between cycles.',
      hi: 'चक्रों के बीच कंधों और कमर का अतिरिक्त खिंचाव जोड़ें।',
    },
    breathingGuide: {
      en: 'Inhale lifting tailbone and chest (Cow); exhale rounding spine high (Cat).',
      hi: 'सांस भरते हुए कमर नीचे व सिर ऊपर (गाय मुद्रा); सांस छोड़ते हुए पीठ ऊपर गोल करें (बिल्ली मुद्रा)।',
    },
  },
};

export function getPoseTrainingDetails(poseId: string): PoseTrainingDetails | undefined {
  if (!poseId) return undefined;
  return POSE_TRAINING_DETAILS[poseId.toLowerCase().trim()];
}
