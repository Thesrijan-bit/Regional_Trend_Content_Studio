
(function () {
  'use strict';

  var MOCK_TRENDS = [
    {
      id: 1,
      region: 'Delhi',
      category: 'Gaming',
      audience: ['Gen Z', 'Students'],
      momentum: 'Emerging',
      title: 'Budget gaming phone setups',
      why: 'Festive sales and campus tournaments are pushing interest in phones that run BGMI without a flagship price.',
      updatedHoursAgo: 3,
      ideas: [
        {
          id: '1-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'Best gaming phone under ₹20,000 in Delhi right now?',
          caption: 'We tested three festive-sale phones on campus Wi-Fi so you can spend the refund on a cooler, not a regret.',
          hashtags: ['#BudgetGaming', '#DelhiGamers', '#BGMI']
        },
        {
          id: '1-2',
          angle: 'Myth-bust',
          format: 'Short',
          hook: 'Stop buying a cooler before you fix these three settings.',
          caption: 'A ₹400 stand and the right frame-rate cap beat a ₹2,000 RGB fan on most Connaught Place hostel desks.',
          hashtags: ['#GamingSetup', '#DelhiStudents', '#PhoneGaming']
        },
        {
          id: '1-3',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'The 5-item Delhi hostel setup that still wins ranked.',
          caption: 'Phone, earphones, a clip-on cooler, a thumb sleeve, and one charging brick. That is the whole roster.',
          hashtags: ['#HostelSetup', '#Delhi', '#MobileGaming']
        }
      ]
    },
    {
      id: 2,
      region: 'Mumbai',
      category: 'Gaming',
      audience: ['Gen Z', 'Students'],
      momentum: 'Peaking',
      title: 'Budget gaming phone setups',
      why: 'Local cafe LANs and train-commute clips are making affordable gaming phones a status item, not a compromise.',
      updatedHoursAgo: 2,
      ideas: [
        {
          id: '2-1',
          angle: 'Relatable',
          format: 'Reel',
          hook: 'Ranked on the local train is a different sport.',
          caption: 'Mumbai commuters are building one-hand setups that survive a Virar fast. Here is the kit that actually fits a bag.',
          hashtags: ['#MumbaiGamers', '#BudgetGaming', '#LocalTrain']
        },
        {
          id: '2-2',
          angle: 'Educational',
          format: 'Short',
          hook: 'Under ₹25,000 and it still holds 90fps. Here is the catch.',
          caption: 'The phone is fine. The charger you bought at the station is why it thermal-throttles at Andheri.',
          hashtags: ['#Mumbai', '#PhoneGaming', '#FestiveSale']
        },
        {
          id: '2-3',
          angle: 'Behind-the-scenes',
          format: 'Story',
          hook: 'Inside a Bandra cafe LAN that costs less than a movie ticket.',
          caption: 'Four phones, one extension board, and a truce about who brings the earphones. This is the new Friday plan.',
          hashtags: ['#CafeLAN', '#MumbaiStudents', '#BGMI']
        }
      ]
    },
    {
      id: 3,
      region: 'Bengaluru',
      category: 'Gaming',
      audience: ['Gen Z', 'Working Professionals'],
      momentum: 'Emerging',
      title: 'Budget gaming phone setups',
      why: 'After-work scrims in Koramangala are full of people who will not buy a console but will tune a mid-range phone.',
      updatedHoursAgo: 5,
      ideas: [
        {
          id: '3-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'Your office laptop is not your gaming rig. This phone is.',
          caption: 'A Bengaluru after-work setup that lives in a backpack and still looks decent on a Monday stand-up.',
          hashtags: ['#Bengaluru', '#BudgetGaming', '#AfterWork']
        },
        {
          id: '3-2',
          angle: 'Funny',
          format: 'Short',
          hook: 'POV: the sprint ended and the lobby started.',
          caption: 'We asked three Koramangala engineers what they unplug first. Nobody said Slack.',
          hashtags: ['#Koramangala', '#TechLife', '#PhoneGaming']
        },
        {
          id: '3-3',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'Desk-to-lobby in four accessories under ₹1,500.',
          caption: 'Clip cooler, braided cable, low-profile grip, and a pouch that does not scream gaming in the office.',
          hashtags: ['#GamingSetup', '#BengaluruGamers', '#WorkLife']
        }
      ]
    },
    {
      id: 4,
      region: 'Delhi',
      category: 'Food',
      audience: ['Gen Z', 'Creators'],
      momentum: 'Peaking',
      title: 'Midnight street-food crawls',
      why: 'Post-exam and post-shoot crowds are lining up in Chandni Chowk and Hudson Lane well after midnight.',
      updatedHoursAgo: 1,
      ideas: [
        {
          id: '4-1',
          angle: 'POV',
          format: 'Reel',
          hook: 'Delhi does not close. It changes menus.',
          caption: 'A three-stop crawl from kebabs to jaleba that only works if you leave the house after 11.',
          hashtags: ['#DelhiFood', '#MidnightCrawl', '#StreetFood']
        },
        {
          id: '4-2',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'Four stalls worth losing sleep for this week.',
          caption: 'Save this before the weekend queue makes the momo guy famous for the wrong reason: the wait.',
          hashtags: ['#DelhiNights', '#FoodCrawl', '#HudsonLane']
        },
        {
          id: '4-3',
          angle: 'Behind-the-scenes',
          format: 'Short',
          hook: 'The aunty who sells chai after the metro shuts.',
          caption: 'Creators keep filming the paratha. The real character is the thermos that has outlasted three governments.',
          hashtags: ['#ChandniChowk', '#DelhiCreators', '#NightMarket']
        }
      ]
    },
    {
      id: 5,
      region: 'Mumbai',
      category: 'Food',
      audience: ['Gen Z', 'Students'],
      momentum: 'Emerging',
      title: 'Midnight street-food crawls',
      why: 'Marine Drive and late local-train exits are turning pav bhaji and frankie stalls into scheduled night plans.',
      updatedHoursAgo: 4,
      ideas: [
        {
          id: '5-1',
          angle: 'Relatable',
          format: 'Reel',
          hook: 'The last local dropped you. Dinner has not.',
          caption: 'Three Mumbai stalls that are better at 12:30 than at 8, and the one line you should not stand in.',
          hashtags: ['#MumbaiFood', '#MidnightCrawl', '#StreetFood']
        },
        {
          id: '5-2',
          angle: 'Educational',
          format: 'Short',
          hook: 'How to split a vada pav crawl across four people.',
          caption: 'Order one extra chilli and nobody has to pretend they are still hungry at stall three.',
          hashtags: ['#VadaPav', '#MumbaiStudents', '#FoodCrawl']
        },
        {
          id: '5-3',
          angle: 'Funny',
          format: 'Story',
          hook: 'Rating frankies by how well they survive a rickshaw.',
          caption: 'Structural integrity is a cuisine. Mumbai students have the peer-reviewed data.',
          hashtags: ['#MumbaiNights', '#Frankie', '#GenZFood']
        }
      ]
    },
    {
      id: 6,
      region: 'Chennai',
      category: 'Food',
      audience: ['Gen Z', 'Parents'],
      momentum: 'Peaking',
      title: 'Midnight street-food crawls',
      why: 'Late-night bajji and kothu spots near T. Nagar are drawing both college groups and families after movie shows.',
      updatedHoursAgo: 6,
      ideas: [
        {
          id: '6-1',
          angle: 'Listicle',
          format: 'Reel',
          hook: 'Chennai after the last show: three plates, one filter coffee.',
          caption: 'A family-friendly crawl that still feels like a night out, not a food-court errand.',
          hashtags: ['#ChennaiFood', '#MidnightCrawl', '#TNagar']
        },
        {
          id: '6-2',
          angle: 'Educational',
          format: 'Carousel',
          hook: 'What to order if half the table wants mild.',
          caption: 'Parents and Gen Z can share a crawl if you split the chilli on purpose. Here is the order that works.',
          hashtags: ['#Chennai', '#StreetFood', '#FamilyNight']
        },
        {
          id: '6-3',
          angle: 'POV',
          format: 'Short',
          hook: 'The bajji stall that knows your movie timing.',
          caption: 'They start the oil when the credits roll. That is the only reservation system that matters.',
          hashtags: ['#ChennaiNights', '#Bajji', '#FoodReels']
        }
      ]
    },
    {
      id: 7,
      region: 'Bengaluru',
      category: 'Tech & AI',
      audience: ['Students', 'Working Professionals'],
      momentum: 'Peaking',
      title: 'AI study copilots for exams',
      why: 'Hostel groups and office upskillers are sharing prompt stacks that turn messy notes into mock tests overnight.',
      updatedHoursAgo: 2,
      ideas: [
        {
          id: '7-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'Paste your notes. Get a mock test before chai cools.',
          caption: 'The Bengaluru prompt stack students are actually using — and the one line that stops the model from inventing facts.',
          hashtags: ['#Bengaluru', '#AIStudy', '#ExamPrep']
        },
        {
          id: '7-2',
          angle: 'Myth-bust',
          format: 'Carousel',
          hook: 'AI will not sit the paper. It will show you the page you skipped.',
          caption: 'A 4-slide workflow for working professionals revising after stand-up, not instead of it.',
          hashtags: ['#TechAndAI', '#Upskilling', '#StudyTok']
        },
        {
          id: '7-3',
          angle: 'Behind-the-scenes',
          format: 'Short',
          hook: 'Our hostel group chat is a syllabus now.',
          caption: 'Three prompts, one shared doc, zero all-nighters that start at 2 a.m. with a blank page.',
          hashtags: ['#Students', '#AITools', '#BengaluruTech']
        }
      ]
    },
    {
      id: 8,
      region: 'New York',
      category: 'Tech & AI',
      audience: ['Students', 'Creators'],
      momentum: 'Emerging',
      title: 'AI study copilots for exams',
      why: 'Campus creators are filming “grade the prompt” clips as midterms push AI tutors from novelty to nightly habit.',
      updatedHoursAgo: 8,
      ideas: [
        {
          id: '8-1',
          angle: 'Educational',
          format: 'Short',
          hook: 'The prompt that quizzes you instead of summarizing you to sleep.',
          caption: 'New York students are flipping copilots from answer machines into examiners. Steal the template.',
          hashtags: ['#NYCStudents', '#AIStudy', '#Midterms']
        },
        {
          id: '8-2',
          angle: 'POV',
          format: 'Reel',
          hook: 'POV: your notes finally talk back.',
          caption: 'A creator-friendly walkthrough you can film at a library desk without showing anyone else’s screen.',
          hashtags: ['#NewYork', '#StudyWithMe', '#AITools']
        },
        {
          id: '8-3',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'Three copilots, one rule: cite the slide or skip the answer.',
          caption: 'How campus creators keep AI study clips useful and honest before the comments do it for them.',
          hashtags: ['#Creators', '#ExamPrep', '#TechAndAI']
        }
      ]
    },
    {
      id: 9,
      region: 'London',
      category: 'Tech & AI',
      audience: ['Students', 'Working Professionals'],
      momentum: 'Emerging',
      title: 'AI study copilots for exams',
      why: 'Evening-class commuters are using short AI drills between Tube stops instead of rereading entire decks.',
      updatedHoursAgo: 7,
      ideas: [
        {
          id: '9-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'One Tube stop. Five questions. That is the revision.',
          caption: 'A London commuter workflow that fits between Bank and London Bridge without opening a laptop.',
          hashtags: ['#London', '#AIStudy', '#CommuteLearning']
        },
        {
          id: '9-2',
          angle: 'Relatable',
          format: 'Short',
          hook: 'You do not need another 40-page summary.',
          caption: 'Working professionals sitting professional exams are asking for drills, not essays. Here is the prompt.',
          hashtags: ['#LondonProfessionals', '#ExamPrep', '#AITools']
        },
        {
          id: '9-3',
          angle: 'Myth-bust',
          format: 'Carousel',
          hook: 'If it cannot point at your notes, it is guessing.',
          caption: 'Four checks London students use before they trust a copilot answer in a seminar.',
          hashtags: ['#Students', '#TechAndAI', '#StudySmart']
        }
      ]
    },
    {
      id: 10,
      region: 'Mumbai',
      category: 'Fashion',
      audience: ['Working Professionals', 'Creators'],
      momentum: 'Peaking',
      title: 'Quiet luxury workwear',
      why: 'Bandra and BKC creators are swapping logo-heavy outfits for tailored neutrals that read expensive on camera and in meetings.',
      updatedHoursAgo: 3,
      ideas: [
        {
          id: '10-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'The meeting outfit that still looks like a thumbnail.',
          caption: 'Three Mumbai tailors’ tricks that make a simple shirt look considered, not costly-for-the-sake-of-it.',
          hashtags: ['#QuietLuxury', '#MumbaiFashion', '#Workwear']
        },
        {
          id: '10-2',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'Five neutrals. One week of shoots. No logo in sight.',
          caption: 'A capsule that survives monsoon humidity and a client call without a costume change.',
          hashtags: ['#CapsuleWardrobe', '#Bandra', '#Creators']
        },
        {
          id: '10-3',
          angle: 'Behind-the-scenes',
          format: 'Short',
          hook: 'What I stopped wearing the week brands started sliding into DMs.',
          caption: 'Quiet does not mean boring. It means the cut is doing the talking in every frame.',
          hashtags: ['#MumbaiCreators', '#OfficeStyle', '#FashionReels']
        }
      ]
    },
    {
      id: 11,
      region: 'London',
      category: 'Fashion',
      audience: ['Working Professionals', 'Gen Z'],
      momentum: 'Peaking',
      title: 'Quiet luxury workwear',
      why: 'City commuters are remixing high-street tailoring into logo-free uniforms that photograph well in grey weather.',
      updatedHoursAgo: 5,
      ideas: [
        {
          id: '11-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'Grey skies, no logos, still the best-dressed on the platform.',
          caption: 'The London workwear formula Gen Z is borrowing from people who have commuted longer than they have.',
          hashtags: ['#LondonFashion', '#QuietLuxury', '#Workwear']
        },
        {
          id: '11-2',
          angle: 'Relatable',
          format: 'Short',
          hook: 'Your coat is the outfit. Everything else should disappear.',
          caption: 'One coat, two shirts, shoes that can do a pub and a presentation. The week is handled.',
          hashtags: ['#London', '#GenZStyle', '#CapsuleWardrobe']
        },
        {
          id: '11-3',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'High-street pieces that look quiet, not cheap.',
          caption: 'Where the money should go: fabric and shoes. Where it should not: a visible mark on the chest.',
          hashtags: ['#HighStreet', '#OfficeStyle', '#LondonCreators']
        }
      ]
    },
    {
      id: 12,
      region: 'Dubai',
      category: 'Fashion',
      audience: ['Working Professionals', 'Creators'],
      momentum: 'Emerging',
      title: 'Quiet luxury workwear',
      why: 'Creators who film between DIFC meetings are dropping flash for breathable tailoring that survives the heat and the lobby.',
      updatedHoursAgo: 9,
      ideas: [
        {
          id: '12-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'Luxury that does not melt between the car and the lobby.',
          caption: 'Dubai workwear is shifting to lighter cloth and fewer logos. Here is the heat-proof version.',
          hashtags: ['#DubaiFashion', '#QuietLuxury', '#DIFC']
        },
        {
          id: '12-2',
          angle: 'Behind-the-scenes',
          format: 'Short',
          hook: 'The outfit I can film in and walk into a meeting in.',
          caption: 'Creators here do not get a costume change. The clothes have to do both jobs.',
          hashtags: ['#DubaiCreators', '#Workwear', '#ContentDay']
        },
        {
          id: '12-3',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'Four fabrics that look expensive and breathe.',
          caption: 'Skip the shine. These are the textures showing up in this week’s Dubai outfit clips.',
          hashtags: ['#Dubai', '#OfficeStyle', '#FashionTips']
        }
      ]
    },
    {
      id: 13,
      region: 'Delhi',
      category: 'Fitness',
      audience: ['Gen Z', 'Working Professionals'],
      momentum: 'Emerging',
      title: '15-minute home strength',
      why: 'Bad air days and packed gyms are pushing short balcony and living-room strength sessions into morning routines.',
      updatedHoursAgo: 4,
      ideas: [
        {
          id: '13-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'AQI is ugly. Your 15 minutes do not have to be.',
          caption: 'A no-equipment Delhi session you can finish before the kettle boils. Three rounds, one mat.',
          hashtags: ['#DelhiFitness', '#HomeWorkout', '#15MinuteWorkout']
        },
        {
          id: '13-2',
          angle: 'Relatable',
          format: 'Short',
          hook: 'The gym is 40 minutes away. The floor is right here.',
          caption: 'Working professionals are stacking this between calls. No shower negotiation required if you keep it easy.',
          hashtags: ['#DeskWorkout', '#Delhi', '#StrengthTraining']
        },
        {
          id: '13-3',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'Save this for the next dust-advisory morning.',
          caption: 'Squat, hinge, push, carry. Four patterns that cover a week of short sessions.',
          hashtags: ['#GenZFitness', '#NoEquipment', '#MorningRoutine']
        }
      ]
    },
    {
      id: 14,
      region: 'New York',
      category: 'Fitness',
      audience: ['Working Professionals', 'Parents'],
      momentum: 'Peaking',
      title: '15-minute home strength',
      why: 'Apartment workouts are peaking among people who cannot spare a commute to the gym before school runs and stand-ups.',
      updatedHoursAgo: 2,
      ideas: [
        {
          id: '14-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'Fifteen minutes, one hallway, real strength.',
          caption: 'The New York apartment circuit parents are doing while the pasta water boils.',
          hashtags: ['#NYCFitness', '#HomeWorkout', '#15MinuteWorkout']
        },
        {
          id: '14-2',
          angle: 'Relatable',
          format: 'Short',
          hook: 'You do not need a gym that costs more than your MetroCard.',
          caption: 'A professional’s lunch-break version that leaves enough time to eat the lunch.',
          hashtags: ['#NewYork', '#StrengthTraining', '#WorkdayWellness']
        },
        {
          id: '14-3',
          angle: 'POV',
          format: 'Story',
          hook: 'POV: the kids ate. You still trained.',
          caption: 'Parents are filming the follow-along because a class across town is a fantasy on weeknights.',
          hashtags: ['#ParentFitness', '#ApartmentWorkout', '#NYC']
        }
      ]
    },
    {
      id: 15,
      region: 'Singapore',
      category: 'Fitness',
      audience: ['Working Professionals', 'Gen Z'],
      momentum: 'Fading',
      title: '15-minute home strength',
      why: 'The format is cooling off as people drift back to condo gyms, but the short follow-alongs still circulate in office chats.',
      updatedHoursAgo: 20,
      ideas: [
        {
          id: '15-1',
          angle: 'Myth-bust',
          format: 'Reel',
          hook: 'The 15-minute era is not over. It just left the living room.',
          caption: 'Singapore viewers are shortening gym sessions instead of skipping them. Here is the edit that still works.',
          hashtags: ['#SingaporeFitness', '#HomeWorkout', '#ShortWorkout']
        },
        {
          id: '15-2',
          angle: 'Educational',
          format: 'Carousel',
          hook: 'Keep the timer. Change the room.',
          caption: 'How to turn a fading home trend into a condo-gym finisher without filming your neighbours.',
          hashtags: ['#Singapore', '#StrengthTraining', '#GenZFitness']
        },
        {
          id: '15-3',
          angle: 'Funny',
          format: 'Short',
          hook: 'My HDB called. It wants the floor back.',
          caption: 'A polite goodbye to jump-lunges upstairs, plus the three moves that stay.',
          hashtags: ['#HDB', '#15MinuteWorkout', '#OfficeLife']
        }
      ]
    },
    {
      id: 16,
      region: 'Chennai',
      category: 'News',
      audience: ['Students', 'Parents'],
      momentum: 'Emerging',
      title: 'City news in 60 seconds',
      why: 'Exam-season parents and students want civic updates — water, buses, results — without a half-hour bulletin.',
      updatedHoursAgo: 1,
      ideas: [
        {
          id: '16-1',
          angle: 'Educational',
          format: 'Short',
          hook: 'Chennai, in one minute, before you leave the house.',
          caption: 'Water timing, bus diversion, one exam notice. If it does not change your day, it does not make the cut.',
          hashtags: ['#Chennai', '#CityNews', '#60Seconds']
        },
        {
          id: '16-2',
          angle: 'Listicle',
          format: 'Reel',
          hook: 'Three headlines parents actually forward.',
          caption: 'A template for student creators covering civic news without sounding like a studio desk.',
          hashtags: ['#ChennaiNews', '#Students', '#Explainers']
        },
        {
          id: '16-3',
          angle: 'Behind-the-scenes',
          format: 'Story',
          hook: 'How I verify a forward before I stitch it.',
          caption: 'The 20-second check that keeps a one-minute news reel from becoming the rumour.',
          hashtags: ['#MediaLiteracy', '#TamilNadu', '#LocalNews']
        }
      ]
    },
    {
      id: 17,
      region: 'Kolkata',
      category: 'News',
      audience: ['Working Professionals', 'Parents'],
      momentum: 'Peaking',
      title: 'City news in 60 seconds',
      why: 'Office groups are sharing one-minute explainers on traffic, weather, and local policy instead of long opinion clips.',
      updatedHoursAgo: 3,
      ideas: [
        {
          id: '17-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'Kolkata today, before the first meeting invite.',
          caption: 'Rain, a road closure, and one policy line — timed so a commuter can hear it between floors.',
          hashtags: ['#Kolkata', '#CityNews', '#60Seconds']
        },
        {
          id: '17-2',
          angle: 'Relatable',
          format: 'Short',
          hook: 'If it does not affect the school run or the office cab, skip it.',
          caption: 'Parents and professionals want the same minute. This is the edit order that serves both.',
          hashtags: ['#KolkataNews', '#Parents', '#Commute']
        },
        {
          id: '17-3',
          angle: 'POV',
          format: 'Story',
          hook: 'POV: you are the newsroom in the family WhatsApp.',
          caption: 'A calm script for explaining a local update without starting a debate in the replies.',
          hashtags: ['#LocalNews', '#WorkingProfessionals', '#Explainers']
        }
      ]
    },
    {
      id: 18,
      region: 'Hyderabad',
      category: 'News',
      audience: ['Students', 'Creators'],
      momentum: 'Emerging',
      title: 'City news in 60 seconds',
      why: 'Campus creators are packaging ORR traffic, results, and startup-city policy into clips that finish before the skip.',
      updatedHoursAgo: 6,
      ideas: [
        {
          id: '18-1',
          angle: 'Educational',
          format: 'Short',
          hook: 'Hyderabad in 60 seconds, no studio voice required.',
          caption: 'One map, one sentence on why it matters, one thing to do. That is the whole format.',
          hashtags: ['#Hyderabad', '#CityNews', '#60Seconds']
        },
        {
          id: '18-2',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'The only three local beats worth a daily reel.',
          caption: 'Traffic, campus notices, and one civic decision. Everything else can wait for the weekend thread.',
          hashtags: ['#HyderabadCreators', '#Students', '#LocalNews']
        },
        {
          id: '18-3',
          angle: 'Behind-the-scenes',
          format: 'Reel',
          hook: 'I film the explainer on the way to class.',
          caption: 'A creator workflow that uses the metro announcement as the cold open, not background noise.',
          hashtags: ['#HitechCity', '#Explainers', '#NewsReels']
        }
      ]
    },
    {
      id: 19,
      region: 'Pune',
      category: 'Gaming',
      audience: ['Gen Z', 'Students'],
      momentum: 'Emerging',
      title: 'Campus LAN night comebacks',
      why: 'Hostels around FC Road are reviving Saturday LAN nights as a cheaper plan than another cafe bill.',
      updatedHoursAgo: 5,
      ideas: [
        {
          id: '19-1',
          angle: 'Relatable',
          format: 'Reel',
          hook: 'The LAN is back and the mess timer is the final boss.',
          caption: 'Pune hostels are plugging in again. Here is how they split snacks, switches, and who brings the extension.',
          hashtags: ['#Pune', '#CampusLAN', '#StudentLife']
        },
        {
          id: '19-2',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'A six-person LAN that does not trip the hostel meter.',
          caption: 'Devices, a playlist, and a lights-out rule. Save this before Saturday turns into an argument.',
          hashtags: ['#PuneStudents', '#GamingNight', '#GenZ']
        },
        {
          id: '19-3',
          angle: 'Funny',
          format: 'Short',
          hook: 'We said one more match. The sun disagreed.',
          caption: 'A recap format for the group chat that doubles as a recruitment poster for next week.',
          hashtags: ['#FCRoad', '#LANParty', '#BGMI']
        }
      ]
    },
    {
      id: 20,
      region: 'Tokyo',
      category: 'Fashion',
      audience: ['Gen Z', 'Creators'],
      momentum: 'Peaking',
      title: 'Capsule wardrobe restocks',
      why: 'Seasonal drops are driving creators to film “one in, one out” restocks instead of full haul videos.',
      updatedHoursAgo: 4,
      ideas: [
        {
          id: '20-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'One piece in. One piece out. The closet stays the same size.',
          caption: 'Tokyo creators are treating restocks like edits, not shopping sprees. The rule is the content.',
          hashtags: ['#TokyoFashion', '#CapsuleWardrobe', '#GenZStyle']
        },
        {
          id: '20-2',
          angle: 'POV',
          format: 'Short',
          hook: 'POV: the haul is a single shirt and a better reason.',
          caption: 'Show the piece it replaces. That is the frame people save.',
          hashtags: ['#Tokyo', '#SlowFashion', '#Creators']
        },
        {
          id: '20-3',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'Three restock questions before you tap buy.',
          caption: 'Does it work with the coat you already own, the shoes you actually walk in, and the week you actually have?',
          hashtags: ['#WardrobeEdit', '#JapanStyle', '#FashionReels']
        }
      ]
    },
    {
      id: 21,
      region: 'Solan',
      category: 'Food',
      audience: ['Gen Z', 'Parents'],
      momentum: 'Emerging',
      title: 'Hill-station cafe crawls',
      why: 'Weekend traffic up from the plains is turning small Solan cafes into stop-worthy clips, not just a pit stop.',
      updatedHoursAgo: 8,
      ideas: [
        {
          id: '21-1',
          angle: 'Listicle',
          format: 'Reel',
          hook: 'Three Solan cafes worth leaving the highway for.',
          caption: 'A crawl that works for a college car and a family stop, with one order that is not another maggi plate.',
          hashtags: ['#Solan', '#HillStation', '#CafeCrawl']
        },
        {
          id: '21-2',
          angle: 'Educational',
          format: 'Carousel',
          hook: 'What to book, what to walk into, what to skip on a Sunday.',
          caption: 'Parents want a table. Gen Z wants the view. This order of stops gives both a win.',
          hashtags: ['#Himachal', '#WeekendTrip', '#SolanFood']
        },
        {
          id: '21-3',
          angle: 'POV',
          format: 'Short',
          hook: 'The siddu arrived before the fog lifted.',
          caption: 'Film the steam, mention the wait, and tell people which turn to take. That is the whole review.',
          hashtags: ['#MountainCafes', '#FoodReels', '#NorthIndia']
        }
      ]
    },
    {
      id: 22,
      region: 'Global',
      category: 'Tech & AI',
      audience: ['Creators', 'Working Professionals'],
      momentum: 'Peaking',
      title: 'Open-source agent weekends',
      why: 'Builders everywhere are spending Saturdays wiring small agents to real chores — inboxes, clips, and research digests.',
      updatedHoursAgo: 2,
      ideas: [
        {
          id: '22-1',
          angle: 'Educational',
          format: 'Reel',
          hook: 'Give it one job this weekend. Not your whole business.',
          caption: 'The global pattern in agent demos right now: a narrow task, a visible before-and-after, and the repo in the caption.',
          hashtags: ['#AIAgents', '#OpenSource', '#BuildInPublic']
        },
        {
          id: '22-2',
          angle: 'Behind-the-scenes',
          format: 'Short',
          hook: 'Saturday, one repo, one annoying chore gone.',
          caption: 'Working professionals are filming the failure first. The working demo hits harder after the error log.',
          hashtags: ['#TechAndAI', '#WeekendBuild', '#Creators']
        },
        {
          id: '22-3',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'Four chores small agents are actually finishing.',
          caption: 'Inbox triage, clip captions, meeting notes, and a research digest. If it needs taste, keep a human in the loop.',
          hashtags: ['#GlobalTech', '#AIWorkflow', '#OpenSource']
        }
      ]
    },
    {
      id: 23,
      region: 'London',
      category: 'Food',
      audience: ['Gen Z', 'Creators'],
      momentum: 'Fading',
      title: 'Market snack rankings',
      why: 'Borough-style ranking clips are slipping as audiences tire of the same counter, though local twists still get saves.',
      updatedHoursAgo: 26,
      ideas: [
        {
          id: '23-1',
          angle: 'Myth-bust',
          format: 'Reel',
          hook: 'Stop ranking the same three stalls.',
          caption: 'The format is tired. The way through it is a neighbourhood market people have not already memorised.',
          hashtags: ['#LondonFood', '#MarketEats', '#FoodRankings']
        },
        {
          id: '23-2',
          angle: 'Funny',
          format: 'Short',
          hook: 'This snack did not ask to be in a tier list.',
          caption: 'Gen Z is over the dramatic pause. Cut to the bite and say what you would actually queue for again.',
          hashtags: ['#London', '#StreetFood', '#CreatorTips']
        },
        {
          id: '23-3',
          angle: 'Listicle',
          format: 'Carousel',
          hook: 'A ranking people can cook from, not just watch.',
          caption: 'Include the price, the queue, and the order for two. Saves are coming from planners, not from scorers.',
          hashtags: ['#BoroughMarket', '#FoodReels', '#GenZFood']
        }
      ]
    },
    {
      id: 24,
      region: 'Dubai',
      category: 'Fitness',
      audience: ['Working Professionals', 'Gen Z'],
      momentum: 'Peaking',
      title: 'Sunrise desert run clubs',
      why: 'Before-heat run clubs are filling up as professionals and newer residents treat the start line as a social calendar.',
      updatedHoursAgo: 3,
      ideas: [
        {
          id: '24-1',
          angle: 'POV',
          format: 'Reel',
          hook: 'The meeting can wait. The sun will not.',
          caption: 'Dubai run clubs are the new networking, except you earn the coffee. Here is the 6 a.m. etiquette.',
          hashtags: ['#DubaiFitness', '#RunClub', '#SunriseRun']
        },
        {
          id: '24-2',
          angle: 'Educational',
          format: 'Carousel',
          hook: 'What to carry when the pretty start turns into real heat.',
          caption: 'Water, a layer you can tie on, and a pace that lets a beginner finish. The caption people save is the checklist.',
          hashtags: ['#Dubai', '#Running', '#WorkingProfessionals']
        },
        {
          id: '24-3',
          angle: 'Relatable',
          format: 'Short',
          hook: 'I came for the skyline and stayed for the group chat.',
          caption: 'Gen Z is joining because the club posts the route, not because anyone promised a personal best.',
          hashtags: ['#GenZFitness', '#DesertRun', '#DubaiCreators']
        }
      ]
    }
  ];

  window.TrendData = {
    MOCK_TRENDS: MOCK_TRENDS
  };
})();
