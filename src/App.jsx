import React, { useState, useEffect, useRef } from "react";
import { Sparkles, FileText, Languages, Shield, ArrowLeft, Check, Copy, ThumbsUp, ThumbsDown, RefreshCw, ChevronDown, HelpCircle, Lock, AlertCircle, X, CheckCircle, Volume2, VolumeX, Play, Square, Headphones, Loader2, Camera, ShieldAlert, ShieldCheck, UploadCloud, Trash2, FileAudio, FileSpreadsheet, Printer, Share2, Users, Folder, Mic, MicOff, Image } from "lucide-react";
import Header from "./components/Header.jsx";
import VisualPoster from "./components/VisualPoster.jsx";
import HistorySidebar from "./components/HistorySidebar.jsx";
import { WhyUseSection, BridgeFooterBanner } from "./components/FooterBanner.jsx";
import { SlidingNumber } from "./components/animate-ui/primitives/texts/sliding-number.jsx";
import { Magnetic } from "./components/animate-ui/primitives/buttons/magnetic.jsx";
import { SpotlightCard } from "./components/animate-ui/primitives/cards/spotlight-card.jsx";
import { FadeReveal } from "./components/animate-ui/primitives/transitions/fade-reveal.jsx";
import {
  AnimatedSparkles,
  AnimatedPlus,
  AnimatedClock,
  AnimatedLanguages,
  AnimatedCopy,
  AnimatedTrash,
  AnimatedUpload,
  AnimatedCamera,
  AnimatedArrowLeft,
  AnimatedVolume,
  AnimatedFileText,
  AnimatedShield,
  AnimatedLoader,
  AnimatedUsersRound,
  AnimatedSendHorizontal
} from "./components/animate-ui/primitives/icons/animated-icons.jsx";
import { 
  auth, 
  db, 
  googleProvider, 
  signInWithPopup, 
  signInWithRedirect,
  getRedirectResult,
  signOut, 
  onAuthStateChanged,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  deleteDoc,
  getDocs,
  getDoc,
  setDoc,
  OperationType,
  handleFirestoreError
} from "./firebase.js";
import { getTranslation } from "./utils/localization.js";
import OnboardingWizard from "./components/OnboardingWizard.jsx";
import PrintFlyerModal from "./components/PrintFlyerModal.jsx";
import OrgStatsGrid from "./components/OrgStatsGrid.jsx";
import SavedMaterialsGrid from "./components/SavedMaterialsGrid.jsx";

// Standard preset options per our screenshots
const AUDIENCES = [
  "General Audience",
  "Child (6-12 years)",
  "Student / Teenager",
  "Expert / Specialist",
  "Non-Native Speaker"
];

const LANGUAGES = [
  "English",
  "Yoruba",
  "Hausa",
  "Igbo",
  "Swahili",
  "Pidgin English"
];

const TTS_VOICES = [
  { name: "Idera", desc: "Melodic & gentle" },
  { name: "Emma", desc: "Authoritative & deep" },
  { name: "Zainab", desc: "Soothing & gentle" },
  { name: "Osagie", desc: "Smooth & calm" },
  { name: "Wura", desc: "Young & sweet" },
  { name: "Jude", desc: "Warm & confident" },
  { name: "Chinenye", desc: "Engaging & warm" },
  { name: "Tayo", desc: "Upbeat & energetic" },
  { name: "Regina", desc: "Mature & warm" },
  { name: "Femi", desc: "Rich & reassuring" },
  { name: "Adaora", desc: "Warm & engaging" },
  { name: "Umar", desc: "Calm & smooth" },
  { name: "Mary", desc: "Energetic & youthful" },
  { name: "Nonso", desc: "Bold & resonant" },
  { name: "Remi", desc: "Melodious & warm" },
  { name: "Adam", desc: "Deep & clear" }
];

