# Coffee Personality Quiz - Requirements

## Overview
A fun "What's Your Coffee Personality?" quiz that recommends a coffee based on personality type. Visitors answer questions and receive a personality result with a corresponding coffee recommendation.

---

## Personality → Coffee Pairings

### 1. Bold Adventurer
- **Coffee**: Double Espresso
- **Tagline**: "You live for intensity"
- **Image**: public/espresso.jpg (dramatic espresso shot)

### 2. Social Butterfly
- **Coffee**: Cappuccino
- **Tagline**: "Coffee is better with company"
- **Image**: public/friends-coffee.jpg (friends drinking coffee together)

### 3. Indulgent Treat
- **Coffee**: Mocha with Whip
- **Tagline**: "Coffee is dessert"
- **Image**: public/mocha.jpg (mocha with whipped cream)

---

## Result Display Style
**Option A**: Single recommendation only
- Display: "You're a [Personality Type]! Your coffee: [Coffee Name]"
- Show the personality name, tagline, coffee recommendation, and associated image
- No percentages shown

---

## Visual Style
**Style 4: Warm & Cozy**
- Color palette: Earth tones (#f5e6d3, #e8d5c4, #8b6f47, #5c4033, #d4a574)
- Rounded corners (20px border-radius)
- Soft gradients for backgrounds
- Inviting, cozy feel
- Font: Nunito (rounded, friendly)
- Card-based design with subtle shadows
- Brown/gold accents (#d4a574)

---

## UI Elements
- **Images**: Yes - one image per result showing the recommended coffee
- **Icons**: Yes - icons next to each answer option to add visual polish

---

## Quiz Questions

### Question 1: Which fictional world would you most want to visit?
- The Marvel Universe - endless excitement and adventure → **Bold Adventurer**
- Hogwarts - magical friendships and community → **Social Butterfly**
- Willy Wonka's Chocolate Factory - pure indulgence → **Indulgent Treat**

### Question 2: Pick your ideal weekend plans:
- Skydiving or bungee jumping → **Bold Adventurer**
- A house party with 50 friends → **Social Butterfly**
- Spa day and fancy brunch → **Indulgent Treat**

### Question 3: Which superhero movie vibe do you prefer?
- High-stakes action with explosions → **Bold Adventurer**
- The team-up movie - everyone working together → **Social Butterfly**
- The fun, lighthearted romp with plenty of laughs → **Indulgent Treat**

### Question 4: Pick your Netflix binge:
- A thriller that keeps you on the edge of your seat → **Bold Adventurer**
- A reality TV show with all the drama and characters → **Social Butterfly**
- A feel-good movie or series that's pure comfort watching → **Indulgent Treat**

### Question 5: What's your ideal party role?
- First on the dance floor, last to leave → **Bold Adventurer**
- The host making sure everyone's having fun → **Social Butterfly**
- The one enjoying the snacks and drinks all night → **Indulgent Treat**

### Question 6: Which character archetype do you relate to most?
- The risk-taker who charges into danger → **Bold Adventurer**
- The social connector who brings everyone together → **Social Butterfly**
- The one who knows all the best food spots → **Indulgent Treat**

### Question 7: Pick your dream vacation:
- Extreme adventure - climbing Everest, safaris, volcanoes → **Bold Adventurer**
- Group trip with all your best friends → **Social Butterfly**
- All-inclusive resort with unlimited food and drinks → **Indulgent Treat**

---

## Logic
- Each question has 3 answer options
- Each answer maps to one of the 3 personality types
- Quiz tallies which personality received the most votes
- At the end, display the single winning personality with their coffee recommendation
- Ties: Default to first personality that reached the winning count

---

## Progress Indicator
- Show "Question X of 7" at top of each card
- Visual progress dots (3 dots active per question, or bar indicators)
