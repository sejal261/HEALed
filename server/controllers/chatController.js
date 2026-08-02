import Chat from "../models/Chat.js";

export const startChat = async (req, res) => {
  let chat = await Chat.findOne({ userId: req.user.id });
  if (!chat) {
    chat = new Chat({ userId: req.user.id, messages: [] });
    await chat.save();
  }
  res.json({ messages: chat.messages });
};

// Knowledge Base for Specific Yoga Poses
const YOGA_POSES = {
  tree: {
    title: "Tree Pose (Vrikshasana)",
    url: "https://images.unsplash.com/photo-1566501206188-5dd0cf376088?q=80&w=2574&auto=format&fit=crop",
    text: "Tree Pose helps with balance and grounding. 🌳 Stand tall, place one foot on your inner thigh, and breathe."
  },
  warrior: {
    title: "Warrior II (Virabhadrasana II)",
    url: "https://images.unsplash.com/photo-1573590330099-d6c7355ec595?q=80&w=2670&auto=format&fit=crop",
    text: "Warrior II performs leg strength and opens the hips. ⚔️ Gaze over your front hand with focus."
  },
  child: {
    title: "Child's Pose (Balasana)",
    url: "https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2670&auto=format&fit=crop", // Placeholder fitting image
    text: "Child's Pose is a resting pose that calms the brain and relieves stress. 👶 resting on heels."
  },
  cobra: {
    title: "Cobra Pose (Bhujangasana)",
    url: "https://plus.unsplash.com/premium_photo-1661777196224-bfda51e61cf7?q=80&w=2669&auto=format&fit=crop",
    text: "Cobra Pose strengthens the spine and opens the chest. 🐍 Lift your heart to the sky."
  },
  dog: {
    title: "Downward Dog (Adho Mukha Svanasana)",
    url: "https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2670&auto=format&fit=crop",
    text: "Downward Dog energizes the body and stretches the hamstrings. 🐕 Press your heels toward the mat."
  }
};

const INTENTS = [
  {
    type: 'stress',
    keywords: ["stress", "anxious", "worried", "tension", "panic", "overwhelm", "nervous"],
    text: "I hear you, and it's okay to feel this way. Take a deep breath with me. 🌿 \n\nI recommend trying a quick 10-minute meditation to reset your nervous system. Would you like to try this?",
    media: { type: 'video', url: 'https://www.youtube.com/embed/ZToicYcHIOU', title: '10-Minute Meditation for Stress' }
  },
  {
    type: 'sadness',
    keywords: ["sad", "lonely", "depressed", "cry", "upset", "hurt", "pain", "hopeless"],
    text: "I'm sending you a big virtual hug. 🫂 You are not alone. Sometimes moving your body gently can help shift the energy. Here is a gentle yoga flow for emotional release.",
    media: { type: 'video', url: 'https://www.youtube.com/embed/hJbRpHZr_d0', title: 'Yoga for Emotional Release' }
  },
  {
    type: 'sleep',
    keywords: ["sleep", "tired", "insomnia", "awake", "restless", "night"],
    text: "Rest is so important. 🌙 Try listening to this sleep meditation to drift off peacefully.",
    media: { type: 'video', url: 'https://www.youtube.com/embed/aEqlQvczMJQ', title: 'Guided Sleep Meditation' }
  },
  {
    type: 'yoga_general',
    keywords: ["yoga", "stretch", "flexib", "exercise", "workout", "move"],
    text: "Yoga is wonderful for the mind and body! 🧘‍♀️ Here is a beautiful sequence to get you started.",
    media: { type: 'image', url: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2070&auto=format', title: 'Yoga Flow Sequence' }
  },
  {
    type: 'greeting',
    keywords: ["hi", "hello", "hey", "greetings", "morning", "evening"],
    text: "Hello friend! 👋 How are you feeling today? I can help with stress, sadness, sleep, or show you specific Yoga poses (Try 'Show me Tree Pose'!).",
    media: { type: 'none' }
  }
];

export const sendMessage = async (req, res) => {
  const { text } = req.body;
  const chat = await Chat.findOne({ userId: req.user.id });
  const lowerText = text.toLowerCase();

  let botResponse = {
    sender: "bot",
    text: "I'm here for you. Tell me more about how you're feeling. 💙\n(Try asking for 'Tree Pose', 'Warrior Pose', or help with Stress)",
    media: { type: 'none' }
  };

  // 1. CHECK FOR SPECIFIC YOGA POSES
  let foundPose = false;
  for (const [key, pose] of Object.entries(YOGA_POSES)) {
    if (lowerText.includes(key)) {
      botResponse.text = pose.text;
      botResponse.media = { type: 'image', url: pose.url, title: pose.title };
      foundPose = true;
      break;
    }
  }

  // 2. IF NO SPECIFIC POSE, CHECK INTENTS (SCORING SYSTEM)
  if (!foundPose) {
    let maxScore = 0;
    let bestIntent = null;

    INTENTS.forEach(intent => {
      let score = 0;
      intent.keywords.forEach(keyword => {
        if (lowerText.includes(keyword)) score++;
      });
      if (score > maxScore) {
        maxScore = score;
        bestIntent = intent;
      }
    });

    if (bestIntent && maxScore > 0) {
      botResponse.text = bestIntent.text;
      botResponse.media = bestIntent.media;
    }
  }

  // 3. SAVE TO DB
  chat.messages.push({ sender: "user", text });
  chat.messages.push(botResponse);

  await chat.save();
  res.json({ messages: chat.messages });
};
