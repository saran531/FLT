import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  Briefcase,
  Store,
  School,
  Users,
  Globe,
  Compass,
  Layers,
  Cpu,
  Laptop,
  Megaphone,
  Zap,
  Lightbulb,
  Rocket,
  TrendingUp,
} from 'lucide-react';
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground';
import TiltCard from '../../components/effects/TiltCard';
import ScrollReveal from '../../components/effects/ScrollReveal';
import Breadcrumb from '../../components/common/Breadcrumb';
import CardDetailModal from '../../components/effects/CardDetailModal';
import { getImageDimensions } from '../../utils/imageDimensions'

// Section A & D & F Hero / Classroom / CTA Artwork
import tcHeroImg from '../../assets/services/tc-hero-learning.webp';
import tcClassroomImg from '../../assets/services/tc-classroom-experiences.webp';
import tcFinalCtaImg from '../../assets/services/tc-final-cta-learning.webp';

// Section B: 6 Digital Skills Illustrations (reused + 1 generated globe)
import skillAiImg from '../../assets/services/services-card-ai.webp';
import skillProductivityImg from '../../assets/services/ce-card-m365.webp';
import skillBusinessTechImg from '../../assets/services/ai-card-tools.webp';
import skillMarketingImg from '../../assets/services/services-card-branding.webp';
import skillAutomationImg from '../../assets/services/services-card-automation.webp';
import skillGlobeImg from '../../assets/services/tc-emerging-tech-globe.webp';

// Section C: 7 Business Consulting Icons (reused + 1 generated process tree)
import consultProcessImg from '../../assets/services/tc-consult-process-analysis.webp';
import consultTransformImg from '../../assets/resources/business-technology-trends.webp';
import consultAutomationImg from '../../assets/services/ba-outcome-effort.webp';
import consultSopImg from '../../assets/resources/growth-systems-sops.webp';
import consultAdoptionImg from '../../assets/services/wd-card-webapp.webp';
import consultVisibilityImg from '../../assets/services/dm-card-seo.webp';
import consultProductivityImg from '../../assets/resources/business-growth.webp';

// Section E: 5 Learning Approach Stage Visuals (reused crisp 3D assets)
import stepAudienceImg from '../../assets/services/ce-outcome-collaboration.webp';
import stepObjectivesImg from '../../assets/services/services-process-plan.webp';
import stepContentImg from '../../assets/services/ba-outcome-consistency.webp';
import stepDeliverImg from '../../assets/services/br-outcome-presentation.webp';
import stepFeedbackImg from '../../assets/resources/resources-faqs.webp';

import '../../styles/trainingConsulting.css';

const TRAINING_AREAS = [
  {
    num: '01',
    title: 'Artificial Intelligence awareness and application.',
    modalTitle: 'Artificial Intelligence Awareness & Application',
    tag: 'Emerging Tech',
    image: skillAiImg,
    imageAlt: '3D glowing AI processor microchip with golden circuits',
    icon: Cpu,
  },
  {
    num: '02',
    title: 'Digital productivity tools.',
    modalTitle: 'Digital Productivity Tools',
    tag: 'Productivity',
    image: skillProductivityImg,
    imageAlt: 'Open laptop displaying productivity apps and golden gear',
    icon: Laptop,
  },
  {
    num: '03',
    title: 'Business technology awareness.',
    modalTitle: 'Business Technology Awareness',
    tag: 'Strategy',
    image: skillBusinessTechImg,
    imageAlt: 'Business technology dashboard on laptop with golden gear and checkmark',
    icon: Briefcase,
  },
  {
    num: '04',
    title: 'Digital marketing fundamentals.',
    modalTitle: 'Digital Marketing Fundamentals',
    tag: 'Marketing',
    image: skillMarketingImg,
    imageAlt: '3D megaphone with target dashboard and analytics laptop',
    icon: Megaphone,
  },
  {
    num: '05',
    title: 'Business process automation.',
    modalTitle: 'Business Process Automation',
    tag: 'Automation',
    image: skillAutomationImg,
    imageAlt: 'Golden automation gear connected to workflow process nodes',
    icon: Zap,
  },
  {
    num: '06',
    title: 'Emerging technology awareness.',
    modalTitle: 'Emerging Technology Awareness',
    tag: 'Innovation',
    image: skillGlobeImg,
    imageAlt: 'Glowing 3D digital wireframe globe above an illuminated platform',
    icon: Lightbulb,
  },
];

