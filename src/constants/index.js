export const servicesData = [
  {
    title: "Machine Learning & Deep Learning",
    description:
      "Building end-to-end ML/DL solutions for real-world applications. From data preprocessing and feature engineering to model training, evaluation, and production deployment using Python, TensorFlow, and PyTorch.",
    items: [
      { title: "Model Training & Hyperparameter Tuning" },
      { title: "Neural Networks, CNNs & Transfer Learning" },
      { title: "Data Preprocessing & Feature Engineering" },
      { title: "Ensemble Methods & Model Optimization" },
    ],
  },
  {
    title: "RAG & LLM Engineering",
    description:
      "Building intelligent Retrieval-Augmented Generation (RAG) pipelines and fine-tuning Large Language Models. Designing AI agents, prompt engineering workflows, and context-aware systems powered by LLMs like GPT, Gemini, and open-source models.",
    items: [
      { title: "RAG Pipelines & Vector Databases" },
      { title: "Prompt Engineering & Chain-of-Thought" },
      { title: "LLM Fine-tuning & LoRA Adapters" },
      { title: "AI Agents & Tool-Augmented LLMs" },
    ],
  },
  {
    title: "Computer Vision & OCR",
    description:
      "Designing advanced Computer Vision pipelines for real-time detection, recognition and classification. Building OCR systems that extract text from handwritten and printed documents with high accuracy.",
    items: [
      { title: "OpenCV & Real-time Object Detection" },
      { title: "OCR & Handwriting Recognition" },
      { title: "Image Segmentation & Classification" },
    ],
  },
  {
    title: "NLP & AI Evaluation Systems",
    description:
      "Developing Natural Language Processing solutions for automated text analysis, speech recognition, and intelligent evaluation. Building AI systems that understand and assess spoken and written answers.",
    items: [
      { title: "Speech Recognition & Analysis" },
      { title: "Text Classification & Sentiment Analysis" },
      { title: "AI-based Answer Evaluation & Scoring" },
    ],
  },
  {
    title: "MLOps & AI Deployment",
    description:
      "Deploying AI models into production with scalable APIs, containerization, and monitoring. Building robust ML pipelines that ensure models perform reliably from development to production environments.",
    items: [
      { title: "FastAPI & Flask Model Serving" },
      { title: "Docker & Containerized Deployments" },
      { title: "CI/CD for ML Pipelines" },
    ],
  },
  {
    title: "AI-Powered Web Applications",
    description:
      "Integrating AI intelligence into full-stack web applications. Creating interactive and responsive portfolios, dashboards, and AI-backed platforms using React.js, GSAP, and Python backends.",
    items: [
      { title: "React.js & GSAP Interactive UIs" },
      { title: "Python Backend APIs" },
      { title: "AI Model Integration & Deployment" },
    ],
  },
];

