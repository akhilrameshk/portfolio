'use client';

import React, { useState, useEffect, useMemo, createContext, useContext } from 'react';
import {
  Box,
  Typography,
  Chip,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Divider,
  Paper,
  IconButton,
  Tooltip,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from '@mui/material';

// --- MUI ICONS ---
import StorageIcon from '@mui/icons-material/Storage';
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import CodeIcon from '@mui/icons-material/Code';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import WorkIcon from '@mui/icons-material/Work';
import DownloadIcon from '@mui/icons-material/Download';
import ViewAgendaIcon from '@mui/icons-material/ViewAgenda';
import DnsIcon from '@mui/icons-material/Dns';
import CloudIcon from '@mui/icons-material/Cloud';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

// --- TYPES ---
export interface SkillCategory {
  title: string;
  color: string;
  icon: React.ReactNode;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  statusBadge?: 'Live' | 'Vercel Preview';
  description: string;
  tech: string[];
  challenge: string;
  solution: string;
  liveUrl?: string;
  previewUrl?: string;
  githubUrl?: string;
}

// --- COLOR MODE CONTEXT & PROVIDER ---
const ColorModeContext = createContext({
  toggleColorMode: () => {},
  mode: 'dark' as 'light' | 'dark',
});

const useColorMode = () => useContext(ColorModeContext);

// --- DATA DEFINITIONS ---
export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Architecture',
    color: '#3b82f6',
    icon: <ViewAgendaIcon fontSize="small" />,
    skills: ['React.js', 'Next.js', 'Angular', 'TypeScript', 'JavaScript (ES6+)', 'Material UI', 'Tailwind CSS', 'HTML5/CSS3'],
  },
  {
    title: 'Backend & APIs',
    color: '#a855f7',
    icon: <DnsIcon fontSize="small" />,
    skills: ['Node.js', 'NestJS', 'Express.js', 'RESTful APIs', 'GraphQL', 'WebSockets', 'Microservices'],
  },
  {
    title: 'Databases & Storage',
    color: '#34d399',
    icon: <StorageIcon fontSize="small" />,
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Database Indexing', 'Aggregation Pipelines'],
  },
  {
    title: 'Cloud, DevOps & Tooling',
    color: '#f59e0b',
    icon: <CloudIcon fontSize="small" />,
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD Pipelines', 'Git', 'Vercel', 'Jest', 'Cypress'],
  },
];