const CONSULTING_PRACTICE_AREAS = [
  {
    num: '01',
    title: 'Business process analysis.',
    modalTitle: 'Business Process Analysis',
    desc: 'Comprehensive analysis of existing operational workflows to uncover inefficiencies, reduce process friction, and identify high-impact improvement opportunities.',
    icon: Compass,
    image: consultProcessImg,
    imageAlt: 'Golden hierarchical business process diagram',
  },
  {
    num: '02',
    title: 'Digital transformation guidance.',
    modalTitle: 'Digital Transformation Guidance',
    desc: 'Strategic direction and modern digital roadmaps to help businesses navigate technology modernization with minimal operational disruption.',
    icon: Rocket,
    image: consultTransformImg,
    imageAlt: 'Laptop displaying upward digital transformation analytics chart',
  },
  {
    num: '03',
    title: 'Business automation consulting.',
    modalTitle: 'Business Automation Consulting',
    desc: 'Targeted assessment of repetitive tasks to design and deploy automated digital processes that enhance organizational throughput.',
    icon: Zap,
    image: consultAutomationImg,
    imageAlt: 'Glowing golden automation gear icon',
    isCircle: true,
  },
  {
    num: '04',
    title: 'SOP development.',
    modalTitle: 'SOP Development',
    desc: 'Developing structured, repeatable standard operating procedures that ensure operational consistency, smooth delegation, and team alignment.',
    icon: Layers,
    image: consultSopImg,
    imageAlt: 'Standard Operating Procedure document with folders and workflow',
  },
  {
    num: '05',
    title: 'Technology adoption consulting.',
    modalTitle: 'Technology Adoption Consulting',
    desc: 'Hands-on guidance for introducing, testing, and adopting new software platforms, ensuring smooth team transition and full technology utilization.',
    icon: Cpu,
    image: consultAdoptionImg,
    imageAlt: 'Modern laptop and technology platform dashboards',
  },
  {
    num: '06',
    title: 'Digital business visibility.',
    modalTitle: 'Digital Business Visibility',
    desc: 'Strategic consulting on establishing, improving, and sustaining a clear and credible digital presence across key customer channels.',
    icon: Globe,
    image: consultVisibilityImg,
    imageAlt: 'Analytics laptop dashboard with magnifying glass search indicator',
  },
  {
    num: '07',
    title: 'Productivity improvement.',
    modalTitle: 'Productivity Improvement',
    desc: 'Practical operational frameworks, tool recommendations, and feedback mechanisms designed to elevate everyday team and enterprise productivity.',
    icon: TrendingUp,
    image: consultProductivityImg,
    imageAlt: 'Ascending 3D golden bar chart with upward growth arrow',
  },
];

const AUDIENCE_GROUPS = [
  { label: 'Students and emerging entrepreneurs.', Icon: GraduationCap },
  { label: 'Working professionals.', Icon: Briefcase },
  { label: 'Business owners.', Icon: Store },
  { label: 'Educational institutions.', Icon: School },
  { label: 'Corporate teams.', Icon: Users },
  { label: 'Community and professional organisations.', Icon: Globe },
];

const LEARNING_STAGES = [
  {
    step: '01',
    desc: 'Understand the audience and learning needs.',
    image: stepAudienceImg,
    imageAlt: 'Audience and learner group icon',
    isCircle: true,
  },
  {
    step: '02',
    desc: 'Define the learning objectives.',
    image: stepObjectivesImg,
    imageAlt: 'Clipboard checklist for learning objectives',
  },
  {
    step: '03',
    desc: 'Design relevant content and activities.',
    image: stepContentImg,
    imageAlt: 'Layered learning materials icon',
    isCircle: true,
  },
  {
    step: '04',
    desc: 'Deliver interactive learning experiences.',
    image: stepDeliverImg,
    imageAlt: 'Interactive presentation display screen',
    isCircle: true,
  },
  {
    step: '05',
    desc: 'Encourage practical application and feedback.',
    image: stepFeedbackImg,
    imageAlt: 'Two-way feedback speech bubbles',
  },
];