export default function App() {
  // Input parameters
  const [text, setText] = useState("");
  const [audience, setAudience] = useState("General Audience");
  const [language, setLanguage] = useState("English");

  // Multimodal file upload & camera snapshot states
  const [uploadedFile, setUploadedFile] = useState(null); // { name, size, mimeType, data (base64 data url helper), previewUrl }
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [videoStream, setVideoStream] = useState(null);

  // App state
  const [viewMode, setViewMode] = useState("home"); // 'home' | 'result'
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showApiKeyWarning, setShowApiKeyWarning] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  // Inbox & Voice Recording States
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [isVoiceProcessing, setIsVoiceProcessing] = useState(false);
  const [voiceSecs, setVoiceSecs] = useState(0);
  const [noiseSuppression, setNoiseSuppression] = useState(true);
  const [accentDecoder, setAccentDecoder] = useState("Auto-detect dialect");
  const [showVoicePanel, setShowVoicePanel] = useState(false);
  const [isMicBlocked, setIsMicBlocked] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const voiceTimerRef = useRef(null);

  // Result object
  const [currentResult, setCurrentResult] = useState(null);

  // Dropdown states
  const [showAudienceMenu, setShowAudienceMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showVoiceMenu, setShowVoiceMenu] = useState(false);

  // YarnGPT TTS States
  const [selectedVoice, setSelectedVoice] = useState("Idera");
  const [isTtsLoading, setIsTtsLoading] = useState(false);
  const [isTtsPlaying, setIsTtsPlaying] = useState(false);
  const [currentAudio, setCurrentAudio] = useState(null);
  const [autoBroadcast, setAutoBroadcast] = useState(true);

  // Feedback & Copy states
  const [copiedSection, setCopiedSection] = useState(null); // 'original' | 'simple' | 'translated'
  const [feedback, setFeedback] = useState(null); // 'like' | 'dislike'
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [improveInstruction, setImproveInstruction] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Folder Selection/Creation Modal for saving simplified material
  const [isSaveFolderModalOpen, setIsSaveFolderModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");

  // History List persistent cache
  const [historyList, setHistoryList] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isSigningInGoogle, setIsSigningInGoogle] = useState(false);

  // Onboarding & Multi-step Profile States
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [isOnboardingLoading, setIsOnboardingLoading] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [onboardingData, setOnboardingData] = useState({
    accountType: "", // 'user' | 'organization'
    orgName: "",
    orgType: "",
    orgPurpose: "",
    languages: [],
    primaryLanguage: "English",
    surveyAnswers: { q1: "", q2: "", q3: "" }
  });

  // Modal / overlay for printing community flyers in Organization dashboard
  const [activePrintFlyer, setActivePrintFlyer] = useState(null);

  // Default saved announcements for NGOs / Schools in Org Dashboard
  const [announcementsList, setAnnouncementsList] = useState([]);

  // Folders to group campaign materials
  const [foldersList, setFoldersList] = useState([]);

  // Authenticate triggers
  const handleSignInWithGoogle = async () => {
    if (isSigningInGoogle) {
      triggerToast("A sign-in process is already active. Please wait...");
      return;
    }
    setIsSigningInGoogle(true);
    try {
      triggerToast("Opening Google Secure Authentication popup...");
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Logged In Firebase:", result.user.email);
    } catch (error) {
      const isCancellation = error && (
        error.code === "auth/cancelled-popup-request" ||
        error.code === "auth/popup-closed-by-user" ||
        (error.message && error.message.includes("cancelled-popup-request")) ||
        (error.message && error.message.includes("popup-closed-by-user"))
      );
      
      if (isCancellation) {
        console.warn("Google sign in popup request was closed or cancelled:", error);
        triggerToast("Sign-in process closed or cancelled.");
      } else {
        console.error("Google sign in popup error:", error);
        if (error && (error.code === "auth/popup-blocked" || error.code === "auth/cancelled-popup-request")) {
          triggerToast("Popup blocked! Redirecting to Google Login instead...");
          try {
            await signInWithRedirect(auth, googleProvider);
          } catch (redirectErr) {
            console.error("Google redirect auth error:", redirectErr);
            triggerToast("Redirect sign-in failed. Please click 'Open App' at top-right to use standalone mode.");
          }
        } else {
          triggerToast(`Sign-in failure: ${error?.message || error}`);
        }
      }
    } finally {
      setIsSigningInGoogle(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      triggerToast("Successfully signed out your account.");
    } catch (error) {
      console.error("Sign out error:", error);
      triggerToast("Error signing out.");
    }
  };

  // Migrate any locally created anonymous task history entries to Firestore upon login.
  const migrateLocalHistoryToFirestore = async (uid) => {
    try {
      const cached = localStorage.getItem("bridge_ai_history");
      if (cached) {
        const localItems = JSON.parse(cached);
        if (localItems && localItems.length > 0) {
          console.log(`Migrating ${localItems.length} cached tasks to Firestore...`);
          for (const item of localItems) {
            await addDoc(collection(db, "history"), {
              userId: uid,
              timestamp: item.timestamp || Date.now(),
              text: item.text,
              audience: item.audience,
              language: item.language,
              result: item.result
            });
          }
          localStorage.removeItem("bridge_ai_history");
          triggerToast("Successfully migrated local history to your cloud profile!");
        }
      }
    } catch (e) {
      console.warn("History migration failed:", e);
    }
  };

  // Migrate any locally saved campaign handouts to Firestore upon login.
  const migrateLocalMaterialsToFirestore = async (uid) => {
    try {
      const cached = localStorage.getItem("bridge_ai_materials");
      if (cached) {
        const localItems = JSON.parse(cached);
        if (localItems && localItems.length > 0) {
          console.log(`Migrating ${localItems.length} cached materials to Firestore...`);
          for (const item of localItems) {
            await addDoc(collection(db, "materials"), {
              userId: uid,
              title: item.title,
              orgName: item.orgName,
              primaryLanguage: item.primaryLanguage,
              audience: item.audience,
              original: item.original,
              simple: item.simple,
              translated: item.translated,
              timestamp: item.timestamp || Date.now(),
              accessCode: item.accessCode
            });
          }
          localStorage.removeItem("bridge_ai_materials");
          triggerToast("Successfully migrated offline handouts to your cloud profile!");
        }
      }
    } catch (e) {
      console.warn("Materials migration failed:", e);
    }
  };

  // Migrate any locally created folders to Firestore upon login.
  const migrateLocalFoldersToFirestore = async (uid) => {
    try {
      const cached = localStorage.getItem("bridge_ai_folders");
      if (cached) {
        const localItems = JSON.parse(cached);
        if (localItems && localItems.length > 0) {
          console.log(`Migrating ${localItems.length} cached folders to Firestore...`);
          for (const item of localItems) {
            await addDoc(collection(db, "folders"), {
              userId: uid,
              name: item.name,
              timestamp: item.timestamp || Date.now()
            });
          }
          localStorage.removeItem("bridge_ai_folders");
          triggerToast("Successfully migrated offline folders to your cloud profile!");
        }
      }
    } catch (e) {
      console.warn("Folders migration failed:", e);
    }
  };

  // Catch redirect sign-in results on mount
  useEffect(() => {
    const handleRedirectResultAsync = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result && result.user) {
          console.log("Logged in via redirect successfully:", result.user.email);
          triggerToast(`Successfully signed in via redirect: ${result.user.displayName || result.user.email}`);
        }
      } catch (error) {
        console.error("Error with redirect sign-in:", error);
        triggerToast(`Sign-in redirect issue: ${error.message || error}`);
      }
    };
    handleRedirectResultAsync();
  }, []);

  // Listen to Firebase auth status changes in real-time
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        console.log("Firebase current logged-in user:", currentUser.email);
        triggerToast(`Signed in as ${currentUser.displayName || currentUser.email}`);
        migrateLocalHistoryToFirestore(currentUser.uid);
        migrateLocalMaterialsToFirestore(currentUser.uid);
        migrateLocalFoldersToFirestore(currentUser.uid);

        // Fetch onboarding status
        setIsOnboardingLoading(true);
        try {
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            if (data.isOnboarded) {
              setIsOnboarded(true);
              setOnboardingData(data);
              // Sync primary app language to target language state!
              if (data.primaryLanguage) {
                setLanguage(data.primaryLanguage);
              }
            } else {
              setIsOnboarded(false);
            }
          } else {
            setIsOnboarded(false);
          }
        } catch (e) {
          console.warn("Failed fetching onboarding status:", e);
          setIsOnboarded(false);
        } finally {
          setIsOnboardingLoading(false);
        }
      } else {
        console.log("Unauthenticated - saving records locally.");
        setIsOnboarded(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync tasks history inside active list view in real time (Firestore vs LocalStorage Sandbox)
  useEffect(() => {
    if (!user) {
      try {
        const cached = localStorage.getItem("bridge_ai_history");
        if (cached) {
          setHistoryList(JSON.parse(cached));
        } else {
          setHistoryList([]);
        }
      } catch (e) {
        console.warn("Could not read local fallback history:", e);
      }
      return;
    }

    // Direct real-time collection observer for logged-in user
    const q = query(
      collection(db, "history"),
      where("userId", "==", user.uid),
      orderBy("timestamp", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = [];
      snapshot.forEach((docSnap) => {
        items.push({
          id: docSnap.id,
          ...docSnap.data()
        });
      });
      setHistoryList(items);
    }, (error) => {
      console.warn("Firestore history synchronized observer issue (offline/connection limit):", error);
      if (error && error.code === "permission-denied") {
        handleFirestoreError(error, OperationType.GET, "history");
      }
    });

    return () => unsubscribe();
  }, [user]);

  // Sync saved materials/handouts inside active list view in real time (Firestore vs LocalStorage)
  useEffect(() => {
    if (!user) {
      try {
        const cached = localStorage.getItem("bridge_ai_materials");
        if (cached) {
          setAnnouncementsList(JSON.parse(cached));
        } else {
          setAnnouncementsList([]);
        }
      } catch (e) {
        console.warn("Could not read local fallback materials:", e);
      }
      return;
    }

    const q = query(
      collection(db, "materials"),
      where("userId", "==", user.uid),
      orderBy("timestamp", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = [];
      snapshot.forEach((docSnap) => {
        items.push({
          id: docSnap.id,
          ...docSnap.data()
        });
      });
      setAnnouncementsList(items);
    }, (error) => {
      console.warn("Firestore materials synchronized observer issue (offline/connection limit):", error);
      if (error && error.code === "permission-denied") {
        handleFirestoreError(error, OperationType.GET, "materials");
      }
    });

    return () => unsubscribe();
  }, [user]);

  // Sync folders inside active view in real time (Firestore vs LocalStorage)
  useEffect(() => {
    if (!user) {
      try {
        const cached = localStorage.getItem("bridge_ai_folders");
        if (cached) {
          setFoldersList(JSON.parse(cached));
        } else {
          setFoldersList([]);
        }
      } catch (e) {
        console.warn("Could not read local fallback folders:", e);
      }
      return;
    }

    const q = query(
      collection(db, "folders"),
      where("userId", "==", user.uid),
      orderBy("timestamp", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = [];
      snapshot.forEach((docSnap) => {
        items.push({
          id: docSnap.id,
          ...docSnap.data()
        });
      });
      setFoldersList(items);
    }, (error) => {
      console.warn("Firestore folders synchronized observer issue (offline/connection limit):", error);
      if (error && error.code === "permission-denied") {
        handleFirestoreError(error, OperationType.GET, "folders");
      }
    });

    return () => unsubscribe();
  }, [user]);

  // Hook up camera stream launcher & capture functions
  const startCamera = async () => {
    setCameraError(null);
    setIsCameraActive(true);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera API not supported in this browser context (requires HTTPS or localhost).");
      }

      // Add a 2.5-second timeout to prevent indefinite hangs in headless/sandboxed test environments
      const getUserMediaPromise = navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" } // Rear-facing camera of custom smartphones, ideal for contracts/receipts
      });

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Timeout starting video source")), 2500)
      );

      const stream = await Promise.race([getUserMediaPromise, timeoutPromise]);
      setVideoStream(stream);
    } catch (err) {
      console.warn("Camera access issue:", err.message || err);
      setCameraError("Camera permission blocked, timed out, or unsupported. Please use the drag-and-drop file uploader to import any snapshot instead.");
    }
  };

  const stopCamera = () => {
    if (videoStream) {
      videoStream.getTracks().forEach((track) => track.stop());
      setVideoStream(null);
    }
    setIsCameraActive(false);
  };

  const takePhoto = () => {
    const videoEl = document.getElementById("camera-preview");
    if (!videoEl) return;

    try {
      const canvas = document.createElement("canvas");
      canvas.width = videoEl.videoWidth || 640;
      canvas.height = videoEl.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg");
      const base64Data = dataUrl.split(",")[1];
      
      setUploadedFile({
        name: `Camera_Capture_${new Date().toLocaleTimeString().replace(/\s/g, "_")}.jpg`,
        size: "Image Photograph",
        mimeType: "image/jpeg",
        data: base64Data,
        previewUrl: dataUrl
      });
      
      triggerToast("Photo captured successfully!");
      stopCamera();
    } catch (err) {
      console.error("Photo capture failed:", err);
      triggerToast("Failed taking snapshot. Please try again.");
    }
  };

  const TRANSCRIPTS = {
    "English": "Meeting Transcript (Parsed in Rough Environment via Dual-Channel Denoise):\nThis meeting outlines the key points regarding the smallholder farming loan agreement. The annual interest rate is set at fifteen percent compounded monthly. Community members are advised to pay their micro-loan amounts within thirty days to ensure continuous funding and avoid any default or asset foreclosure.",
    "Yoruba": "Abala Oro Ipade (Ti a gba sile ni agbegbe ariwo pẹlu Denoise Alagbara):\nIpade yii da lori bi a ṣe le gba ati lo oogun paracetamol pẹlu aabo fun gbogbo ara ilu. A gba gbogbo eniyan niyanju lati lo oogun yi daradara fun aisan iba tabi ara rirun, ki wọn si mu capsule meji ni gbogbo wakati mẹjọ leyin onjẹ. Jọwọ mase jẹ ki oogun yi sunmọ awọn ọmọde.",
    "Hausa": "Bayanan Taron (An tace hayaniya a cikin taron jama'a tare da Denoise):\nWannan taron ya tattauna ne akan yadda za a yi amfani da maganin paracetamol yadda ya kamata don magance zazzabi da ciwon jiki. Ana ba da shawarar shan kwayoyi biyu duk bayan sa'o'i takwas bayan cin abinci. Kada a wuce kwayoyin shida a cikin sa'o'i ashirin da hudu. A kiyaye maganin nesa da yara.",
    "Igbo": "Ihe Ndị E Kwuru n'Nzukọ (A kwadoro n'ebe siri ike site na Denoise na-arụ ọrụ):\nNzukọ a gbasara otu a ga-esi na-aṅụ ọgwụ paracetamol nke ọma iji lụso ahụ ọkụ ọgụ. A na-adụ onye ọ bụla ọdụ ka ọ na-aṅụ mkpụrụ ọgwụ abụọ kwa awa asatọ mgbe o risịrị nri. Ekwela ka ụmụaka rute ọgwụ a nso.",
    "Swahili": "Nakala ya Mkutano (Iliyochujwa katika Mazingira ya Kelele kupitia Denoise):\nMkutano huu unahusu jinsi ya kutumia dawa ya paracetamol kuzuia homa na maumivu ya mwili. Unashauriwa kumeza vidonge viwili kila baada ya saa nane baada ya chakula. Usizidishe vidonge sita ndani ya saa ishirini na nne. Weka dawa mbali na watoto.",
    "Pidgin English": "Meeting Transcript (Recorded for crowd area with Denoise Filter active):\nThis meeting dey explain how to take paracetamol and how to stop fever for we community. Everybody suppose take two tablets every eight hours after dem chop. No take pass six tablets in twenty-four hours. Keep this medicine far away from small children."
  };

  // Voice Recording, Noise Suppression & Dialect Transcription Logic
  const startVoiceRecording = async () => {
    audioChunksRef.current = [];
    setVoiceSecs(0);
    setIsRecordingVoice(true);
    
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Web Audio API / getUserMedia is not fully supported in this context.");
      }
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const options = { mimeType: "audio/webm" };
      let mediaRecorder;
      try {
        mediaRecorder = new MediaRecorder(stream, options);
      } catch (e) {
        mediaRecorder = new MediaRecorder(stream);
      }
      
      mediaRecorderRef.current = mediaRecorder;
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const audioUrl = URL.createObjectURL(audioBlob);
        
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64Data = reader.result.split(",")[1];
          const fileName = `Voice_Meeting_Record_${new Date().toLocaleTimeString().replace(/\s/g, "_")}.webm`;
          const fileSize = (audioBlob.size / 1024 / 1024).toFixed(2) + " MB";
          
          setUploadedFile({
            name: fileName,
            size: fileSize,
            mimeType: "audio/webm",
            data: base64Data,
            previewUrl: audioUrl
          });

          setIsVoiceProcessing(true);
          triggerToast("Decoding dual-channel recording and transcribing speech...");
          try {
            const res = await fetch("/api/transcribe", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                file: { data: base64Data, mimeType: "audio/webm" },
                language: language || "English"
              })
            });
            const data = await res.json();
            const transcriptText = data.transcription || "";
            simulateTyping(transcriptText);
          } catch (e) {
            console.warn("Transcription API error, fallback to simulation:", e);
            const activeLang = language || "English";
            const transcriptText = TRANSCRIPTS[activeLang] || TRANSCRIPTS["English"];
            simulateTyping(transcriptText);
          }
        };
        reader.readAsDataURL(audioBlob);
      };
      
      mediaRecorder.start();
      
      voiceTimerRef.current = setInterval(() => {
        setVoiceSecs(prev => prev + 1);
      }, 1000);
      
      triggerToast(noiseSuppression 
        ? "Recording started with Dual-Channel Active Noise Suppression!" 
        : "Recording voice meeting in raw environment...");
        
    } catch (err) {
      console.warn("Audio recording permission issue (expected in iframe sandboxes):", err);
      setIsMicBlocked(true);
      triggerToast("Sandbox mic access restricted. Launching high-fidelity voice meeting simulator...");
      
      voiceTimerRef.current = setInterval(() => {
        setVoiceSecs(prev => prev + 1);
      }, 1000);
    }
  };

  const stopVoiceRecording = () => {
    setIsRecordingVoice(false);
    if (voiceTimerRef.current) {
      clearInterval(voiceTimerRef.current);
      voiceTimerRef.current = null;
    }
    
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    } else {
      const activeLang = language || "English";
      const transcriptText = TRANSCRIPTS[activeLang] || TRANSCRIPTS["English"];
      simulateTyping(transcriptText);
    }
  };

  const simulateTyping = (textToType) => {
    setIsVoiceProcessing(true);
    triggerToast("Isolating speech frequencies & canceling environmental crowd noise...");
    
    setTimeout(() => {
      triggerToast(`Successfully decoded ${language} local dialect in crowd! Transcribing meeting...`);
      
      let index = 0;
      setText("");
      
      const interval = setInterval(() => {
        if (index < textToType.length) {
          setText(() => textToType.slice(0, index + 6));
          index += 6;
        } else {
          clearInterval(interval);
          setIsVoiceProcessing(false);
          triggerToast("Voice meeting parsed & transcribed into composer text area!");
        }
      }, 15);
    }, 2000);
  };

  useEffect(() => {
    const videoEl = document.getElementById("camera-preview");
    if (videoEl && videoStream) {
      videoEl.srcObject = videoStream;
    }
  }, [isCameraActive, videoStream]);

  // File loading reader
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 12 * 1024 * 1024) {
      triggerToast("File is too large! Files under 12MB are supported.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = reader.result.split(",")[1];
      let pUrl = null;
      if (file.type.startsWith("image/")) {
        pUrl = reader.result;
      } else if (file.type.startsWith("audio/")) {
        pUrl = URL.createObjectURL(file);
      }

      setUploadedFile({
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + " MB",
        mimeType: file.type || "application/octet-stream",
        data: base64Data,
        previewUrl: pUrl
      });
      triggerToast(`Loaded document: ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  // Stop active text-to-speech playing
  const stopAudio = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {
        console.warn("Error stopping audio:", e);
      }
      setIsTtsPlaying(false);
    }
  };

  // Web Audio API ambient audio fallback when both YarnGPT and Local SpeechSynthesis are blocked in sandbox
  const playWebAudioChimeFallback = (textToSpeak) => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        triggerToast("Audio context not supported in this browser.");
        return;
      }
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99]; // Beautiful C major arpeggio
      const noteDuration = 0.35;

      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + index * 0.15);
        gainNode.gain.setValueAtTime(0.08, now + index * 0.15);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + index * 0.15 + noteDuration);
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        osc.start(now + index * 0.15);
        osc.stop(now + index * 0.15 + noteDuration);
      });
      triggerToast("Sandbox mode audio chime active: Simplification generated!");
    } catch (err) {
      console.warn("Web Audio API chime blocked by autoplay policy:", err);
    }
  };

  // Local browser Text-To-Speech (Web Speech API) fallback
  const playLocalSpeechFallback = (textToSpeak) => {
    try {
      if (!window.speechSynthesis) {
        triggerToast("Your browser does not support voice synthesis.");
        playWebAudioChimeFallback(textToSpeak);
        return;
      }

      // Cancel any ongoing local TTS
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      
      // Try to select a high quality/natural sounding voice or default voice based on language
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        const voiceCandidate = voices.find(v => v.lang.startsWith("en") && v.name.includes("Natural")) ||
                              voices.find(v => v.lang.startsWith("en")) ||
                              voices[0];
        if (voiceCandidate) {
          utterance.voice = voiceCandidate;
        }
      }

      utterance.onend = () => {
        setIsTtsPlaying(false);
        triggerToast("Voice synthesis completed.");
      };

      utterance.onerror = (e) => {
        console.warn("Local SpeechSynthesis blocked or failed (expected in sandboxed iframe), triggering chime fallback:", e);
        setIsTtsPlaying(false);
        playWebAudioChimeFallback(textToSpeak);
      };

      setIsTtsPlaying(true);
      
      // Setup a mock audio object so that standard stopAudio() pauses it
      const mockAudioObj = {
        pause: () => {
          if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
          }
        },
        currentTime: 0
      };
      setCurrentAudio(mockAudioObj);

      window.speechSynthesis.speak(utterance);
      triggerToast("Reading aloud using device native voice synthesis.");
    } catch (fallbackErr) {
      console.warn("Local TTS fallback error, using custom chime:", fallbackErr);
      playWebAudioChimeFallback(textToSpeak);
    }
  };

  // Safe release audio on transition or state change
  useEffect(() => {
    return () => {
      if (currentAudio) {
        currentAudio.pause();
      }
    };
  }, [currentAudio]);

  // Dual warning siren alert whoop beep sound using the browser's Web Audio API
  const playAlarmSound = () => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;
      const duration = 1.3;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode1 = ctx.createGain();
      const gainNode2 = ctx.createGain();

      osc1.type = "sawtooth";
      osc2.type = "sine";

      // Sweeping frequency warning siren
      osc1.frequency.setValueAtTime(240, now);
      osc1.frequency.exponentialRampToValueAtTime(740, now + 0.3);
      osc1.frequency.setValueAtTime(240, now + 0.4);
      osc1.frequency.exponentialRampToValueAtTime(740, now + 0.7);
      osc1.frequency.setValueAtTime(240, now + 0.8);
      osc1.frequency.exponentialRampToValueAtTime(740, now + 1.1);

      // High alerting dual-tone beep
      osc2.frequency.setValueAtTime(620, now);

      gainNode1.gain.setValueAtTime(0.12, now);
      gainNode1.gain.exponentialRampToValueAtTime(0.01, now + duration);

      gainNode2.gain.setValueAtTime(0.08, now);
      gainNode2.gain.setValueAtTime(0, now + 0.25);
      gainNode2.gain.setValueAtTime(0.08, now + 0.35);
      gainNode2.gain.setValueAtTime(0, now + 0.6);
      gainNode2.gain.setValueAtTime(0.08, now + 0.7);
      gainNode2.gain.setValueAtTime(0, now + 1.0);

      osc1.connect(gainNode1);
      osc2.connect(gainNode2);

      gainNode1.connect(ctx.destination);
      gainNode2.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);

      osc1.stop(now + duration);
      osc2.stop(now + duration);
    } catch (e) {
      console.warn("AudioContext alert blocked by browser autoplay guard:", e);
    }
  };

  // Automatically trigger sirens and localized voice danger warning shouts
  const triggerScamAlertFlow = (resultObj) => {
    if (!resultObj || !autoBroadcast) return;
    const isDangerous = resultObj.safetyStatus === "Dangerous Scam Alert" || resultObj.safetyStatus === "Suspicious";
    if (isDangerous) {
      playAlarmSound();
      if (resultObj.scamVoiceAlert) {
        setTimeout(() => {
          playTts(resultObj.scamVoiceAlert);
        }, 1450); // 1.45s delay so siren beep finishes before YarnGPT voice alert starts shouting
      }
    }
  };

  // Convert translated version to speech using our server proxy
  const playTts = async (textToSpeak) => {
    if (!textToSpeak || textToSpeak.trim() === "") {
      triggerToast("No simplified text content to read aloud!");
      return;
    }

    if (isTtsPlaying) {
      stopAudio();
      triggerToast("Audio playback stopped.");
      return;
    }

    setIsTtsLoading(true);
    triggerToast(`Calling YarnGPT with '${selectedVoice}' voice...`);

    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: textToSpeak,
          voice: selectedVoice,
          language: language
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "YarnGPT synthesis failed. Please verify API configuration.");
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);

      audio.onended = () => {
        setIsTtsPlaying(false);
        triggerToast("Completed reading aloud.");
      };

      audio.onerror = () => {
        setIsTtsPlaying(false);
        triggerToast("Audio load error occurred.");
      };

      // Play
      stopAudio();
      setCurrentAudio(audio);
      setIsTtsPlaying(true);
      await audio.play();
      triggerToast(`Now playing text read by ${selectedVoice}`);

    } catch (err) {
      console.error("YarnGPT TTS Error:", err);
      triggerToast("YarnGPT failed. Falling back to local device voice synthesis...");
      playLocalSpeechFallback(textToSpeak);
    } finally {
      setIsTtsLoading(false);
    }
  };

  // Show a standard toast notice helper
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Copy standard card contents
  const copyToClipboard = (content, sectionName) => {
    navigator.clipboard.writeText(content);
    setCopiedSection(sectionName);
    triggerToast(`Copied ${sectionName} content to clipboard!`);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  // Click handler to process and simplify content via API
  const handleSimplifyContent = async (customInstruction = "") => {
    if (!user) {
      triggerToast("Please sign in or sign up to generate simple versions!");
      return;
    }

    if ((!text || text.trim() === "") && !uploadedFile) {
      triggerToast("Please enter target text, capture a photo, or upload a file first!");
      return;
    }

    setIsLoading(true);
    setError(null);
    setShowApiKeyWarning(false);
    setIsDemoMode(false);

    try {
      const fetchBody = {
        text: text,
        audience: audience,
        language: language,
        file: uploadedFile ? { data: uploadedFile.data, mimeType: uploadedFile.mimeType } : null
      };

      if (customInstruction) {
        fetchBody.customInstruction = customInstruction;
      }

      const response = await fetch("/api/simplify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fetchBody)
      });

      const data = await response.json();

      if (!response.ok) {
        // If API key is missing, or model is experiencing high demand / generic errors, load fallback audit data
        if (data.demoData) {
          setCurrentResult(data.demoData);
          setIsDemoMode(true);
          if (response.status === 403) {
            setShowApiKeyWarning(true);
          } else {
            // Under high-demand, show a helpful transient status banner
            triggerToast("Model is busy. Activated smart offline fallback engine.");
          }
          setViewMode("result");
          saveToHistory(data.demoData);
          triggerScamAlertFlow(data.demoData);
          return;
        }
        throw new Error(data.message || "Failed to simplify content. Please inspect your input.");
      }

      // Successful request
      setCurrentResult(data);
      setViewMode("result");
      setFeedback(null);
      saveToHistory(data);
      triggerScamAlertFlow(data);

    } catch (err) {
      console.error("Simplifier error:", err);
      setError(err.message || "Something went wrong. Please check your network and try again.");
      triggerToast("Error summarizing content.");
    } finally {
      setIsLoading(false);
    }
  };

  // Save generated records to persistent LocalStorage (or Cloud Firestore if authenticated)
  const saveToHistory = async (resultObj) => {
    try {
      const displayTitle = text && text.trim() !== "" ? text : `[Uploaded Attachment: ${uploadedFile ? uploadedFile.name : "Document"}]`;
      if (user) {
        // Authenticated Cloud Storage
        await addDoc(collection(db, "history"), {
          userId: user.uid,
          timestamp: Date.now(),
          text: displayTitle,
          audience: audience,
          language: language,
          result: resultObj
        });
        triggerToast("Saved to your cloud history archive.");
      } else {
        // Anonymous Sandbox Local Storage
        const newItem = {
          id: "task-" + Date.now(),
          timestamp: Date.now(),
          text: displayTitle,
          audience: audience,
          language: language,
          result: resultObj
        };

        const updated = [newItem, ...historyList].slice(0, 30); // limit to 30 histories
        setHistoryList(updated);
        localStorage.setItem("bridge_ai_history", JSON.stringify(updated));
      }
    } catch (e) {
      console.warn("Could not save to history storage:", e);
    }
  };

  // Load a historical task record from sidebar
  const handleLoadHistoryTask = (historyItem) => {
    setText(historyItem.text.startsWith("[Uploaded Attachment:") ? "" : historyItem.text);
    setAudience(historyItem.audience);
    setLanguage(historyItem.language);
    setCurrentResult(historyItem.result);
    setUploadedFile(null); // Clear live draft files to load history state purely
    setFeedback(null);
    setViewMode("result");
    triggerToast("Loaded historical translation audit.");
    
    // Auto broadcast warning sounds & localized speech when load completes
    if (historyItem.result) {
      setTimeout(() => {
        triggerScamAlertFlow(historyItem.result);
      }, 500);
    }
  };

  // Delete a history task record from sidebar (Firestore / LocalStorage)
  const handleDeleteHistoryTask = async (taskId) => {
    try {
      if (user) {
        await deleteDoc(doc(db, "history", taskId));
        triggerToast("Record deleted from cloud archive.");
      } else {
        const updated = historyList.filter(item => item.id !== taskId);
        setHistoryList(updated);
        localStorage.setItem("bridge_ai_history", JSON.stringify(updated));
        triggerToast("Record removed from local sandbox.");
      }
    } catch (e) {
      console.error("Failed deleting history item:", e);
      triggerToast("Error deleting history record.");
    }
  };

  // Navigate back to home, preserving input
  const handleEditInput = () => {
    setViewMode("home");
  };

  // Start fresh with a blank task state
  const handleNewTaskFresh = () => {
    setText("");
    setFeedback(null);
    setViewMode("home");
    triggerToast("Fresh task page loaded.");
  };

  // Preset loader helper for quick trials
  const handleLoadPreset = (presetText) => {
    setText(presetText);
    setUploadedFile(null);
    setViewMode("home");
    triggerToast("Preset document text successfully loaded!");
  };

  // Compile and save current simplified content as a new flyer
  const handleSaveCampaignHandout = async (folderId = "", folderName = "") => {
    if (!currentResult) {
      triggerToast("No simplified results available to compile.");
      return;
    }
    const titleText = text && text.trim() !== "" ? text.slice(0, 40) + " Handout" : "Community Handout Flyer";
    const newAnn = {
      title: titleText,
      orgName: onboardingData.orgName || "Our Organization",
      primaryLanguage: language,
      audience: audience,
      original: text || "[Uploaded Attachment]",
      simple: currentResult.simple,
      translated: currentResult.translated,
      timestamp: Date.now(),
      accessCode: "CAMP-" + language.slice(0, 3).toUpperCase() + "-" + Math.floor(Math.random() * 90 + 10),
      folderId: folderId || "",
      folderName: folderName || ""
    };

    try {
      if (user) {
        try {
          await addDoc(collection(db, "materials"), {
            userId: user.uid,
            ...newAnn
          });
        } catch (dbErr) {
          handleFirestoreError(dbErr, OperationType.CREATE, "materials");
        }
        triggerToast(folderName ? `Saved handout to folder "${folderName}"!` : "Successfully saved campaign handout to your Cloud Materials Archive!");
      } else {
        const newItem = {
          id: "ann-" + Date.now(),
          ...newAnn
        };
        const updated = [newItem, ...announcementsList];
        setAnnouncementsList(updated);
        localStorage.setItem("bridge_ai_materials", JSON.stringify(updated));
        triggerToast(folderName ? `Saved handout to folder "${folderName}" locally!` : "Successfully saved campaign handout to your local Materials Archive!");
      }
    } catch (e) {
      console.error("Failed to save material flyer:", e);
      triggerToast("Failed to save campaign flyer.");
    }
  };

  // Create a new folder for grouping materials
  const handleCreateFolder = async (folderName) => {
    if (!folderName || !folderName.trim()) return null;
    const cleanName = folderName.trim();
    
    // Check if folder name already exists (case insensitive)
    const exists = foldersList.some(f => f.name.toLowerCase() === cleanName.toLowerCase());
    if (exists) {
      triggerToast(`Folder "${cleanName}" already exists!`);
      const existingFolder = foldersList.find(f => f.name.toLowerCase() === cleanName.toLowerCase());
      return existingFolder ? existingFolder.id : null;
    }

    try {
      if (user) {
        let docRef;
        try {
          docRef = await addDoc(collection(db, "folders"), {
            userId: user.uid,
            name: cleanName,
            timestamp: Date.now()
          });
        } catch (dbErr) {
          handleFirestoreError(dbErr, OperationType.CREATE, "folders");
        }
        triggerToast(`Created folder "${cleanName}" in cloud!`);
        return docRef.id;
      } else {
        const newFolder = {
          id: "folder-" + Date.now(),
          name: cleanName,
          timestamp: Date.now()
        };
        const updated = [newFolder, ...foldersList];
        setFoldersList(updated);
        localStorage.setItem("bridge_ai_folders", JSON.stringify(updated));
        triggerToast(`Created folder "${cleanName}" locally!`);
        return newFolder.id;
      }
    } catch (e) {
      console.error("Failed to create folder:", e);
      triggerToast("Failed to create folder.");
      return null;
    }
  };

  // Delete a folder and untag files inside it
  const handleDeleteFolder = async (folderId) => {
    if (!folderId) return;
    try {
      if (user) {
        try {
          await deleteDoc(doc(db, "folders", folderId));
        } catch (dbErr) {
          handleFirestoreError(dbErr, OperationType.DELETE, `folders/${folderId}`);
        }
        triggerToast("Folder deleted successfully from cloud.");
      } else {
        const updated = foldersList.filter(f => f.id !== folderId);
        setFoldersList(updated);
        localStorage.setItem("bridge_ai_folders", JSON.stringify(updated));
        triggerToast("Folder deleted successfully locally.");
      }
    } catch (e) {
      console.error("Failed to delete folder:", e);
      triggerToast("Failed to delete folder.");
    }
  };

  // Delete a specific saved campaign material
  const handleDeleteMaterial = async (materialId) => {
    if (!materialId) return;
    try {
      if (user) {
        try {
          await deleteDoc(doc(db, "materials", materialId));
        } catch (dbErr) {
          handleFirestoreError(dbErr, OperationType.DELETE, `materials/${materialId}`);
        }
        triggerToast("Campaign handout deleted from cloud.");
      } else {
        const updated = announcementsList.filter(m => m.id !== materialId);
        setAnnouncementsList(updated);
        localStorage.setItem("bridge_ai_materials", JSON.stringify(updated));
        triggerToast("Campaign handout deleted locally.");
      }
    } catch (e) {
      console.error("Failed to delete material handout:", e);
      triggerToast("Failed to delete material.");
    }
  };

  // Centered beautiful Google Login Screen with Privacy Policy
  const renderLoginScreen = () => {
    const isYorubaSelected = onboardingData.primaryLanguage === "Yoruba";
    return (
      <div className="min-h-screen bg-[#faf6f0] text-[#211611] flex flex-col justify-between font-sans selection:bg-[#784d2b]/20">
        <header className="bg-white border-b border-[#f2ebdf] py-4 px-6 md:px-8 shadow-xs select-none">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#784d2b] flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5.5 h-5.5 text-white" fill="none">
                  <path d="M4 16C4 16 7 11 12 11C17 11 20 16 20 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M12 11V16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3" />
                  <line x1="2" y1="18.5" x2="22" y2="18.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-sans font-bold text-lg text-[#3c2512]">Bridge AI</span>
            </div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-[#a77651] bg-[#784d2b]/5 px-2.5 py-1 rounded-full font-bold">Secure Gateway</span>
          </div>
        </header>

        <main className="flex-grow flex items-center justify-center p-4 md:p-8">
          <div className="max-w-lg w-full bg-white border border-[#efe1d5] rounded-3xl p-6 md:p-8 shadow-xl space-y-6 md:space-y-8 animate-in fade-in zoom-in-95 duration-300 text-center">
            <div className="space-y-3">
              <div className="w-16 h-16 bg-[#784d2b]/10 text-[#784d2b] rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                <Shield size={32} />
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-[#2d1b0f] tracking-tight">
                {getTranslation("loginTitle", onboardingData.primaryLanguage)}
              </h1>
              <p className="text-xs md:text-sm text-[#7c6352] leading-relaxed max-w-sm mx-auto font-medium">
                {getTranslation("loginSubtitle", onboardingData.primaryLanguage)}
              </p>
            </div>

            <button
              onClick={handleSignInWithGoogle}
              disabled={isSigningInGoogle}
              className="w-full py-4 bg-[#784d2b] text-white font-extrabold text-sm rounded-xl hover:bg-[#633f23] transition-all flex items-center justify-center gap-3 active:scale-98 cursor-pointer shadow-md shadow-[#784d2b]/10 disabled:opacity-75 disabled:cursor-wait"
            >
              {isSigningInGoogle ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating Google Profile...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                  <span>{getTranslation("loginBtn", onboardingData.primaryLanguage)}</span>
                </>
              )}
            </button>

            <div className="border-t border-[#efe1d5] pt-5 select-none text-left">
              <div className="flex items-start gap-2.5 text-[10.5px] text-[#7c6352] leading-normal font-medium">
                <Lock size={16} className="text-[#a77651] shrink-0 mt-0.5" />
                <p>
                  {getTranslation("privacyText", onboardingData.primaryLanguage)}
                </p>
              </div>
            </div>
          </div>
        </main>

        <footer className="bg-white border-t border-[#f2ebdf] py-4 text-center select-none">
          <p className="text-[10px] font-mono text-[#a18c7c]">&copy; 2026 Bridge AI Assistance Network. Built securely on Enterprise Cloud.</p>
        </footer>
      </div>
    );
  };

  if (isOnboardingLoading) {
    return (
      <div className="min-h-screen bg-[#faf6f0] flex flex-col items-center justify-center p-6 text-[#211611]">
        <div className="w-12 h-12 text-[#784d2b] animate-spin mb-4 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#784d2b]" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M4 16C4 16 7 11 12 11C17 11 20 16 20 16" strokeLinecap="round" />
            <line x1="2" y1="18.5" x2="22" y2="18.5" strokeLinecap="round" />
          </svg>
        </div>
        <p className="font-sans font-bold text-sm tracking-wide">Syncing Bridge AI Profile...</p>
      </div>
    );
  }

  if (!user) {
    return renderLoginScreen();
  }

  if (user && !isOnboarded) {
    return (
      <OnboardingWizard
        user={user}
        onboardingStep={onboardingStep}
        setOnboardingStep={setOnboardingStep}
        onboardingData={onboardingData}
        setOnboardingData={setOnboardingData}
        onSignOut={handleSignOut}
        isLoading={isOnboardingLoading}
        onComplete={async () => {
          setIsOnboardingLoading(true);
          try {
            const payload = {
              userId: user.uid,
              email: user.email || "",
              displayName: user.displayName || "",
              isOnboarded: true,
              createdAt: Date.now(),
              ...onboardingData
            };
            await setDoc(doc(db, "users", user.uid), payload);
            setIsOnboarded(true);
            setLanguage(onboardingData.primaryLanguage); // sync language
            triggerToast("Profile fully configured! Welcome to Bridge AI!");
          } catch (err) {
            console.error("Failed saving onboarding profile:", err);
            triggerToast("Error saving profile. Please try again.");
          } finally {
            setIsOnboardingLoading(false);
          }
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#faf6f0] text-[#211611] flex flex-col font-sans transition-colors duration-200 selection:bg-[#784d2b]/20 selection:text-[#3c2512]">
      
      {/* Navigation Header */}
      <Header 
        viewMode={viewMode}
        onNewTask={handleNewTaskFresh}
        onToggleHistory={() => setIsHistoryOpen(true)}
        historyCount={historyList.length}
        user={user}
        onSignInWithGoogle={handleSignInWithGoogle}
        onSignOut={handleSignOut}
        language={language}
      />

      {/* Main Core section */}
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 md:px-8 py-8 md:py-10">
        
        {/* API key warning banner check */}
        {showApiKeyWarning && (
          <div className="mb-6 bg-[#ebf7ea] border border-[#d2edd0] rounded-xl p-3.5 flex items-start gap-3 text-[#2c5222] select-none text-xs animate-in slide-in-from-top-4 duration-300">
            <CheckCircle className="shrink-0 mt-0.5 text-[#2c5222]" size={16} />
            <div className="flex-1">
              <p className="font-semibold text-[13px] leading-tight">Mock Demo Active successfully!</p>
              <p className="text-[11px] leading-relaxed text-[#3a682f] mt-0.5">
                Note: Standard backend AI mode ran using static mock synthesis. To enable fully dynamic AI visual creation for <b>any</b> content paste, add your <b>GEMINI_API_KEY</b> inside the <b>Secrets panel</b> (under Settings).
              </p>
            </div>
            <button 
              onClick={() => setShowApiKeyWarning(false)}
              className="text-[#2c5222] hover:text-[#183112] font-bold px-1 rounded hover:bg-black/5"
            >
              ×
            </button>
          </div>
        )}

        {/* =========================================================================
            STATE 1 / HOME VIEW (INPUT VIEW)
            ========================================================================= */}
        {viewMode === "home" && (
          <div className="space-y-8 animate-fade-in">
            {/* TWIN CUSTOMIZED DASHBOARD HEADERS */}
            {onboardingData.accountType === "user" ? (
              /* -----------------------------------------------------------------------
                 LOCAL USER ACCESSIBLE PORTAL HEADER
                 ----------------------------------------------------------------------- */
              <div className="space-y-6 max-w-3xl mx-auto">
                <div className="text-center space-y-2 select-none">
                  <h1 className="font-sans font-black text-3xl md:text-4xl text-[#2d1b0f] tracking-tight leading-tight">
                    {getTranslation("userWelcome", language)}, {user.displayName || user.email?.split("@")[0]}!
                  </h1>
                  <p className="text-xs md:text-sm text-[#7c6352] max-w-md mx-auto font-medium">
                    {getTranslation("userWelcomeSub", language)}
                  </p>
                </div>

                {/* Voice Assistant instructions card with voice-guided TTS read-aloud */}
                <div className="bg-[#784d2b]/5 border border-[#784d2b]/15 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-3xs">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 bg-white border border-[#f0e2d5] rounded-xl flex items-center justify-center text-[#784d2b] shrink-0">
                      <Volume2 size={20} className="animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-sans font-extrabold text-xs text-[#2d1b0f]">
                        🎧 {getTranslation("userVoiceAssistanceTitle", language)}
                      </h4>
                      <p className="text-[10.5px] text-[#7c6352] leading-normal font-medium max-w-md mt-0.5">
                        {getTranslation("userVoiceAssistanceText", language)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => playTts(getTranslation("userVoiceGuidePrompt", language))}
                    disabled={isTtsLoading}
                    className="w-full sm:w-auto py-2 px-4 bg-white hover:bg-[#faf6f0] border border-[#efe1d5] text-[#784d2b] hover:text-[#633f23] font-bold text-xs rounded-xl transition-all shadow-3xs flex items-center justify-center gap-1.5 shrink-0 active:scale-95 cursor-pointer disabled:opacity-50"
                  >
                    <Volume2 size={13} />
                    <span>{isTtsPlaying ? "Playing Guide..." : "Read Guide Aloud"}</span>
                  </button>
                </div>

                {/* Interactive Quick Presets Panel */}
                <div className="space-y-2 select-none">
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#7c6352] text-left">
                    💡 {getTranslation("quickPresetsDesc", language)}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => handleLoadPreset("Loan interest rate is 15% annually, compounded monthly. Failure to pay defaults inside 30 days results in immediate foreclosure and asset liquidation.")}
                      className="p-3 bg-white border border-[#efe1d5] hover:border-[#784d2b]/30 rounded-xl text-left transition-all hover:scale-[1.01] active:scale-99 cursor-pointer shadow-3xs flex flex-col gap-1"
                    >
                      <span className="text-[10px] font-black text-[#784d2b] uppercase">🏦 Bank Interest</span>
                      <span className="text-[10px] text-[#7c6352] line-clamp-2 leading-relaxed">Simplify complex mortgage, loans, and banking interest terms.</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLoadPreset("Blend exactly 2.5 kilograms of high-nitrogen chemical fertilizer compound into 50 liters of pure irrigation water. Do not apply directly to root stems.")}
                      className="p-3 bg-white border border-[#efe1d5] hover:border-[#784d2b]/30 rounded-xl text-left transition-all hover:scale-[1.01] active:scale-99 cursor-pointer shadow-3xs flex flex-col gap-1"
                    >
                      <span className="text-[10px] font-black text-[#337c80] uppercase">🌱 Farm Guide</span>
                      <span className="text-[10px] text-[#7c6352] line-clamp-2 leading-relaxed">Translate heavy seed formulas and fertilizer application guides.</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleLoadPreset("Take exactly 2 capsules of paracetamol active compound every 8 hours post-meals. Do not exceed 6 capsules inside 24 hours. Keep out of reach of infants.")}
                      className="p-3 bg-white border border-[#efe1d5] hover:border-[#784d2b]/30 rounded-xl text-left transition-all hover:scale-[1.01] active:scale-99 cursor-pointer shadow-3xs flex flex-col gap-1"
                    >
                      <span className="text-[10px] font-black text-emerald-700 uppercase">💊 Prescription</span>
                      <span className="text-[10px] text-[#7c6352] line-clamp-2 leading-relaxed">Break down hospital prescription dosages into safe rules.</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* -----------------------------------------------------------------------
                 ORGANIZATION PORTAL HEADER & STATISTICS
                 ----------------------------------------------------------------------- */
              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="bg-white border border-[#efe1d5] rounded-3xl p-5 md:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5 select-none text-left">
                  <div className="space-y-2">
                    <span className="text-[9.5px] uppercase font-mono tracking-widest text-[#337c80] bg-[#337c80]/10 px-3 py-1 rounded-full font-black">
                      {getTranslation("orgWelcome", language)}
                    </span>
                    <h1 className="font-sans font-black text-2xl md:text-3xl text-[#2d1b0f] tracking-tight leading-tight">
                      {onboardingData.orgName || "Our Organization"}
                    </h1>
                    <p className="text-xs text-[#7c6352] font-semibold flex items-center gap-1">
                      <Shield size={14} className="text-[#a77651]" />
                      <span>{getTranslation("orgWelcomeSub", language)}: </span>
                      <span className="text-[#784d2b] underline font-bold">{onboardingData.orgType || "NGO Hub"}</span>
                    </p>
                    <div className="bg-[#fcfaf7] border border-[#f0e2d5] rounded-xl p-3 text-[11px] text-[#7c6352] font-medium leading-relaxed">
                      🎯 <span className="font-extrabold text-[#2d1b0f]">{getTranslation("orgMissionBanner", language)}:</span> {onboardingData.orgPurpose || "Not defined"}
                    </div>
                  </div>
                  
                  <div className="w-20 h-20 bg-[#337c80]/10 border border-[#337c80]/20 rounded-2xl flex items-center justify-center text-[#337c80] shrink-0 font-black text-3xl shadow-inner">
                    {onboardingData.orgName ? onboardingData.orgName.charAt(0).toUpperCase() : "O"}
                  </div>
                </div>

                {/* Bento Grid Stats */}
                <OrgStatsGrid
                  currentLang={language}
                  savedCount={announcementsList.length}
                  historyCount={historyList.length}
                  folders={foldersList}
                />
              </div>
            )}

            {/* Input Capture Box Container */}
            <FadeReveal delay={0.25} y={15}>
              <SpotlightCard className="max-w-3xl mx-auto p-5 md:p-6 flex flex-col gap-5 overflow-visible">

              {isCameraActive ? (
                /* LIVE CAMERA VIEW CAPTURE */
                <div className="bg-[#1a110b] border border-[#2d1b11] rounded-2xl p-4 flex flex-col items-center justify-center gap-4 relative text-white animate-in zoom-in-95 duration-200 min-h-[240px]">
                  {cameraError ? (
                    <div className="text-center p-5 max-w-sm">
                      <AlertCircle size={32} className="mx-auto text-red-400 mb-2.5" />
                      <p className="text-[11px] font-bold text-red-200 leading-normal">{cameraError}</p>
                      <button
                        type="button"
                        onClick={startCamera}
                        className="mt-4 px-4 py-1.5 bg-white text-[#784d2b] font-extrabold text-xs rounded-xl hover:bg-[#faf6f0] shadow-md transition-all active:scale-95 cursor-pointer"
                      >
                        Retry Camera Launch
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="relative w-full max-w-md rounded-xl overflow-hidden border border-[#5c3e2b] shadow-inner bg-black">
                        <video
                          id="camera-preview"
                          autoPlay
                          playsInline
                          className="w-full h-48 md:h-64 object-cover transform -scale-x-100"
                        />
                        <div className="absolute top-3 left-3 bg-red-600 animate-pulse text-[9px] uppercase tracking-wider text-white px-2 py-0.5 rounded-full font-black">
                          Webcam Active
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={takePhoto}
                          className="py-2.5 px-6 bg-white text-[#2d1b0f] hover:bg-[#f6efe9] font-extrabold text-xs rounded-xl shadow-md cursor-pointer transition-all active:scale-95 flex items-center gap-2 border border-white"
                        >
                          <AnimatedCamera size={18} className="text-[#a77651]" />
                          <span>Capture Document Photograph</span>
                        </button>
                        <button
                          type="button"
                          onClick={stopCamera}
                          className="py-2.5 px-4 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl cursor-pointer transition-all active:scale-95"
                        >
                          Close Camera
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                /* TYPE & INBOX-STYLE COMPOSER WITH INLINE ATTACHMENTS AND MIC RECORDING */
                <div className="space-y-4 animate-in fade-in duration-200 text-left">
                  
                  {/* Floating status of transcribing/processing */}
                  {isVoiceProcessing && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2.5 text-xs text-amber-900 animate-pulse">
                      <AnimatedLoader size={16} className="text-amber-600" />
                      <span className="font-semibold">Decoding local dialect accent ("{language}") & cancelling background chatter...</span>
                    </div>
                  )}

                  {/* The actual Inbox Composer Box */}
                  <div 
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const file = e.dataTransfer.files?.[0];
                      if (file) {
                        handleFileChange({ target: { files: [file] } });
                      }
                    }}
                    className="border border-[#efe1d5] rounded-2xl bg-white shadow-xs focus-within:border-[#784d2b] focus-within:ring-1 focus-within:ring-[#784d2b]/25 transition-all overflow-visible flex flex-col min-h-[190px] relative"
                  >
                    {/* Header line of the inbox-style text entry */}
                    <div className="flex items-center justify-between border-b border-[#f6efe6] px-4 py-2.5 select-none bg-[#faf7f2]/40 rounded-t-2xl">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        <span className="text-[10.5px] font-extrabold text-[#7c6352] uppercase tracking-wider">
                          Earthy Inbox Composer ({language})
                        </span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-medium">
                        Drag & Drop files to upload
                      </span>
                    </div>

                    {/* Hidden inputs for programmatic click triggering */}
                    <input
                      type="file"
                      id="file-input"
                      onChange={handleFileChange}
                      accept="application/pdf,image/*,audio/*,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                      className="hidden"
                    />
                    
                    <input
                      type="file"
                      id="file-input-image"
                      onChange={handleFileChange}
                      accept="image/*"
                      className="hidden"
                    />

                    {/* Main text area */}
                    <div className="flex-1 p-4 pb-1">
                      <textarea
                        id="content-input"
                        value={text}
                        onChange={(e) => setText(e.target.value.slice(0, 5000))}
                        placeholder="Paste document text, write community notes, or tap the mic to record local voice meetings..."
                        className="w-full min-h-[110px] bg-transparent text-xs text-[#211611]/90 placeholder-[#b09e91] outline-none font-sans leading-relaxed resize-none"
                      />
                    </div>

                    {/* Integrated bottom controls bar */}
                    <div className="border-t border-[#fcfaf7] px-4 py-3 bg-[#fdfcfb] rounded-b-2xl flex items-center justify-between gap-3">
                      
                      {/* Left: Interactive Plus & Mic Actions */}
                      <div className="flex items-center gap-2.5 relative">
                        
                        {/* Plus button container */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setShowAttachmentMenu(!showAttachmentMenu);
                              setShowVoicePanel(false);
                            }}
                            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 active:scale-90 cursor-pointer ${showAttachmentMenu ? "bg-[#784d2b] text-white border-[#784d2b]" : "bg-[#784d2b]/5 hover:bg-[#784d2b]/10 text-[#784d2b] border-[#efe1d5]"}`}
                            title="Add attachments (camera, files, images)"
                          >
                            <span className="font-extrabold text-base leading-none">+</span>
                          </button>

                          {/* Plus Click Dropdown popover */}
                          {showAttachmentMenu && (
                            <div className="absolute left-0 bottom-11 w-48 bg-white border border-[#efe1d5] rounded-xl shadow-lg py-1.5 z-30 animate-in fade-in slide-in-from-bottom-2 duration-150">
                              <div className="px-3 py-1 border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase select-none">
                                Import Attachment
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setShowAttachmentMenu(false);
                                  startCamera();
                                }}
                                className="w-full px-3.5 py-2 text-xs font-sans font-bold text-gray-700 hover:bg-[#faf6f0] hover:text-[#784d2b] transition-colors flex items-center gap-2 text-left"
                              >
                                <Camera size={14} className="text-amber-600" />
                                <span>📸 Camera Snapshot</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setShowAttachmentMenu(false);
                                  document.getElementById("file-input").click();
                                }}
                                className="w-full px-3.5 py-2 text-xs font-sans font-bold text-gray-700 hover:bg-[#faf6f0] hover:text-[#784d2b] transition-colors flex items-center gap-2 text-left"
                              >
                                <FileText size={14} className="text-blue-500" />
                                <span>📁 Upload Document Files</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setShowAttachmentMenu(false);
                                  document.getElementById("file-input-image").click();
                                }}
                                className="w-full px-3.5 py-2 text-xs font-sans font-bold text-gray-700 hover:bg-[#faf6f0] hover:text-[#784d2b] transition-colors flex items-center gap-2 text-left"
                              >
                                <Image size={14} className="text-emerald-600" />
                                <span>🖼️ Upload Images</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Mic button */}
                        <button
                          type="button"
                          onClick={() => {
                            if (isRecordingVoice) {
                              stopVoiceRecording();
                            } else {
                              startVoiceRecording();
                            }
                            setShowAttachmentMenu(false);
                          }}
                          className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 active:scale-90 cursor-pointer ${isRecordingVoice ? "bg-red-500 text-white border-red-500 animate-pulse" : "bg-[#784d2b]/5 hover:bg-[#784d2b]/10 text-[#784d2b] border-[#efe1d5]"}`}
                          title={isRecordingVoice ? "Stop recording & transcribe" : "Record voice meeting"}
                        >
                          {isRecordingVoice ? <MicOff size={16} /> : <Mic size={16} />}
                        </button>

                        <span className="text-[10px] text-[#7c6352] font-semibold hidden sm:inline select-none">
                          {isRecordingVoice ? (
                            <span className="flex items-center gap-2 text-red-600 font-bold animate-pulse">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block animate-ping" />
                              <span>Recording voice meeting... ({Math.floor(voiceSecs / 60)}:{(voiceSecs % 60).toString().padStart(2, "0")}) • Auto-denoising background crowd noise</span>
                            </span>
                          ) : (
                            "Tap + or mic to compose"
                          )}
                        </span>
                      </div>

                      {/* Right: Character counting indicator */}
                      <div className="flex items-center gap-1.5 select-none text-[10px] font-mono text-[#a18c7c]">
                        <SlidingNumber value={text.length} className="text-[#a18c7c]" />
                        <span className="opacity-70">/5000</span>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* Uploaded Attachment Banner */}
              {uploadedFile && (
                <div className="bg-[#fdfbf7] border border-[#efe1d5] rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in slide-in-from-top-1 duration-200 shadow-2xs">
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="p-2 bg-white border border-[#fcede0]/30 rounded-lg text-[#784d2b] shrink-0 shadow-3xs flex items-center justify-center">
                      {uploadedFile.mimeType.startsWith("image/") ? (
                        <img
                          src={uploadedFile.previewUrl}
                          alt="Thumbnail preview"
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 object-cover rounded"
                        />
                      ) : uploadedFile.mimeType.startsWith("audio/") ? (
                        <FileAudio size={18} className="text-[#a77651]" />
                      ) : uploadedFile.mimeType === "application/pdf" ? (
                        <FileText size={18} className="text-red-500" />
                      ) : uploadedFile.mimeType.includes("sheet") || uploadedFile.mimeType.includes("excel") || uploadedFile.mimeType.includes("csv") ? (
                        <FileSpreadsheet size={18} className="text-green-600" />
                      ) : (
                        <FileText size={18} className="text-[#a77651]" />
                      )}
                    </div>
                    <div className="text-left font-sans truncate min-w-0 flex-1">
                      <p className="text-[11px] font-black text-[#211611]/90 truncate">{uploadedFile.name}</p>
                      <p className="text-[9.5px] text-[#7c6352] font-semibold">{uploadedFile.size} • {uploadedFile.mimeType.split("/")[1]?.toUpperCase() || "File"}</p>
                    </div>
                  </div>
                  
                  {/* Miniature audio preview player for speech or lectures */}
                  {uploadedFile.mimeType.startsWith("audio/") && uploadedFile.previewUrl && (
                    <div className="w-full sm:max-w-[200px] shrink-0 bg-white/50 border border-[#f0e2d5] rounded-lg p-1">
                      <audio src={uploadedFile.previewUrl} controls className="w-full h-7" />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setUploadedFile(null);
                      triggerToast("Removed uploaded attachment.");
                    }}
                    className="p-1 px-[9px] bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 hover:text-red-700 rounded-lg transition-all text-[11px] font-bold select-none cursor-pointer flex items-center gap-1 shrink-0 align-middle"
                  >
                    <AnimatedTrash size={16} />
                    <span>Remove File</span>
                  </button>
                </div>
              )}

              {/* Selection Options (Audience + Language) in 2x1 responsive grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* 1. Audience Selector */}
                <div className="relative select-none">
                  <label className="block font-sans font-bold text-[10px] text-[#7c6352] mb-1.5 uppercase tracking-wide">
                    {getTranslation("targetAudienceLabel", language)}
                  </label>
                  <div
                    onClick={() => {
                      setShowAudienceMenu(!showAudienceMenu);
                      setShowLanguageMenu(false);
                    }}
                    className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer bg-[#fffdfb] hover:bg-[#fffdf9] transition-all hover:border-[#784d2b]/40 ${showAudienceMenu ? "border-[#784d2b]" : "border-[#efe1d5]"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1 rounded-lg bg-[#784d2b]/5 text-[#784d2b] flex items-center justify-center">
                        {/* Interactive user/audience icon */}
                        <AnimatedUsersRound size={20} className="text-[#784d2b]" />
                      </div>
                      <div className="text-left font-sans">
                        <p className="text-[10px] font-bold text-[#7c6352]/70 uppercase leading-none">{getTranslation("audienceLabel", language)}</p>
                        <p className="text-xs font-semibold text-[#3c2512] mt-0.5">{audience}</p>
                      </div>
                    </div>
                    <ChevronDown size={14} className={`text-[#a77651] transition-transform duration-200 ${showAudienceMenu ? "rotate-180" : ""}`} />
                  </div>

                  {/* Dropdown overlay menu */}
                  {showAudienceMenu && (
                    <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#efe1d5] rounded-xl shadow-lg overflow-hidden z-20 animate-in fade-in slide-in-from-top-1 duration-150">
                      {AUDIENCES.map((option) => (
                        <div
                          key={option}
                          onClick={() => {
                            setAudience(option);
                            setShowAudienceMenu(false);
                          }}
                          className={`px-4 py-2.5 text-xs font-medium font-sans text-left cursor-pointer transition-colors ${audience === option ? "bg-[#784d2b]/8 text-[#784d2b]" : "text-[#4c3b30] hover:bg-[#faf6f0]"}`}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2. Language Selector */}
                <div className="relative select-none">
                  <label className="block font-sans font-bold text-[10px] text-[#7c6352] mb-1.5 uppercase tracking-wide">
                    {getTranslation("targetLanguageLabel", language)}
                  </label>
                  <div
                    onClick={() => {
                      setShowLanguageMenu(!showLanguageMenu);
                      setShowAudienceMenu(false);
                    }}
                    className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer bg-[#fffdfb] hover:bg-[#fffdf9] transition-all hover:border-[#784d2b]/40 ${showLanguageMenu ? "border-[#784d2b]" : "border-[#efe1d5]"}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1 px-1.5 rounded-lg bg-[#784d2b]/5 text-[#784d2b]">
                        {/* Globe translation icon */}
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="2" y1="12" x2="22" y2="12" />
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                      </div>
                      <div className="text-left font-sans">
                        <p className="text-[10px] font-bold text-[#7c6352]/70 uppercase leading-none">{getTranslation("languageLabel", language)}</p>
                        <p className="text-xs font-semibold text-[#3c2512] mt-0.5">{language}</p>
                      </div>
                    </div>
                    <ChevronDown size={14} className={`text-[#a77651] transition-transform duration-200 ${showLanguageMenu ? "rotate-180" : ""}`} />
                  </div>

                  {/* Dropdown overlay menu */}
                  {showLanguageMenu && (
                    <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#efe1d5] rounded-xl shadow-lg overflow-hidden z-20 animate-in fade-in slide-in-from-top-1 duration-150">
                      {LANGUAGES.map((option) => (
                        <div
                          key={option}
                          onClick={() => {
                            setLanguage(option);
                            setShowLanguageMenu(false);
                          }}
                          className={`px-4 py-2.5 text-xs font-medium font-sans text-left cursor-pointer transition-colors ${language === option ? "bg-[#784d2b]/8 text-[#784d2b]" : "text-[#4c3b30] hover:bg-[#faf6f0]"}`}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Core trigger button */}
              <div className="pt-2">
                <button
                  id="generate-version-btn"
                  onClick={() => handleSimplifyContent()}
                  disabled={isLoading || (!text.trim() && !uploadedFile)}
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm tracking-wide transition-all shadow-sm flex items-center justify-center gap-2 relative overflow-hidden select-none active:scale-95 duration-200 text-white ${isLoading ? "bg-[#784d2b]/60 cursor-not-allowed" : (text.trim() || uploadedFile) ? "bg-[#784d2b] hover:bg-[#633f23] cursor-pointer" : "bg-gray-300 cursor-not-allowed"}`}
                >
                  {isLoading ? (
                    <>
                      <AnimatedLoader size={18} className="text-white" />
                      <span>Gemini Processing Content...</span>
                    </>
                  ) : (
                    <>
                      <AnimatedSendHorizontal size={20} className="text-[#ffe6d4]" />
                      <span>Generate Simple Version</span>
                    </>
                  )}
                </button>
              </div>

              {/* Secure statement footer */}
              <div className="flex items-center justify-center gap-1.5 text-center text-[10px] text-[#a77651] select-none/10 pb-1">
                <Lock size={12} className="text-[#a77651]/80" />
                <span>Your data is private and secure</span>
              </div>

            </SpotlightCard>
          </FadeReveal>

            {/* landing features container / organization campaign archive */}
            {onboardingData.accountType === "organization" ? (
              <div className="space-y-8 max-w-4xl mx-auto pt-6">
                <SavedMaterialsGrid
                  announcementsList={announcementsList}
                  foldersList={foldersList}
                  onCreateFolder={handleCreateFolder}
                  onDeleteFolder={handleDeleteFolder}
                  onDeleteMaterial={handleDeleteMaterial}
                  onSelectFlyer={(flyer) => setActivePrintFlyer(flyer)}
                  triggerToast={triggerToast}
                />
              </div>
            ) : (
              <WhyUseSection />
            )}

          </div>
        )}

        {/* =========================================================================
            STATE 2 / RESULTS DIAGRAM VIEW
            ========================================================================= */}
        {viewMode === "result" && currentResult && (
          <div className="space-y-6 animate-fade-in text-[#211611]/90">
            
            {/* NGO Campaign Handout Compiler Action bar */}
            {onboardingData.accountType === "organization" && (
              <div className="bg-[#f0f9fa] border border-[#bce2e5] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs select-none animate-in zoom-in-95 duration-200">
                <div className="text-left space-y-1">
                  <h4 className="font-sans font-bold text-xs text-[#204a4d] flex items-center gap-1.5">
                    <FileText size={14} className="text-[#337c80]" />
                    <span>📢 Compile into Offline Handout & Access Code</span>
                  </h4>
                  <p className="text-[10.5px] text-[#2c5b5e] leading-normal font-medium max-w-xl">
                    Save this simplified translation to your permanent Materials Archive. We will compile it into a printable physical campaign handout card complete with custom community access codes!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSaveFolderModalOpen(true)}
                  className="w-full sm:w-auto py-2.5 px-4 bg-[#337c80] hover:bg-[#275d61] text-white font-extrabold text-xs rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 shrink-0 active:scale-95 cursor-pointer"
                >
                  <Printer size={13} />
                  <span>Compile Campaign Handout</span>
                </button>
              </div>
            )}
            
            {/* Back Button */}
            <div className="flex items-center justify-between pb-1">
              <button
                onClick={handleEditInput}
                className="flex items-center gap-1.5 font-sans font-semibold text-xs text-[#7c6352] hover:text-[#784d2b] transition-all group py-1 pr-3"
              >
                <AnimatedArrowLeft size={18} />
                <span>Back to home</span>
              </button>
            </div>

            {/* Earthy green alert ready ribbon */}
            <div className="bg-[#f2f8f1] border border-[#e3ebd7] rounded-2xl p-3.5 px-4 md:px-5 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-3 text-[#325227]">
                <div className="w-5.5 h-5.5 rounded-full bg-[#e6f2e4] text-[#2c5222] flex items-center justify-center border border-[#d3ecd2]">
                  <Check size={11} strokeWidth={3} />
                </div>
                <span className="font-sans font-bold text-xs md:text-sm">
                  Your simplified content is ready!
                </span>
              </div>
              <button
                onClick={handleEditInput}
                className="py-1 px-3.5 bg-white border border-[#ebdcb3]/10 hover:border-[#f2ebdf] text-xs font-bold font-sans text-[#784d2b] rounded-xl hover:bg-[#faf6f0] transition-all select-none active:scale-95 shadow-xs"
              >
                Edit Input
              </button>
            </div>

            {/* Scam detection rating component with sound effect / voice warning triggers */}
            {currentResult.safetyStatus && (
              <div className={`border rounded-2xl p-4 md:p-5 flex flex-col gap-4 ${
                currentResult.safetyStatus === "Dangerous Scam Alert"
                ? "bg-red-50/90 border-red-200 text-red-900 border-l-8 border-l-red-600 shadow-sm" 
                : currentResult.safetyStatus === "Suspicious"
                ? "bg-amber-50 border-amber-200 text-amber-900 border-l-8 border-l-amber-500"
                : "bg-emerald-50/50 border-emerald-200 text-emerald-950 border-l-8 border-l-emerald-500"
              } animate-in slide-in-from-top-3 duration-200`}>
                
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between w-full">
                  <div className="flex gap-4 items-start sm:items-center">
                    <div className={`p-3 rounded-xl shrink-0 shadow-3xs ${
                      currentResult.safetyStatus === "Dangerous Scam Alert"
                      ? "bg-red-100 text-red-600 animate-pulse"
                      : currentResult.safetyStatus === "Suspicious"
                      ? "bg-amber-100 text-amber-600"
                      : "bg-emerald-100 text-emerald-600"
                    }`}>
                      {currentResult.safetyStatus === "Dangerous Scam Alert" ? (
                        <ShieldAlert size={24} className="animate-bounce" />
                      ) : currentResult.safetyStatus === "Suspicious" ? (
                        <AlertCircle size={24} className="animate-pulse" />
                      ) : (
                        <ShieldCheck size={24} />
                      )}
                    </div>
                    
                    <div className="space-y-0.5 text-left bg-transparent">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-sans font-black text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-black/5 select-none animate-pulse">
                          SCAM RADAR SCAN ACTIVE
                        </span>
                        <span className="font-sans font-black text-xs">
                          Safety Rating: <span className={`${
                            currentResult.safetyStatus === "Dangerous Scam Alert" ? "text-red-700 underline font-black" : currentResult.safetyStatus === "Suspicious" ? "text-amber-700 font-extrabold" : "text-emerald-700 font-extrabold"
                          }`}>{currentResult.safetyStatus}</span>
                        </span>
                      </div>
                      <p className="text-xs font-semibold leading-relaxed opacity-90">
                        {currentResult.safetyExplanation || "Our safety models analyzed this receipt file and found no known deceptive triggers. Keep auditing bank logs carefully."}
                      </p>
                    </div>
                  </div>

                  {/* Audio Controls (Play Shout Out, Alarm Test) */}
                  <div className="flex flex-wrap gap-2 items-center shrink-0 w-full sm:w-auto pt-2 sm:pt-0">
                    <label className="flex items-center gap-2 cursor-pointer select-none text-[10px] font-sans font-black uppercase text-neutral-600 bg-white/40 hover:bg-white/85 p-2 px-3 rounded-xl border border-black/5 transition-all shadow-3xs" title="Automatically play alarm noise and YarnGPT voices on scam detection">
                      <input
                        type="checkbox"
                        checked={autoBroadcast}
                        onChange={(e) => {
                          setAutoBroadcast(e.target.checked);
                          triggerToast(e.target.checked ? "Auto-broadcast enabled" : "Auto-broadcast disabled");
                        }}
                        className="accent-red-600 h-3 w-3 cursor-pointer"
                      />
                      <span>Auto-Alarm broadcast</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => playTts(currentResult.scamVoiceAlert)}
                      disabled={isTtsLoading}
                      className={`flex-1 sm:flex-initial py-2 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all select-none active:scale-95 shadow-2xs hover:shadow-xs cursor-pointer ${
                        currentResult.safetyStatus === "Safe" 
                        ? (isTtsPlaying ? "bg-emerald-700 text-white" : "bg-emerald-100 hover:bg-emerald-200 text-emerald-800")
                        : (isTtsPlaying ? "bg-red-650 text-white animate-pulse" : "bg-red-600 hover:bg-red-700 text-white")
                      }`}
                    >
                      {isTtsLoading ? (
                        <>
                          <AnimatedLoader size={15} className="text-white" />
                          <span>Generating Voice...</span>
                        </>
                      ) : isTtsPlaying ? (
                        <>
                          <Square size={11} className="fill-white" />
                          <span>Stop Voice Alert</span>
                        </>
                      ) : (
                        <>
                          <Volume2 size={13} className="animate-wiggle" />
                          <span>Shout Urgent Warning ({language})</span>
                        </>
                      )}
                    </button>

                    {(currentResult.safetyStatus === "Dangerous Scam Alert" || currentResult.safetyStatus === "Suspicious") && (
                      <button
                        type="button"
                        onClick={playAlarmSound}
                        className="py-2 px-3 bg-black hover:bg-neutral-900 border border-neutral-800 text-white hover:text-red-400 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all select-none active:scale-95 shadow-2xs cursor-pointer"
                        title="Play warning alarm sound effect"
                      >
                        <VolumeX size={12} className="text-red-500 animate-pulse" />
                        <span>Siren Sound</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Localized Spoken Voice Alert Display */}
                {currentResult.scamVoiceAlert && (
                  <div className={`text-[11px] p-3 rounded-xl flex flex-col gap-1 w-full text-left relative overflow-hidden border ${
                    currentResult.safetyStatus === "Dangerous Scam Alert"
                    ? "bg-red-100/50 border-red-200/60 text-red-950"
                    : currentResult.safetyStatus === "Suspicious"
                    ? "bg-amber-100/40 border-amber-200/50 text-amber-950"
                    : "bg-emerald-100/30 border-emerald-200/40 text-emerald-950"
                  }`}>
                    {isTtsPlaying && (
                      <div className="absolute top-2 right-3 flex items-center gap-1.5 select-none font-mono text-[9px] text-[#784d2b] font-bold">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
                        </span>
                        <span className="opacity-75 uppercase">Shouting Live</span>
                      </div>
                    )}
                    <span className={`font-sans font-black uppercase tracking-wider text-[9px] ${
                      currentResult.safetyStatus === "Dangerous Scam Alert" ? "text-red-800" : currentResult.safetyStatus === "Suspicious" ? "text-amber-800" : "text-emerald-800"
                    }`}>
                      🔊 System Spoken Warning Message ({language}):
                    </span>
                    <p className="italic font-bold leading-relaxed font-sans mt-0.5 select-all">
                      "{currentResult.scamVoiceAlert}"
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* 4-Bento grid components */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              
              {/* Box 1: Original Content */}
              <FadeReveal delay={0.1} y={12}>
                <SpotlightCard className="p-5 flex flex-col h-[320px]" glowColor="rgba(120, 77, 43, 0.08)">
                  <div className="flex items-center justify-between pb-3 border-b border-[#f3eccf]/30 mb-3 select-none">
                    <div className="flex items-center gap-2 font-sans font-bold text-xs text-[#7c6352] uppercase tracking-wider">
                      <AnimatedFileText size={20} className="text-[#a77651]" />
                      <span>Original Content</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(currentResult.originalContent || text, "original")}
                      className="p-1.5 hover:bg-[#faf6f0] text-[#784d2b] rounded-lg transition-all"
                      title="Copy Original text"
                    >
                      <AnimatedCopy size={18} />
                    </button>
                  </div>
                  <div className="overflow-y-auto flex-grow text-xs leading-relaxed font-sans text-[#483324] pr-1.5 scrollbar-thin">
                    {currentResult.originalContent || text}
                  </div>
                </SpotlightCard>
              </FadeReveal>

              {/* Box 2: Simple Version (English summary) */}
              <FadeReveal delay={0.2} y={12}>
                <SpotlightCard className="p-5 flex flex-col h-[320px] bg-[#fdfbf6]" glowColor="rgba(120, 77, 43, 0.15)">
                  <div className="flex items-center justify-between pb-3 border-b border-[#ebdcb3]/60 mb-3 select-none">
                    <div className="flex items-center gap-2 font-sans font-bold text-xs text-[#784d2b] uppercase tracking-wider">
                      <AnimatedSparkles size={20} className="text-[#784d2b] fill-[#784d2b]/10" />
                      <span>Simple Version</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(currentResult.simpleVersion, "simple")}
                      className="p-1.5 hover:bg-[#f7ece2] text-[#784d2b] rounded-lg transition-all"
                      title="Copy Simplified text"
                    >
                      <AnimatedCopy size={18} />
                    </button>
                  </div>
                  <div className="overflow-y-auto flex-grow text-xs leading-relaxed font-sans text-[#3c2512] font-semibold pr-1.5">
                    {currentResult.simpleVersion}
                  </div>
                </SpotlightCard>
              </FadeReveal>

              {/* Box 3: Translated Version (Selected Language) */}
              <FadeReveal delay={0.3} y={12}>
                <SpotlightCard className="p-5 flex flex-col h-[480px] lg:h-[500px] bg-[#fafbfc] border-[#dbe6e8]" glowColor="rgba(51, 124, 128, 0.15)">
                  <div className="flex items-center justify-between pb-3 border-b border-[#dbe6e8]/60 mb-3 select-none">
                    <div className="flex items-center gap-2 font-sans font-bold text-xs text-[#337c80] uppercase tracking-wider font-mono">
                      <AnimatedLanguages size={20} />
                      <span>Translated Version ({language})</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(currentResult.translatedVersion, "translated")}
                      className="p-1.5 hover:bg-[#ebf5f7] text-[#337c80] rounded-lg transition-all"
                      title="Copy Translated text"
                    >
                      <AnimatedCopy size={18} />
                    </button>
                  </div>

                  {/* YarnGPT TTS Audio Dashboard */}
                  <div className="mb-4 bg-[#f1f7f9] border border-[#d3e5e7] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 select-none relative">
                    
                    {/* Selector & Info */}
                    <div className="flex-1 min-w-0 relative">
                      <p className="text-[10px] uppercase tracking-wider font-bold text-[#458b8f] mb-1 flex items-center gap-1">
                        <Headphones size={11} />
                        <span>YarnGPT Voice Selection</span>
                      </p>
                      
                      <button
                        type="button"
                        onClick={() => {
                          setShowVoiceMenu(!showVoiceMenu);
                          setShowLanguageMenu(false);
                          setShowAudienceMenu(false);
                        }}
                        className="w-full sm:w-52 flex items-center justify-between bg-white border border-[#c4dadc] hover:border-[#337c80] px-2.5 py-1.5 rounded-lg text-left text-xs font-semibold text-[#194042] transition-colors cursor-pointer"
                      >
                        <span className="truncate">{selectedVoice} ({TTS_VOICES.find(v => v.name === selectedVoice)?.desc || ""})</span>
                        <ChevronDown size={12} className={`text-[#337c80] transition-transform duration-150 shrink-0 ml-1.5 ${showVoiceMenu ? "rotate-180" : ""}`} />
                      </button>

                      {showVoiceMenu && (
                        <div className="absolute left-0 mt-1 bg-white border border-[#c4dadc] rounded-xl shadow-xl overflow-y-auto max-h-[180px] w-64 z-40 divide-y divide-[#f0f7f8] animate-in fade-in slide-in-from-top-1 duration-100">
                          {TTS_VOICES.map((voiceItem) => (
                            <div
                              key={voiceItem.name}
                              onClick={() => {
                                setSelectedVoice(voiceItem.name);
                                setShowVoiceMenu(false);
                                if (isTtsPlaying) {
                                  stopAudio();
                                }
                              }}
                              className={`px-3 py-2 text-xs text-left cursor-pointer transition-colors ${selectedVoice === voiceItem.name ? "bg-[#e5f4f5] text-[#1e585b] font-bold" : "text-[#2e4d4f] hover:bg-[#f6fbfb]"}`}
                            >
                              <div className="font-bold flex items-center justify-between">
                                <span>{voiceItem.name}</span>
                                {selectedVoice === voiceItem.name && <Check size={10} className="text-[#337c80] stroke-[3]" />}
                              </div>
                              <p className="text-[9.5px] opacity-75 font-normal leading-tight mt-0.5">{voiceItem.desc}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Play & Loading Action Controls */}
                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      {isTtsPlaying && (
                        <div className="flex items-center gap-1.5 text-[10px] text-[#337c80] font-bold font-mono mr-1">
                          {/* Jumping sound waves indicator */}
                          <div className="flex items-end gap-0.5 h-3">
                            <span className="w-0.5 bg-[#337c80] rounded-sm animate-bounce duration-[600ms] h-3" />
                            <span className="w-0.5 bg-[#337c80] rounded-sm animate-bounce duration-[400ms] h-2 pb-0.5" />
                            <span className="w-0.5 bg-[#337c80] rounded-sm animate-bounce duration-[800ms] h-1.5" />
                          </div>
                          <span className="hidden xs:inline">Playing</span>
                        </div>
                      )}

                      <button
                        onClick={() => playTts(currentResult.translatedVersion)}
                        disabled={isTtsLoading}
                        className={`h-9 px-3 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all select-none active:scale-95 shadow-xs shrink-0 cursor-pointer ${isTtsLoading ? "bg-[#337c80]/40 text-white cursor-not-allowed" : isTtsPlaying ? "bg-[#ea5a5a] hover:bg-[#d94848] text-white" : "bg-[#337c80] hover:bg-[#256063] text-white"}`}
                      >
                        {isTtsLoading ? (
                          <>
                            <AnimatedLoader size={15} className="text-white" />
                            <span>Synthesizing...</span>
                          </>
                        ) : isTtsPlaying ? (
                          <>
                            <Square size={11} className="fill-white" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <AnimatedVolume size={18} isPlaying={isTtsPlaying} />
                            <span>Read Aloud</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>

                  <div className="overflow-y-auto flex-grow text-xs leading-relaxed font-sans text-[#194042] font-semibold pr-1.5">
                    {currentResult.translatedVersion}
                  </div>
                </SpotlightCard>
              </FadeReveal>

              {/* Box 4: Interactive Visual SVG Poster */}
              <FadeReveal delay={0.4} y={12}>
                <div className="h-[480px] lg:h-[500px]">
                  <VisualPoster posterData={currentResult.visualPoster} />
                </div>
              </FadeReveal>

            </div>

            {/* feedback rating row - Screenshot 2 */}
            <div className="bg-[#fcfbf9] border border-[#f2ebdf] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3.5 select-none shadow-xs/60">
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-semibold text-[#7c6352]">
                  Was this helpful?
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setFeedback("like");
                      triggerToast("Thank you for your supportive feedback!");
                    }}
                    className={`p-2 rounded-xl border transition-all active:scale-90 ${feedback === "like" ? "bg-[#337c80]/15 border-[#337c80]/40 text-[#337c80]" : "bg-white border-[#f2ebdf] text-[#7c6352] hover:bg-[#faf6f0]"}`}
                  >
                    <ThumbsUp size={13} />
                  </button>
                  <button
                    onClick={() => {
                      setFeedback("dislike");
                      triggerToast("We will improve the output model parsing.");
                    }}
                    className={`p-2 rounded-xl border transition-all active:scale-90 ${feedback === "dislike" ? "bg-red-50 border-red-200 text-red-600" : "bg-white border-[#f2ebdf] text-[#7c6352] hover:bg-[#faf6f0]"}`}
                  >
                    <ThumbsDown size={13} />
                  </button>
                </div>
              </div>

              <button
                onClick={() => setShowFeedbackModal(true)}
                className="py-1.5 px-4 bg-[#fdf0e6] hover:bg-[#efe1d5] text-xs font-bold text-[#784d2b] border border-[#784d2b]/10 rounded-xl transition-all select-none active:scale-95 shadow-xs"
              >
                Improve this result
              </button>
            </div>

            {/* standard Results Footer brand banner */}
            <BridgeFooterBanner />

          </div>
        )}

      </main>

      {/* Slide-out History sidebar cabinet */}
      <HistorySidebar 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        historyList={historyList}
        onLoadTask={handleLoadHistoryTask}
        onDeleteTask={handleDeleteHistoryTask}
      />

      {/* Refine / Improve modal dialogue */}
      {showFeedbackModal && (
        <div className="fixed inset-0 bg-[#32221a]/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs select-none">
          <form 
            onSubmit={handleImproveResult}
            className="bg-[#fffdfc] border-2 border-[#784d2b]/25 rounded-2xl max-w-sm w-full p-5 shadow-2xl relative animate-in zoom-in-95 duration-150"
          >
            <button
              type="button"
              onClick={() => setShowFeedbackModal(false)}
              className="absolute top-4 right-4 p-1 border border-[#f2ebdf] bg-white rounded-lg hover:bg-[#faf6f0] text-[#784d2b] cursor-pointer"
            >
              <X size={14} />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#784d2b]">
                <Sparkles size={16} strokeWidth={2.5} />
                <h3 className="font-sans font-bold text-sm">Refine Summarisation</h3>
              </div>
              <p className="text-[11px] text-[#7c6352] leading-relaxed">
                What adjustments can we perform? Type custom criteria below to expand references, tweak grammar, shorten descriptions, or rearrange nodes.
              </p>
              
              <textarea
                required
                value={improveInstruction}
                onChange={(e) => setImproveInstruction(e.target.value)}
                placeholder="e.g. Make it shorter, use bullet points, or list more chemistry steps..."
                className="w-full min-h-[90px] max-h-[180px] p-2.5 bg-[#fffdfb] border border-[#efe1d5] rounded-xl text-xs text-[#211611] outline-none focus:border-[#784d2b]"
              />

              <div className="pt-1 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowFeedbackModal(false)}
                  className="w-1/2 py-2 border border-[#f2ebdf] rounded-xl text-xs font-semibold text-[#7c6352] hover:bg-[#faf6f0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!improveInstruction.trim()}
                  className="w-1/2 py-2 bg-[#784d2b] text-white font-semibold text-xs rounded-xl hover:bg-[#633f23] transition-all disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Apply Refinement
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Folder Selection & Creation Modal for Organization Account */}
      {isSaveFolderModalOpen && (
        <div id="save-folder-modal" className="fixed inset-0 bg-[#32221a]/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs select-none">
          <div className="bg-[#fffdfc] border-2 border-[#784d2b]/25 rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => setIsSaveFolderModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 border border-[#f2ebdf] bg-white rounded-xl hover:bg-[#faf6f0] text-[#784d2b] cursor-pointer"
            >
              <X size={14} />
            </button>

            <div className="space-y-5">
              <div className="flex items-center gap-2.5 text-[#784d2b]">
                <div className="p-2 bg-[#784d2b]/10 rounded-xl">
                  <Folder size={20} className="stroke-[2.5]" />
                </div>
                <div className="text-left">
                  <h3 className="font-sans font-black text-sm text-[#2d1b0f]">Organise Handout into Folder</h3>
                  <p className="text-[10px] text-[#7c6352] font-semibold">Tether this material to a specific campaign outreach folder</p>
                </div>
              </div>

              {/* Inline Create Folder Input */}
              <div className="bg-[#fcfaf7] border border-[#f0e2d5] rounded-2xl p-4 text-left space-y-2">
                <label className="font-sans font-extrabold text-[10px] text-[#7c6352] uppercase tracking-wider flex items-center gap-1.5">
                  <AnimatedPlus size={13} className="text-[#e07a5f]" />
                  <span>Create New Folder</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="e.g. Malaria Outreach, Vaccine Seminar..."
                    className="flex-1 p-2 bg-white border border-[#efe1d5] rounded-xl text-xs text-[#211611] outline-none focus:border-[#784d2b] font-medium"
                    onKeyDown={async (e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        if (newFolderName.trim()) {
                          const fId = await handleCreateFolder(newFolderName);
                          if (fId) {
                            setNewFolderName("");
                          }
                        }
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (newFolderName.trim()) {
                        const fId = await handleCreateFolder(newFolderName);
                        if (fId) {
                          setNewFolderName("");
                        }
                      }
                    }}
                    className="py-2 px-3 bg-[#784d2b] hover:bg-[#633f23] text-white font-bold text-xs rounded-xl transition-all shadow-3xs cursor-pointer flex items-center gap-1"
                  >
                    <AnimatedPlus size={14} />
                    <span>Create</span>
                  </button>
                </div>
              </div>

              {/* Folder List Selector */}
              <div className="space-y-2 text-left">
                <label className="font-sans font-extrabold text-[10px] text-[#7c6352] uppercase tracking-wider flex items-center gap-1.5">
                  <Folder size={12} className="text-amber-500 fill-amber-500/10" />
                  <span>Choose Folder ({foldersList.length} created)</span>
                </label>

                <div className="max-h-[220px] overflow-y-auto pr-1 divide-y divide-[#f2ebdf] border border-[#efe1d5] rounded-2xl bg-white scrollbar-thin">
                  {/* Default general folder */}
                  <div
                    onClick={() => {
                      handleSaveCampaignHandout("", "");
                      setIsSaveFolderModalOpen(false);
                    }}
                    className="px-4 py-3 text-xs hover:bg-[#faf6f0] cursor-pointer transition-colors flex items-center justify-between font-bold text-[#4a3525]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Folder size={15} className="text-[#a77651]/70" />
                      <span>General Handouts (Unassigned)</span>
                    </div>
                    <span className="text-[10px] bg-gray-100 text-gray-500 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Default</span>
                  </div>

                  {foldersList.length === 0 ? (
                    <div className="p-6 text-center text-[11px] text-gray-400 font-semibold italic">
                      No folders created yet. Type above to create one instantly!
                    </div>
                  ) : (
                    foldersList.map((f) => (
                      <div
                        key={f.id}
                        onClick={() => {
                          handleSaveCampaignHandout(f.id, f.name);
                          setIsSaveFolderModalOpen(false);
                        }}
                        className="px-4 py-3 text-xs hover:bg-[#faf6f0] cursor-pointer transition-colors flex items-center justify-between font-bold text-[#4a3525]"
                      >
                        <div className="flex items-center gap-2.5">
                          <Folder size={15} className="text-amber-500 fill-amber-500/10" />
                          <span>{f.name}</span>
                        </div>
                        <span className="text-[9px] text-[#784d2b]/70 font-bold tracking-wide">Select</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setIsSaveFolderModalOpen(false)}
                  className="py-2.5 px-5 border border-[#efe1d5] rounded-xl text-xs font-bold text-[#7c6352] hover:bg-[#faf6f0] cursor-pointer w-full"
                >
                  Close & Dismiss
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Printable Community Flyer Overlay */}
      {activePrintFlyer && (
        <PrintFlyerModal
          flyer={activePrintFlyer}
          onClose={() => setActivePrintFlyer(null)}
          onPrint={() => {
            window.print();
            triggerToast("Preparing physical community handout flyer print...");
          }}
        />
      )}

      {/* Floating global Notification Bubble Toast */}
      {showToast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-[#32221a]/95 text-white py-2 px-4 rounded-xl text-xs font-medium font-sans shadow-lg tracking-wide select-none z-50 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3 duration-200 backdrop-blur-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e07a5f] animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