export const workExperience: ExperienceItem[] = [
  {
    role: 'Full Stack Developer',
    company: 'Agnik Tech Solutions',
    period: 'Oct 2026 – Present',
    description:
      'Developing custom full-stack web applications, tourism booking portals, and SEO-optimized business platforms using Next.js, React, TypeScript, and MongoDB.',
    achievements: [
      'Architected and deployed live production platforms with clean component systems, fast Core Web Vitals, and structured technical SEO.',
      'Built end-to-end client workflows including admin management dashboards, booking/inquiry pipelines, and cloud deployments on Vercel.',
    ],
  },
  {
    role: 'Senior Full Stack Developer / Team Lead',
    company: 'Xminds, Technopark',
    period: 'Sep 2018 – Sep 2026',
    description:
      'Led a cross-functional team of developers across multiple enterprise applications, owning sprint cycles, architecture design, and end-to-end delivery.',
    achievements: [
      'Boosted Core Web Vitals performance by 40% and reduced API latency by 35% through strategic server-side rendering and indexing.',
      'Engineered and directed 15+ third-party system integrations including secure payment gateways.',
      'Mentored engineers to elevate code quality standards and shorten sprint delivery timelines.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Cordova Cloud Solutions',
    period: 'Apr 2016 – Aug 2018',
    description:
      'Spearheaded the development and deployment of hybrid cross-platform mobile and web applications using modern JavaScript frameworks.',
    achievements: [
      'Built scalable RESTful backend services utilizing Node.js, Express, and MongoDB.',
      'Enhanced client retention by 25% through optimized responsive UIs and robust state management.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Achariya Techno Solutions',
    period: 'Jul 2015 – Mar 2016',
    description: 'Developed modular user client interfaces and dynamic web applications.',
    achievements: [
      'Created reusable component libraries that stabilized frontend build pipelines.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Neologic',
    period: 'Aug 2014 – Jun 2015',
    description: 'Contributed full-stack code across frontend views and relational data stores for client portals.',
    achievements: [
      'Resolved complex cross-browser styling issues and optimized page load benchmarks.',
    ],
  },
];

export const mainEnterpriseProjects: ProjectItem[] = [
  {
    id: 'p0',
    title: 'Alleppey Mermaid Houseboats',
    category: 'Tourism & Backwater Booking',
    statusBadge: 'Live',
    description:
      'Production backwater cruise and houseboat booking platform in Alappuzha featuring multi-bedroom houseboats, shikara rides, kayaking, and instant enquiry flows.',
    tech: ['Next.js', 'React.js', 'TypeScript', 'MongoDB', 'Material UI'],
    challenge:
      'Presenting multiple boat categories, cruise durations, and direct mobile enquiries cleanly for domestic and international travelers.',
    solution:
      'Built structured boat listings, fast mobile-first UI, and direct WhatsApp/enquiry workflows with technical SEO.',
    liveUrl: 'https://alleppeymermaidhouseboats.com/',
  },
  {
    id: 'p1',
    title: 'Pixovo - Learning Management System',
    category: 'Enterprise LMS',
    description:
      'Architected scalable education platform featuring multi-tier course management, automated quiz/assignment grading, and subscription billing.',
    tech: ['React.js', 'Node.js', 'NestJS', 'MongoDB', 'Stripe', 'AWS'],
    challenge: 'Handling high-concurrency quiz submission spikes and real-time evaluation processing.',
    solution: 'Implemented asynchronous job queues alongside Redis caching layers.',
  },
  {
    id: 'p2',
    title: 'Comeonda - Interactive Gaming & Event Platform',
    category: 'Real-Time Engagement',
    description:
      'Engineered real-time engagement engine featuring live quiz modules and event gamification with sub-second synchronization.',
    tech: ['React.js', 'Node.js', 'WebSockets', 'Redis', 'MongoDB'],
    challenge: 'Maintaining sub-second state broadcasts across tens of thousands of concurrent users.',
    solution: 'Utilized WebSocket clustering backed by Redis Pub/Sub channels.',
  },
  {
    id: 'p3',
    title: 'Datazoom - Enterprise Business Analytics Dashboard',
    category: 'BI & Analytics',
    description:
      'Designed executive BI dashboard with aggregated reporting, metric visualizations, and workflow insights.',
    tech: ['Angular', 'TypeScript', 'Node.js', 'PostgreSQL', 'Chart.js'],
    challenge: 'Rendering large multi-variable datasets smoothly without UI thread blocking.',
    solution: 'Implemented virtual scrolling, backend pagination, and indexed aggregation queries.',
  },
  {
    id: 'p4',
    title: 'Isentia - Corporate Expense & Workflow System',
    category: 'Enterprise Automation',
    description:
      'Built automated expense reconciliation engine managing compliance rules and multi-stage approval hierarchies.',
    tech: ['React.js', 'Express.js', 'MongoDB', 'REST APIs'],
    challenge: 'Managing complex conditional multi-level approval hierarchies.',
    solution: 'Designed a dynamic finite state machine (FSM) engine storing transitions safely in MongoDB.',
  },
];

export const personalProjects: ProjectItem[] = [
  {
    id: 'side1',
    title: 'Agnik Tech Web Platform',
    category: 'Web Application & SEO',
    statusBadge: 'Live',
    description:
      'Full-stack web platform built with Next.js, TypeScript, and Material UI, focusing on fast page loads, responsive UI components, and search visibility.',
    tech: ['Next.js', 'React.js', 'TypeScript', 'Material UI', 'SEO', 'Vercel'],
    challenge:
      'Structuring service pages, Core Web Vitals optimization, and search engine indexing cleanly across devices.',
    solution:
      'Engineered modular Next.js App Router views with responsive layouts, schema markup, and optimized assets.',
    liveUrl: 'https://agniktech.com/',
  },
  {
    id: 'side2',
    title: 'Fluffy Bloom',
    category: 'E-Commerce & Storefront',
    statusBadge: 'Vercel Preview',
    description:
      'Modern storefront and product catalog web application deployed on Vercel for previewing product listings, UI interactions, and store workflows.',
    tech: ['Next.js', 'React.js', 'TypeScript', 'MongoDB', 'Material UI', 'Vercel'],
    challenge:
      'Building a smooth product browsing experience alongside structured catalog updates prior to production launch.',
    solution:
      'Implemented modular product grids, structured API routes, and continuous Vercel preview deployments.',
    previewUrl: 'https://fluffybloom.vercel.app/',
  },
  {
    id: 'side3',
    title: 'Event Management Platform',
    category: 'Event Management & Booking',
    statusBadge: 'Vercel Preview',
    description:
      'Event management web application deployed on Vercel featuring event showcases, package details, and inquiry/management flows.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Material UI', 'Vercel'],
    challenge:
      'Organizing dynamic event categories, packages, and client inquiry requests in a clean responsive interface.',
    solution:
      'Built reusable event sections and dynamic views backed by Next.js App Router and MongoDB.',
    previewUrl: 'https://event-management-lac-iota.vercel.app/',
  },
  {
    id: 'side4',
    title: 'School Alumni Portal',
    category: 'Community & Event Portal',
    statusBadge: 'Vercel Preview',
    description:
      'Alumni and association web portal deployed on Vercel for member updates, event coordination, and community engagement.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Material UI', 'Vercel'],
    challenge:
      'Supporting member/event workflows and structured announcements in an accessible mobile-first web app.',
    solution:
      'Developed modular portal pages, clean navigation, and Vercel staging previews.',
    previewUrl: 'https://school-alumni-portal-phi.vercel.app/',
  },
  {
    id: 'side5',
    title: 'Kayal Vista',
    category: 'Booking & Tourism Platform',
    description:
      'Full-stack backwater cruise & houseboat booking platform built with Next.js App Router, custom REST APIs, and MongoDB.',
    tech: ['Next.js 14', 'TypeScript', 'Node.js', 'MongoDB', 'Material UI', 'Vercel'],
    githubUrl: 'https://github.com/akhilrameshk/kayal-vista',
    challenge: 'Preventing double-booking risks and dynamic availability state changes during peak seasons.',
    solution: 'Designed MongoDB transactional atomic updates paired with Next.js Server Actions.',
  },
  {
    id: 'side6',
    title: 'Cricksy Platform',
    category: 'Sports Information Engine',
    description:
      'TypeScript-based sports information platform managing full-stack architecture from dynamic MongoDB schemas to custom UI views.',
    tech: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'TypeScript', 'GraphQL'],
    githubUrl: 'https://github.com/akhilrameshk/Cricksy',
    challenge: 'Streaming real-time score updates without exhausting backend API throughput limits.',
    solution: 'Leveraged MongoDB Change Streams with cached GraphQL and custom API routes.',
  },
];

