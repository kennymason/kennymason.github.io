export const projects = [
  {
    id: 1,
    title: "FENSight",
    category: "ai",
    type: "ML Model",
    description: "Chessboard Image to FEN Converter",
    // summary: "FENSight is an intelligent tool that converts 2D chessboard images into Forsyth-Edwards Notation (FEN). At its core, a convolutional neural network trained to accurately identify chess pieces of any color or style, analyzing each square individually. Once classified, the program generates the corresponding FEN string, enabling seamless integration with chess engines, analysis tools, and digital chess applications.",
    // summary: "FENSight converts 2D chessboard images into Forsyth-Edwards Notation (FEN), so a position can go straight into a chess engine or analysis tool. A convolutional neural network built in PyTorch classifies each of the 64 squares into one of 13 classes (six pieces in each color, plus empty), reaching 99.8% accuracy on 640 held-out images across a variety of board themes and piece styles. To understand what the model learned, its 128-dimensional embeddings were analyzed with PCA, LDA, and Bhattacharyya distances, which showed that the main failure mode is confusing similar-shaped pieces of the same color.",
    summary: "FENSight converts 2D chessboard images into Forsyth-Edwards Notation (FEN), so a position can go straight into a chess engine or analysis tool. Each of the 64 squares is classified into one of 13 classes (six pieces in each color, plus empty), and the board's FEN string is generated from the results. To test real generalization, models were evaluated only on piece styles never seen in training. A custom CNN, tuned with early stopping and a staged hyperparameter search, reached 93.8% on these unseen styles, and a fine-tuned pretrained ResNet-18 reached 99.9% (969 of 970 squares). Analyzing each model's learned embeddings with PCA, LDA, and Bhattacharyya distances showed why: the pretrained features separate the black pieces far more cleanly than the custom CNN's, which is where the CNN made most of its mistakes.",
    logo: "/projects/fensight/logo.png",
    images: [
      "/projects/fensight/Board_to_FEN.png",
      "/projects/fensight/CNN_vs_ResNet18.png",
      "/projects/fensight/Normalized_Confusion_Matrix.png",
    ],
    tags: ["PyTorch", "Deep Learning", "Fine-Tuning", "Python", "Convolutional Neural Networks", "Classification"],
    links: {
      github: "https://github.com/kennymason/fen-sight",
    },
    priority: 10
  },
  {
    id: 2,
    title: "KlipQ",
    category: "app",
    type: "macOS App",
    description: "Clipboard Manager for macOS",
    summary: "KlipQ is a lightweight clipboard manager for macOS that keeps track of your most recent 9 copy items. Accessible from a menubar icon, it lets you quickly view, select, and paste items from your copy history, retaining their original formatting. Keyboard shortcuts and “Next/Previous Item” navigation make switching between clipboard entries fast and seamless. KlipQ runs automatically, monitoring your Mac's pasteboard, so you can manage your clipboard efficiently without disrupting your workflow.",
    logo: "/projects/klipq/logo.png",
    images: [
      "/projects/klipq/app-view.png",
    ],
    tags: ["Desktop App", "Swift", "macOS App"],
    links: {
      github: "https://github.com/kennymason/KlipQ",
    },
    priority: 4
  },
  {
    id: 3,
    title: "Daily Notes Manager",
    category: "plugin",
    type: "Obsidian Plugin",
    description: "Enhance and customize your Daily Notes",
    summary: "Daily Notes Manager is a lightweight plugin for Obsidian designed to streamline daily note-taking with targeted automation. It allows users to insert links to previous notes, archive older notes, rollover unfinished tasks, and much more. The plugin also supports dynamic embeddable text, all while keeping setup simple and flexible. Daily Notes Manager provides focused functionality for users seeking precise, automated daily note workflows.",
    logo: "/projects/daily-notes-manager/logo.png",
    images: [
      "/projects/daily-notes-manager/app-view.png",
    ],
    tags: ["Obsidian", "Plugin", "TypeScript"],
    links: {
      github: "https://github.com/kennymason/daily-notes-manager",
    },
    priority: 3
  },
  {
    id: 4,
    title: "Gruvfox",
    category: "plugin",
    type: "Firefox Theme",
    description: "Firefox Theme with a Twist",
    summary: "Gruvfox is a dark browser theme for Firefox that takes inspiration from the popular Gruvbox palette, and introduces a unique feature: a private-browsing-only mode called \“Sly Gruvfox.\” By modifying customizable browser files userChrome.css and userContent.css, it achieves styling flexibility that standard Firefox themes cannot, allowing different rules for normal and private windows. The repository includes both a full-profile and private-window-only setup for easy installation.",
    logo: "/projects/gruvfox/logo.png",
    images: [
      "/projects/gruvfox/app-view.png",
    ],
    tags: ["Firefox", "Browser Theme", "CSS"],
    links: {
      github: "https://github.com/kennymason/discrete-gruvfox",
    },
    priority: 2
  },
  {
    id: 5,
    title: "Door Aura",
    category: "tinkering",
    type: "Gizmo",
    description: "A Fully Customizable Do-Not-Disturb Display",
    summary: "Working remotely comes with a few challenges, especially when you don't live alone. I wanted a way to indicate my availability without anyone ever having to knock on my door. The concept is simple; a small LCD outside the door displays a status that I control via IR remote from my desk. I also included an RGB backlight, so color can change depending on the status. Green for \"enter,\" red for \"don't.\" Yellow means I'm on a call. Door Aura allows for any number of custom presets, each customizable with a variety of settings.",
    logo: "/projects/door-aura/logo.png",
    images: [
      "/projects/door-aura/photo.jpg",
    ],
    tags: ["Arduino", "Python", "Hardware"],
    links: {
      github: "https://github.com/kennymason/project-aura",
    },
    priority: 1
  },
  {
    id: 6,
    title: "St Elmo's Fire",
    category: "ai",
    type: "AI Game",
    description: "AI-Powered Text Adventure Game",
    summary: "St Elmo's Fire is an AI-powered text adventure game that leverages the capabilities of large language models (LLMs) to create a dynamic and immersive gaming experience. Solely through text-based interactions, players can explore a richly detailed world, interact with characters, and make choices that influence the narrative. Local LLMs enable immersive NPC dialogue, adaptive gameplay, and interpreting user input in a natural and engaging way.",
    logo: "/projects/st-elmos-fire/logo.png",
    images: [
      "/projects/st-elmos-fire/image-1.png",
      "/projects/st-elmos-fire/image-2.png",
      "/projects/st-elmos-fire/image-3.png",
    ],
    tags: ["GenAI", "LLMs", "Agentic AI", "RAG", "React"],
    links: {
      github: "https://github.com/kennymason/st-elmos-fire",
    },
    priority: 6
  },
  // NOTE: `team` and `role` are new optional fields. Your project component
  // needs a small update to render them (e.g., a "Built with" line and a
  // "My role" list). If you'd rather not touch the component, the summaries
  // already credit the team, so you can delete those two fields.

  {
    id: 7,
    title: "Speech BCI Decoding",
    category: "ai",
    type: "Research Project",
    description: "When Language Models Overrule the Brain",
    summary: "A research project on speech brain-computer interfaces, which decode attempted speech from electrodes implanted in the brain. These systems use a neural network to predict phonemes and a language model to turn them into text, but a strong language model can also produce fluent sentences the user never tried to say. Using a public dataset from a participant with ALS, our team measured how often language models override the neural evidence, whether simulated decoder errors can stand in for real ones, and how decoding holds up as electrodes fail. Built as a team of four.",
    team: ["Charlie Fechtig", "Smit Desai", "Ivan Nilsen"],
    role: [
      "Built the evaluation suite that measures LM override: phoneme drift, helped/hurt rates, and GPT-2 fluency gain with bootstrap confidence intervals.",
      "Showed that across 4 n-gram and LLM (OPT-6.7B) decoders, all changed ~8.5% of phonemes, but the strongest made 7% of outputs worse vs. 43% for the weakest.",
      "Built a simulator of RNN speech-decoder outputs and used ablations to find why simulated outputs had ~2x the real word error rate, cutting the gap by 85%.",
    ],
    logo: "/projects/speech-bci/brain.svg",
    codeRain: true,
    images: [
      "/projects/speech-bci/simulator_diagram.png",
      "/projects/speech-bci/override_helped_hurt.png",
      "/projects/speech-bci/exp3_wer_by_variant.png",
      "/projects/speech-bci/exp3_wer_by_confidence.png",
    ],
    tags: ["NLP", "LLMs", "Brain-Computer Interfaces", "PyTorch", "Hugging Face", "Evaluation"],
    links: {
      // github: "https://github.com/[OWNER]/[REPO]",
    },
    priority: 15
  },
  {
    id: 8,
    title: "Traffic Volume Forecasting",
    category: "ai",
    type: "ML Model",
    description: "Human Routine vs. Environmental Variability",
    summary: "Is traffic driven more by human routine or by weather and holidays? This project merges six years of hourly traffic counts from westbound I-94 in Minneapolis-St. Paul with NOAA climate records, engineering time, holiday, and weather features (including timezone alignment and nearest-time joins to fill gaps). Random Forest, MLP, CART, and kNN models were compared on a chronological train/test split, with Random Forest and MLP both reaching R² 0.96. Feature and permutation importance show that daily routine dominates prediction, while weather mostly matters during extreme events, which is also where the largest errors occur.",
    logo: "/projects/traffic-forecasting/logo.png",
    images: [
      "/projects/traffic-forecasting/RF_SHAP.png",
      "/projects/traffic-forecasting/rf-feature-importance.png",
      "/projects/traffic-forecasting/Prediction_Error_by_Day.png",
      "/projects/traffic-forecasting/actual_v_predicted_over_time.png",
      "/projects/traffic-forecasting/residuals_predicted_composite.png",
    ],
    tags: ["Machine Learning", "Python", "scikit-learn", "Feature Engineering", "Time Series", "Regression"],
    links: {
      // github: "https://github.com/kennymason/[REPO]",
    },
    priority: 8
  },{
    id: 9,
    title: "MLB Fan Sentiment",
    category: "ai",
    type: "NLP Analysis",
    description: "Do Fan Reactions Track Team Performance?",
    summary: "Does fan sentiment on Reddit reflect how MLB teams actually perform? This project analyzed about 375,000 posts and comments from the subreddits of the four best and four worst teams of the 2025 season, paired with game-by-game results. General-purpose sentiment tools misread how fans talk (\"filthy\" is praise, \"washed\" is an insult), so sentiment was scored by combining VADER with a custom 272-term baseball lexicon and a TF-IDF context signal. Sentiment was higher on win days than loss days for all eight teams, and it tracked the last five games (r = 0.17 to 0.41, significant for every team) far more closely than the season record. Even so, performance explained at most about 20% of the variation in sentiment, so fan mood is best read as a real-time perception signal shaped by expectations and team identity, not as a performance metric. Built as a team of four.",
    team: ["Charles Booth", "Andrea Giraldo-Puerta", "Molly Prins"],
    role: [
      "Collected Reddit posts and comments for 8 team subreddits from Arctic Shift exports, after Reddit's rate limits ruled out direct scraping.",
      "Built a sampling and cleaning pipeline that capped each team at 2,500 posts and 50,000 comments, sampled proportionally by calendar week to avoid bias toward high-traffic fanbases and moments, and cleaned both the Reddit data and Baseball-Reference game logs.",
      "Built a 272-term baseball and Reddit-slang sentiment lexicon (\"he's him,\" \"joever,\" \"bullpen meltdown\") on VADER's scale, with phrase matching before token scoring and a second pass from corpus frequency analysis.",
    ],
    logo: "/projects/mlb-sentiment/logo.png",
    images: [
      "/projects/mlb-sentiment/fig4_recent_performance.png",
      "/projects/mlb-sentiment/fig3_wins_vs_losses.png",
      "/projects/mlb-sentiment/fig6b_alignment_vs_reactivity.png",
      "/projects/mlb-sentiment/fig1_sentiment_over_time.png",
    ],
    tags: ["NLP", "Sentiment Analysis", "Python", "Data Pipelines", "Statistics"],
    links: {
      paper: "/projects/mlb-sentiment/MLB_Sentiment_Report.pdf",
    },
    priority: 7
  },
];
