// Copy a complete block, including its trailing comma. Give it a unique id.
// Use destination slugs from destinations.js. One entry in days = one day.
const packageList = [
  {
    "id": "kashmir-valley-classic",
    "enabled": true,
    "name": "Kashmir Valley Classic",
    "region": "Kashmir",
    "image": "pahalgam.jpg",
    "caption": "Pahalgam, Kashmir",
    "destinations": [
      "srinagar",
      "gulmarg",
      "pahalgam",
      "sonamarg"
    ],
    "route": "Srinagar · Gulmarg · Pahalgam · Sonamarg",
    "summary": "Drift past houseboats on Dal Lake, follow the Lidder River to Pahalgam and explore the meadows of Sonamarg on a day trip.",
    "overview": "Use Srinagar as a base for day trips. The night in Pahalgam breaks up the drives and leaves the next morning free for Betaab Valley.",
    "ideal": "First-time visitors and families",
    "from": "Srinagar",
    "to": "Srinagar",
    "stays": "4 nights in Srinagar and 1 in Pahalgam",
    "tip": "Ask about advance gondola tickets and the separate local cab for Betaab Valley.",
    "days": [
      "Arrive in Srinagar and take an evening shikara ride on Dal Lake.",
      "Drive to Gulmarg for meadow walks or a gondola ride with advance tickets. Return to Srinagar.",
      "Follow the Lidder River to Pahalgam and stay overnight.",
      "Explore Betaab Valley with a local cab and return to Srinagar.",
      "Take a day trip to Sonamarg for views of the Sindh Valley.",
      "Transfer to Srinagar airport."
    ]
  },

  {
    "id": "vaishno-devi-yatra",
    "enabled": true,
    "name": "Vaishno Devi Yatra",
    "region": "Jammu",
    "image": "jammu.jpg",
    "caption": "Katra, Jammu",
    "destinations": [
      "katra"
    ],
    "route": "Jammu · Katra · Bhawan",
    "summary": "Stay two nights in Katra with a full day for the walk to Vaishno Devi and darshan. The route starts and ends in Jammu.",
    "overview": "Both nights are in the same town, so you can leave your luggage at the hotel and devote the middle day to the shrine.",
    "ideal": "Pilgrims and families",
    "from": "Jammu",
    "to": "Jammu",
    "stays": "2 nights in Katra",
    "tip": "Allow time for registration on arrival. Mention any mobility needs and your train or flight times when enquiring.",
    "days": [
      "Meet in Jammu and transfer to Katra. Complete the required pilgrimage registration.",
      "Set out early for the Vaishno Devi shrine. Return to Katra after darshan.",
      "Transfer to Jammu railway station or airport."
    ]
  },

  {
    "id": "leh-nubra-pangong",
    "enabled": true,
    "name": "Leh, Nubra & Pangong",
    "region": "Ladakh",
    "image": "pangong.jpg",
    "caption": "Pangong Lake, Ladakh",
    "destinations": [
      "leh",
      "nubra-valley",
      "pangong-lake"
    ],
    "route": "Leh · Khardung La · Hunder · Pangong",
    "summary": "Ease into the altitude with two nights in Leh, then visit Diskit monastery, the dunes of Hunder and the shores of Pangong.",
    "overview": "The two nights in Nubra give you a full day around Diskit and Hunder before the journey to the lake. The last night is back in Leh.",
    "ideal": "Mountain scenery and photography",
    "from": "Leh",
    "to": "Leh",
    "stays": "3 nights in Leh, 2 in Nubra and 1 near Pangong",
    "tip": "Allow at least 48 hours in Leh before the high passes. Confirm permits, the Shyok road and seasonal lake accommodation before booking.",
    "days": [
      "Arrive in Leh and rest at your hotel.",
      "Stay in Leh for acclimatisation. Keep the day free of strenuous activity.",
      "After at least 48 hours in Leh, cross Khardung La to Nubra Valley if conditions permit.",
      "Visit Diskit monastery and the sand dunes at Hunder.",
      "Drive towards Pangong via Shyok if the road is open. Stay near the lake.",
      "Return to Leh via Chang La.",
      "Depart from Leh airport."
    ]
  },

  {
    "id": "gulmarg-getaway",
    "enabled": true,
    "name": "Gulmarg Getaway",
    "region": "Kashmir",
    "image": "gulmarg.jpg",
    "caption": "Gulmarg, Kashmir",
    "destinations": [
      "srinagar",
      "gulmarg"
    ],
    "route": "Srinagar · Gulmarg · Dal Lake",
    "summary": "Spend a night in Gulmarg with time for a gondola ride, then return to Srinagar for a houseboat stay. Gondola tickets need advance booking.",
    "overview": "A night in Gulmarg means you can explore the meadows the next morning before heading back to the lake.",
    "ideal": "Short breaks and mountain views",
    "from": "Srinagar",
    "to": "Srinagar",
    "stays": "1 night in Srinagar, 1 in Gulmarg and 1 on a houseboat",
    "tip": "Share your preferred gondola date and ask whether tickets and houseboat transfers are included in the quote.",
    "days": [
      "Arrive in Srinagar and visit Nishat Bagh.",
      "Drive to Gulmarg for a mountain stay. Reserve gondola tickets in advance.",
      "Spend the morning in Gulmarg before returning for a night on a Srinagar houseboat.",
      "Leave for Srinagar airport."
    ]
  },

  {
    "id": "kashmir-honeymoon",
    "enabled": true,
    "name": "Kashmir Honeymoon",
    "region": "Kashmir",
    "image": "dal.jpg",
    "caption": "Dal Lake, Srinagar",
    "destinations": [
      "srinagar",
      "gulmarg",
      "pahalgam"
    ],
    "route": "Dal Lake · Pahalgam · Gulmarg",
    "summary": "Pair a sunset shikara ride with two nights in Pahalgam. Spend a relaxed day in Aru Valley before heading into the hills of Gulmarg.",
    "overview": "Spend the first evening on the water, take a full day for Aru Valley and finish with time for the markets in Srinagar.",
    "ideal": "Couples and honeymoon trips",
    "from": "Srinagar",
    "to": "Srinagar",
    "stays": "1 houseboat night, 2 in Pahalgam, 1 in Gulmarg and 1 in Srinagar",
    "tip": "Mention preferred room views, private transfers and any special arrangements you would like priced separately.",
    "days": [
      "Check into a Dal Lake houseboat and enjoy a sunset shikara ride.",
      "Travel to Pahalgam through the saffron fields of Pampore.",
      "Spend a relaxed day around Aru Valley and the Lidder River.",
      "Drive to Gulmarg for a night in the mountains.",
      "Return to Srinagar and explore the old city markets.",
      "Depart from Srinagar."
    ]
  },

  {
    "id": "katra-to-kashmir",
    "enabled": true,
    "name": "Katra to Kashmir",
    "region": "Jammu",
    "image": "sonamarg.jpg",
    "caption": "Sonamarg, Kashmir",
    "destinations": [
      "srinagar",
      "gulmarg",
      "pahalgam",
      "sonamarg",
      "katra"
    ],
    "route": "Jammu · Katra · Pahalgam · Srinagar · Sonamarg",
    "summary": "Combine a pilgrimage from Katra with a stay in Pahalgam and day trips from Srinagar to Gulmarg and Sonamarg. Fly home from Srinagar.",
    "overview": "Start at the foothills in Katra and travel north through Pahalgam. Staying in Srinagar for the final three nights keeps the last two day trips flexible.",
    "ideal": "Pilgrimage and valley sightseeing",
    "from": "Jammu",
    "to": "Srinagar",
    "stays": "2 nights in Katra, 1 in Pahalgam and 3 in Srinagar",
    "tip": "Plan a late departure from Srinagar for time on Dal Lake. Ask about an alternative to Sonamarg if the road closes.",
    "days": [
      "Transfer from Jammu to Katra and register for the yatra.",
      "Visit Vaishno Devi and return to Katra.",
      "Travel to Pahalgam for an overnight stay.",
      "Visit Aru Valley before continuing to Srinagar.",
      "Spend the day in Gulmarg and return to Srinagar.",
      "Take a day trip to Sonamarg, subject to road access.",
      "Enjoy Dal Lake before a late departure from Srinagar."
    ]
  },

  {
    "id": "leh-nubra-escape",
    "enabled": true,
    "name": "Leh & Nubra Escape",
    "region": "Ladakh",
    "image": "nubra.jpg",
    "caption": "Nubra Valley, Ladakh",
    "destinations": [
      "leh",
      "nubra-valley"
    ],
    "route": "Leh · Sham Valley · Diskit · Hunder",
    "summary": "Explore the confluence of the Indus and Zanskar, then cross Khardung La for a night in Nubra and a morning among the dunes.",
    "overview": "Explore the river confluence on a day trip from Leh before crossing to Nubra. This route gives you a morning at the dunes without the longer drive to Pangong.",
    "ideal": "Short Ladakh trips and desert landscapes",
    "from": "Leh",
    "to": "Leh",
    "stays": "4 nights in Leh and 1 in Nubra",
    "tip": "Leave at least 48 hours for acclimatisation in Leh. Check pass access and permits before finalising dates.",
    "days": [
      "Arrive and rest in Leh.",
      "Allow a second day in Leh for acclimatisation.",
      "After 48 hours, visit the Indus and Zanskar confluence and return to Leh.",
      "Cross Khardung La to Diskit and continue to Hunder.",
      "Explore the dunes before returning to Leh.",
      "Transfer to Leh airport."
    ]
  },
];