// --- REUSABLE PROJECT CARD ---
function ProjectCard({
  project,
  isDark,
  accentColor,
  borderColor,
}: {
  project: ProjectItem;
  isDark: boolean;
  accentColor: string;
  borderColor?: string;
}) {
  const actionUrl = project.liveUrl || project.previewUrl;

  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '12px',
        bgcolor: 'background.paper',
        borderColor: borderColor || (isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'),
        transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          borderColor: accentColor,
          boxShadow: `0 10px 26px -10px ${accentColor}33`,
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2.25, textAlign: { xs: 'center', sm: 'left' } }}>
        {/* CATEGORY & STATUS BADGES */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 0.75,
            mb: 1,
            justifyContent: { xs: 'center', sm: 'flex-start' },
            alignItems: 'center',
          }}
        >
          <Chip
            label={project.category}
            size="small"
            sx={{
              bgcolor: `${accentColor}22`,
              color: accentColor,
              fontWeight: 700,
              fontSize: '0.68rem',
            }}
          />
          {project.statusBadge && (
            <Chip
              label={project.statusBadge === 'Live' ? '● Live' : '◐ Vercel Preview'}
              size="small"
              sx={{
                bgcolor:
                  project.statusBadge === 'Live'
                    ? 'rgba(34, 197, 94, 0.15)'
                    : 'rgba(245, 158, 11, 0.15)',
                color: project.statusBadge === 'Live' ? '#22c55e' : '#f59e0b',
                fontWeight: 700,
                fontSize: '0.68rem',
              }}
            />
          )}
        </Box>

        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 0.5, color: 'text.primary', fontSize: '0.98rem' }}>
          {project.title}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5, lineHeight: 1.5, fontSize: '0.83rem' }}>
          {project.description}
        </Typography>

        {/* TECH CHIPS */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 0.5,
            mb: 1.5,
            justifyContent: { xs: 'center', sm: 'flex-start' },
          }}
        >
          {project.tech.map((t) => (
            <Chip
              key={t}
              label={t}
              size="small"
              sx={{
                bgcolor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.05)',
                color: 'text.primary',
                fontSize: '0.68rem',
                fontWeight: 500,
              }}
            />
          ))}
        </Box>

        {/* ARCHITECTURE ACCORDION */}
        <Accordion
          variant="outlined"
          disableGutters
          sx={{
            bgcolor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.02)',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
            borderRadius: '6px !important',
            mb: actionUrl || project.githubUrl ? 1.5 : 0,
            mt: 'auto',
            textAlign: 'left',
            '&:before': { display: 'none' },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: 'text.secondary', fontSize: '1rem' }} />}
            sx={{ minHeight: '34px', py: 0 }}
          >
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, fontSize: '0.72rem' }}>
              ARCHITECTURE &amp; SOLUTION
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ pt: 0, pb: 1.25 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', mb: 0.5, display: 'block', lineHeight: 1.45, fontSize: '0.75rem' }}>
              <strong>Challenge:</strong> {project.challenge}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.45, fontSize: '0.75rem' }}>
              <strong>Solution:</strong> {project.solution}
            </Typography>
          </AccordionDetails>
        </Accordion>

        {/* ACTION LINKS */}
        {(actionUrl || project.githubUrl) && (
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1,
              justifyContent: { xs: 'center', sm: 'flex-start' },
            }}
          >
            {actionUrl && (
              <Button
                variant={project.liveUrl ? 'contained' : 'outlined'}
                size="small"
                endIcon={<OpenInNewIcon sx={{ fontSize: '0.85rem !important' }} />}
                component="a"
                href={actionUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  ...(project.liveUrl
                    ? {
                        bgcolor: '#3b82f6',
                        color: '#ffffff',
                        '&:hover': { bgcolor: '#2563eb' },
                      }
                    : {
                        color: '#f59e0b',
                        borderColor: 'rgba(245, 158, 11, 0.45)',
                        '&:hover': { bgcolor: 'rgba(245, 158, 11, 0.1)' },
                      }),
                  textTransform: 'none',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  py: 0.45,
                  px: 1.25,
                }}
              >
                {project.liveUrl ? 'Live Site' : 'Live Preview'}
              </Button>
            )}

            {project.githubUrl && (
              <Button
                variant="outlined"
                size="small"
                startIcon={<GitHubIcon />}
                component="a"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: '#10b981',
                  borderColor: 'rgba(16, 185, 129, 0.4)',
                  textTransform: 'none',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  py: 0.45,
                  px: 1.25,
                  '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.08)' },
                }}
              >
                Source Code
              </Button>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