export const projects = [
  {
    id: 1,
    name: "Well Label Recognition – Dark Stone 🇸🇦",
    badge: "Real Client Project · Dark Stone Company, Saudi Arabia",
    description:
      "A production-grade Computer Vision & OCR system built for Dark Stone Company, a leading oil & gas firm in Saudi Arabia — delivered as a real commercial engagement.\n\n- Client: Dark Stone Company 🇸🇦, Saudi Arabia\n- Challenge: Thousands of scanned oil well strip images required manual renaming — a slow, error-prone, and costly process.\n- Solution: Engineered an automated Python pipeline using advanced OCR to detect, extract, and rename well labels with zero human intervention.\n- Technical Depth: Implemented multi-stage image preprocessing (Grayscale → Gaussian Blur → Otsu's Thresholding → Morphological operations) to handle extreme lighting variation on physical strip scans. Evaluated and combined Tesseract OCR and EasyOCR engines for optimal accuracy.\n- Outcome: Eliminated 100% of manual labeling effort. Reduced processing time from hours to seconds per batch. Deployed and validated directly with the Dark Stone engineering team.",
    href: "#",
    image: "/assets/backgrounds/Screenshot 2026-02-13 022908.png",
    bgImage: "/assets/backgrounds/Screenshot 2026-02-13 022908.png",
    frameworks: [
      { id: 1, name: "Python" },
      { id: 2, name: "OpenCV" },
      { id: 3, name: "Tesseract OCR" },
      { id: 4, name: "EasyOCR" },
    ],
  },
  {
    id: 2,
    name: "AutoAI – AI-Powered Automotive Platform",
    description:
      "A comprehensive AI-powered automotive platform built to revolutionize the used car market.\n- Price Prediction: Trained a Machine Learning regression model on the CarDekho dataset to accurately predict used car prices based on make, model, mileage, and condition.\n- Car Recommendation Engine: Built a content-based filtering system to suggest the most relevant vehicles based on user preferences.\n- Computer Vision: Integrated a CNN-based car identification module that classifies car models directly from photos.\n- Tech Stack: FastAPI backend with a premium React.js frontend featuring glassmorphic UI design and real-time AI inference.",
    href: "#",
    video: "/assets/videos/auto-ai.mp4.mp4",
    image: "/assets/backgrounds/Screenshot 2026-02-13 022908.png",
    bgImage: "/assets/backgrounds/Screenshot 2026-02-13 022908.png",
    frameworks: [
      { id: 1, name: "FastAPI" },
      { id: 2, name: "React.js" },
      { id: 3, name: "Scikit-Learn" },
      { id: 4, name: "Computer Vision" },
    ],
  },
  {
    id: 2,
    name: "MaternaAI – Intelligent Maternity Care Platform",
    description:
      "An end-to-end AI platform dedicated to maternal health monitoring and risk assessment.\n- Risk Prediction: Deployed three specialized ML models to predict maternal health risks, complications during pregnancy, and fetal health status from clinical data inputs.\n- Clinical Dashboard: Built an intuitive dashboard for healthcare providers to track patient vitals, review AI-generated risk scores, and manage care plans.\n- Data Pipeline: Handled real-world medical datasets with extensive preprocessing, class balancing (SMOTE), and feature engineering.\n- Impact: Empowers clinicians with data-driven insights to reduce maternal mortality and improve prenatal care outcomes.",
    href: "#",
    video: "/assets/videos/materna-ai.mp4",
    image: "/assets/backgrounds/Whisk_fa5e2adaf0.jpg",
    bgImage: "/assets/backgrounds/Whisk_fa5e2adaf0.jpg",
    frameworks: [
      { id: 1, name: "FastAPI" },
      { id: 2, name: "React.js" },
      { id: 3, name: "XGBoost" },
      { id: 4, name: "Scikit-Learn" },
    ],
  },
  {
    id: 3,
    name: "Interview AI – Smart Oral Assessment System",
    description:
      "An intelligent platform that modernizes the oral examination experience using NLP and Speech AI.\n- Speech-to-Text Pipeline: Integrated real-time audio transcription to convert student spoken answers into text for automated evaluation.\n- AI Scoring: Built an NLP comparison engine that measures semantic similarity between student answers and model answers for fair, consistent grading.\n- Proctoring Module: Used Computer Vision to monitor sessions and detect suspicious behaviors in real time.\n- Multi-role System: Dedicated dashboards for Professors (question banks, grading, analytics) and Students (session joining, instant feedback).",
    href: "#",
    video: "/assets/videos/interview-ai.mp4",
    image: "/assets/backgrounds/Screenshot 2026-03-01 004104.png",
    bgImage: "/assets/backgrounds/Screenshot 2026-03-01 004104.png",
    frameworks: [
      { id: 1, name: "Python" },
      { id: 2, name: "Speech Recognition" },
      { id: 3, name: "NLP" },
      { id: 4, name: "React.js" },
    ],
  },
  {
    id: 4,
    name: "GeoFacies AI – Subsurface Geology Platform",
    description:
      "An advanced platform designed to automate geological facies classification and well log interpretation using Deep Learning.\n- Facies Classification: Trained CNN and LSTM models on well log data (GR, NPHI, RHOB, DT) to automatically classify subsurface rock facies with high accuracy.\n- Well Label OCR: Built a Computer Vision + OCR pipeline to extract handwritten annotations from scanned well strips for Dark Stone Company, eliminating manual digitization.\n- Interactive Visualization: Developed a geological log viewer with real-time AI predictions overlaid on depth-based charts.\n- Impact: Reduced manual geological interpretation time by 90% and increased labeling accuracy for oil & gas exploration teams.",
    href: "#",
    video: "/assets/videos/geofacies-ai.mp4",
    image: "/assets/backgrounds/Screenshot 2026-02-13 022908.png",
    bgImage: "/assets/backgrounds/Screenshot 2026-02-13 022908.png",
    frameworks: [
      { id: 1, name: "Python" },
      { id: 2, name: "TensorFlow" },
      { id: 3, name: "OpenCV" },
      { id: 4, name: "Tesseract OCR" },
    ],
  },
  {
    id: 5,
    name: "AI-Based Well Label Recognition System",
    description:
      "A sophisticated Computer Vision and OCR project developed for Dark Stone Company to automate oil well data digitization.\n- Problem: Manual renaming of thousands of oil well strip images was time-consuming and prone to human error.\n- Solution: Built a Python-native pipeline that detects handwritten or printed labels on well strips and automatically renames files using extracted text.\n- Technical Depth: Implemented advanced image preprocessing (Grayscale conversion, Gaussian Blur, Otsu's Thresholding) to handle varying lighting conditions. Leveraged state-of-the-art OCR engines (Tesseract/EasyOCR) for high-accuracy character recognition.\n- Impact: Eliminated 100% of manual labeling efforts, significantly increasing operational efficiency for the Delta University for Science and Technology association.",
    href: "#",
    image: "/assets/backgrounds/Screenshot 2026-02-13 022908.png",
    bgImage: "/assets/backgrounds/Screenshot 2026-02-13 022908.png",
    frameworks: [
      { id: 1, name: "Python" },
      { id: 2, name: "OpenCV" },
      { id: 3, name: "Tesseract OCR" },
      { id: 4, name: "Image Processing" },
    ],
  },
  {
    id: 6,
    name: "AI-Driven Smart Agriculture Mobile App",
    description:
      "A dual-function intelligent mobile application aimed at maximizing crop yield and protecting plant health.\n- Crop Prediction: Uses a Random Forest or XGBoost Machine Learning model to recommend the most suitable crops by analyzing environmental inputs such as Nitrogen, Phosphorus, Potassium (N-P-K), Temperature, Humidity, and pH levels.\n- Disease Diagnosis: Features an integrated Computer Vision module where users capture photos of plant leaves. The app employs a Deep Learning (CNN) model to detect diseases, providing immediate health statuses and treatment suggestions.\n- Goal: To empower farmers with data-driven decision-making tools that bridge the gap between traditional farming and modern AI technology.",
    href: "#",
    image: "/assets/backgrounds/Whisk_fa5e2adaf0.jpg",
    bgImage: "/assets/backgrounds/Whisk_fa5e2adaf0.jpg",
    frameworks: [
      { id: 1, name: "Flutter" },
      { id: 2, name: "TensorFlow Lite" },
      { id: 3, name: "Scikit-Learn" },
      { id: 4, name: "Computer Vision" },
    ],
  },
];

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ahmed-salem-35392b282/" },
  { name: "GitHub", href: "https://github.com/ahmedsalem306" },
];
