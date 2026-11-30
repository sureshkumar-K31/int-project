import {
  Users,
  Compass,
  FileSearch,
  Lightbulb,
  CheckCircle,
  FlaskConical,
  TestTube2,
  ShieldAlert,
  ArrowRight,
  TrendingDown,
  Clock,
  Award,
  Globe2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { majorPortals } from '../data/services';

const stages = [
  {
    icon: Users,
    stage: '01. Empathize',
    title: 'Discovering Student Hesitation',
    summary:
      'We conducted 7 in-depth logged interviews (5 first-year students, 1 university help-desk staff member, 1 class representative), 2 campus observation visits, and 6 think-aloud shadowing sessions.',
    findings: [
      'All 6 shadowed students hesitated when faced with multiple portal choices across LPU',
      'Average shadowing completion time was ~4.2 minutes per routine task',
      'Students frequently switched back and forth between different platforms',
      'Many students gave up and waited to ask seniors or staff for guidance',
    ],
  },
  {
    icon: FileSearch,
    stage: '02. Define',
    title: 'The Core Problem Statement',
    summary:
      'First-year students know exactly what they want to accomplish, but university services are fragmented across 7 digital platforms with technical naming conventions.',
    findings: [
      'The core challenge is not task completion, but finding the right starting point',
      'University portal names like UMS, LMS, RMS, and Fee Portals lack task-level clarity for freshers',
      'Hesitation causes anxiety, delays, and administrative help-desk overhead',
    ],
  },
  {
    icon: Lightbulb,
    stage: '03. Ideate',
    title: 'Exploring Alternative Solutions',
    summary:
      'We brainstormed four distinct product concepts before selecting the most direct, accessible, and lightweight approach:',
    findings: [
      'Chatbot assistant — rejected due to latency, conversational friction, and poor keyword scanning',
      'Video tutorial library — rejected because students needed quick answers during urgent tasks',
      'Central dashboard redesign — rejected as unfeasible without university IT overhaul',
      'Task-first navigation guide — selected for instant indexing, zero login barriers, and clarity',
    ],
  },
  {
    icon: CheckCircle,
    stage: '04. Choose',
    title: 'Task-First Architecture',
    summary:
      'We committed to the core guiding principle: "Students choose their task, not the portal."',
    findings: [
      'Indexed by student vocabulary (e.g., "marks", "fees", "present percentage", "RMS ticket")',
      'Explains why a portal is recommended and highlights what students can do there',
      'Provides step-by-step navigation instructions before redirecting outward to the correct portal',
    ],
  },
  {
    icon: FlaskConical,
    stage: '05. Prototype',
    title: 'Paper Prototype & Wireframing',
    summary:
      'We built structured paper prototypes and interactive Figma interfaces focusing on search prominence, category hierarchies, and clear destination cards.',
    findings: [
      'Card sorting to map all services across the 7 major university platforms',
      'Designed high-contrast badges for portal names (UMS, LMS, RMS, Fees, Placement, Library, Hostel)',
      'Created one-click external dispatch with clear return routes',
    ],
  },
  {
    icon: TestTube2,
    stage: '06. Test & Iterate',
    title: 'Usability Testing Results',
    summary:
      'We ran formal paper prototype testing with 6 first-year students to evaluate speed, error rates, and mental models.',
    findings: [
      '4 out of 6 students completed target tasks without any guidance (67% autonomous success)',
      'Average task time dropped from 4.2 minutes down to 2 minutes 45 seconds (~35% reduction)',
      'Identified 8 wrong selections and 5 usability defects (2 major, 3 minor)',
      'Direct iterations: Added persistent search, back navigation, and portal explanations',
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--color-border)] bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-[var(--color-primary)] shadow-2xs mb-5">
            <Compass className="h-4 w-4" />
            Human-Computer Interaction (HCI) Course Project
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[var(--color-text-primary)]">
            About One Student, Seven Portals
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-[var(--color-text-secondary)] leading-relaxed font-normal">
            A research-backed university navigation system designed to help first-year Lovely Professional University students navigate seamlessly across all 7 major digital platforms.
          </p>
        </div>

        {/* Evidence & Metrics Highlight */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-20">
          <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-7 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between text-[var(--color-primary)] mb-3">
              <Users className="h-6 w-6" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">Sample</span>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-[var(--color-text-primary)]">7 + 6</div>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)] font-medium">
              7 user interviews & 6 shadowed first-year students
            </p>
          </div>

          <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-7 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between text-amber-600 mb-3">
              <Clock className="h-6 w-6" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">Baseline</span>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-[var(--color-text-primary)]">4.2 min</div>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)] font-medium">
              Average hesitation and searching time per routine task
            </p>
          </div>

          <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-7 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between text-emerald-600 mb-3">
              <TrendingDown className="h-6 w-6" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">Prototype</span>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-[var(--color-text-primary)]">2m 45s</div>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)] font-medium">
              Average task time achieved in prototype testing (~35% drop)
            </p>
          </div>

          <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-7 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between text-[var(--color-primary)] mb-3">
              <Award className="h-6 w-6" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">Success</span>
            </div>
            <div className="text-4xl sm:text-5xl font-black text-[var(--color-text-primary)]">67%</div>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)] font-medium">
              Completed target task without any external guidance
            </p>
          </div>
        </div>

        {/* The 7 Portals Architecture Overview Card */}
        <div className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-8 sm:p-12 shadow-xs mb-20">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--color-primary)] mb-3">
            <Globe2 className="h-5 w-5" />
            University Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[var(--color-text-primary)] mb-3">
            The 7 Major Portals of LPU
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-text-secondary)] mb-8 leading-relaxed max-w-3xl">
            Lovely Professional University’s digital infrastructure is split across 7 specialized platforms. Our research found that first-year students often confuse their boundaries and don't know where each journey begins:
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {majorPortals.map((portal, idx) => (
              <div key={portal.id} className="rounded-2xl border-2 border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-base font-extrabold text-[var(--color-primary)]">
                    {idx + 1}. {portal.name}
                  </span>
                  <span className="text-xs font-bold bg-white border border-[var(--color-border)] px-3 py-0.5 rounded-full text-[var(--color-text-secondary)]">
                    {portal.badge}
                  </span>
                </div>
                <div className="text-sm font-bold text-[var(--color-text-primary)]">
                  {portal.fullName}
                </div>
                <p className="text-xs sm:text-sm text-[var(--color-text-secondary)] mt-2 leading-relaxed">
                  {portal.shortDesc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Design Thinking Methodology */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--color-text-primary)] tracking-tight">
              The Design Thinking Process
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[var(--color-text-secondary)]">
              How user research directly shaped the interface and interaction architecture
            </p>
          </div>

          <div className="space-y-8">
            {stages.map((item) => (
              <div
                key={item.stage}
                className="rounded-3xl border-2 border-[var(--color-border)] bg-white p-8 sm:p-10 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b-2 border-[var(--color-border)]">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                        {item.stage}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text-primary)]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed">
                  {item.summary}
                </p>

                <div className="mt-6 rounded-2xl bg-[var(--color-surface)] p-6">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--color-text-primary)] mb-3">
                    Key Outcomes & Findings:
                  </h4>
                  <ul className="space-y-2">
                    {item.findings.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                        <span className="h-2 w-2 rounded-full bg-[var(--color-primary)] shrink-0 mt-2"></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Boundaries & Limitations */}
        <div className="rounded-3xl border-3 border-amber-300 bg-amber-50/70 p-8 sm:p-12 mb-20 shadow-xs">
          <div className="flex items-start gap-4">
            <ShieldAlert className="h-8 w-8 text-amber-600 shrink-0 mt-1" />
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-amber-950">
                System Scope & Transparency Boundaries
              </h3>
              <p className="mt-3 text-base text-amber-900 leading-relaxed">
                One Student, Seven Portals is purely a <strong>navigation guide and routing tool</strong>. To maintain user safety and ethical design boundaries:
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 text-sm text-amber-950">
                <div className="rounded-2xl bg-white/80 p-5 border border-amber-200">
                  <strong className="text-base text-amber-900">What this tool does:</strong>
                  <ul className="mt-2 space-y-1.5 list-disc list-inside text-amber-800">
                    <li>Indexes routine university tasks</li>
                    <li>Recommends the correct portal out of the 7 major platforms</li>
                    <li>Explains portal purposes and step-by-step paths</li>
                    <li>Saves local browser favourites</li>
                  </ul>
                </div>
                <div className="rounded-2xl bg-white/80 p-5 border border-amber-200">
                  <strong className="text-base text-amber-900">What this tool strictly does NOT do:</strong>
                  <ul className="mt-2 space-y-1.5 list-disc list-inside text-amber-800">
                    <li>Never displays live student attendance or marks</li>
                    <li>Never logs into student accounts or handles passwords</li>
                    <li>Never executes financial or registration transactions</li>
                    <li>Does not claim unverified links are officially endorsed</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Action */}
        <div className="text-center bg-white rounded-3xl border-2 border-[var(--color-border)] p-10 sm:p-14 shadow-xs">
          <h3 className="text-2xl sm:text-3xl font-black text-[var(--color-text-primary)]">
            Experience Task-First Navigation
          </h3>
          <p className="mt-3 text-base sm:text-lg text-[var(--color-text-secondary)] max-w-lg mx-auto">
            Test the interface with real tasks across all 7 major Lovely Professional University portals.
          </p>
          <div className="mt-8 flex justify-center gap-5 flex-wrap">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-8 py-4 text-base font-bold text-white hover:bg-[var(--color-primary-dark)] transition-colors shadow-md cursor-pointer"
            >
              Explore All Tasks
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--color-border)] bg-white px-8 py-4 text-base font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-colors cursor-pointer"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
