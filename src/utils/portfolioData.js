export const DEFAULT_TAB_ORDER = ['about', 'skills', 'projects', 'contact'];

export const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: 'Shreyas Naik',
    displayName: 'Shreyas N',
    bio: 'I build real-time computer vision models and optimize deep learning pipelines to run fast on edge hardware like NVIDIA Jetson and Raspberry Pi.',
    location: 'Bengaluru, India',
    focus: 'Computer Vision & Edge ML',
    availability: 'Available for Engineering Roles'
  },
  tabOrder: ['about', 'skills', 'projects', 'contact'],
  deletedTabs: [],
  hiddenSections: {},
  sectionTitles: {
    skillsHeading: 'Technical Skills',
    skillsSubtitle: 'Technologies and tools I use to build intelligent applications.',
    projectsHeading: 'Featured Projects',
    projectsSubtitle: 'Practical systems built with computer vision, edge machine learning, and web services.',
    contactHeading: 'Get in Touch',
    contactSubtitle: 'Looking for an ML engineer or want to discuss a project? I would love to hear from you.'
  },
  aboutCards: [
    {
      id: 'about-1',
      title: 'Computer Vision',
      desc: 'Real-time object detection and segmentation with YOLOv8, SAM, and OpenCV.',
      tags: ['YOLOv8', 'OpenCV', 'CUDA'],
      iconName: 'Eye'
    },
    {
      id: 'about-2',
      title: 'Edge AI & Embedded',
      desc: 'Deploying lightweight models with ONNX Runtime and TensorRT on Jetson and Raspberry Pi.',
      tags: ['ONNX', 'Jetson', 'C++'],
      iconName: 'Cpu'
    },
    {
      id: 'about-3',
      title: 'Backend Systems',
      desc: 'Writing fast Python FastAPI and Node.js microservices with Redis caching and Docker.',
      tags: ['FastAPI', 'Docker', 'Redis'],
      iconName: 'Layers'
    }
  ],
  skillGroups: [
    {
      id: 'skill-1',
      title: 'Computer Vision & AI',
      iconName: 'Eye',
      items: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'SAM', 'CUDA Acceleration']
    },
    {
      id: 'skill-2',
      title: 'Edge AI & Embedded',
      iconName: 'Cpu',
      items: ['ONNX Runtime', 'NVIDIA Jetson', 'Raspberry Pi', 'TensorRT', 'C++']
    },
    {
      id: 'skill-3',
      title: 'Backend & APIs',
      iconName: 'Layers',
      items: ['FastAPI', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker']
    },
    {
      id: 'skill-4',
      title: 'Tools & Workflow',
      iconName: 'Wrench',
      items: ['Git', 'GitHub', 'Linux', 'Weights & Biases', 'Jupyter', 'CI/CD']
    }
  ],
  projects: [
    {
      id: 'dar',
      title: 'Digital Ad Replacement',
      tag: 'Computer Vision',
      desc: 'Detects billboards in live video streams and replaces them with target advertisements in real time using YOLOv8, homography warping, and occlusion-aware compositing.',
      details: 'Built an end-to-end computer vision pipeline that tracks planar billboard surfaces across moving camera frames, estimates perspective transforms via homography, and blends replacement creatives seamlessly at high frame rates.',
      highlights: [
        'Real-time billboard detection and tracking with YOLOv8',
        'Perspective-correct homography warping for smooth ad placement',
        'CUDA-accelerated inference pipeline for low-latency video streams'
      ],
      tech: ['Python', 'YOLOv8', 'OpenCV', 'CUDA'],
      repoLink: 'https://github.com/ShreyasN707',
      liveLink: '',
      gallery: []
    },
    {
      id: 'naakshatra',
      title: 'Naakshatra Edge Intelligence',
      tag: 'Edge AI & IoT',
      desc: 'A standalone smart device that continuously monitors air quality and predicts toxic gas levels directly at the edge without needing cloud internet connectivity.',
      details: 'Designed for offline-first environmental safety monitoring. Sensor telemetry is sampled locally, preprocessed on-device, and passed through quantized ONNX models to forecast hazardous gas spikes before thresholds are breached.',
      highlights: [
        'Offline ONNX Runtime inference in C++ for low-power edge hardware',
        'Real-time multi-sensor air quality telemetry and anomaly alerts',
        'Local Node.js telemetry bridge and status dashboard'
      ],
      tech: ['ONNX Runtime', 'C++', 'Node.js', 'Sensors'],
      repoLink: 'https://github.com/ShreyasN707',
      liveLink: '',
      gallery: []
    },
    {
      id: 'github_analyzer',
      title: 'GitHub Developer Analytics',
      tag: 'Web Analytics',
      desc: 'Audits developer profiles, tracks commit streaks, and analyzes programming language distribution via the GitHub GraphQL API with fast Redis caching.',
      details: 'Aggregates repository activity, contribution calendars, and language breakdowns into a responsive analytics view. Uses Redis caching to minimize GraphQL rate-limit overhead and deliver instant repeat lookups.',
      highlights: [
        'GitHub GraphQL API integration for profile and commit metrics',
        'Redis caching layer for fast, rate-limit-friendly queries',
        'Language distribution breakdown and streak tracking'
      ],
      tech: ['Node.js', 'Express', 'GraphQL', 'Redis'],
      repoLink: 'https://github.com/ShreyasN707',
      liveLink: 'https://github.com/ShreyasN707',
      gallery: []
    }
  ],
  contact: {
    email: 'shreyasnaik81@gmail.com',
    linkedin: 'https://linkedin.com/in/shreyasnaik',
    github: 'https://github.com/ShreyasN707',
    note: 'Always open to discuss machine learning systems, edge optimization, and interesting engineering projects.'
  },
  customSections: []
};

