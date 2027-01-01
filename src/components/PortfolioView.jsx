import { useState, useRef, useEffect } from 'react';
import {
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Send,
  MapPin,
  CheckCircle2,
  Cpu,
  Eye,
  Layers,
  Wrench,
  Globe,
  Sparkles,
  RotateCcw,
  Edit3,
  FileText,
  Image as ImageIcon,
  Download,
  X
} from 'lucide-react';
import { playHoverTick, playSelectClick } from '../utils/audio';
import { getPortfolioData } from '../utils/portfolioData';
import TerminalCritters from './TerminalCritters';

function GithubIcon({ size = 17, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 17, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const ICON_MAP = {
  Eye,
  Cpu,
  Layers,
  Wrench,
  Globe,
  Sparkles
};

const FIXED_PROJECT_DESC_LENGTH = 96;

function stripHtmlTags(html) {
  if (!html) return '';
  return String(html)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateProjectText(text, maxLength = FIXED_PROJECT_DESC_LENGTH) {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const cutoff = lastSpace > maxLength * 0.6 ? lastSpace : maxLength;
  return `${sliced.slice(0, cutoff).trim()}...`;
}

function getProjectGalleryItems(proj) {
  if (!proj) return [];
  const items = [];
  if (Array.isArray(proj.gallery)) {
    proj.gallery.forEach((entry, idx) => {
      if (typeof entry === 'string' && entry.trim()) {
        items.push({ url: entry.trim(), caption: `${proj.title} — View ${idx + 1}` });
      } else if (entry && typeof entry === 'object' && entry.url) {
        items.push({ url: entry.url, caption: entry.caption || `${proj.title} — View ${idx + 1}` });
      }
    });
  }
  if (proj.image && !items.some((item) => item.url === proj.image)) {
    items.unshift({ url: proj.image, caption: proj.title });
  }
  return items;
}

export default function PortfolioView({ onBackToLanding, onNavigateEdit }) {
  const [data] = useState(() => getPortfolioData());
  const [activeTab, setActiveTab] = useState('about');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectModalTab, setProjectModalTab] = useState('details');
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const contentBodyRef = useRef(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        playSelectClick();
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const openProjectTerminal = (proj) => {
    playSelectClick();
    setSelectedProject(proj);
    setProjectModalTab('details');
    setActiveGalleryIndex(0);
  };

  const closeProjectTerminal = () => {
    playSelectClick();
    setSelectedProject(null);
  };

  const switchTab = (tabId) => {
    playSelectClick();
    setActiveTab(tabId);
    if (contentBodyRef.current) {
      contentBodyRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    playSelectClick();
    setFormStatus('sent');
  };

  const targetMailHref = () => {
    const recipient = data.contact?.email || 'shreyasnaik81@gmail.com';
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const deletedTabs = data.deletedTabs || [];
  const unorderedTabs = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
    ...(data.customSections || []).map((s) => ({ id: s.id, label: s.label }))
  ].filter((t) => !deletedTabs.includes(t.id));

  const tabOrder = data.tabOrder || ['about', 'skills', 'projects', 'contact'];
  const allTabs = [...unorderedTabs].sort((a, b) => {
    let idxA = tabOrder.indexOf(a.id);
    let idxB = tabOrder.indexOf(b.id);
    if (idxA === -1) idxA = 999;
    if (idxB === -1) idxB = 999;
    return idxA - idxB;
  });

  const effectiveActiveTab = allTabs.some((t) => t.id === activeTab)
    ? activeTab
    : (allTabs[0]?.id || 'about');

  const currentTabIdx = allTabs.findIndex((t) => t.id === effectiveActiveTab);
  const prevTab = currentTabIdx > 0 ? allTabs[currentTabIdx - 1] : null;
  const nextTab = currentTabIdx < allTabs.length - 1 ? allTabs[currentTabIdx + 1] : null;

  return (
    <div className="mac-terminal-page">
      {/* Centered Mac Terminal Window */}
      <div className="mac-window">
        {/* Mac Titlebar */}
        <div className="mac-titlebar">
          <div className="mac-traffic-lights">
            <span
              className="mac-dot red"
              onClick={() => {
                playSelectClick();
                onBackToLanding();
              }}
              title="Return to Landing"
            ></span>
            <span className="mac-dot yellow" title="Minimize"></span>
            <span className="mac-dot green" title="Zoom"></span>
          </div>

          <div className="mac-window-title">
            <img
              src="/favicon.svg"
              alt="Funny Logo"
              className="titlebar-funny-logo"
              title="Derpy Retro PC // Beep Boop!"
              onClick={playSelectClick}
            />
            <span className="window-title-name-yellow">{data.profile?.displayName || 'Shreyas N'}</span>
          </div>

          {/* Quick Header Controls */}
          <div className="mac-header-actions">
            {onNavigateEdit && (
              <button
                className="mac-action-btn admin-portal-btn"
                onClick={() => {
                  playSelectClick();
                  onNavigateEdit();
                }}
                onMouseEnter={playHoverTick}
                title="Open Owner Admin / Edit Page (/edit)"
                aria-label="Admin Edit Mode"
              >
                <Edit3 size={13} />
                <span>Edit</span>
              </button>
            )}

            <a
              href={data.contact?.github || "https://github.com/ShreyasN707"}
              target="_blank"
              rel="noreferrer"
              className="mac-action-btn"
              onMouseEnter={playHoverTick}
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={15} />
            </a>
          </div>
        </div>

        {/* Clean Mac Tab Bar */}
        <div className="mac-tabbar">
          <div className="tab-pills-wrap">
            {allTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => switchTab(tab.id)}
                onMouseEnter={playHoverTick}
                className={`mac-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="mac-tab-guide">
            <span>Section {currentTabIdx + 1} of {allTabs.length}</span>
          </div>
        </div>

        {/* Terminal Window Body Shell + Jungle Flora & Critters */}
        <div className="mac-body-shell">
          <TerminalCritters />
          <div className="mac-content-body" ref={contentBodyRef}>
          {/* ==========================================
              TAB 1: ABOUT (Clean Website Overview)
              ========================================== */}
          {effectiveActiveTab === 'about' && (
            <div className="mac-pane fade-in web-page-pane web-about-pane">
              {!data.hiddenSections?.profileHero && (
                <div className="web-about-hero">
                  <div className="web-about-kicker">
                    <MapPin size={13} />
                    <span>{data.profile?.location || 'Bengaluru, India'}</span>
                  </div>
                  <h1 className="web-about-title">
                    Hi, I'm{' '}
                    <span
                      className="web-about-highlight"
                      dangerouslySetInnerHTML={{ __html: data.profile?.name || 'Shreyas Naik' }}
                    />
                  </h1>
                  <p
                    className="web-about-bio"
                    dangerouslySetInnerHTML={{ __html: data.profile?.bio || '' }}
                  />
                </div>
              )}

              {/* Minimal Bento Capabilities Showcase */}
              {!data.hiddenSections?.aboutCards && (
                <div className="web-focus-grid">
                  {(data.aboutCards || []).map((card) => {
                    const Icon = ICON_MAP[card.iconName] || Layers;
                    return (
                      <div key={card.id} className="web-focus-col">
                        <div className="web-focus-top">
                          {card.image ? (
                            <img src={card.image} alt={card.title} className="web-focus-img" />
                          ) : (
                            <Icon size={18} strokeWidth={1.75} className="web-focus-icon" />
                          )}
                        </div>
                        <h2 className="web-focus-title">{card.title}</h2>
                        <p
                          className="web-focus-desc"
                          dangerouslySetInnerHTML={{ __html: card.desc || '' }}
                        />
                        <div className="web-focus-specs">
                          {(card.tags || []).join('  ·  ')}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB 2: SKILLS (Website Tech Stack Index)
              ========================================== */}
          {effectiveActiveTab === 'skills' && (
            <div className="mac-pane fade-in web-page-pane web-skills-pane">
              {!data.hiddenSections?.skillsHeader && (
                <div className="web-section-header">
                  <h1 className="web-section-title">{data.sectionTitles?.skillsHeading || 'Technical Skills'}</h1>
                  <p
                    className="web-section-subtitle"
                    dangerouslySetInnerHTML={{
                      __html: data.sectionTitles?.skillsSubtitle || 'Technologies and tools I use to build intelligent applications.'
                    }}
                  />
                </div>
              )}

              {!data.hiddenSections?.skillsCards && (
                <div className="web-skills-grid">
                  {(data.skillGroups || []).map((group, idx) => (
                    <div key={group.id || idx} className="web-skill-section">
                      <div className="web-skill-head">
                        {group.image ? (
                          <img src={group.image} alt={group.title} className="web-skill-img" />
                        ) : (
                          <span className="web-skill-icon-badge" aria-hidden="true">
                            <Layers size={15} strokeWidth={1.85} className="web-skill-icon" />
                          </span>
                        )}
                        <h2 className="web-skill-heading">{group.title}</h2>
                      </div>
                      <div className="web-skill-pills">
                        {(group.items || []).map((item, i) => (
                          <span key={i} className="web-skill-chip" onMouseEnter={playHoverTick}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB 3: PROJECTS (Website Case-Study Showcase)
              ========================================== */}
          {effectiveActiveTab === 'projects' && (
            <div className="mac-pane fade-in web-page-pane web-projects-pane">
              {!data.hiddenSections?.projectsHeader && (
                <div className="web-section-header">
                  <h1 className="web-section-title">{data.sectionTitles?.projectsHeading || 'Featured Projects'}</h1>
                  <p
                    className="web-section-subtitle"
                    dangerouslySetInnerHTML={{
                      __html: data.sectionTitles?.projectsSubtitle || 'Practical systems built with computer vision, edge machine learning, and web services.'
                    }}
                  />
                </div>
              )}

              {!data.hiddenSections?.projectsCards && (
                <div className="web-projects-list">
                  {(data.projects || []).map((proj) => {
                    const techList = Array.isArray(proj.tech)
                      ? proj.tech
                      : (proj.tech ? String(proj.tech).split(',').map((t) => t.trim()) : []);
                    const plainDesc = stripHtmlTags(proj.desc || '');
                    const isTruncated = plainDesc.length > FIXED_PROJECT_DESC_LENGTH;
                    const galleryItems = getProjectGalleryItems(proj);
                    const hasMoreContent = isTruncated || Boolean(proj.details) || (Array.isArray(proj.highlights) && proj.highlights.length > 0) || galleryItems.length > 0;
                    const previewDesc = isTruncated ? truncateProjectText(plainDesc, FIXED_PROJECT_DESC_LENGTH) : plainDesc;

                    return (
                      <div key={proj.id} className="web-project-row">
                        <div className="web-project-main">
                          <div className="web-project-top">
                            <div className="web-project-title-block">
                              {proj.tag && <span className="web-project-eyebrow">{proj.tag}</span>}
                              <h2 className="web-project-title">{proj.title}</h2>
                            </div>

                            <div className="web-project-links">
                              {proj.liveLink && (
                                <a
                                  href={proj.liveLink}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="web-proj-link live"
                                  onMouseEnter={playHoverTick}
                                  title={`Open Live Demo for ${proj.title}`}
                                >
                                  <span>Live</span>
                                  <ArrowUpRight size={14} />
                                </a>
                              )}
                              <a
                                href={proj.repoLink || proj.link || '#'}
                                target="_blank"
                                rel="noreferrer"
                                className="web-proj-link repo"
                                onMouseEnter={playHoverTick}
                                title={`View ${proj.title} on GitHub`}
                              >
                                <span>Source</span>
                                <ArrowUpRight size={14} />
                              </a>
                            </div>
                          </div>

                          <div className="web-project-desc-row">
                            <p className="web-project-desc">
                              {previewDesc}
                              {hasMoreContent && (
                                <button
                                  type="button"
                                  className="web-proj-readmore"
                                  onClick={() => openProjectTerminal(proj)}
                                  onMouseEnter={playHoverTick}
                                >
                                  <span>Read more</span>
                                  <ArrowUpRight size={13} />
                                </button>
                              )}
                            </p>
                          </div>

                          {techList.length > 0 && (
                            <div className="web-project-specs">
                              {techList.join('  ·  ')}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB 4: CONTACT (Modern Website Contact + Form)
              ========================================== */}
          {effectiveActiveTab === 'contact' && (
            <div className="mac-pane fade-in web-page-pane web-contact-pane">
              <div className="web-contact-layout">
                <div className="web-contact-left">
                  {!data.hiddenSections?.contactHeader && (
                    <div className="web-contact-intro">
                      <h1 className="web-contact-title">
                        {data.sectionTitles?.contactHeading || 'Get in Touch'}
                      </h1>
                      <p
                        className="web-contact-subtitle"
                        dangerouslySetInnerHTML={{
                          __html: data.sectionTitles?.contactSubtitle || 'Looking for an ML engineer or want to discuss a project? Send a message using the form.'
                        }}
                      />
                    </div>
                  )}

                  <div className="web-contact-meta-block">
                    <div className="web-contact-location">
                      <MapPin size={15} />
                      <span>{data.profile?.location || 'Bengaluru, India'}</span>
                    </div>

                    {!data.hiddenSections?.contactCards && (
                      <div className="web-contact-socials">
                        <a
                          href={data.contact?.github || 'https://github.com/ShreyasN707'}
                          target="_blank"
                          rel="noreferrer"
                          className="web-social-row"
                          onMouseEnter={playHoverTick}
                        >
                          <div className="web-social-left">
                            <GithubIcon size={18} className="web-social-glyph" />
                            <div>
                              <span className="web-social-label">GitHub</span>
                              <span className="web-social-handle">
                                {(data.contact?.github || 'https://github.com/ShreyasN707').replace('https://', '')}
                              </span>
                            </div>
                          </div>
                          <ArrowUpRight size={16} className="web-social-arrow" />
                        </a>

                        <a
                          href={data.contact?.linkedin || 'https://linkedin.com/in/shreyasnaik'}
                          target="_blank"
                          rel="noreferrer"
                          className="web-social-row"
                          onMouseEnter={playHoverTick}
                        >
                          <div className="web-social-left">
                            <LinkedinIcon size={18} className="web-social-glyph" />
                            <div>
                              <span className="web-social-label">LinkedIn</span>
                              <span className="web-social-handle">
                                {(data.contact?.linkedin || 'https://linkedin.com/in/shreyasnaik').replace('https://', '')}
                              </span>
                            </div>
                          </div>
                          <ArrowUpRight size={16} className="web-social-arrow" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {!data.hiddenSections?.contactCards && (
                  <div className="web-contact-form-card">
                    {formStatus === 'sent' ? (
                      <div className="web-form-success">
                        <div className="web-success-icon">
                          <CheckCircle2 size={28} />
                        </div>
                        <h3 className="web-success-title">Thanks, {formData.name.trim()}!</h3>
                        <p className="web-success-desc">
                          Your message is ready to send. Open it directly in your mail app or send another note.
                        </p>
                        <div className="web-success-actions">
                          <a
                            href={targetMailHref()}
                            className="web-form-submit-btn"
                            onMouseEnter={playHoverTick}
                          >
                            <span>Open in Mail App</span>
                            <ArrowUpRight size={16} />
                          </a>
                          <button
                            type="button"
                            className="web-form-reset-btn"
                            onClick={() => {
                              playSelectClick();
                              setFormData({ name: '', email: '', message: '' });
                              setFormStatus('idle');
                            }}
                          >
                            Send another
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form className="web-contact-form" onSubmit={handleContactSubmit} noValidate>
                        <div className="web-form-row-2">
                          <div className="web-form-field">
                            <label htmlFor="contact-name" className="web-form-label">Name</label>
                            <input
                              id="contact-name"
                              type="text"
                              className="web-form-input"
                              placeholder="Your name"
                              value={formData.name}
                              onChange={(e) => {
                                setFormData((prev) => ({ ...prev, name: e.target.value }));
                                if (formError) setFormError('');
                              }}
                            />
                          </div>
                          <div className="web-form-field">
                            <label htmlFor="contact-email" className="web-form-label">Email</label>
                            <input
                              id="contact-email"
                              type="email"
                              className="web-form-input"
                              placeholder="you@example.com"
                              value={formData.email}
                              onChange={(e) => {
                                setFormData((prev) => ({ ...prev, email: e.target.value }));
                                if (formError) setFormError('');
                              }}
                            />
                          </div>
                        </div>

                        <div className="web-form-field">
                          <label htmlFor="contact-message" className="web-form-label">Message</label>
                          <textarea
                            id="contact-message"
                            rows={4}
                            className="web-form-input web-form-textarea"
                            placeholder="Tell me about your project or what you'd like to discuss..."
                            value={formData.message}
                            onChange={(e) => {
                              setFormData((prev) => ({ ...prev, message: e.target.value }));
                              if (formError) setFormError('');
                            }}
                          />
                        </div>

                        {formError && <p className="web-form-error">{formError}</p>}

                        <button
                          type="submit"
                          className="web-form-submit-btn"
                          onMouseEnter={playHoverTick}
                        >
                          <Send size={15} />
                          <span>Send Message</span>
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==========================================
              CUSTOM SECTIONS
              ========================================== */}
          {data.customSections && data.customSections.find((s) => s.id === effectiveActiveTab) && (
            (() => {
              const sec = data.customSections.find((s) => s.id === effectiveActiveTab);
              return (
                <div className="mac-pane fade-in">
                  <div className="pane-intro">
                    <h1 className="pane-heading">{sec.heading || sec.label}</h1>
                    {!data.hiddenSections?.[`customOverview_${sec.id}`] && sec.desc && (
                      <p
                        className="pane-subtitle"
                        dangerouslySetInnerHTML={{ __html: sec.desc }}
                      />
                    )}
                  </div>

                  {/* Render Custom Section Items: Cards, Images, PDFs, Notes */}
                  {!data.hiddenSections?.[`customItems_${sec.id}`] && sec.items && sec.items.length > 0 && (
                    <div className="custom-items-container">
                      <div className="custom-items-grid">
                        {sec.items.map((item, idx) => {
                          if (item.type === 'card') {
                            const Icon = ICON_MAP[item.iconName] || Layers;
                            return (
                              <div key={item.id || idx} className="mac-card custom-card-block">
                                <div className="card-header-cute">
                                  <div className="cute-icon-box">
                                    <Icon size={17} />
                                  </div>
                                  <h2 className="cute-card-title">{item.title}</h2>
                                </div>
                                <p
                                  className="cute-card-desc"
                                  dangerouslySetInnerHTML={{ __html: item.desc || '' }}
                                />
                                {item.tags && item.tags.length > 0 && (
                                  <div className="cute-tags-row">
                                    {item.tags.map((t, i) => (
                                      <span key={i} className="tag-pill">
                                        <span>{t}</span>
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          }

                          if (item.type === 'image') {
                            return (
                              <div key={item.id || idx} className="mac-card custom-image-block">
                                <div className="custom-img-wrap">
                                  <img
                                    src={item.url}
                                    alt={item.alt || item.title || 'Portfolio media'}
                                    className="custom-img-media"
                                  />
                                </div>
                                {item.caption && (
                                  <div className="custom-img-caption">
                                    <ImageIcon size={14} />
                                    <span>{item.caption}</span>
                                  </div>
                                )}
                              </div>
                            );
                          }

                          if (item.type === 'pdf') {
                            return (
                              <div key={item.id || idx} className="mac-card custom-pdf-block">
                                <div className="pdf-block-header">
                                  <div className="pdf-icon-badge">
                                    <FileText size={20} />
                                  </div>
                                  <div className="pdf-info-wrap">
                                    <span className="pdf-title">{item.title || 'Document.pdf'}</span>
                                    {item.fileName && <span className="pdf-filename">{item.fileName}</span>}
                                  </div>
                                  {item.fileSize && <span className="pdf-size-badge">{item.fileSize}</span>}
                                </div>
                                {item.desc && (
                                  <p
                                    className="pdf-desc"
                                    dangerouslySetInnerHTML={{ __html: item.desc }}
                                  />
                                )}
                                <div className="pdf-actions-row">
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    download={item.fileName || 'document.pdf'}
                                    className="pdf-download-btn"
                                    onMouseEnter={playHoverTick}
                                  >
                                    <Download size={14} />
                                    <span>Download PDF</span>
                                  </a>
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="pdf-preview-btn"
                                    onMouseEnter={playHoverTick}
                                  >
                                    <ExternalLink size={14} />
                                    <span>View Document</span>
                                  </a>
                                </div>
                              </div>
                            );
                          }

                          if (item.type === 'text') {
                            return (
                              <div key={item.id || idx} className="mac-card custom-text-block">
                                {item.title && <h3 className="custom-block-title">{item.title}</h3>}
                                <div
                                  className="custom-text-content"
                                  dangerouslySetInnerHTML={{ __html: item.content || '' }}
                                />
                              </div>
                            );
                          }

                          return null;
                        })}
                      </div>
                    </div>
                  )}

                  {(!sec.items || sec.items.length === 0) && !sec.desc && (
                    <div className="mac-card empty-custom-section" style={{ padding: '28px', textAlign: 'center', color: '#94a3b8' }}>
                      <p>This custom section is currently empty.</p>
                    </div>
                  )}
                </div>
              );
            })()
          )}
          </div>
        </div>

        {/* Window Footer Bar */}
        <div className="mac-window-footer">
          {/* Previous Button */}
          <div className="footer-side-nav">
            {prevTab ? (
              <button
                className="footer-btn prev-btn"
                onClick={() => switchTab(prevTab.id)}
                onMouseEnter={playHoverTick}
              >
                <ArrowLeft size={15} />
                <span>Prev: {prevTab.label}</span>
              </button>
            ) : (
              <span className="footer-placeholder"></span>
            )}
          </div>

          {/* Center Dots with Current Page Indicator */}
          <div className="footer-center-nav">
            <div className="mac-dot-pagination">
              {allTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => switchTab(tab.id)}
                  className={`pagination-circle ${activeTab === tab.id ? 'active' : ''}`}
                  title={`Go to ${tab.label}`}
                  aria-label={`Switch to ${tab.label}`}
                ></button>
              ))}
            </div>
          </div>

          {/* Next Button */}
          <div className="footer-side-nav right">
            {nextTab ? (
              <button
                className="footer-btn next-btn"
                onClick={() => switchTab(nextTab.id)}
                onMouseEnter={playHoverTick}
              >
                <span>Next: {nextTab.label}</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                className="footer-btn restart-btn"
                onClick={() => switchTab('about')}
                onMouseEnter={playHoverTick}
              >
                <RotateCcw size={14} />
                <span>Start Over</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ==========================================
          NEW TERMINAL: PROJECT DETAILS & GALLERY
          ========================================== */}
      {selectedProject && (() => {
        const modalTechList = Array.isArray(selectedProject.tech)
          ? selectedProject.tech
          : (selectedProject.tech ? String(selectedProject.tech).split(',').map((t) => t.trim()).filter(Boolean) : []);
        const modalGallery = getProjectGalleryItems(selectedProject);
        const safeGalleryIdx = modalGallery.length > 0 ? Math.min(activeGalleryIndex, modalGallery.length - 1) : 0;
        const activeGalleryItem = modalGallery[safeGalleryIdx] || null;
        const repoHref = selectedProject.repoLink || selectedProject.link || '';

        return (
          <div
            className="project-terminal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} terminal`}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeProjectTerminal();
            }}
          >
            <div className="mac-window project-detail-terminal">
              {/* New Terminal Titlebar */}
              <div className="mac-titlebar project-terminal-titlebar">
                <div className="mac-traffic-lights">
                  <span
                    className="mac-dot red"
                    onClick={closeProjectTerminal}
                    title="Close and go back"
                  ></span>
                  <span className="mac-dot yellow" title="Minimize"></span>
                  <span className="mac-dot green" title="Zoom"></span>
                </div>

                <div className="mac-window-title">
                  <span className="project-terminal-prompt">~/projects/</span>
                  <span className="window-title-name-yellow">{selectedProject.title}</span>
                </div>

                <div className="mac-header-actions">
                  <button
                    type="button"
                    className="project-terminal-close-btn"
                    onClick={closeProjectTerminal}
                    onMouseEnter={playHoverTick}
                    title="Close and go back"
                    aria-label="Close and go back"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Two Tabs (Details & Gallery) + Repo / Live Link Buttons */}
              <div className="mac-tabbar project-terminal-tabbar">
                <div className="tab-pills-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      playSelectClick();
                      setProjectModalTab('details');
                    }}
                    onMouseEnter={playHoverTick}
                    className={`mac-tab-btn ${projectModalTab === 'details' ? 'active' : ''}`}
                  >
                    <FileText size={14} />
                    <span>Details</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSelectClick();
                      setProjectModalTab('gallery');
                    }}
                    onMouseEnter={playHoverTick}
                    className={`mac-tab-btn ${projectModalTab === 'gallery' ? 'active' : ''}`}
                  >
                    <ImageIcon size={14} />
                    <span>Gallery</span>
                    {modalGallery.length > 0 && (
                      <span className="project-tab-count">{modalGallery.length}</span>
                    )}
                  </button>
                </div>

                <div className="project-terminal-actions">
                  {repoHref && (
                    <a
                      href={repoHref}
                      target="_blank"
                      rel="noreferrer"
                      className="web-proj-link repo"
                      onMouseEnter={playHoverTick}
                      title={`Open Repository for ${selectedProject.title}`}
                    >
                      <GithubIcon size={14} />
                      <span>Repo</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  {selectedProject.liveLink && (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="web-proj-link live"
                      onMouseEnter={playHoverTick}
                      title={`Open Live Demo for ${selectedProject.title}`}
                    >
                      <ExternalLink size={13} />
                      <span>Live</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>

              {/* New Terminal Body */}
              <div className="project-terminal-body">
                {projectModalTab === 'details' && (
                  <div className="project-details-pane fade-in">
                    <div className="project-detail-hero-card">
                      {selectedProject.tag && (
                        <span className="web-project-eyebrow">{selectedProject.tag}</span>
                      )}
                      <h2 className="project-detail-heading">{selectedProject.title}</h2>
                      <p
                        className="project-detail-full-desc"
                        dangerouslySetInnerHTML={{ __html: selectedProject.desc || '' }}
                      />
                    </div>

                    {(selectedProject.details || (Array.isArray(selectedProject.highlights) && selectedProject.highlights.length > 0)) && (
                      <div className="project-detail-section-card">
                        <h3 className="project-detail-subheading">Architecture &amp; Highlights</h3>
                        {selectedProject.details && (
                          <p
                            className="project-detail-extended"
                            dangerouslySetInnerHTML={{ __html: selectedProject.details }}
                          />
                        )}
                        {Array.isArray(selectedProject.highlights) && selectedProject.highlights.length > 0 && (
                          <ul className="project-detail-highlights">
                            {selectedProject.highlights.map((point, idx) => (
                              <li key={idx}>{point}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {modalTechList.length > 0 && (
                      <div className="project-detail-section-card">
                        <h3 className="project-detail-subheading">Tech Stack</h3>
                        <div className="web-skill-pills">
                          {modalTechList.map((tech, idx) => (
                            <span key={idx} className="web-skill-chip" onMouseEnter={playHoverTick}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {projectModalTab === 'gallery' && (
                  <div className="project-gallery-pane fade-in">
                    {activeGalleryItem ? (
                      <>
                        <div className="project-gallery-stage">
                          <img
                            src={activeGalleryItem.url}
                            alt={activeGalleryItem.caption || selectedProject.title}
                            className="project-gallery-main-img"
                          />
                          {activeGalleryItem.caption && (
                            <div className="project-gallery-caption">
                              <ImageIcon size={14} />
                              <span>{activeGalleryItem.caption}</span>
                            </div>
                          )}
                        </div>

                        {modalGallery.length > 1 && (
                          <div className="project-gallery-thumbs">
                            {modalGallery.map((item, idx) => (
                              <button
                                key={idx}
                                type="button"
                                className={`project-gallery-thumb-btn ${idx === safeGalleryIdx ? 'active' : ''}`}
                                onClick={() => {
                                  playSelectClick();
                                  setActiveGalleryIndex(idx);
                                }}
                                onMouseEnter={playHoverTick}
                              >
                                <img src={item.url} alt={item.caption || `${selectedProject.title} ${idx + 1}`} />
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="project-gallery-empty">
                        <div className="project-gallery-empty-icon">
                          <ImageIcon size={28} />
                        </div>
                        <h3 className="project-gallery-empty-title">No Gallery Previews Yet</h3>
                        <p className="project-gallery-empty-desc">
                          Screenshots and media for <strong>{selectedProject.title}</strong> will appear here once added. You can inspect the codebase or live build using the links above.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