export default function TrainingConsulting() {
  const [modalCard, setModalCard] = useState(null);

  const openTrainingModal = (area) => {
    setModalCard({
      title: area.modalTitle,
      number: `AREA ${area.num}`,
      tag: area.tag,
      icon: area.icon,
      headline: 'Capability Enablement & Applied Learning',
      description: `${area.title}\n\nOur interactive training modules equip participants with hands-on exercises, industry-proven methodologies, and production-grade tools designed for immediate operational application.`,
      itemsLabel: 'Core Curriculum & Modules',
      items: [
        'Foundational concepts and principles',
        'Tool identification and setup',
        'Hands-on practical walkthroughs',
        'Workflow integration strategies',
        'Post-training support & documentation',
      ],
      businessOutcomes:
        'Elevated workforce competencies, reduced technical hesitancy, and immediate productivity gains.',
      cta: 'Enquire About This Training',
      route: '/request-consultation',
    });
  };

  const openConsultingModal = (item) => {
    setModalCard({
      title: item.modalTitle,
      number: `CONSULTING ${item.num}`,
      tag: 'Advisory Practice',
      icon: item.icon,
      headline: 'Strategic Consulting & Operational Excellence',
      description: `${item.desc}\n\nOur consulting engagement starts with a thorough diagnostic review of your present operations, followed by a prioritized roadmap and hands-on guidance to achieve sustainable execution.`,
      itemsLabel: 'Key Engagement Deliverables',
      items: [
        'Current-state diagnostic assessment',
        'Operational workflow mapping',
        'Tool and vendor recommendation',
        'SOP and documentation framework',
        'Milestone reviews & implementation tracking',
      ],
      businessOutcomes:
        'Operational clarity, eliminated bottlenecks, and scalable business foundations.',
      cta: 'Schedule a Consulting Session',
      route: '/request-consultation',
    });
  };

  return (
    <div className="flt-tc-page">
      <DigitalUniverseBackground variant="hero" nodeCount={44} className="flt-tc-universe-bg" />

      {/* Continuous Ambient Lighting Layers */}
      <div className="flt-tc-glow flt-tc-glow--top" aria-hidden="true" />
      <div className="flt-tc-glow flt-tc-glow--mid" aria-hidden="true" />
      <div className="flt-tc-glow flt-tc-glow--bottom" aria-hidden="true" />

      {/* =================================================================
          SECTION 1: HERO
          ================================================================= */}
      <section className="flt-tc-hero">
        <div className="flt-tc-container flt-tc-hero-grid">
          <ScrollReveal animation="fade-up" className="flt-tc-hero-copy">
            <Breadcrumb />

            <div className="flt-tc-eyebrow">
              <span className="flt-tc-eyebrow-bar" aria-hidden="true" />
              <span>TRAINING &amp; CONSULTING</span>
            </div>

            <h1 className="flt-tc-hero-title">
              Knowledge Empowers
              <br />
              People. Skills Transform
              <br />
              <span className="flt-tc-gold-text">Possibilities.</span>
            </h1>

            <div className="flt-tc-hero-desc">
              <p>The future belongs to those who continue to learn, adapt and innovate.</p>
              <p>
                At Faithandlifetech, we believe that technology adoption begins with knowledge.
                Through training, workshops and business consulting, we help individuals and
                organisations strengthen their capabilities and prepare for emerging opportunities.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.12} className="flt-tc-hero-visual">
            <img
              src={tcHeroImg}
              alt="Interactive digital training laptop, open book, analytics dashboards, target and lightbulb on illuminated platform"
              className="flt-tc-hero-img"
              loading="eager"
              width={1152}
              height={864}
            />
          </ScrollReveal>
        </div>

        {/* Golden Dotted Wave Divider */}
        <div className="flt-tc-wave-divider" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <defs>
              <linearGradient id="tcWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.16" />
                <stop offset="28%" stopColor="#FFC107" stopOpacity="0.72" />
                <stop offset="52%" stopColor="#FF8C00" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#FFC107" stopOpacity="0.76" />
                <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.16" />
              </linearGradient>
              <pattern id="tcWaveDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.2" fill="#FFC107" fillOpacity="0.38" />
                <circle cx="9" cy="8" r="0.9" fill="#FF8C00" fillOpacity="0.28" />
              </pattern>
            </defs>
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28 L1440 86 L0 86 Z" fill="url(#tcWaveDots)" />
            <path d="M0 48 C260 12, 500 76, 780 38 C1060 2, 1270 60, 1440 28" fill="none" stroke="url(#tcWaveStroke)" strokeWidth="2.2" />
            <path d="M0 64 C290 28, 540 80, 830 46 C1120 12, 1290 68, 1440 44" fill="none" stroke="#FF8C00" strokeOpacity="0.34" strokeWidth="1.2" strokeDasharray="3 6" />
          </svg>
        </div>
      </section>

      {/* =================================================================
          SECTION 2: DEVELOP SKILLS FOR A CHANGING DIGITAL WORLD (3x2 GRID)
          ================================================================= */}
      <section id="ai-technology-training" className="flt-tc-skills-section">
        <div className="flt-tc-container">
          <ScrollReveal animation="fade-up" className="flt-tc-section-heading flt-tc-section-heading--with-sub">
            <span className="flt-tc-heading-line" aria-hidden="true" />
            <h2>
              Develop Skills for a <span className="flt-tc-gold-text">Changing Digital World.</span>
            </h2>
            <span className="flt-tc-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={0.06}>
            <p className="flt-tc-section-sub">
              We support individuals and organisations in understanding digital technologies and
              developing practical skills that can be applied in professional and business environments.
            </p>
          </ScrollReveal>

          <div className="flt-tc-skills-grid">
            {TRAINING_AREAS.map((area, index) => (
              <ScrollReveal key={area.num} animation="fade-up" delay={index * 0.04} className="flt-tc-grid-item">
                <TiltCard maxTilt={4.5} scale={1.015} className="flt-tc-tilt-wrap">
                  <button
                    type="button"
                    className="flt-tc-skill-card"
                    onClick={() => openTrainingModal(area)}
                  >
                    <div className="flt-tc-skill-text">
                      <h3>{area.title}</h3>
                      <span className="flt-tc-card-bar" aria-hidden="true" />
                    </div>
                    <div className="flt-tc-skill-illus">
                      <img
                        src={area.image}
                        alt={area.imageAlt}
                        className="flt-tc-skill-img"
                        loading="lazy"
                        {...getImageDimensions(area.image)}
                      />
                    </div>
                  </button>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 3: BETTER UNDERSTANDING. SMARTER DECISIONS. STRONGER BUSINESSES. (7 CARDS)
          ================================================================= */}
      <section id="business-consulting" className="flt-tc-consulting-section">
        <span id="consulting-services" aria-hidden="true" />
        <div className="flt-tc-container">
          <ScrollReveal animation="fade-up" className="flt-tc-section-heading flt-tc-section-heading--with-sub">
            <span className="flt-tc-heading-line" aria-hidden="true" />
            <h2>
              Better Understanding. Smarter Decisions.{' '}
              <span className="flt-tc-gold-text">Stronger Businesses.</span>
            </h2>
            <span className="flt-tc-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={0.06}>
            <div className="flt-tc-consulting-sub">
              <p>Every business has opportunities to improve.</p>
              <p>
                We help businesses understand their operational challenges, identify areas for
                improvement and explore suitable technology and process solutions.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-tc-consulting-row">
            {CONSULTING_PRACTICE_AREAS.map((item, idx) => (
              <ScrollReveal key={item.num} animation="fade-up" delay={idx * 0.04} className="flt-tc-consult-item">
                <TiltCard maxTilt={4.5} scale={1.02} className="flt-tc-tilt-wrap">
                  <button
                    type="button"
                    className="flt-tc-consult-card"
                    onClick={() => openConsultingModal(item)}
                  >
                    <div className="flt-tc-consult-illus">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className={item.isCircle ? 'flt-tc-consult-img flt-tc-consult-img--circle' : 'flt-tc-consult-img'}
                        loading="lazy"
                        {...getImageDimensions(item.image)}
                      />
                    </div>
                    <h3 className="flt-tc-consult-title">{item.title}</h3>
                  </button>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 4: CREATING LEARNING EXPERIENCES THAT INSPIRE ACTION
          ================================================================= */}
      <section id="corporate-training" className="flt-tc-experiences-section">
        <span id="business-enablement" aria-hidden="true" />
        <div className="flt-tc-container">
          <ScrollReveal animation="fade-up" className="flt-tc-section-heading">
            <span className="flt-tc-heading-line" aria-hidden="true" />
            <h2>
              Creating Learning Experiences That <span className="flt-tc-gold-text">Inspire Action.</span>
            </h2>
            <span className="flt-tc-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <div className="flt-tc-experiences-grid">
            <ScrollReveal animation="fade-up" className="flt-tc-exp-copy">
              <p>
                We believe training should go beyond information sharing. It should encourage
                participation, practical application and new ways of thinking.
              </p>
              <p>
                Our workshops and institutional programmes can be structured around the audience,
                learning objectives and organisational requirements.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="scale-up" delay={0.1} className="flt-tc-exp-visual">
              <img
                src={tcClassroomImg}
                alt="Interactive training laptop displaying instructor, books, and glowing participant figures"
                className="flt-tc-classroom-img"
                loading="lazy"
                width={960}
                height={720}
              />
            </ScrollReveal>

            <div className="flt-tc-audiences-grid">
              {AUDIENCE_GROUPS.map((group, idx) => {
                const IconComp = group.Icon;
                return (
                  <ScrollReveal key={group.label} animation="fade-up" delay={0.08 + idx * 0.05}>
                    <div className="flt-tc-audience-card">
                      <span className="flt-tc-audience-icon" aria-hidden="true">
                        <IconComp size={22} strokeWidth={2.1} />
                      </span>
                      <span className="flt-tc-audience-label">{group.label}</span>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 5: OUR LEARNING APPROACH (5-STEP HORIZONTAL PROCESS)
          ================================================================= */}
      <section className="flt-tc-approach-section">
        <div className="flt-tc-container">
          <ScrollReveal animation="fade-up" className="flt-tc-section-heading">
            <span className="flt-tc-heading-line" aria-hidden="true" />
            <h2>
              Our <span className="flt-tc-gold-text">Learning Approach</span>
            </h2>
            <span className="flt-tc-heading-line" aria-hidden="true" />
          </ScrollReveal>

          <div className="flt-tc-approach-row">
            {LEARNING_STAGES.map((stage, idx) => (
              <ScrollReveal key={stage.step} animation="fade-up" delay={idx * 0.06} className="flt-tc-step-item">
                <div className="flt-tc-step-card">
                  <span className="flt-tc-step-num">{stage.step}</span>
                  <div className="flt-tc-step-icon-box" aria-hidden="true">
                    <img
                      src={stage.image}
                      alt={stage.imageAlt}
                      className={stage.isCircle ? 'flt-tc-step-img flt-tc-step-img--circle' : 'flt-tc-step-img'}
                      loading="lazy"
                      {...getImageDimensions(stage.image)}
                    />
                  </div>
                  <p className="flt-tc-step-desc">{stage.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 6: FINAL TRAINING CTA
          ================================================================= */}
      <section className="flt-tc-final-cta-section">
        <div className="flt-tc-container flt-tc-final-grid">
          <ScrollReveal animation="fade-up" className="flt-tc-final-copy">
            <h2>
              Invest in Knowledge.
              <br />
              Prepare for <span className="flt-tc-gold-text">Possibilities.</span>
            </h2>

            <Link to="/request-consultation" className="flt-tc-primary-cta">
              <span>Enquire About Training</span>
              <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={0.1} className="flt-tc-final-visual">
            <img
              src={tcFinalCtaImg}
              alt="Learning laptop with graduation cap, stacked books, lightbulb, and growth analytics chart"
              className="flt-tc-final-img"
              loading="lazy"
              width={1200}
              height={553}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Detail Modal Popup */}
      <CardDetailModal
        isOpen={Boolean(modalCard)}
        onClose={() => setModalCard(null)}
        data={modalCard}
      />
    </div>
  );
}