const STORAGE_KEY = 'shreyas_portfolio_data_published_v1';

export function getPortfolioData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw);

    const customSections = Array.isArray(parsed.customSections)
      ? parsed.customSections.map((sec) => ({
          ...sec,
          items: Array.isArray(sec.items) ? sec.items : []
        }))
      : [];

    const deletedTabs = Array.isArray(parsed.deletedTabs) ? parsed.deletedTabs : [];
    const hiddenSections = parsed.hiddenSections && typeof parsed.hiddenSections === 'object'
      ? parsed.hiddenSections
      : {};

    // Ensure tabOrder contains base tabs and all customSections, omitting deleted tabs
    let tabOrder = Array.isArray(parsed.tabOrder) && parsed.tabOrder.length > 0
      ? parsed.tabOrder.filter((id) => !deletedTabs.includes(id))
      : [...DEFAULT_TAB_ORDER].filter((id) => !deletedTabs.includes(id));

    // Make sure non-deleted default tabs are present
    DEFAULT_TAB_ORDER.forEach((id) => {
      if (!tabOrder.includes(id) && !deletedTabs.includes(id)) {
        tabOrder.push(id);
      }
    });

    // Make sure non-deleted custom section IDs are present
    customSections.forEach((sec) => {
      if (!tabOrder.includes(sec.id) && !deletedTabs.includes(sec.id)) {
        tabOrder.push(sec.id);
      }
    });

    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      tabOrder,
      deletedTabs,
      hiddenSections,
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile || {}) },
      sectionTitles: { ...DEFAULT_PORTFOLIO_DATA.sectionTitles, ...(parsed.sectionTitles || {}) },
      contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...(parsed.contact || {}) },
      aboutCards: Array.isArray(parsed.aboutCards) ? parsed.aboutCards : DEFAULT_PORTFOLIO_DATA.aboutCards,
      skillGroups: Array.isArray(parsed.skillGroups) ? parsed.skillGroups : DEFAULT_PORTFOLIO_DATA.skillGroups,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PORTFOLIO_DATA.projects,
      customSections
    };
  } catch (err) {
    console.error('Failed to load portfolio data from localStorage:', err);
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function savePortfolioData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (err) {
    console.error('Failed to save portfolio data to localStorage:', err);
    return false;
  }
}

export function resetPortfolioData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return DEFAULT_PORTFOLIO_DATA;
  } catch (err) {
    console.error('Failed to reset portfolio data:', err);
    return DEFAULT_PORTFOLIO_DATA;
  }
}

const ADMIN_PASSWORD_KEY = 'shreyas_admin_password_v1';
const ADMIN_SESSION_KEY = 'shreyas_admin_unlocked_v1';
const DEFAULT_ADMIN_PASSWORD = (import.meta.env.editor_pass || import.meta.env.VITE_ADMIN_PASSWORD || '').trim() || 'admin123';

async function hashPassword(password) {
  const input = `shreyas_portfolio:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(input);
    const buffer = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(unescape(encodeURIComponent(input)));
}

export function hasCustomAdminPassword() {
  try {
    return Boolean(localStorage.getItem(ADMIN_PASSWORD_KEY));
  } catch {
    return false;
  }
}

export async function verifyAdminPassword(candidate) {
  if (!candidate) return false;
  try {
    const storedHash = localStorage.getItem(ADMIN_PASSWORD_KEY);
    const candidateHash = await hashPassword(candidate);
    if (!storedHash) {
      const defaultHash = await hashPassword(DEFAULT_ADMIN_PASSWORD);
      return candidateHash === defaultHash;
    }
    return candidateHash === storedHash;
  } catch {
    return false;
  }
}

export async function updateAdminPassword(newPassword) {
  const trimmed = String(newPassword || '');
  if (trimmed.length < 4) return false;
  try {
    const nextHash = await hashPassword(trimmed);
    localStorage.setItem(ADMIN_PASSWORD_KEY, nextHash);
    return true;
  } catch {
    return false;
  }
}

export function isAdminSessionUnlocked() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminSessionUnlocked(unlocked) {
  try {
    if (unlocked) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } else {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // ignore storage errors
  }
}