// --- MAIN PAGE CONTENT ---
function PortfolioPageContent() {
  const [activeTab, setActiveTab] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { mode, toggleColorMode } = useColorMode();

  const isDark = mode === 'dark';

  // Sync active navigation item with scroll position
  useEffect(() => {
    const sectionIds = ['about', 'skills', 'experience', 'projects', 'contact'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveTab(id);
            }
          });
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0.1 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    window.open(
      'https://wa.me/919633134324?text=Hi%20Akhil,%20I%20reviewed%20your%20portfolio!',
      '_blank',
      'noopener,noreferrer'
    );
  };

  const openLinkedIn = () => {
    window.open('https://www.linkedin.com/in/akhil-ramesh-a0270648', '_blank', 'noopener,noreferrer');
  };

  const openGitHub = () => {
    window.open('https://github.com/akhilrameshk', '_blank', 'noopener,noreferrer');
  };

  return (
    <Box
      sx={{
        bgcolor: 'background.default',
        color: 'text.primary',
        minHeight: '100vh',
        pb: 12,
        position: 'relative',
        transition: 'background-color 0.3s ease, color 0.3s ease',
        animation: 'fadeInPage 0.6s ease-in-out',
        '@keyframes fadeInPage': {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      }}
    >
      {/* HEADER / NAVBAR */}
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1100,
          bgcolor: isDark ? 'rgba(11, 15, 25, 0.9)' : 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(12px)',
          borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
          py: 1.5,
          px: { xs: 2, sm: 4, md: 8 },
        }}
      >
        <Box sx={{ maxWidth: '1200px', mx: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 900,
              background: 'linear-gradient(45deg, #3b82f6, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              cursor: 'pointer',
              letterSpacing: '-0.02em',
            }}
            onClick={() => scrollToSection('about')}
          >
            AKHIL RAMESH K
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, alignItems: 'center' }}>
            {['about', 'skills', 'experience', 'projects', 'contact'].map((section) => (
              <Button
                key={section}
                onClick={() => scrollToSection(section)}
                sx={{
                  color: activeTab === section ? '#3b82f6' : 'text.secondary',
                  fontWeight: 700,
                  textTransform: 'none',
                  borderBottom: activeTab === section ? '2px solid #3b82f6' : '2px solid transparent',
                  borderRadius: 0,
                  px: 0.5,
                  '&:hover': { color: '#3b82f6', bgcolor: 'transparent' },
                }}
              >
                {section === 'about' ? 'About Me' : section.charAt(0).toUpperCase() + section.slice(1)}
              </Button>
            ))}

            <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
              <IconButton onClick={toggleColorMode} color="inherit" size="small" sx={{ ml: 1 }}>
                {isDark ? <Brightness7Icon sx={{ color: '#f59e0b' }} /> : <Brightness4Icon sx={{ color: '#1e293b' }} />}
              </IconButton>
            </Tooltip>
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1, alignItems: 'center' }}>
            <Tooltip title={`Switch to ${isDark ? 'light' : 'dark'} mode`}>
              <IconButton onClick={toggleColorMode} color="inherit" size="small">
                {isDark ? <Brightness7Icon sx={{ color: '#f59e0b' }} /> : <Brightness4Icon sx={{ color: '#1e293b' }} />}
              </IconButton>
            </Tooltip>
            <IconButton
              sx={{ color: 'text.primary', p: 0.5 }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Navigation Menu"
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {/* MOBILE NAVIGATION DRAWER */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        slotProps={{
          paper: {
            sx: {
              bgcolor: 'background.paper',
              color: 'text.primary',
              width: '260px',
              p: 2,
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 900, color: '#3b82f6' }}>
            Navigation
          </Typography>
          <IconButton
            onClick={() => setMobileMenuOpen(false)}
            sx={{ color: 'text.primary', p: 0.5 }}
            aria-label="Close Navigation Menu"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        <List dense>
          {['about', 'skills', 'experience', 'projects', 'contact'].map((section) => (
            <ListItem key={section} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => scrollToSection(section)}
                sx={{
                  borderRadius: '6px',
                  py: 1,
                  '&:hover': { bgcolor: 'rgba(59, 130, 246, 0.15)' },
                }}
              >
                <ListItemText
                  primary={section === 'about' ? 'About Me' : section.charAt(0).toUpperCase() + section.slice(1)}
                  slotProps={{
                    primary: {
                      sx: {
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        color: activeTab === section ? '#3b82f6' : 'text.primary',
                      },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* MAIN CONTAINER */}
      <Box component="main" sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, sm: 3, md: 6 }, pt: 3 }}>
        {/* HERO SECTION */}
        <Box id="about" component="section" sx={{ pb: 3, scrollMarginTop: { xs: 76, md: 84 } }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3.5, md: 4 },
              borderRadius: '16px',
              background: isDark
                ? 'radial-gradient(circle at 10% 20%, rgba(59, 130, 246, 0.12) 0%, rgba(168, 85, 247, 0.08) 100%)'
                : 'radial-gradient(circle at 10% 20%, rgba(59, 130, 246, 0.08) 0%, rgba(168, 85, 247, 0.04) 100%)',
              border: isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(0, 0, 0, 0.08)',
              textAlign: { xs: 'center', sm: 'left' },
            }}
          >
            <Box sx={{ mb: 2, display: 'flex', justifyContent: { xs: 'center', sm: 'flex-start' } }}>
              <Chip
                icon={
                  <Box
                    aria-hidden="true"
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: '#34d399',
                      boxShadow: '0 0 8px #34d399',
                      ml: '8px !important',
                    }}
                  />
                }
                label="Senior / Lead Full Stack Developer"
                sx={{
                  bgcolor: 'rgba(59, 130, 246, 0.12)',
                  color: '#3b82f6',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  fontWeight: 800,
                  fontSize: { xs: '0.75rem', sm: '0.85rem' },
                  letterSpacing: '0.02em',
                  px: 1,
                  py: 0.5,
                  height: 'auto',
                  backdropFilter: 'blur(6px)',
                  boxShadow: '0 2px 12px rgba(59, 130, 246, 0.15)',
                  '& .MuiChip-label': { px: 1, py: 0.5 },
                }}
              />
            </Box>

            <Typography
              variant="h4"
              component="h1"
              sx={{
                color: 'text.primary',
                fontSize: { xs: '1.25rem', sm: '1.6rem', md: '1.85rem' },
                lineHeight: 1.4,
                mb: 2.5,
                maxWidth: '960px',
                fontWeight: 700,
                mx: { xs: 'auto', sm: 0 },
              }}
            >
              I&apos;m Akhil Ramesh K, a Senior Full Stack Engineer &amp; Team Lead with 10+ years of experience building scalable web applications using Next.js, React, Node.js, TypeScript, and MongoDB.
            </Typography>

            {/* ACTION BUTTONS BAR */}
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: { xs: 0.85, sm: 1 },
                mb: 3,
                alignItems: 'center',
                justifyContent: { xs: 'center', sm: 'flex-start' },
              }}
            >
              <Button
                variant="contained"
                size="medium"
                onClick={openWhatsApp}
                aria-label="Contact via WhatsApp"
                startIcon={<WhatsAppIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: { xs: 1.2, sm: 2 },
                  minWidth: { xs: '40px', sm: 'auto' },
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  bgcolor: '#22c55e',
                  '&:hover': { bgcolor: '#16a34a' },
                  '& .MuiButton-startIcon': { mr: { xs: 0, sm: 1 }, ml: { xs: 0, sm: -0.5 } },
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                  WhatsApp
                </Box>
              </Button>

              <Button
                variant="outlined"
                size="medium"
                onClick={openLinkedIn}
                aria-label="View LinkedIn Profile"
                startIcon={<LinkedInIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: { xs: 1.2, sm: 2 },
                  minWidth: { xs: '40px', sm: 'auto' },
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  color: '#0a66c2',
                  borderColor: 'rgba(10, 102, 194, 0.4)',
                  '&:hover': { bgcolor: 'rgba(10, 102, 194, 0.1)' },
                  '& .MuiButton-startIcon': { mr: { xs: 0, sm: 1 }, ml: { xs: 0, sm: -0.5 } },
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                  LinkedIn
                </Box>
              </Button>

              <Button
                variant="outlined"
                size="medium"
                onClick={openGitHub}
                aria-label="View GitHub Profile"
                startIcon={<GitHubIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: { xs: 1.2, sm: 2 },
                  minWidth: { xs: '40px', sm: 'auto' },
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  color: 'text.primary',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.25)',
                  '&:hover': { bgcolor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)' },
                  '& .MuiButton-startIcon': { mr: { xs: 0, sm: 1 }, ml: { xs: 0, sm: -0.5 } },
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                  GitHub
                </Box>
              </Button>

              <Button
                variant="outlined"
                size="medium"
                component="a"
                href="mailto:akhilrameshk@gmail.com"
                aria-label="Send Email"
                startIcon={<EmailIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: { xs: 1.2, sm: 2 },
                  minWidth: { xs: '40px', sm: 'auto' },
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  color: 'text.primary',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
                  '&:hover': { bgcolor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)' },
                  '& .MuiButton-startIcon': { mr: { xs: 0, sm: 1 }, ml: { xs: 0, sm: -0.5 } },
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                  Email
                </Box>
              </Button>

              <Button
                variant="outlined"
                size="medium"
                component="a"
                href="tel:+919633134324"
                aria-label="Call Phone Number"
                startIcon={<PhoneIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: { xs: 1.2, sm: 2 },
                  minWidth: { xs: '40px', sm: 'auto' },
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  color: '#10b981',
                  borderColor: 'rgba(16, 185, 129, 0.4)',
                  '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.1)' },
                  '& .MuiButton-startIcon': { mr: { xs: 0, sm: 1 }, ml: { xs: 0, sm: -0.5 } },
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                  +91 96331 34324
                </Box>
              </Button>

              <Button
                variant="contained"
                size="medium"
                component="a"
                href="/akhil_full_stack_developer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download PDF Resume"
                startIcon={<DownloadIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: { xs: 1.4, sm: 2 },
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  bgcolor: '#3b82f6',
                  '&:hover': { bgcolor: '#2563eb' },
                }}
              >
                Resume
              </Button>
            </Box>

            {/* METRICS GRID */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
                gap: 2,
                pt: 2,
                borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
              }}
            >
              <Box>
                <Typography variant="h5" sx={{ color: '#3b82f6', fontWeight: 900, lineHeight: 1.1 }}>
                  10+
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, mt: 0.5 }}>
                  Years Experience
                </Typography>
              </Box>
              <Box>
                <Typography variant="h5" sx={{ color: '#10b981', fontWeight: 900, lineHeight: 1.1 }}>
                  40%
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, mt: 0.5 }}>
                  Core Web Vitals Gain
                </Typography>
              </Box>
              <Box>
                <Typography variant="h5" sx={{ color: '#a855f7', fontWeight: 900, lineHeight: 1.1 }}>
                  5+ Devs
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, mt: 0.5 }}>
                  Cross-Functional Lead
                </Typography>
              </Box>
              <Box>
                <Typography variant="h5" sx={{ color: '#f59e0b', fontWeight: 900, lineHeight: 1.1 }}>
                  35%
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, mt: 0.5 }}>
                  API Latency Reduction
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* DETAILED ABOUT ME SECTION */}
        <Box component="section" sx={{ pb: 3 }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 3 },
              borderRadius: '14px',
              bgcolor: 'background.paper',
              border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
              textAlign: { xs: 'center', sm: 'left' },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'center', sm: 'flex-start' },
                gap: 1.25,
                mb: 1.5,
              }}
            >
              <Box
                sx={{
                  width: 30,
                  height: 30,
                  borderRadius: '6px',
                  bgcolor: 'rgba(59, 130, 246, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#3b82f6',
                  flexShrink: 0,
                }}
              >
                <PersonIcon fontSize="small" />
              </Box>
              <Typography variant="h6" component="h2" sx={{ fontWeight: 800, color: 'text.primary', m: 0 }}>
                About Me &amp; Leadership Philosophy
              </Typography>
            </Box>

            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 1.5, fontSize: '0.9rem' }}>
              Throughout my professional journey as a full-stack software engineer and team lead, I have deeply focused on bridging the gap between complex business logic and lightning-fast user interfaces. I guide cross-functional engineering squads through agile sprint planning, meticulous code reviews, and robust system architecture design.
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 1.5, fontSize: '0.9rem' }}>
              Whether architecting real-time engagement frameworks, optimizing database query structures, or mentoring development peers, my goal centers on clean architecture, secure code standards, and seamless performance.
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6, fontSize: '0.9rem' }}>
              To explore how these technical fundamentals drive everyday development results, look into my{' '}
              <Box
                component="span"
                onClick={() => scrollToSection('skills')}
                sx={{
                  color: '#3b82f6',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  '&:hover': { color: '#2563eb' },
                }}
              >
                technical core skill sets and architecture stacks below
              </Box>
              .
            </Typography>
          </Paper>
        </Box>

        <Divider sx={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)', my: 2 }} />

        {/* SKILLS SECTION */}
        <Box id="skills" component="section" sx={{ py: 2, scrollMarginTop: { xs: 76, md: 84 } }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: { xs: 'center', sm: 'flex-start' },
              gap: 1,
              mb: 0.5,
            }}
          >
            <CodeIcon sx={{ color: '#3b82f6', fontSize: '1rem' }} />
            <Typography
              variant="caption"
              sx={{ fontFamily: 'monospace', color: '#3b82f6', letterSpacing: 1.2, fontWeight: 700, fontSize: '0.75rem' }}
            >
              COMPREHENSIVE TECH STACK
            </Typography>
          </Box>
          <Typography
            variant="h5"
            component="h2"
            sx={{ fontWeight: 900, mb: 2, color: 'text.primary', textAlign: { xs: 'center', sm: 'left' } }}
          >
            Core Skill Sets
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
            {skillCategories.map((cat, idx) => (
              <Card
                key={idx}
                variant="outlined"
                sx={{
                  height: '100%',
                  borderRadius: '12px',
                  bgcolor: 'background.paper',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.3s ease-in-out',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': {
                    borderColor: cat.color,
                    transform: 'translateY(-3px)',
                    boxShadow: `0 8px 24px -8px ${cat.color}33`,
                  },
                }}
              >
                <CardContent
                  sx={{
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                    textAlign: { xs: 'center', sm: 'left' },
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: { xs: 'center', sm: 'flex-start' },
                      gap: 1,
                      mb: 1.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: '6px',
                        bgcolor: `${cat.color}22`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: cat.color,
                        flexShrink: 0,
                      }}
                    >
                      {cat.icon}
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary', m: 0, fontSize: '0.95rem' }}>
                      {cat.title}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 0.75,
                      mt: 'auto',
                      justifyContent: { xs: 'center', sm: 'flex-start' },
                    }}
                  >
                    {cat.skills.map((skill, sIdx) => (
                      <Chip
                        key={sIdx}
                        label={skill}
                        size="small"
                        sx={{
                          bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
                          color: 'text.primary',
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          borderRadius: '6px',
                          border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

        <Divider sx={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)', my: 2 }} />

        {/* WORK EXPERIENCE */}
        <Box id="experience" component="section" sx={{ py: 2, scrollMarginTop: { xs: 76, md: 84 } }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: { xs: 'center', sm: 'flex-start' },
              gap: 1,
              mb: 0.5,
            }}
          >
            <WorkIcon sx={{ color: '#a855f7', fontSize: '1rem' }} />
            <Typography
              variant="caption"
              sx={{ fontFamily: 'monospace', color: '#a855f7', letterSpacing: 1.2, fontWeight: 700, fontSize: '0.75rem' }}
            >
              CAREER TRACK
            </Typography>
          </Box>
          <Typography
            variant="h5"
            component="h2"
            sx={{ fontWeight: 900, mb: 2, color: 'text.primary', textAlign: { xs: 'center', sm: 'left' } }}
          >
            Professional Work Experience
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
            {workExperience.map((exp, idx) => (
              <Card
                key={idx}
                variant="outlined"
                sx={{
                  height: '100%',
                  borderRadius: '12px',
                  bgcolor: 'background.paper',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
                }}
              >
                <CardContent sx={{ p: 2.25 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      justifyContent: 'space-between',
                      alignItems: { xs: 'center', sm: 'flex-start' },
                      mb: 0.5,
                      gap: 1,
                    }}
                  >
                    <Typography
                      variant="subtitle1"
                      sx={{ color: 'text.primary', fontWeight: 800, fontSize: '0.95rem', textAlign: { xs: 'center', sm: 'left' } }}
                    >
                      {exp.role}
                    </Typography>
                    <Chip
                      label={exp.period}
                      size="small"
                      variant="outlined"
                      sx={{ color: '#3b82f6', borderColor: 'rgba(59, 130, 246, 0.3)', fontSize: '0.68rem', whiteSpace: 'nowrap' }}
                    />
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{ color: '#0284c7', fontWeight: 700, mb: 1, textAlign: { xs: 'center', sm: 'left' } }}
                  >
                    {exp.company}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', mb: 1.5, lineHeight: 1.5, fontSize: '0.825rem', textAlign: { xs: 'center', sm: 'left' } }}
                  >
                    {exp.description}
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                    {exp.achievements.map((ach, i) => (
                      <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                        <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 'bold', fontSize: '0.8rem' }}>
                          ✓
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.45, fontSize: '0.78rem' }}>
                          {ach}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>

        <Divider sx={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)', my: 2 }} />

        {/* PROJECTS SECTION */}
        <Box id="projects" component="section" sx={{ py: 2, scrollMarginTop: { xs: 76, md: 84 } }}>
          {/* CLIENT & ENTERPRISE DELIVERABLES */}
          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'center', sm: 'flex-start' },
                gap: 1,
                mb: 0.5,
              }}
            >
              <StorageIcon sx={{ color: '#a855f7', fontSize: '1rem' }} />
              <Typography
                variant="caption"
                sx={{ fontFamily: 'monospace', color: '#a855f7', letterSpacing: 1.2, fontWeight: 700, fontSize: '0.75rem' }}
              >
                CLIENT &amp; ENTERPRISE DELIVERABLES
              </Typography>
            </Box>
            <Typography
              variant="h5"
              component="h2"
              sx={{ fontWeight: 900, mb: 2, color: 'text.primary', textAlign: { xs: 'center', sm: 'left' } }}
            >
              Main Production Projects
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
              {mainEnterpriseProjects.map((project) => (
                <ProjectCard key={project.id} project={project} isDark={isDark} accentColor="#a855f7" />
              ))}
            </Box>
          </Box>

          {/* WEB PLATFORMS, ONGOING & SIDE PROJECTS */}
          <Box sx={{ mt: 3 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'center', sm: 'flex-start' },
                gap: 1,
                mb: 0.5,
              }}
            >
              <DynamicFeedIcon sx={{ color: '#10b981', fontSize: '1rem' }} />
              <Typography
                variant="caption"
                sx={{ fontFamily: 'monospace', color: '#10b981', letterSpacing: 1.2, fontWeight: 700, fontSize: '0.75rem' }}
              >
                LIVE PLATFORMS &amp; RECENT BUILDS
              </Typography>
            </Box>
            <Typography
              variant="h5"
              component="h2"
              sx={{ fontWeight: 900, mb: 2, color: 'text.primary', textAlign: { xs: 'center', sm: 'left' } }}
            >
              Featured Web Applications &amp; Side Projects
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
              {personalProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isDark={isDark}
                  accentColor="#10b981"
                  borderColor="rgba(16, 185, 129, 0.25)"
                />
              ))}
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)', my: 2 }} />

        {/* FOOTER CONTACT SECTION */}
        <Box id="contact" component="section" sx={{ py: 2, scrollMarginTop: { xs: 76, md: 84 } }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, md: 3.5 },
              borderRadius: '12px',
              bgcolor: 'background.paper',
              border: isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(0, 0, 0, 0.08)',
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" component="h2" sx={{ fontWeight: 900, mb: 1, color: 'text.primary' }}>
              Let&apos;s Build Together
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: '600px', mx: 'auto', mb: 2.5, fontSize: '0.85rem' }}>
              Direct contact channels for senior full-stack roles, technical leadership, or project consulting.
            </Typography>

            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="medium"
                onClick={openWhatsApp}
                aria-label="Chat on WhatsApp"
                startIcon={<WhatsAppIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: 2,
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  bgcolor: '#22c55e',
                  '&:hover': { bgcolor: '#16a34a' },
                }}
              >
                WhatsApp
              </Button>

              <Button
                variant="outlined"
                size="medium"
                onClick={openLinkedIn}
                aria-label="LinkedIn Profile"
                startIcon={<LinkedInIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: 2,
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  color: '#0a66c2',
                  borderColor: 'rgba(10, 102, 194, 0.4)',
                }}
              >
                LinkedIn
              </Button>

              <Button
                variant="outlined"
                size="medium"
                onClick={openGitHub}
                aria-label="GitHub Profile"
                startIcon={<GitHubIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: 2,
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  color: 'text.primary',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.2)',
                }}
              >
                GitHub
              </Button>

              <Button
                variant="outlined"
                size="medium"
                component="a"
                href="mailto:akhilrameshk@gmail.com"
                aria-label="Email Address"
                startIcon={<EmailIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: 2,
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  color: 'text.primary',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
                }}
              >
                Email
              </Button>

              <Button
                variant="outlined"
                size="medium"
                component="a"
                href="tel:+919633134324"
                aria-label="Call Phone Number"
                startIcon={<PhoneIcon />}
                sx={{
                  borderRadius: '8px',
                  py: 0.8,
                  px: 2,
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  textTransform: 'none',
                  color: '#10b981',
                  borderColor: 'rgba(16, 185, 129, 0.4)',
                }}
              >
                +91 96331 34324
              </Button>
            </Box>
          </Paper>
        </Box>
      </Box>

      {/* FLOATING ACTION BUTTONS */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          zIndex: 1200,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.25,
        }}
      >
        <Tooltip title="Call Phone" placement="left">
          <IconButton
            component="a"
            href="tel:+919633134324"
            aria-label="Call Phone Number"
            sx={{
              bgcolor: '#059669',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(5, 150, 105, 0.4)',
              '&:hover': { bgcolor: '#047857' },
              width: 40,
              height: 40,
            }}
          >
            <PhoneIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Send Email" placement="left">
          <IconButton
            component="a"
            href="mailto:akhilrameshk@gmail.com"
            aria-label="Send Email"
            sx={{
              bgcolor: '#6366f1',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(99, 102, 241, 0.4)',
              '&:hover': { bgcolor: '#4f46e5' },
              width: 40,
              height: 40,
            }}
          >
            <EmailIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Chat on WhatsApp" placement="left">
          <IconButton
            onClick={openWhatsApp}
            aria-label="Chat on WhatsApp"
            sx={{
              bgcolor: '#22c55e',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(34, 197, 94, 0.4)',
              '&:hover': { bgcolor: '#16a34a' },
              width: 40,
              height: 40,
            }}
          >
            <WhatsAppIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        <Tooltip title="Scroll to Top" placement="left">
          <IconButton
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            sx={{
              bgcolor: '#2563eb',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(37, 99, 235, 0.4)',
              '&:hover': { bgcolor: '#1d4ed8' },
              width: 40,
              height: 40,
            }}
          >
            <KeyboardArrowUpIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}

// --- ROOT WRAPPER PROVIDING THEME AND COLOR MODE ---
export default function PortfolioPage() {
  const [mode, setMode] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const savedMode = localStorage.getItem('portfolioThemeMode') as 'light' | 'dark' | null;
    if (savedMode) {
      setMode(savedMode);
    }
  }, []);

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prev) => {
          const next = prev === 'light' ? 'dark' : 'light';
          localStorage.setItem('portfolioThemeMode', next);
          return next;
        });
      },
      mode,
    }),
    [mode]
  );

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === 'dark'
            ? {
                background: { default: '#0b0f19', paper: '#111827' },
                text: { primary: '#f3f4f6', secondary: '#9ca3af' },
              }
            : {
                background: { default: '#f8fafc', paper: '#ffffff' },
                text: { primary: '#0f172a', secondary: '#475569' },
              }),
        },
      }),
    [mode]
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <PortfolioPageContent />
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
