import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  FolderOpen,
  Cpu,
  FileText,
  ShieldAlert,
  GitBranch,
  BarChart3,
  BookOpen,
  Settings,
  Search,
  Bell,
  User,
  Plus,
  Check,
  AlertTriangle,
  X,
  ArrowUpRight,
  ChevronRight,
  Download,
  RefreshCw,
  Edit,
  FileCheck,
  Send,
  Play,
  CheckCircle2,
  AlertCircle,
  Filter,
  Calendar,
  Building2,
  Sparkles,
  ArrowRight,
  Clock,
  ExternalLink,
  ChevronDown,
  Menu,
  PanelRightOpen,
  PanelRightClose
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import {
  mockTenders,
  initialWorkflowQueue,
  initialExceptions,
  initialAuditTrail,
  spendAnalysisData,
  categorySpendData,
  topVendors,
  cycleTimeTrendsData,
  knowledgeRepository,
  aiReferences,
  recentUpdates
} from './mockData';
import './App.css';

function App() {
  // Global States
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [selectedTenderId, setSelectedTenderId] = useState('SAIL/PROC/2024-25/1876');
  const [globalSearch, setGlobalSearch] = useState('');
  const [notifications, setNotifications] = useState(3);
  
  // Resizable & Collapsible Sidebar States
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isResizing, setIsResizing] = useState(false);

  // Dynamic State for Workflows
  const [workflowQueue, setWorkflowQueue] = useState(initialWorkflowQueue);
  const [auditTrail, setAuditTrail] = useState(initialAuditTrail);
  const [exceptions, setExceptions] = useState(initialExceptions);

  // Dynamic State for Committee Notes
  const [committeeNotes, setCommitteeNotes] = useState(
    mockTenders.reduce((acc, t) => {
      acc[t.id] = t.committeeNote;
      return acc;
    }, {})
  );
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [tempNoteText, setTempNoteText] = useState('');

  // Dynamic State for OCR Upload
  const [tenderDocs, setTenderDocs] = useState(
    mockTenders.reduce((acc, t) => {
      acc[t.id] = [...t.documents];
      return acc;
    }, {})
  );
  const [ocrStatus, setOcrStatus] = useState('Idle'); // Idle, Running, Completed
  const [ocrProgress, setOcrProgress] = useState(0);

  // Dynamic State for Clause Selection and Preview
  const [selectedClauseId, setSelectedClauseId] = useState('4.2');
  
  // AI Copilot States
  const [copilotOpen, setCopilotOpen] = useState(true);
  const [copilotMessages, setCopilotMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your SAIL Procurement Intelligence Copilot. Ask me anything about tenders, clauses, compliance, or vendor risks.' }
  ]);
  const [copilotInput, setCopilotInput] = useState('');

  // Mobile & Responsive States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      const tablet = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarCollapsed(true);
        setMobileMenuOpen(false);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Settings State
  const [settingsActiveSection, setSettingsActiveSection] = useState('General');
  const [settingsForm, setSettingsForm] = useState({
    siteName: 'SAIL Corporate Procurement',
    systemEmail: 'procurement-admin@sail.in',
    defaultCurrency: 'INR (Crores)',
    aiThreshold: 75,
    autoEscalateHours: 24,
    enableMfa: true,
    geminiModel: 'Gemini 1.5 Pro',
    notificationEmail: true,
    notificationSms: false
  });

  // Knowledge Hub State
  const [khSearch, setKhSearch] = useState('');
  const [selectedKhDoc, setSelectedKhDoc] = useState(knowledgeRepository[0]);

  // Synchronize Active Tender Object
  const currentTender = mockTenders.find(t => t.id === selectedTenderId) || mockTenders[0];

  // Drag-to-Resize Sidebar Event Handlers
  const startResizing = (e) => {
    e.preventDefault();
    setIsResizing(true);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      const newWidth = e.clientX;
      if (newWidth >= 180 && newWidth <= 420) {
        setSidebarWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  // Sync temp committee note when switching tenders
  useEffect(() => {
    setTempNoteText(committeeNotes[selectedTenderId] || '');
  }, [selectedTenderId, committeeNotes]);

  // Predefined copilot prompts based on active tab
  const getTabPrompts = () => {
    switch (activeTab) {
      case 'Procurement Agent Console':
        return [
          'Draft a custom committee note',
          'Explain compliance checklist gaps',
          'Analyze vendor risks and litigations',
          'Compare current tender pricing margins'
        ];
      case 'AI Document Intelligence':
        return [
          'Search for payment clauses',
          'Analyze Liquidated Damages (LD) liability',
          'List all Governing Law references',
          'Compare technical specifications'
        ];
      case 'Vendors & Risk':
        return [
          'Generate vendor scorecard summary',
          'List outstanding legal disputes for top vendors',
          'Check financial stability ratings',
          'Suggest alternative supply sources'
        ];
      case 'Approvals & Workflow':
        return [
          'Show tenders close to SLA breach',
          'Summarize top workflow bottlenecks',
          'Explain escalation reasons for 1876',
          'Generate weekly approval report'
        ];
      case 'Reports & Analytics':
        return [
          'Analyze raw materials spend increase',
          'Explain cycle time trends for May',
          'Compare vendor performance rankings',
          'Forecast procurement spend'
        ];
      case 'Knowledge Hub':
        return [
          'Search clause library for Force Majeure',
          'Summarize General Conditions of Contract (GCC)',
          'Show NIT tender template guidelines',
          'Check vendor onboarding playbooks'
        ];
      default:
        return [
          'Summarize current active tender',
          'Show pending critical actions',
          'Generate executive procurement report',
          'Analyze high risk suppliers'
        ];
    }
  };

  // Chat Submission Handler
  const handleCopilotSend = (textToSend) => {
    const text = textToSend || copilotInput;
    if (!text.trim()) return;

    const userMsg = { sender: 'user', text };
    setCopilotMessages(prev => [...prev, userMsg]);
    setCopilotInput('');

    // Generate Contextual AI Response
    setTimeout(() => {
      let aiResponseText = '';
      const query = text.toLowerCase();

      if (query.includes('summarize') || query.includes('summary')) {
        aiResponseText = `Here is the AI Summary for the active tender (${currentTender.shortTitle}):\n` + 
          currentTender.aiSummary.map(item => `• ${item}`).join('\n');
      } else if (query.includes('compliance') || query.includes('checklist')) {
        const partials = currentTender.complianceChecklist.filter(c => c.status !== 'Compliant');
        aiResponseText = `The compliance status for ${currentTender.id} is ${currentTender.complianceScore}%.\n` +
          `• Compliant sections: ${currentTender.complianceChecklist.filter(c => c.status === 'Compliant').map(c => c.name).join(', ')}.\n` +
          `• Key gaps: ${partials.map(p => `${p.name} (${p.details})`).join(', ')}`;
      } else if (query.includes('risk') || query.includes('vendor')) {
        aiResponseText = `Vendor risk score is ${currentTender.vendorRisk.score} (${currentTender.vendorRisk.level}).\n` +
          `Risk flags detected:\n` +
          currentTender.vendorRisk.flags.map(f => `• [${f.status}] ${f.label}: ${f.desc}`).join('\n');
      } else if (query.includes('note') || query.includes('committee')) {
        aiResponseText = `Draft Committee Note generated for ${currentTender.id}:\n"${committeeNotes[currentTender.id]}"\n\nYou can edit this note directly in the Procurement Agent Console module.`;
      } else if (query.includes('payment') || query.includes('clause') || query.includes('4.2')) {
        const paymentClause = currentTender.clauses.find(c => c.tag === 'Payment');
        aiResponseText = `Extracted Payment Clause (Confidence: ${paymentClause ? paymentClause.confidence : 'N/A'}):\n` +
          `"${paymentClause ? paymentClause.text : 'Payment shall be settled within standard 30 days.'}"\n\n` +
          `Citations referenced: \n` + 
          currentTender.citations.map(c => `• ${c.doc} (Page ${c.page}): ${c.text}`).join('\n');
      } else if (query.includes('sla') || query.includes('workflow') || query.includes('approval')) {
        aiResponseText = `We currently have ${workflowQueue.length} items in the approval queue. The highest priority item is ${workflowQueue[0]?.id || 'none'} for ${workflowQueue[0]?.approver || 'none'} due ${workflowQueue[0]?.dueTime || 'none'}. There are ${exceptions.length} active exceptions flagged.`;
      } else {
        aiResponseText = `Based on our procurement intelligence corpus for ${currentTender.shortTitle} (${currentTender.id}):\n` +
          `• Budget allocation: ₹ ${currentTender.estimatedValue}\n` +
          `• Active documentation status: ${tenderDocs[currentTender.id].length} files uploaded.\n` +
          `• Recommending proceeding with caution due to ${currentTender.riskLevel} parameters.\n\n` +
          `Is there a specific clause or risk vector you want me to outline in detail?`;
      }

      setCopilotMessages(prev => [...prev, { sender: 'ai', text: aiResponseText }]);
    }, 800);
  };

  // Workflow Handlers
  const handleApprove = (tenderId) => {
    const item = workflowQueue.find(q => q.id === tenderId);
    if (!item) return;

    // Remove from queue
    setWorkflowQueue(prev => prev.filter(q => q.id !== tenderId));
    
    // Add to audit trail
    const timestamp = new Date().toLocaleString('en-IN', { hour12: true });
    const logMsg = {
      date: timestamp,
      user: 'PA Procurement Agent',
      action: `approved Technical/Commercial Evaluation`,
      tenderId: tenderId
    };
    setAuditTrail(prev => [logMsg, ...prev]);

    // Clear matching exception
    setExceptions(prev => prev.filter(ex => !ex.id.includes(tenderId)));
    alert(`Approved ${tenderId} successfully. Action recorded in Audit Trail.`);
  };

  const handleEscalate = (tenderId) => {
    const item = workflowQueue.find(q => q.id === tenderId);
    if (!item) return;

    // Highlight as High Priority
    setWorkflowQueue(prev => prev.map(q => q.id === tenderId ? { ...q, priority: 'High', dueTime: 'IMMEDIATE' } : q));
    
    // Add to audit trail
    const timestamp = new Date().toLocaleString('en-IN', { hour12: true });
    const logMsg = {
      date: timestamp,
      user: 'PA Procurement Agent',
      action: `escalated workflow request`,
      tenderId: tenderId
    };
    setAuditTrail(prev => [logMsg, ...prev]);
    alert(`Escalated tender ${tenderId} to Executive Committee.`);
  };

  // Simulated Document OCR Upload
  const triggerSimulatedOCR = () => {
    if (ocrStatus === 'Running') return;
    
    setOcrStatus('Running');
    setOcrProgress(10);
    
    const interval = setInterval(() => {
      setOcrProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setOcrStatus('Completed');
          
          // Add a new mock document to the active tender
          const newDoc = {
            name: "SAIL_Steel_Supply_Framework_2026.pdf",
            status: "Processed",
            pages: 18,
            size: "4.2 MB",
            time: "Just Now"
          };
          
          setTenderDocs(prevDocs => ({
            ...prevDocs,
            [selectedTenderId]: [newDoc, ...prevDocs[selectedTenderId]]
          }));
          
          setTimeout(() => setOcrStatus('Idle'), 2000);
          return 100;
        }
        return prev + 30;
      });
    }, 600);
  };

  // Save Committee Note edit
  const handleSaveNote = () => {
    setCommitteeNotes(prev => ({
      ...prev,
      [selectedTenderId]: tempNoteText
    }));
    setIsEditingNote(false);
    alert('AI Committee Note updated successfully.');
  };

  return (
    <div className="app-container">
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="mobile-overlay animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* 1. Left Navigation */}
      <aside
        className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${isResizing ? 'resizing' : ''} ${mobileMenuOpen ? 'mobile-open' : ''}`}
        style={{ width: sidebarCollapsed && !mobileMenuOpen ? '76px' : mobileMenuOpen ? '260px' : `${sidebarWidth}px` }}
      >
        <div className="logo-container" style={{ justifyContent: sidebarCollapsed && !mobileMenuOpen ? 'center' : 'space-between', padding: sidebarCollapsed && !mobileMenuOpen ? '0 10px 24px 10px' : '0 16px 24px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
            <img
              src="/SAIL_Logo.png"
              alt="SAIL Logo"
              className="sail-logo-img"
              style={{ width: '42px', height: '42px', flexShrink: 0, objectFit: 'contain' }}
            />
            {(!sidebarCollapsed || mobileMenuOpen) && (
              <div className="logo-text">
                सेल <span style={{ fontFamily: 'inherit' }}>SAIL</span>
                <span className="logo-subtext">Procurement Intelligence</span>
              </div>
            )}
          </div>
          <button
            className="icon-btn"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{ padding: '4px', border: 'none', background: 'none', display: 'flex', cursor: 'pointer', flexShrink: 0 }}
            title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            <ChevronRight
              size={16}
              style={{ transform: sidebarCollapsed && !mobileMenuOpen ? 'none' : 'rotate(180deg)', transition: 'transform 0.3s' }}
            />
          </button>
        </div>
        
        <nav className="sidebar-menu">
          <div
            className={`menu-item ${activeTab === 'Dashboard' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Dashboard'); setMobileMenuOpen(false); }}
            title={sidebarCollapsed ? "Executive Dashboard" : ""}
          >
            <LayoutDashboard size={18} />
            {(!sidebarCollapsed || mobileMenuOpen) && <span>Executive Dashboard</span>}
          </div>
          
          <div
            className={`menu-item ${activeTab === 'Tender Workspace' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Tender Workspace'); setMobileMenuOpen(false); }}
            title={sidebarCollapsed ? "Tender Workspace" : ""}
          >
            <FolderOpen size={18} />
            {(!sidebarCollapsed || mobileMenuOpen) && <span>Tender Workspace</span>}
          </div>

          <div
            className={`menu-item ${activeTab === 'Procurement Agent Console' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Procurement Agent Console'); setMobileMenuOpen(false); }}
            title={sidebarCollapsed ? "Agent Console" : ""}
          >
            <Cpu size={18} />
            {(!sidebarCollapsed || mobileMenuOpen) && <span>Agent Console</span>}
          </div>

          <div
            className={`menu-item ${activeTab === 'AI Document Intelligence' ? 'active' : ''}`}
            onClick={() => { setActiveTab('AI Document Intelligence'); setMobileMenuOpen(false); }}
            title={sidebarCollapsed ? "AI Document Intelligence" : ""}
          >
            <FileText size={18} />
            {(!sidebarCollapsed || mobileMenuOpen) && <span>AI Document Intelligence</span>}
          </div>

          <div
            className={`menu-item ${activeTab === 'Vendors & Risk' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Vendors & Risk'); setMobileMenuOpen(false); }}
            title={sidebarCollapsed ? "Vendors & Risk" : ""}
          >
            <ShieldAlert size={18} />
            {(!sidebarCollapsed || mobileMenuOpen) && <span>Vendors & Risk</span>}
          </div>

          <div
            className={`menu-item ${activeTab === 'Approvals & Workflow' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Approvals & Workflow'); setMobileMenuOpen(false); }}
            title={sidebarCollapsed ? "Approvals & Workflow" : ""}
          >
            <GitBranch size={18} />
            {(!sidebarCollapsed || mobileMenuOpen) && <span>Approvals & Workflow</span>}
          </div>

          <div
            className={`menu-item ${activeTab === 'Reports & Analytics' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Reports & Analytics'); setMobileMenuOpen(false); }}
            title={sidebarCollapsed ? "Reports & Analytics" : ""}
          >
            <BarChart3 size={18} />
            {(!sidebarCollapsed || mobileMenuOpen) && <span>Reports & Analytics</span>}
          </div>

          <div
            className={`menu-item ${activeTab === 'Knowledge Hub' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Knowledge Hub'); setMobileMenuOpen(false); }}
            title={sidebarCollapsed ? "Knowledge Hub" : ""}
          >
            <BookOpen size={18} />
            {(!sidebarCollapsed || mobileMenuOpen) && <span>Knowledge Hub</span>}
          </div>

          <div
            className={`menu-item ${activeTab === 'Settings' ? 'active' : ''}`}
            onClick={() => { setActiveTab('Settings'); setMobileMenuOpen(false); }}
            title={sidebarCollapsed ? "Settings" : ""}
          >
            <Settings size={18} />
            {(!sidebarCollapsed || mobileMenuOpen) && <span>Settings</span>}
          </div>
        </nav>

        <div className="sidebar-footer" style={{ padding: sidebarCollapsed ? '16px 8px' : '16px 20px', alignItems: sidebarCollapsed ? 'center' : 'stretch' }}>
          <div 
            className="sidebar-ai-assistant-card" 
            onClick={() => setCopilotOpen(!copilotOpen)}
            style={{ padding: sidebarCollapsed ? '8px' : '12px', justifyContent: sidebarCollapsed ? 'center' : 'flex-start' }}
            title="AI Assistant"
          >
            <Sparkles size={16} color="#0C3E94" style={{ flexShrink: 0 }} />
            {!sidebarCollapsed && (
              <div>
                <div style={{fontWeight: 600, color: '#0F172A', fontSize: '12px'}}>AI Assistant</div>
                <div style={{color: '#64748B', fontSize: '10px'}}>Ask anything about your tender</div>
              </div>
            )}
            {!sidebarCollapsed && <ChevronRight size={14} style={{marginLeft: 'auto', color: '#64748B'}} />}
          </div>
          {!sidebarCollapsed && <div style={{ fontSize: '10px' }}>© 2024 Steel Authority of India Limited</div>}
        </div>

        {/* Resize Handler */}
        {!sidebarCollapsed && (
          <div 
            className={`sidebar-resizer ${isResizing ? 'active' : ''}`} 
            onMouseDown={startResizing} 
          />
        )}
      </aside>

      {/* Main Content Pane */}
      <main className="main-content">
        
        {/* 2. Top Header */}
        <header className="header">
          <div className="header-left">
            {/* Mobile Hamburger */}
            <button
              className="icon-btn mobile-only"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              title="Toggle Menu"
            >
              <Menu size={20} />
            </button>

            <div className="page-title-box">
              {/* Breadcrumb */}
              <div className="header-breadcrumb">
                <span className="breadcrumb-root">SAIL Procurement</span>
                <ChevronRight size={12} className="breadcrumb-sep" />
                <span className="breadcrumb-current">{activeTab}</span>
              </div>
              {/* Title row */}
              <div className="header-title-row">
                <div className="header-tab-icon">
                  {activeTab === 'Dashboard' && <LayoutDashboard size={20} />}
                  {activeTab === 'Tender Workspace' && <FolderOpen size={20} />}
                  {activeTab === 'Procurement Agent Console' && <Cpu size={20} />}
                  {activeTab === 'AI Document Intelligence' && <FileText size={20} />}
                  {activeTab === 'Vendors & Risk' && <ShieldAlert size={20} />}
                  {activeTab === 'Approvals & Workflow' && <GitBranch size={20} />}
                  {activeTab === 'Reports & Analytics' && <BarChart3 size={20} />}
                  {activeTab === 'Knowledge Hub' && <BookOpen size={20} />}
                  {activeTab === 'Settings' && <Settings size={20} />}
                </div>
                <h1>{activeTab}</h1>
                <span className="header-live-badge">
                  <span className="live-dot" />
                  Live
                </span>
              </div>
              <p className="header-subtitle">
                {activeTab === 'Dashboard' && "High-level overview of SAIL raw material spend, tenders, and compliance analytics"}
                {activeTab === 'Tender Workspace' && "Central repository for creating and organizing active steel plant procurement tenders"}
                {activeTab === 'Procurement Agent Console' && "AI-powered insights for informed raw material procurement decisions"}
                {activeTab === 'AI Document Intelligence' && "AI-powered OCR, automated clause extraction, and semantic understanding"}
                {activeTab === 'Vendors & Risk' && "Detailed vendor scorecards, commercial performance logs, and risk indicators"}
                {activeTab === 'Approvals & Workflow' && "Monitor approvals, workflow SLAs, bottlenecks, and exception trails"}
                {activeTab === 'Reports & Analytics' && "Audit procurement cycle times, vendor compliance metrics, and spend deviations"}
                {activeTab === 'Knowledge Hub' && "Central repository for clauses, templates, policies, and playbooks"}
                {activeTab === 'Settings' && "Manage general settings, workflow logic bounds, security controls, and AI parameters"}
              </p>
            </div>
          </div>

          <div className="header-right">
            {/* Global Workspace Selector */}
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <span style={{fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)'}}>ACTIVE TENDER:</span>
              <select 
                className="workspace-selector" 
                value={selectedTenderId} 
                onChange={(e) => {
                  setSelectedTenderId(e.target.value);
                }}
              >
                {mockTenders.map(t => (
                  <option key={t.id} value={t.id}>{t.shortTitle} ({t.id.slice(-4)})</option>
                ))}
              </select>
            </div>

            {/* Global Search Bar */}
            <div className="search-box">
              <Search className="search-icon" size={16} />
              <input 
                type="text" 
                placeholder="Global intelligence search..." 
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
              />
            </div>

            {/* Notification Badge */}
            <button className="icon-btn" onClick={() => setNotifications(0)}>
              <Bell size={20} />
              {notifications > 0 && <span className="badge-number">{notifications}</span>}
            </button>

            {/* AI Copilot Toggle Button */}
            <button
              className={`icon-btn copilot-toggle-btn ${copilotOpen ? 'active' : ''}`}
              onClick={() => setCopilotOpen(!copilotOpen)}
              title={copilotOpen ? "Close AI Copilot" : "Open AI Copilot"}
            >
              {copilotOpen ? <PanelRightClose size={20} /> : <PanelRightOpen size={20} />}
              <span className="copilot-toggle-label">AI Copilot</span>
            </button>

            {/* User Profile */}
            <div className="user-profile">
              <div className="avatar">PA</div>
              <div className="user-info desktop-only">
                <span className="user-name">Procurement Agent</span>
                <span className="user-role">Corporate HQ</span>
              </div>
              <ChevronDown size={14} style={{color: '#64748B'}} className="desktop-only" />
            </div>
          </div>
        </header>

        {/* View Router Body */}
        <div className="view-body animate-fade-in">
          
          {/* ==================== MODULE 1: EXECUTIVE DASHBOARD ==================== */}
          {activeTab === 'Dashboard' && (
            <div>
              {/* Top Level KPIs */}
              <div className="kpi-row">
                <div className="kpi-card hover-scale" onClick={() => setActiveTab('Tender Workspace')}>
                  <div className="kpi-icon blue"><Building2 size={24} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Active Tenders</span>
                    <span className="kpi-value">128</span>
                    <span className="kpi-trend trend-up"><ArrowUpRight size={12} /> 12% vs last month</span>
                  </div>
                </div>
                <div className="kpi-card hover-scale" onClick={() => setActiveTab('Reports & Analytics')}>
                  <div className="kpi-icon orange"><Clock size={24} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Avg. Cycle Time</span>
                    <span className="kpi-value">18.6 Days</span>
                    <span className="kpi-trend trend-up"><ArrowUpRight size={12} /> 2.4 days saved</span>
                  </div>
                </div>
                <div className="kpi-card hover-scale" onClick={() => setActiveTab('Reports & Analytics')}>
                  <div className="kpi-icon green"><FileCheck size={24} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Compliance Avg.</span>
                    <span className="kpi-value">91.8%</span>
                    <span className="kpi-trend trend-up"><ArrowUpRight size={12} /> 1.5% increase</span>
                  </div>
                </div>
                <div className="kpi-card hover-scale" onClick={() => setActiveTab('Vendors & Risk')}>
                  <div className="kpi-icon red"><ShieldAlert size={24} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Risk Actions Flagged</span>
                    <span className="kpi-value">14 Tenders</span>
                    <span className="kpi-trend trend-down"><ArrowUpRight size={12} /> 3 new high risk</span>
                  </div>
                </div>
              </div>

              {/* Spend Analytics & Vendor Performance charts */}
              <div className="dashboard-grid">
                <div className="card" style={{gridColumn: 'span 8'}} onClick={() => setActiveTab('Reports & Analytics')}>
                  <div className="card-header">
                    <div className="card-title">
                      <BarChart3 size={18} />
                      Spend Analysis (in Crores)
                    </div>
                    <div className="card-subtitle">Last 6 Months Spend Flow (Click for Details)</div>
                  </div>
                  <div style={{height: 250}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={spendAnalysisData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                        <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                        <Line type="monotone" dataKey="total" stroke="#0C3E94" strokeWidth={2.5} name="Total Spend" activeDot={{ r: 8 }} />
                        <Line type="monotone" dataKey="approved" stroke="#10B981" strokeWidth={2} name="Approved Spend" />
                        <Line type="monotone" dataKey="review" stroke="#F59E0B" strokeWidth={2} name="Under Review" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="card" style={{gridColumn: 'span 4'}} onClick={() => setActiveTab('Reports & Analytics')}>
                  <div className="card-header">
                    <div className="card-title">
                      <Sparkles size={18} />
                      Category Breakdown
                    </div>
                    <div className="card-subtitle">FY 2024-25 Spend Distribution</div>
                  </div>
                  <div style={{height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categorySpendData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={75}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {categorySpendData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `₹ ${value} Cr`} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '6px', width: '130px'}}>
                      {categorySpendData.slice(0, 3).map((item, idx) => (
                        <div key={idx} style={{fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px'}}>
                          <div style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color}}></div>
                          <span style={{fontWeight: 500}}>{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{textAlign: 'center', fontSize: '12px', fontWeight: 600, color: 'var(--primary-color)', marginTop: '8px'}}>
                    Total Allocated: ₹ 9,220 Cr
                  </div>
                </div>
              </div>

              {/* Actionables & Recent activity row */}
              <div className="dashboard-grid">
                
                {/* Pending Actions */}
                <div className="card" style={{gridColumn: 'span 7'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <Clock size={18} />
                      Pending Procurement Decisions
                    </div>
                  </div>
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Tender ID</th>
                          <th>Category</th>
                          <th>Value</th>
                          <th>SLA Left</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockTenders.map(t => (
                          <tr key={t.id}>
                            <td 
                              style={{fontWeight: 600, color: 'var(--primary-color)', cursor: 'pointer'}}
                              onClick={() => {
                                setSelectedTenderId(t.id);
                                setActiveTab('Procurement Agent Console');
                              }}
                            >
                              {t.id}
                            </td>
                            <td>{t.category}</td>
                            <td>₹ {t.estimatedValue}</td>
                            <td>
                              <span className={`badge ${t.riskScore > 70 ? 'badge-danger' : 'badge-warning'}`}>
                                {t.riskScore > 70 ? '8 Hours' : '24 Hours'}
                              </span>
                            </td>
                            <td>
                              <button 
                                className="btn btn-primary" 
                                style={{padding: '4px 8px', fontSize: '11px'}}
                                onClick={() => {
                                  setSelectedTenderId(t.id);
                                  setActiveTab('Procurement Agent Console');
                                }}
                              >
                                Review Console
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* AI Insights Card */}
                <div className="card" style={{gridColumn: 'span 5'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <Sparkles size={18} />
                      AI Procurement Insights
                    </div>
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: '14px'}}>
                    <div 
                      style={{padding: '12px', borderRadius: '8px', borderLeft: '4px solid #3B82F6', backgroundColor: '#F8FAFC', fontSize: '12px', cursor: 'pointer'}}
                      onClick={() => {
                        setSelectedTenderId('SAIL/PROC/2024-25/1876');
                        setActiveTab('Procurement Agent Console');
                        handleCopilotSend("Summarize coal price drift risk guidelines");
                      }}
                    >
                      <div style={{fontWeight: 600, color: 'var(--text-dark)'}}>Coal Price Drift Detected</div>
                      <p style={{color: 'var(--text-muted)', marginTop: '4px'}}>Current market indexes show a 4.2% decrease in metallurgical coal. It is advised to finalize open bids for Tender ID: 1876 within 7 days.</p>
                    </div>
                    <div 
                      style={{padding: '12px', borderRadius: '8px', borderLeft: '4px solid #10B981', backgroundColor: '#F8FAFC', fontSize: '12px', cursor: 'pointer', marginTop: '10px'}}
                      onClick={() => {
                        setActiveTab('Reports & Analytics');
                        handleCopilotSend("Show cycle time optimization analysis");
                      }}
                    >
                      <div style={{fontWeight: 600, color: 'var(--text-dark)'}}>SLA Turnaround Optimization</div>
                      <p style={{color: 'var(--text-muted)', marginTop: '4px'}}>Automated OCR parsing has cut down commercial document review cycle time from 12 days to 6.3 days (47% improvement).</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== MODULE 2: TENDER WORKSPACE ==================== */}
          {activeTab === 'Tender Workspace' && (
            <div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
                <div style={{display: 'flex', gap: '8px'}}>
                  <button className="btn btn-primary"><Plus size={16} /> Create New Tender</button>
                  <button className="btn"><Filter size={16} /> Advanced Filters</button>
                </div>
                <div style={{fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center'}}>
                  Total Active Tenders: 3 Steel-Industry Scopes
                </div>
              </div>

              <div className="dashboard-grid">
                {mockTenders.map(t => (
                  <div key={t.id} className="card" style={{gridColumn: 'span 4'}}>
                    <div className="card-header">
                      <span className="badge badge-info">{t.category}</span>
                      <span className="badge badge-success">{t.status}</span>
                    </div>
                    <h3 style={{fontSize: '16px', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '8px'}}>{t.title}</h3>
                    
                    <div style={{display: 'flex', flexDirection: 'column', gap: '10px', margin: '14px 0', fontSize: '12px', color: 'var(--text-muted)'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between'}}>
                        <span>Tender ID:</span>
                        <strong style={{color: 'var(--text-dark)'}}>{t.id}</strong>
                      </div>
                      <div style={{display: 'flex', justifyContent: 'space-between'}}>
                        <span>Estimated Value:</span>
                        <strong style={{color: 'var(--text-dark)'}}>₹ {t.estimatedValue}</strong>
                      </div>
                      <div style={{display: 'flex', justifyContent: 'space-between'}}>
                        <span>AI Compliance Score:</span>
                        <strong style={{color: 'var(--status-success-text)'}}>{t.complianceScore}%</strong>
                      </div>
                      <div style={{display: 'flex', justifyContent: 'space-between'}}>
                        <span>Vendor Risk Rating:</span>
                        <strong style={{color: t.riskColor}}>{t.riskScore} ({t.riskLevel})</strong>
                      </div>
                    </div>

                    <div style={{marginTop: 'auto', display: 'flex', gap: '10px'}}>
                      <button 
                        className="btn btn-primary" 
                        style={{flexGrow: 1}}
                        onClick={() => {
                          setSelectedTenderId(t.id);
                          setActiveTab('Procurement Agent Console');
                        }}
                      >
                        Open Console
                      </button>
                      <button 
                        className="btn"
                        onClick={() => {
                          setSelectedTenderId(t.id);
                          setActiveTab('AI Document Intelligence');
                        }}
                      >
                        Review Docs
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== MODULE 3: PROCUREMENT AGENT CONSOLE (SCREENSHOT 1) ==================== */}
          {activeTab === 'Procurement Agent Console' && (
            <div>
              {/* Action Toolbar Header */}
              <div style={{display: 'flex', justifyContent: 'flex-end', gap: '12px', marginBottom: '20px'}}>
                <button 
                  className="btn btn-review" 
                  onClick={() => {
                    alert('Routing tender details to Executive Board review portal.');
                  }}
                >
                  <Sparkles size={16} /> Review
                </button>
                <button className="btn" onClick={() => alert('Generating PDF committee approval note...')}>
                  <FileText size={16} /> Generate Note
                </button>
                <button className="btn" onClick={() => alert('Exporting structured data payload in JSON format...')}>
                  <Download size={16} /> Export
                </button>
                <button className="btn btn-outline-danger" onClick={() => handleEscalate(currentTender.id)}>
                  <AlertTriangle size={16} /> Escalate
                </button>
              </div>

              {/* Grid matching Screenshot 1 */}
              <div className="dashboard-grid">
                
                {/* 1. Tender Snapshot Card */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <FolderOpen size={18} />
                      Tender Snapshot
                    </div>
                  </div>
                  
                  <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px'}}>
                      <div>
                        <div style={{color: 'var(--text-muted)', fontSize: '11px', fontWeight: 500}}>Tender No.</div>
                        <div style={{fontWeight: 600, color: 'var(--text-dark)'}}>{currentTender.id}</div>
                      </div>
                      <div>
                        <div style={{color: 'var(--text-muted)', fontSize: '11px', fontWeight: 500}}>Category</div>
                        <div style={{fontWeight: 600, color: 'var(--text-dark)'}}>{currentTender.category}</div>
                      </div>
                    </div>

                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px'}}>
                      <div>
                        <div style={{color: 'var(--text-muted)', fontSize: '11px', fontWeight: 500}}>Estimated Value</div>
                        <div style={{fontWeight: 600, color: 'var(--text-dark)'}}>₹ {currentTender.estimatedValue}</div>
                      </div>
                      <div>
                        <div style={{color: 'var(--text-muted)', fontSize: '11px', fontWeight: 500}}>Status</div>
                        <div>
                          <span className="badge badge-success">{currentTender.status}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px', borderTop: '1px solid var(--border-color)', paddingTop: '12px'}}>
                      <div>
                        <div style={{color: 'var(--text-muted)', fontSize: '11px', fontWeight: 500}}>Due Date</div>
                        <div style={{fontWeight: 600, color: 'var(--status-danger-text)'}}>{currentTender.dueDate}</div>
                        <div style={{fontSize: '11px', color: 'var(--text-muted)'}}>{currentTender.dueTime}</div>
                      </div>
                      <div>
                        <div style={{color: 'var(--text-muted)', fontSize: '11px', fontWeight: 500}}>Tender Type</div>
                        <div style={{fontWeight: 600, color: 'var(--text-dark)'}}>{currentTender.tenderType}</div>
                      </div>
                    </div>
                  </div>

                  <div style={{marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-color)'}}>
                    <a 
                      href="#view-details" 
                      onClick={(e) => { e.preventDefault(); setActiveTab('AI Document Intelligence'); }} 
                      style={{fontSize: '12px', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none'}}
                    >
                      View Tender Details <ArrowRight size={14} />
                    </a>
                  </div>
                </div>

                {/* 2. AI Summary Card */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <Sparkles size={18} />
                      AI Summary
                    </div>
                    <span style={{fontSize: '10px', color: 'var(--text-muted)'}}>Updated 10 mins ago</span>
                  </div>

                  <ul style={{display: 'flex', flexDirection: 'column', gap: '10px', listStyle: 'none', fontSize: '12.5px', color: 'var(--text-dark)'}}>
                    {currentTender.aiSummary.map((sum, index) => (
                      <li key={index} style={{position: 'relative', paddingLeft: '12px'}}>
                        <span style={{position: 'absolute', left: 0, top: '8px', width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--primary-color)'}}></span>
                        {sum}
                      </li>
                    ))}
                  </ul>

                  <div style={{marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-color)'}}>
                    <a 
                      href="#full-analysis" 
                      onClick={(e) => { e.preventDefault(); handleCopilotSend("Summarize compliance and audit metrics"); }}
                      style={{fontSize: '12px', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none'}}
                    >
                      View Full AI Analysis <ArrowRight size={14} />
                    </a>
                  </div>
                </div>

                {/* 3. Compliance Checklist Card */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <FileCheck size={18} />
                      Compliance Checklist
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 500}}>
                      <span>Overall Status</span>
                      <span className="badge badge-success">{currentTender.complianceScore}% Compliant</span>
                    </div>
                  </div>

                  <div className="checklist-list">
                    {currentTender.complianceChecklist.map((check) => (
                      <div className="checklist-item" key={check.id}>
                        <div className="checklist-info">
                          {check.status === 'Compliant' ? (
                            <CheckCircle2 size={16} className="success" />
                          ) : (
                            <AlertTriangle size={16} className="warning" />
                          )}
                          <span style={{color: 'var(--text-dark)', fontWeight: 500}}>{check.name}</span>
                        </div>
                        <span className={`checklist-status ${check.status === 'Compliant' ? 'trend-up' : 'trend-down'}`}>
                          {check.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-color)'}}>
                    <a 
                      href="#compliance-details"
                      onClick={(e) => { e.preventDefault(); handleCopilotSend("List compliance details and gaps"); }}
                      style={{fontSize: '12px', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none'}}
                    >
                      View Compliance Details <ArrowRight size={14} />
                    </a>
                  </div>
                </div>

                {/* 4. Vendor Risk Card */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <ShieldAlert size={18} />
                      Vendor Risk
                    </div>
                  </div>

                  <div style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
                    {/* Ring gauge SVG representation */}
                    <div className="risk-gauge-container">
                      <svg width="110" height="110" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="45" fill="none" stroke="#F1F5F9" strokeWidth="8" />
                        <circle
                          cx="60"
                          cy="60"
                          r="45"
                          fill="none"
                          stroke={currentTender.riskColor}
                          strokeWidth="8"
                          strokeDasharray={282.7}
                          strokeDashoffset={282.7 * (1 - currentTender.vendorRisk.score / 100)}
                          strokeLinecap="round"
                          transform="rotate(-90 60 60)"
                        />
                      </svg>
                      <div className="risk-gauge-text">
                        <span className="risk-gauge-score">{currentTender.vendorRisk.score}</span>
                        <span className="risk-gauge-label" style={{fontSize: '8px'}}>{currentTender.vendorRisk.level.split(' ')[0]}</span>
                      </div>
                    </div>

                    <div style={{display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px'}}>
                      <div style={{fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px'}}>Risk Indicators:</div>
                      {currentTender.vendorRisk.flags.slice(0, 3).map((f, idx) => (
                        <div key={idx} style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                          <div style={{
                            width: '8px', 
                            height: '8px', 
                            borderRadius: '50%', 
                            backgroundColor: f.status === 'Success' ? 'var(--status-success-text)' : (f.status === 'Warning' ? 'var(--status-warning-text)' : 'var(--status-danger-text)')
                          }}></div>
                          <span style={{color: 'var(--text-dark)'}}>{f.label}:</span>
                          <span style={{fontWeight: 600}}>{f.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-color)'}}>
                    <a 
                      href="#vendor-details" 
                      onClick={(e) => { e.preventDefault(); setActiveTab('Vendors & Risk'); }}
                      style={{fontSize: '12px', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none'}}
                    >
                      View Vendor Risk Profile <ArrowRight size={14} />
                    </a>
                  </div>
                </div>

                {/* 5. Committee Note Card */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <FileText size={18} />
                      Committee Note / Recommendation
                    </div>
                  </div>

                  <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                    <div style={{fontSize: '11px', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between'}}>
                      <span>Draft Committee Note</span>
                      <span className="badge badge-info" style={{padding: '2px 6px', fontSize: '9px'}}>Generated by AI</span>
                    </div>

                    {isEditingNote ? (
                      <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
                        <textarea
                          style={{
                            width: '100%',
                            height: '110px',
                            padding: '8px',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--primary-color)',
                            fontSize: '12px',
                            fontFamily: 'inherit',
                            outline: 'none',
                            resize: 'none'
                          }}
                          value={tempNoteText}
                          onChange={(e) => setTempNoteText(e.target.value)}
                        />
                        <div style={{display: 'flex', gap: '8px', justifyContent: 'flex-end'}}>
                          <button className="btn" style={{padding: '3px 8px', fontSize: '11px'}} onClick={() => setIsEditingNote(false)}>Cancel</button>
                          <button className="btn btn-primary" style={{padding: '3px 8px', fontSize: '11px'}} onClick={handleSaveNote}>Save Changes</button>
                        </div>
                      </div>
                    ) : (
                      <p style={{
                        fontSize: '12px', 
                        lineHeight: '1.45', 
                        color: 'var(--text-dark)', 
                        maxHeight: '110px', 
                        overflowY: 'auto',
                        padding: '8px',
                        backgroundColor: '#F8FAFC',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)'
                      }}>
                        {committeeNotes[selectedTenderId]}
                      </p>
                    )}
                  </div>

                  <div style={{marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between'}}>
                    {!isEditingNote && (
                      <a 
                        href="#edit-note" 
                        onClick={(e) => { e.preventDefault(); setIsEditingNote(true); }}
                        style={{fontSize: '12px', fontWeight: 600, color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none'}}
                      >
                        Edit Note <Edit size={12} />
                      </a>
                    )}
                    <span style={{fontSize: '10px', color: 'var(--text-muted)', alignSelf: 'center'}}>Today, 10:35 AM</span>
                  </div>
                </div>

                {/* 6. Highlights for Approval Card */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <Sparkles size={18} />
                      Highlights for Approval
                    </div>
                  </div>

                  <div style={{display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px'}}>
                    {currentTender.highlights.map((h, idx) => (
                      <div key={idx} style={{display: 'flex', gap: '8px', alignItems: 'flex-start'}}>
                        {h.type === 'success' ? (
                          <Check size={16} style={{color: 'var(--status-success-text)', flexShrink: 0, marginTop: '2px'}} />
                        ) : (
                          <AlertTriangle size={16} style={{color: 'var(--status-warning-text)', flexShrink: 0, marginTop: '2px'}} />
                        )}
                        <span style={{color: 'var(--text-dark)'}}>{h.text}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-color)'}}>
                    <button 
                      className="btn btn-primary" 
                      style={{width: '100%', fontSize: '12px', padding: '6px'}}
                      onClick={() => handleApprove(currentTender.id)}
                    >
                      Send for Committee Approval
                    </button>
                  </div>
                </div>

              </div>

              {/* Bottom Metadata bar matching screenshot 1 */}
              <div className="footer-metadata-bar">
                <div className="footer-item">
                  <span className="footer-item-label">Created By</span>
                  <span className="footer-item-val">{currentTender.createdBy}</span>
                </div>
                <div className="footer-item">
                  <span className="footer-item-label">Created On</span>
                  <span className="footer-item-val">{currentTender.createdOn}</span>
                </div>
                <div className="footer-item">
                  <span className="footer-item-label">Last Updated</span>
                  <span className="footer-item-val">{currentTender.lastUpdated}</span>
                </div>
              </div>

            </div>
          )}

          {/* ==================== MODULE 4: AI DOCUMENT INTELLIGENCE (SCREENSHOT 3) ==================== */}
          {activeTab === 'AI Document Intelligence' && (
            <div className="doc-intel-grid">
              
              {/* Left Column: Repository & Clause Extraction */}
              <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                
                {/* 1. Document Upload / Repository */}
                <div className="card" style={{flexGrow: 0}}>
                  <div className="card-header">
                    <div className="card-title">
                      <FolderOpen size={16} />
                      1. Document Upload / Repository
                    </div>
                  </div>

                  <div className="upload-dropzone" onClick={triggerSimulatedOCR}>
                    <Cpu size={28} style={{color: ocrStatus === 'Running' ? 'var(--primary-color)' : 'var(--text-muted)', animation: ocrStatus === 'Running' ? 'spin 1.5s linear infinite' : 'none'}} />
                    {ocrStatus === 'Running' ? (
                      <div style={{width: '100%'}}>
                        <div style={{fontSize: '11px', fontWeight: 600, color: 'var(--primary-color)', marginBottom: '4px'}}>Running OCR & Layout Parsing ({ocrProgress}%)</div>
                        <div style={{width: '100%', height: '4px', backgroundColor: '#E2E8F0', borderRadius: '2px', overflow: 'hidden'}}>
                          <div style={{width: `${ocrProgress}%`, height: '100%', backgroundColor: 'var(--primary-color)', transition: 'width 0.4s'}}></div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div style={{fontSize: '12px', fontWeight: 500, color: 'var(--text-dark)'}}>Drag & drop tender files here or <span style={{color: 'var(--primary-color)', fontWeight: 600}}>Browse Files</span></div>
                        <span style={{fontSize: '10px', color: 'var(--text-muted)'}}>Supports PDF, DOCX, scan images up to 50MB</span>
                      </>
                    )}
                  </div>

                  <div style={{display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px'}}>
                    <div style={{fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase'}}>Recent Documents</div>
                    {tenderDocs[selectedTenderId]?.map((doc, idx) => (
                      <div 
                        key={idx} 
                        className="document-item"
                        onClick={() => alert(`Showing preview for document: ${doc.name}`)}
                      >
                        <div style={{overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '140px'}}>
                          {doc.name}
                        </div>
                        <span className={`badge ${doc.status === 'Processed' ? 'badge-success' : (doc.status === 'Processing' ? 'badge-warning' : 'badge-info')}`}>
                          {doc.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Clause Extraction */}
                <div className="card" style={{flexGrow: 1}}>
                  <div className="card-header">
                    <div className="card-title">
                      <FileText size={16} />
                      3. Clause Extraction
                    </div>
                  </div>
                  <div className="table-container" style={{maxHeight: '300px', overflowY: 'auto'}}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Clause</th>
                          <th>Text Excerpt</th>
                          <th>Confidence</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentTender.clauses.map(clause => (
                          <tr 
                            key={clause.id} 
                            className={`clause-row ${selectedClauseId === clause.id ? 'active' : ''}`}
                            onClick={() => setSelectedClauseId(clause.id)}
                          >
                            <td style={{fontWeight: 600}}>{clause.id} {clause.name}</td>
                            <td style={{fontSize: '11px', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '120px'}}>
                              {clause.text}
                            </td>
                            <td>
                              <span className="badge badge-success">{clause.confidence}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

              {/* Middle Column: Summary, Search, Citations, Insights */}
              <div style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                
                {/* 2. OCR & Extraction Summary */}
                <div className="card">
                  <div className="card-header">
                    <div className="card-title">
                      <Sparkles size={16} />
                      2. OCR & Extraction Summary
                    </div>
                  </div>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', textAlign: 'center'}}>
                    <div style={{padding: '8px', background: '#F8FAFC', borderRadius: '6px'}}>
                      <div style={{fontSize: '18px', fontWeight: 700, color: 'var(--text-dark)'}}>128 / 128</div>
                      <div style={{fontSize: '9px', color: 'var(--text-muted)'}}>Pages Processed</div>
                    </div>
                    <div style={{padding: '8px', background: '#F8FAFC', borderRadius: '6px'}}>
                      <div style={{fontSize: '18px', fontWeight: 700, color: 'var(--text-dark)'}}>18</div>
                      <div style={{fontSize: '9px', color: 'var(--text-muted)'}}>Tables Detected</div>
                    </div>
                    <div style={{padding: '8px', background: '#F8FAFC', borderRadius: '6px'}}>
                      <div style={{fontSize: '18px', fontWeight: 700, color: 'var(--text-dark)'}}>96</div>
                      <div style={{fontSize: '9px', color: 'var(--text-muted)'}}>Clauses Extracted</div>
                    </div>
                  </div>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginTop: '12px'}}>
                    <span>Model: SAIL IDP v2.1 (Layout + OCR)</span>
                    <span>Language: English</span>
                  </div>
                </div>

                {/* 4. Semantic Search / Ask Documents */}
                <div className="card">
                  <div className="card-header">
                    <div className="card-title">
                      <Search size={16} />
                      4. Semantic Search / Ask Documents
                    </div>
                  </div>
                  <div style={{display: 'flex', gap: '8px'}}>
                    <input 
                      type="text" 
                      placeholder="What are the payment terms in the agreement?" 
                      className="workspace-selector" 
                      style={{flexGrow: 1}}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCopilotSend(e.target.value);
                      }}
                    />
                    <button className="btn btn-primary" onClick={() => handleCopilotSend("Explain payment terms in detail")}>Search</button>
                  </div>
                  <div style={{padding: '10px', background: '#EFF6FF', borderRadius: '6px', fontSize: '11px', color: 'var(--primary-hover)', border: '1px solid #BFDBFE', marginTop: '10px'}}>
                    <strong>AI Answer Preview:</strong> "Payment shall be settled within 30 days from the invoice date based on the extracted section 4.2."
                  </div>
                </div>

                {/* 5. Citations / Source Evidence */}
                <div className="card" style={{flexGrow: 1}}>
                  <div className="card-header">
                    <div className="card-title">
                      <FileCheck size={16} />
                      5. Citations / Source Evidence
                    </div>
                  </div>
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Document</th>
                          <th>Sec / Page</th>
                          <th>Snippet</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentTender.citations.map((c, idx) => (
                          <tr key={idx}>
                            <td style={{fontSize: '11px', fontWeight: 500, color: 'var(--primary-color)'}}>{c.doc.slice(0, 16)}...</td>
                            <td style={{fontSize: '11px'}}>{c.clause} | p. {c.page}</td>
                            <td style={{fontSize: '11px', color: 'var(--text-muted)', fontStyle: 'italic'}}>{c.text}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Extraction Insights */}
                <div className="card">
                  <div className="card-header">
                    <div className="card-title">Extraction Insights</div>
                  </div>
                  <div style={{fontSize: '11px', display: 'flex', flexDirection: 'column', gap: '6px'}}>
                    <div style={{display: 'flex', gap: '6px', alignItems: 'center'}}><Check size={14} color="green" /> High confidence across key clauses.</div>
                    <div style={{display: 'flex', gap: '6px', alignItems: 'center'}}><AlertTriangle size={14} color="orange" /> 2 clauses flagged for manual review due to low confidence.</div>
                  </div>
                </div>

              </div>

              {/* Right Column: 6. Document Preview / Excerpt Viewer */}
              <div className="card" style={{padding: '0px', overflow: 'hidden'}}>
                <div className="copilot-header" style={{borderRadius: '16px 16px 0 0'}}>
                  <div className="copilot-title">
                    <FileText size={16} />
                    6. Document Preview / Excerpt Viewer
                  </div>
                  <span style={{fontSize: '11px'}}>Page 4 of 12</span>
                </div>
                
                <div style={{padding: '20px', overflowY: 'auto', height: '100%'}}>
                  <div style={{textAlign: 'center', color: 'var(--text-muted)', fontSize: '11px', borderBottom: '1px dashed var(--border-color)', paddingBottom: '10px', marginBottom: '16px'}}>
                    Previewing: <strong>Supply Agreement - ABC Pvt Ltd.pdf</strong>
                  </div>

                  <div style={{fontFamily: 'monospace', fontSize: '12px', lineHeight: '1.6', color: '#1E293B', display: 'flex', flexDirection: 'column', gap: '16px'}}>
                    <div>
                      <strong style={{color: 'var(--primary-color)'}}>4. PAYMENT TERMS</strong>
                      <div className={`preview-highlight ${selectedClauseId === '4.2' ? 'active' : ''}`} onClick={() => setSelectedClauseId('4.2')}>
                        4.1 Prices shall be as per the Purchase Order issued by SAIL.
                        <br /><br />
                        4.2 Payment shall be made within 30 days from the date of receipt of invoice, subject to satisfactory delivery and acceptance of goods.
                      </div>
                    </div>

                    <div>
                      <strong style={{color: 'var(--primary-color)'}}>5. DELIVERY</strong>
                      <div className={`preview-highlight ${selectedClauseId === '3.1' ? 'active' : ''}`} onClick={() => setSelectedClauseId('3.1')}>
                        5.1 The Supplier shall deliver the Goods within 30 days from the date of Purchase Order at the destination notified by SAIL.
                      </div>
                    </div>

                    <div>
                      <strong style={{color: 'var(--primary-color)'}}>6. TERMINATION</strong>
                      <div className={`preview-highlight ${selectedClauseId === '6.1' ? 'active' : ''}`} onClick={() => setSelectedClauseId('6.1')}>
                        6.1 Either party may terminate this Agreement by giving 30 days written notice to the other party in case of material breach.
                      </div>
                    </div>

                    <div>
                      <strong style={{color: 'var(--primary-color)'}}>8. INDEMNITY</strong>
                      <div className={`preview-highlight ${selectedClauseId === '8.3' ? 'active' : ''}`} onClick={() => setSelectedClauseId('8.3')}>
                        8.3 The Supplier shall indemnify and hold harmless SAIL from and against any third-party claims arising out of contract breach.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ==================== MODULE 5: VENDOR INTELLIGENCE & RISK ==================== */}
          {activeTab === 'Vendors & Risk' && (
            <div>
              <div className="dashboard-grid">
                
                {/* Vendor Scorecard Summary */}
                <div className="card" style={{gridColumn: 'span 8'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <Building2 size={18} />
                      Vendor Assessment Scorecard
                    </div>
                  </div>
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Rank</th>
                          <th>Vendor Name</th>
                          <th>SLA / Delivery</th>
                          <th>Quality Score</th>
                          <th>Risk Score</th>
                          <th>Performance Rating</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topVendors.map(v => (
                          <tr key={v.rank}>
                            <td style={{fontWeight: 600}}>{v.rank}</td>
                            <td style={{fontWeight: 600, color: 'var(--primary-color)'}}>{v.name}</td>
                            <td>96.2%</td>
                            <td>94.8%</td>
                            <td>
                              <span className={`badge ${v.score > 85 ? 'badge-success' : 'badge-warning'}`}>
                                {v.score}/100
                              </span>
                            </td>
                            <td>
                              <span style={{color: v.statusColor, fontWeight: 600}}>{v.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Risk Parameters */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <ShieldAlert size={18} />
                      AI Risk Indicators
                    </div>
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13px'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>
                      <span style={{color: 'var(--text-muted)'}}>Active Litigations:</span>
                      <strong style={{color: 'var(--status-warning-text)'}}>3 Disputes Pending</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>
                      <span style={{color: 'var(--text-muted)'}}>Credit Score Check:</span>
                      <strong style={{color: 'var(--status-success-text)'}}>Excellent (AAA Rating)</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>
                      <span style={{color: 'var(--text-muted)'}}>Delivery Delays (12m):</span>
                      <strong style={{color: 'var(--status-danger-text)'}}>5 Incidents Flagged</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', paddingBottom: '4px'}}>
                      <span style={{color: 'var(--text-muted)'}}>Subcontractor Risk:</span>
                      <strong style={{color: 'var(--text-dark)'}}>Low Exposure</strong>
                    </div>
                    
                    <button 
                      className="btn btn-primary" 
                      style={{marginTop: '10px'}}
                      onClick={() => handleCopilotSend("List litigation details for Tata Steel Mining")}
                    >
                      Audit Top Vendor Risks
                    </button>
                  </div>
                </div>

              </div>

              {/* Historical contracts list */}
              <div className="card">
                <div className="card-header">
                  <div className="card-title">Historical Steel Plant Contracts</div>
                </div>
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Contract No.</th>
                        <th>Scope of Supply</th>
                        <th>Steel Plant Location</th>
                        <th>Vendor Partner</th>
                        <th>Settled Value</th>
                        <th>SLA Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{fontWeight: 600}}>SAIL/CONT/2023/1042</td>
                        <td>Imported Hard Coking Coal</td>
                        <td>Visakhapatnam Port / Steel Plant</td>
                        <td>Tata Steel Mining Ltd.</td>
                        <td>₹ 142.10 Cr</td>
                        <td><span className="badge badge-success">Completed</span></td>
                      </tr>
                      <tr>
                        <td style={{fontWeight: 600}}>SAIL/CONT/2023/0955</td>
                        <td>Iron Ore Fines (High Grade)</td>
                        <td>Bokaro Steel Plant</td>
                        <td>Orissa Mining Corp</td>
                        <td>₹ 88.40 Cr</td>
                        <td><span className="badge badge-success">Completed</span></td>
                      </tr>
                      <tr>
                        <td style={{fontWeight: 600}}>SAIL/CONT/2022/1120</td>
                        <td>Blast Furnace Refractory overhaul</td>
                        <td>Bhilai Steel Plant</td>
                        <td>JSW Steel Ltd.</td>
                        <td>₹ 36.80 Cr</td>
                        <td><span className="badge badge-warning">Under Review</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ==================== MODULE 6: WORKFLOW DASHBOARD (SCREENSHOT 2) ==================== */}
          {activeTab === 'Approvals & Workflow' && (
            <div>
              {/* Top Overview Cards matching Screenshot 2 */}
              <div className="kpi-row">
                <div className="kpi-card">
                  <div className="kpi-icon blue"><GitBranch size={22} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Active Workflows</span>
                    <span className="kpi-value">128</span>
                    <span className="kpi-trend trend-up"><ArrowUpRight size={12} /> 12% vs yesterday</span>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-icon orange"><User size={22} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Pending Approvals</span>
                    <span className="kpi-value">{workflowQueue.length}</span>
                    <span className="kpi-trend trend-up"><ArrowUpRight size={12} /> 8% vs yesterday</span>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-icon red"><Clock size={22} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Breached SLA</span>
                    <span className="kpi-value">7</span>
                    <span className="kpi-trend trend-down"><ArrowUpRight size={12} /> 1 vs yesterday</span>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-icon red"><AlertTriangle size={22} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Escalations</span>
                    <span className="kpi-value">5</span>
                    <span className="kpi-trend trend-down"><ArrowUpRight size={12} /> 1 vs yesterday</span>
                  </div>
                </div>
              </div>

              {/* Approval Queue & Exceptions matching Screenshot 2 */}
              <div className="dashboard-grid">
                
                {/* Approval Queue */}
                <div className="card" style={{gridColumn: 'span 8'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <User size={18} />
                      Approval Queue
                    </div>
                    <span style={{fontSize: '11px', color: 'var(--primary-color)', fontWeight: 600, cursor: 'pointer'}}>View All &rarr;</span>
                  </div>

                  {workflowQueue.length === 0 ? (
                    <div style={{textAlign: 'center', padding: '40px', color: 'var(--text-muted)'}}>
                      <CheckCircle2 size={32} color="green" style={{margin: '0 auto 10px'}} />
                      Approval queue empty. All workflow actions settled!
                    </div>
                  ) : (
                    <div className="table-container">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Tender ID</th>
                            <th>Approver</th>
                            <th>Stage</th>
                            <th>Due Time</th>
                            <th>Priority</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {workflowQueue.map(item => (
                            <tr key={item.id}>
                              <td style={{fontWeight: 600, color: 'var(--primary-color)'}}>{item.id}</td>
                              <td>{item.approver}</td>
                              <td>{item.stage}</td>
                              <td>{item.dueTime}</td>
                              <td>
                                <span className={`badge ${item.priority === 'High' ? 'badge-danger' : (item.priority === 'Medium' ? 'badge-warning' : 'badge-success')}`}>
                                  {item.priority}
                                </span>
                              </td>
                              <td>
                                <div style={{display: 'flex', gap: '6px'}}>
                                  <button 
                                    className="btn btn-primary" 
                                    style={{padding: '4px 8px', fontSize: '11px'}}
                                    onClick={() => handleApprove(item.id)}
                                  >
                                    Approve
                                  </button>
                                  <button 
                                    className="btn btn-outline-danger" 
                                    style={{padding: '4px 8px', fontSize: '11px'}}
                                    onClick={() => handleEscalate(item.id)}
                                  >
                                    Escalate
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Exceptions */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <AlertTriangle size={18} />
                      Exceptions
                    </div>
                    <span style={{fontSize: '11px', color: 'var(--primary-color)', fontWeight: 600, cursor: 'pointer'}}>View All &rarr;</span>
                  </div>

                  <div style={{display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '250px', overflowY: 'auto'}}>
                    {exceptions.map((ex, idx) => (
                      <div 
                        key={idx} 
                        style={{display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#FFFDF9', border: '1px solid #FEF3C7', borderRadius: '8px', fontSize: '12px', cursor: 'pointer'}}
                        onClick={() => {
                          setSelectedTenderId(ex.id);
                          setActiveTab('Procurement Agent Console');
                        }}
                        title="Click to view in Agent Console"
                      >
                        <div>
                          <div style={{fontWeight: 600, color: 'var(--text-dark)'}}>{ex.title}</div>
                          <span style={{color: 'var(--text-muted)', fontSize: '10px'}}>Tender: {ex.id}</span>
                        </div>
                        <span className={`badge ${ex.priority === 'High' ? 'badge-danger' : 'badge-warning'}`} style={{height: 'fit-content'}}>
                          {ex.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Bottom SLA Monitoring, Actions, and Audit Trail matching Screenshot 2 */}
              <div className="dashboard-grid">
                
                {/* SLA Monitoring */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <Clock size={18} />
                      SLA Monitoring
                    </div>
                    <span style={{fontSize: '11px', color: 'var(--primary-color)', fontWeight: 600, cursor: 'pointer'}}>View All &rarr;</span>
                  </div>

                  <div style={{display: 'flex', flexDirection: 'column', gap: '14px'}}>
                    <div style={{fontSize: '12px'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '4px'}}>
                        <span>Technical Evaluation</span>
                        <strong>85%</strong>
                      </div>
                      <div className="progress-bar-bg"><div className="progress-bar-fill success" style={{width: '85%'}}></div></div>
                    </div>
                    <div style={{fontSize: '12px'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '4px'}}>
                        <span>Commercial Evaluation</span>
                        <strong>72%</strong>
                      </div>
                      <div className="progress-bar-bg"><div className="progress-bar-fill warning" style={{width: '72%'}}></div></div>
                    </div>
                    <div style={{fontSize: '12px'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '4px'}}>
                        <span>Finance Approval</span>
                        <strong>48%</strong>
                      </div>
                      <div className="progress-bar-bg"><div className="progress-bar-fill danger" style={{width: '48%'}}></div></div>
                    </div>
                    <div style={{fontSize: '12px'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '4px'}}>
                        <span>Legal & Contractual</span>
                        <strong>93%</strong>
                      </div>
                      <div className="progress-bar-bg"><div className="progress-bar-fill success" style={{width: '93%'}}></div></div>
                    </div>
                  </div>
                  <div style={{display: 'flex', gap: '12px', marginTop: '16px', fontSize: '10px', justifyContent: 'space-between'}}>
                    <span style={{display: 'flex', alignItems: 'center', gap: '4px'}}><div style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--status-success-text)'}}></div> On Track (&ge; 80%)</span>
                    <span style={{display: 'flex', alignItems: 'center', gap: '4px'}}><div style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--status-warning-text)'}}></div> At Risk (50-79%)</span>
                    <span style={{display: 'flex', alignItems: 'center', gap: '4px'}}><div style={{width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--status-danger-text)'}}></div> Breached (&lt; 50%)</span>
                  </div>
                </div>

                {/* Pending Actions */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <Clock size={18} />
                      Pending Actions
                    </div>
                    <span style={{fontSize: '11px', color: 'var(--primary-color)', fontWeight: 600, cursor: 'pointer'}}>View All &rarr;</span>
                  </div>
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Owner</th>
                          <th>Next Step</th>
                          <th>Aging</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{fontWeight: 600}}>Amit Kumar</td>
                          <td>Approve Technical Eval</td>
                          <td style={{color: 'var(--status-danger-text)', fontWeight: 600}}>1h 20m</td>
                        </tr>
                        <tr>
                          <td style={{fontWeight: 600}}>Neha Singh</td>
                          <td>Review Commercial Terms</td>
                          <td style={{color: 'var(--status-warning-text)', fontWeight: 600}}>2h 35m</td>
                        </tr>
                        <tr>
                          <td style={{fontWeight: 600}}>Rakesh Verma</td>
                          <td>Verify Financial Comp</td>
                          <td style={{color: 'var(--status-danger-text)', fontWeight: 600}}>5h 10m</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Audit Trail / Recent Activity */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">
                      <Clock size={18} />
                      Audit Trail / Recent Activity
                    </div>
                    <span style={{fontSize: '11px', color: 'var(--primary-color)', fontWeight: 600, cursor: 'pointer'}}>View All &rarr;</span>
                  </div>

                  <div className="timeline" style={{maxHeight: '160px', overflowY: 'auto'}}>
                    {auditTrail.map((log, idx) => (
                      <div className="timeline-item" key={idx}>
                        <div className="timeline-dot"></div>
                        <span className="timeline-date">{log.date}</span>
                        <p className="timeline-desc">
                          <strong>{log.user}</strong> {log.action} {log.tenderId && `(Tender ID: ${log.tenderId})`}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ==================== MODULE 7: REPORTS & ANALYTICS (SCREENSHOT 5) ==================== */}
          {activeTab === 'Reports & Analytics' && (
            <div>
              {/* Top toolbar */}
              <div style={{display: 'flex', justifyContent: 'flex-end', gap: '12px', marginBottom: '20px'}}>
                <button className="btn" onClick={() => alert('Exporting monthly procurement analytics PDF report...')}>
                  <Download size={16} /> Export Report
                </button>
                <button className="btn" onClick={() => alert('Opening report scheduler rules panel...')}>
                  <Calendar size={16} /> Schedule
                </button>
                <button className="btn btn-primary" onClick={() => alert('Sharing report credentials via workspace secure email...')}>
                  Share
                </button>
              </div>

              {/* KPIs matching Screenshot 5 */}
              <div className="kpi-row">
                <div className="kpi-card">
                  <div className="kpi-icon blue"><FileText size={22} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Total Tenders</span>
                    <span className="kpi-value">128</span>
                    <span className="kpi-trend trend-up"><ArrowUpRight size={12} /> 18% vs last 30 days</span>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-icon orange"><User size={22} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Active Evaluations</span>
                    <span className="kpi-value">54</span>
                    <span className="kpi-trend trend-up"><ArrowUpRight size={12} /> 12% vs last 30 days</span>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-icon green"><CheckCircle2 size={22} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">On-Time Completion %</span>
                    <span className="kpi-value">93%</span>
                    <span className="kpi-trend trend-up"><ArrowUpRight size={12} /> 6 pp vs last 30 days</span>
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-icon blue"><Building2 size={22} /></div>
                  <div className="kpi-details">
                    <span className="kpi-label">Spend Under Review</span>
                    <span className="kpi-value">₹ 1,245 Cr</span>
                    <span className="kpi-trend trend-down"><ArrowUpRight size={12} /> 8% vs last 30 days</span>
                  </div>
                </div>
              </div>

              {/* Charts grid matching Screenshot 5 */}
              <div className="dashboard-grid">
                
                {/* Spend Analysis Chart */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">Spend Analysis (in Crores)</div>
                    <span style={{fontSize: '11px', color: 'var(--text-muted)'}}>Last 6 Months</span>
                  </div>
                  <div style={{height: 200}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={spendAnalysisData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} />
                        <YAxis stroke="#94A3B8" fontSize={9} />
                        <Tooltip />
                        <Line type="monotone" dataKey="total" stroke="var(--primary-color)" strokeWidth={2} name="Total" />
                        <Line type="monotone" dataKey="approved" stroke="#10B981" strokeWidth={1.5} name="Approved" />
                        <Line type="monotone" dataKey="review" stroke="#EF4444" strokeWidth={1.5} name="Under Review" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Category-wise Spend Donut */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">Category-wise Spend (in Crores)</div>
                  </div>
                  <div style={{height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categorySpendData}
                          innerRadius={45}
                          outerRadius={65}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {categorySpendData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '4px', width: '120px', fontSize: '10px'}}>
                      {categorySpendData.map((item, idx) => (
                        <div key={idx} style={{display: 'flex', justifyContent: 'space-between'}}>
                          <span style={{color: 'var(--text-muted)'}}>{item.name}</span>
                          <strong style={{color: 'var(--text-dark)'}}>{item.percentage}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Top 5 Vendor Performance Table */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">Vendor Performance (Top 5)</div>
                  </div>
                  <div className="table-container">
                    <table className="data-table" style={{fontSize: '11px'}}>
                      <thead>
                        <tr>
                          <th>Vendor</th>
                          <th>Score</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topVendors.map(v => (
                          <tr key={v.rank}>
                            <td style={{fontWeight: 600}}>{v.name}</td>
                            <td>{v.score}</td>
                            <td style={{color: v.statusColor, fontWeight: 600}}>{v.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

              {/* Cycle times & Insights matching screenshot 5 */}
              <div className="dashboard-grid">
                
                {/* Cycle times LineChart */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">SLA / Cycle Time Trends</div>
                    <span style={{fontSize: '11px', color: 'var(--text-muted)'}}>Last 6 Months</span>
                  </div>
                  <div style={{height: 180}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={cycleTimeTrendsData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" stroke="#94A3B8" fontSize={9} />
                        <YAxis stroke="#94A3B8" fontSize={9} />
                        <Tooltip />
                        <Line type="monotone" dataKey="cycle" stroke="var(--primary-color)" strokeWidth={2} name="Cycle Time" />
                        <Line type="monotone" dataKey="evaluation" stroke="#0284C7" strokeWidth={1.5} name="Eval Cycle" />
                        <Line type="monotone" dataKey="turnaround" stroke="#10B981" strokeWidth={1.5} name="PO Turnaround" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Compliance insights */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">Compliance & Exceptions Insights</div>
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px'}}>
                      <span>Compliant Tenders:</span>
                      <strong style={{color: 'var(--status-success-text)'}}>110 (86%)</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px'}}>
                      <span>Minor Exceptions:</span>
                      <strong style={{color: 'var(--status-warning-text)'}}>12 (9%)</strong>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'space-between', paddingBottom: '4px'}}>
                      <span>Major Exceptions:</span>
                      <strong style={{color: 'var(--status-danger-text)'}}>6 (5%)</strong>
                    </div>
                    <button className="btn btn-outline-danger" style={{padding: '4px', fontSize: '11px', marginTop: '10px'}} onClick={() => setActiveTab('Approvals & Workflow')}>View Exception Report</button>
                  </div>
                </div>

                {/* Key Highlights */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">Key Highlights</div>
                  </div>
                  <ul style={{fontSize: '11px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'none'}}>
                    <li>&bull; Spend increased by 12% compared to last 6 months, driven by higher raw material volumes.</li>
                    <li>&bull; 93% of tenders completed on time, up 6 percentage points vs last 30 days.</li>
                    <li>&bull; Raw Materials category accounts for 34% of total spend in last 6 months.</li>
                    <li>&bull; 6 major exceptions require immediate attention to ensure compliance.</li>
                  </ul>
                </div>

              </div>

            </div>
          )}

          {/* ==================== MODULE 8: KNOWLEDGE HUB (SCREENSHOT 4) ==================== */}
          {activeTab === 'Knowledge Hub' && (
            <div>
              {/* Ask Input Bar */}
              <div className="kh-ask-section">
                <div style={{fontSize: '13px', color: 'var(--text-muted)'}}>Ask anything about clauses, policies, templates, or playbooks...</div>
                <div className="kh-search-bar">
                  <Search size={18} />
                  <input 
                    type="text" 
                    placeholder="E.g. Show LD clauses related to delay damages, GCC Revision 9 policies..." 
                    value={khSearch}
                    onChange={(e) => setKhSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCopilotSend(e.target.value);
                    }}
                  />
                  <button onClick={() => handleCopilotSend("Search knowledge hub for: " + khSearch)}>Ask AI</button>
                </div>
                <div style={{display: 'flex', gap: '8px', alignItems: 'center', fontSize: '11px', color: 'var(--text-muted)'}}>
                  <span>Examples:</span>
                  <span className="copilot-prompt-btn" style={{padding: '2px 8px'}} onClick={() => handleCopilotSend("Show LD clauses related to delay damages")}>Show LD clauses related to delay damages</span>
                  <span className="copilot-prompt-btn" style={{padding: '2px 8px'}} onClick={() => handleCopilotSend("Latest GCC revision policy changes")}>Latest GCC revision</span>
                  <span className="copilot-prompt-btn" style={{padding: '2px 8px'}} onClick={() => handleCopilotSend("Payment terms for supply contracts standard format")}>Payment terms for supply contracts</span>
                </div>
              </div>

              {/* Featured Cards */}
              <div className="featured-knowledge-grid">
                <div className="fk-card" onClick={() => handleCopilotSend("List items in Clause Library")}>
                  <div className="fk-icon"><BookOpen size={16} /></div>
                  <span className="fk-num">1,842</span>
                  <span className="fk-label">Clause Library</span>
                </div>
                <div className="fk-card" onClick={() => handleCopilotSend("Show active Tender Templates")}>
                  <div className="fk-icon"><FileText size={16} /></div>
                  <span className="fk-num">356</span>
                  <span className="fk-label">Tender Templates</span>
                </div>
                <div className="fk-card" onClick={() => handleCopilotSend("Display Corporate Policies")}>
                  <div className="fk-icon"><ShieldAlert size={16} /></div>
                  <span className="fk-num">128</span>
                  <span className="fk-label">Policies & Guidelines</span>
                </div>
                <div className="fk-card" onClick={() => handleCopilotSend("Show Standard Checklists")}>
                  <div className="fk-icon"><FileCheck size={16} /></div>
                  <span className="fk-num">214</span>
                  <span className="fk-label">Standard Checklists</span>
                </div>
                <div className="fk-card" onClick={() => handleCopilotSend("Open Vendor Playbooks")}>
                  <div className="fk-icon"><User size={16} /></div>
                  <span className="fk-num">42</span>
                  <span className="fk-label">Vendor Playbooks</span>
                </div>
                <div className="fk-card" onClick={() => handleCopilotSend("Search Past Tender Repository")}>
                  <div className="fk-icon"><FolderOpen size={16} /></div>
                  <span className="fk-num">2,965</span>
                  <span className="fk-label">Past Tender Repository</span>
                </div>
              </div>

              {/* Details layout */}
              <div className="dashboard-grid">
                
                {/* Repository Table */}
                <div className="card" style={{gridColumn: 'span 5'}}>
                  <div className="card-header">
                    <div className="card-title">Knowledge Repository</div>
                    <span style={{fontSize: '11px', color: 'var(--primary-color)', cursor: 'pointer'}}>View All &rarr;</span>
                  </div>
                  <div className="table-container">
                    <table className="data-table" style={{fontSize: '11px'}}>
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Type</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {knowledgeRepository
                          .filter(k => k.title.toLowerCase().includes(khSearch.toLowerCase()))
                          .slice(0, 5)
                          .map(doc => (
                            <tr 
                              key={doc.id} 
                              style={{cursor: 'pointer'}} 
                              className={selectedKhDoc?.id === doc.id ? 'clause-row active' : ''}
                              onClick={() => setSelectedKhDoc(doc)}
                            >
                              <td style={{fontWeight: 600}}>{doc.title}</td>
                              <td><span className="badge badge-info">{doc.type}</span></td>
                              <td><span className="badge badge-success">{doc.status}</span></td>
                            </tr>
                          ))
                        }
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* AI Recommended & Updates */}
                <div style={{gridColumn: 'span 3', display: 'flex', flexDirection: 'column', gap: '20px'}}>
                  
                  {/* Recommended References */}
                  <div className="card">
                    <div className="card-header" style={{marginBottom: '10px'}}>
                      <div className="card-title" style={{fontSize: '13px'}}><Sparkles size={14} /> AI Recommended References</div>
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px'}}>
                      {aiReferences.slice(0, 3).map((ref, idx) => (
                        <div key={idx} style={{display: 'flex', justifyContent: 'space-between', padding: '6px', background: '#F8FAFC', borderRadius: '4px'}}>
                          <span>{ref.title}</span>
                          <span style={{color: 'var(--status-success-text)', fontWeight: 600}}>{ref.match} match</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Knowledge updates */}
                  <div className="card">
                    <div className="card-header" style={{marginBottom: '10px'}}>
                      <div className="card-title" style={{fontSize: '13px'}}><Clock size={14} /> Recent Updates</div>
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px'}}>
                      {recentUpdates.slice(0, 2).map((upd, idx) => (
                        <div key={idx}>
                          <div style={{color: 'var(--text-muted)', fontSize: '9px'}}>{upd.time} - {upd.user}</div>
                          <div style={{color: 'var(--text-dark)'}}>{upd.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right Document Preview pane */}
                <div className="card" style={{gridColumn: 'span 4'}}>
                  <div className="card-header">
                    <div className="card-title">Document Preview</div>
                  </div>
                  {selectedKhDoc ? (
                    <div style={{fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '10px'}}>
                      <span className="badge badge-info" style={{width: 'fit-content'}}>{selectedKhDoc.type}</span>
                      <h4 style={{fontSize: '14px', fontWeight: 600, color: 'var(--text-dark)'}}>{selectedKhDoc.title}</h4>
                      <div style={{fontSize: '10px', color: 'var(--text-muted)'}}>Version {selectedKhDoc.version} | Last updated: {selectedKhDoc.updated}</div>
                      
                      <div style={{borderTop: '1px solid var(--border-color)', paddingTop: '10px', marginTop: '10px'}}>
                        <div style={{fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px'}}>Summary:</div>
                        <p style={{color: 'var(--text-muted)', lineHeight: '1.4'}}>
                          Defines the general rules and contractual liabilities applicable to goods, works, and services awarded by SAIL. Focuses on dispute seats, liquidated damages limits, and performance thresholds.
                        </p>
                      </div>

                      <div style={{borderTop: '1px dashed var(--border-color)', paddingTop: '10px', marginTop: '4px'}}>
                        <div style={{fontWeight: 600, color: 'var(--text-dark)', marginBottom: '4px'}}>Key Excerpt:</div>
                        <p style={{fontStyle: 'italic', background: '#F8FAFC', padding: '8px', borderRadius: '4px', fontSize: '11px'}}>
                          "The Contractor shall execute the work in accordance with the contract documents and applicable laws. In case of delay, liquidated damages of 0.5% per week of delay up to a max of 10% will be charged."
                        </p>
                      </div>
                      
                      <button className="btn btn-primary" style={{marginTop: '10px'}} onClick={() => alert(`Downloading document: ${selectedKhDoc.title}`)}>
                        <Download size={14} /> Download Document
                      </button>
                    </div>
                  ) : (
                    <div style={{textAlign: 'center', color: 'var(--text-muted)', padding: '20px'}}>Select a document to preview.</div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ==================== MODULE 9: SETTINGS ==================== */}
          {activeTab === 'Settings' && (
            <div className="settings-grid">
              
              {/* Sidebar options */}
              <div className="settings-sidebar">
                <div 
                  className={`settings-sidebar-item ${settingsActiveSection === 'General' ? 'active' : ''}`}
                  onClick={() => setSettingsActiveSection('General')}
                >
                  General Preferences
                </div>
                <div 
                  className={`settings-sidebar-item ${settingsActiveSection === 'Users' ? 'active' : ''}`}
                  onClick={() => setSettingsActiveSection('Users')}
                >
                  User & Role Management
                </div>
                <div 
                  className={`settings-sidebar-item ${settingsActiveSection === 'Security' ? 'active' : ''}`}
                  onClick={() => setSettingsActiveSection('Security')}
                >
                  SSO & Security
                </div>
                <div 
                  className={`settings-sidebar-item ${settingsActiveSection === 'Workflows' ? 'active' : ''}`}
                  onClick={() => setSettingsActiveSection('Workflows')}
                >
                  Workflow Rules
                </div>
                <div 
                  className={`settings-sidebar-item ${settingsActiveSection === 'AI' ? 'active' : ''}`}
                  onClick={() => setSettingsActiveSection('AI')}
                >
                  AI Copilot Settings
                </div>
                <div 
                  className={`settings-sidebar-item ${settingsActiveSection === 'Integrations' ? 'active' : ''}`}
                  onClick={() => setSettingsActiveSection('Integrations')}
                >
                  Integrations & API
                </div>
              </div>

              {/* Setting details content */}
              <div className="settings-card">
                
                {settingsActiveSection === 'General' && (
                  <div className="settings-form">
                    <h3 style={{fontSize: '16px', fontWeight: 600, color: 'var(--text-dark)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>General Preferences</h3>
                    
                    <div className="form-group">
                      <label>Platform Name</label>
                      <input 
                        type="text" 
                        value={settingsForm.siteName}
                        onChange={(e) => setSettingsForm({...settingsForm, siteName: e.target.value})}
                      />
                    </div>

                    <div className="form-group">
                      <label>System Administrator Notification Email</label>
                      <input 
                        type="email" 
                        value={settingsForm.systemEmail}
                        onChange={(e) => setSettingsForm({...settingsForm, systemEmail: e.target.value})}
                      />
                    </div>

                    <div className="form-group">
                      <label>Default Currency Evaluation Basis</label>
                      <select 
                        value={settingsForm.defaultCurrency}
                        onChange={(e) => setSettingsForm({...settingsForm, defaultCurrency: e.target.value})}
                      >
                        <option value="INR (Crores)">INR (Crores)</option>
                        <option value="USD (Millions)">USD (Millions)</option>
                      </select>
                    </div>

                    <button className="btn btn-primary" style={{width: 'fit-content'}} onClick={() => alert('General settings updated successfully.')}>Save Preferences</button>
                  </div>
                )}

                {settingsActiveSection === 'Users' && (
                  <div className="settings-form">
                    <h3 style={{fontSize: '16px', fontWeight: 600, color: 'var(--text-dark)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>User & Role Management</h3>
                    <div className="table-container">
                      <table className="data-table" style={{fontSize: '11px'}}>
                        <thead>
                          <tr>
                            <th>User Name</th>
                            <th>Email</th>
                            <th>Role Profile</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td style={{fontWeight: 600}}>Amit Kumar</td>
                            <td>a.kumar@sail.in</td>
                            <td>Technical Reviewer</td>
                            <td><span className="badge badge-success">Active</span></td>
                          </tr>
                          <tr>
                            <td style={{fontWeight: 600}}>Neha Singh</td>
                            <td>n.singh@sail.in</td>
                            <td>Commercial Auditor</td>
                            <td><span className="badge badge-success">Active</span></td>
                          </tr>
                          <tr>
                            <td style={{fontWeight: 600}}>Rakesh Verma</td>
                            <td>r.verma@sail.in</td>
                            <td>Finance Approver</td>
                            <td><span className="badge badge-success">Active</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <button className="btn btn-primary" style={{width: 'fit-content'}} onClick={() => alert('Opening new user registration modal...')}>Add New System User</button>
                  </div>
                )}

                {settingsActiveSection === 'Security' && (
                  <div className="settings-form">
                    <h3 style={{fontSize: '16px', fontWeight: 600, color: 'var(--text-dark)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>SSO & Security Settings</h3>
                    
                    <div style={{display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13px', margin: '10px 0'}}>
                      <label style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'}}>
                        <input 
                          type="checkbox" 
                          checked={settingsForm.enableMfa}
                          onChange={(e) => setSettingsForm({...settingsForm, enableMfa: e.target.checked})}
                        />
                        Force Multi-Factor Authentication (MFA) for all HQ staff
                      </label>
                      <label style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'}}>
                        <input type="checkbox" defaultChecked />
                        Integrate SAML 2.0 Single Sign-On (SAIL Azure AD)
                      </label>
                    </div>

                    <button className="btn btn-primary" style={{width: 'fit-content'}} onClick={() => alert('Security credentials updated.')}>Save Security Rules</button>
                  </div>
                )}

                {settingsActiveSection === 'Workflows' && (
                  <div className="settings-form">
                    <h3 style={{fontSize: '16px', fontWeight: 600, color: 'var(--text-dark)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>Workflow Rules Configuration</h3>
                    
                    <div className="form-group">
                      <label>Workflow Escalation Age Limit (Hours)</label>
                      <input 
                        type="number" 
                        value={settingsForm.autoEscalateHours}
                        onChange={(e) => setSettingsForm({...settingsForm, autoEscalateHours: e.target.value})}
                      />
                    </div>
                    <p style={{fontSize: '11px', color: 'var(--text-muted)'}}>If an approval queue item is not completed within this threshold, the platform will automatically trigger an escalation notice to the next hierarchy tier.</p>

                    <button className="btn btn-primary" style={{width: 'fit-content'}} onClick={() => alert('Workflow bounds updated.')}>Save Rules</button>
                  </div>
                )}

                {settingsActiveSection === 'AI' && (
                  <div className="settings-form">
                    <h3 style={{fontSize: '16px', fontWeight: 600, color: 'var(--text-dark)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>AI Copilot & OCR System Settings</h3>
                    
                    <div className="form-group">
                      <label>AI Confidence Score Alert Threshold (%)</label>
                      <input 
                        type="number" 
                        value={settingsForm.aiThreshold}
                        onChange={(e) => setSettingsForm({...settingsForm, aiThreshold: e.target.value})}
                      />
                    </div>

                    <div className="form-group">
                      <label>Default LLM Model Engine</label>
                      <select 
                        value={settingsForm.geminiModel}
                        onChange={(e) => setSettingsForm({...settingsForm, geminiModel: e.target.value})}
                      >
                        <option value="Gemini 1.5 Pro">Gemini 1.5 Pro (HQ Recommended)</option>
                        <option value="Gemini 1.5 Flash">Gemini 1.5 Flash (Fast Parsing)</option>
                        <option value="Fine-Tuned SAIL-LLM-v2">Fine-Tuned SAIL-LLM-v2</option>
                      </select>
                    </div>

                    <button className="btn btn-primary" style={{width: 'fit-content'}} onClick={() => alert('AI systems updated.')}>Save Model Configuration</button>
                  </div>
                )}

                {settingsActiveSection === 'Integrations' && (
                  <div className="settings-form">
                    <h3 style={{fontSize: '16px', fontWeight: 600, color: 'var(--text-dark)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>Enterprise Integrations & API Channels</h3>
                    <div style={{display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>
                        <span>SAP Ariba Core Connector:</span>
                        <span className="badge badge-success">Connected</span>
                      </div>
                      <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px'}}>
                        <span>SAIL Vendor Master ERP Hub:</span>
                        <span className="badge badge-success">Connected</span>
                      </div>
                      <div style={{display: 'flex', justifyContent: 'space-between', paddingBottom: '4px'}}>
                        <span>Central Public Procurement Portal (CPPP):</span>
                        <span className="badge badge-warning">Sync Interrupted</span>
                      </div>
                    </div>
                    <button className="btn btn-primary" style={{width: 'fit-content', marginTop: '10px'}} onClick={() => alert('Re-authenticating CPPP API client...')}>Resolve Sync Channels</button>
                  </div>
                )}

              </div>
            </div>
          )}

        </div>
      </main>

      {/* 3. Persistent AI Copilot Side Drawer (Context-Aware) */}
      {copilotOpen && isMobile && (
        <div className="mobile-overlay animate-fade-in" onClick={() => setCopilotOpen(false)} style={{zIndex: 59}} />
      )}
      {copilotOpen && (
        <aside className={`copilot-panel ${isMobile ? 'copilot-mobile' : ''}`}>
          <div className="copilot-header">
            <div className="copilot-title">
              <Cpu size={18} />
              SAIL AI Copilot
            </div>
            <button className="icon-btn" style={{color: 'white', padding: '2px'}} onClick={() => setCopilotOpen(false)}>
              <X size={18} />
            </button>
          </div>

          <div className="copilot-content">
            <div style={{fontSize: '10px', color: 'var(--text-muted)', borderBottom: '1px solid var(--border-color)', paddingBottom: '6px', textAlign: 'center'}}>
              Active Context: <strong>{currentTender.shortTitle}</strong>
            </div>

            {/* Message Thread */}
            <div style={{display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1, overflowY: 'auto', maxHeight: 'calc(100vh - 250px)'}}>
              {copilotMessages.map((msg, idx) => (
                <div key={idx} className={`copilot-message-bubble ${msg.sender}`}>
                  <div style={{fontSize: '9px', fontWeight: 600, marginBottom: '3px', opacity: 0.8}}>
                    {msg.sender === 'ai' ? 'SAIL AI Engine' : 'Agent (You)'}
                  </div>
                  <div style={{whiteSpace: 'pre-line'}}>{msg.text}</div>
                </div>
              ))}
            </div>

            {/* Context Prompt Pills */}
            <div style={{borderTop: '1px solid var(--border-color)', paddingTop: '10px'}}>
              <div style={{fontSize: '11px', fontWeight: 600, color: 'var(--text-dark)', marginBottom: '8px'}}>Suggested Prompts:</div>
              <div className="copilot-prompts-container">
                {getTabPrompts().map((prompt, idx) => (
                  <button 
                    key={idx} 
                    className="copilot-prompt-btn"
                    onClick={() => handleCopilotSend(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Q&A chat input */}
          <div className="copilot-input-area">
            <input 
              type="text" 
              placeholder="Ask AI about contract clauses..."
              value={copilotInput}
              onChange={(e) => setCopilotInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCopilotSend();
              }}
            />
            <button 
              className="btn btn-primary" 
              style={{padding: '8px 12px'}}
              onClick={() => handleCopilotSend()}
            >
              <Send size={14} />
            </button>
          </div>
        </aside>
      )}

      {/* Mobile Floating Copilot Launcher (only on mobile when closed) */}
      {!copilotOpen && isMobile && (
        <button
          className="btn btn-primary animate-fade-in"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            borderRadius: '50%',
            width: '52px',
            height: '52px',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 100,
            justifyContent: 'center',
            padding: 0
          }}
          onClick={() => setCopilotOpen(true)}
        >
          <Sparkles size={22} />
        </button>
      )}

    </div>
  );
}

export default App;
