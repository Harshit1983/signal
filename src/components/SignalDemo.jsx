import React, { useState } from 'react';
import {
  Filter,
  RotateCcw,
  MessageSquare,
  Clock,
  Bell,
  FileCheck,
  Users,
  Calendar,
  CheckSquare,
  FileText,
  Bookmark,
  Layers,
  AlertCircle,
  CheckCircle2,
  Radio
} from 'lucide-react';
import '../styles/signal-demo.css';

export default function SignalDemo() {
  const [isFiltered, setIsFiltered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // List of noisy items for initial state
  const noisyItems = [
    { id: 1, title: '12 unread messages', tag: 'Slack', icon: MessageSquare, isImportant: false },
    { id: 2, title: 'Project deadline tomorrow', tag: 'Linear', icon: Clock, isImportant: true },
    { id: 3, title: '8 notifications', tag: 'Github', icon: Bell, isImportant: false },
    { id: 4, title: 'Review requested on PR #402', tag: 'Github', icon: FileCheck, isImportant: false },
    { id: 5, title: 'Team sync status update', tag: 'Notion', icon: Users, isImportant: false },
    { id: 6, title: 'Calendar reminder: Design Review', tag: 'Google Cal', icon: Calendar, isImportant: false },
    { id: 7, title: '4 low-priority tasks pending', tag: 'Asana', icon: CheckSquare, isImportant: false },
    { id: 8, title: 'Document shared: Q3 Roadmap', tag: 'Drive', icon: FileText, isImportant: false },
    { id: 9, title: 'Meeting notes from yesterday', tag: 'Notion', icon: Bookmark, isImportant: false },
    { id: 10, title: '3 updates from workspace', tag: 'Jira', icon: Layers, isImportant: false }
  ];

  // List of 3 calm priority items after filtering
  const calmItems = [
    {
      id: 1,
      title: 'Project deadline tomorrow',
      desc: 'Needs your attention today',
      priority: 'High priority',
      badgeClass: 'high',
      icon: AlertCircle
    },
    {
      id: 2,
      title: '2 messages need replies',
      desc: 'Waiting for your response',
      priority: 'Medium priority',
      badgeClass: 'med',
      icon: MessageSquare
    },
    {
      id: 3,
      title: 'Everything else can wait',
      desc: 'Nothing else requires action right now',
      priority: 'Low urgency',
      badgeClass: 'low',
      icon: CheckCircle2
    }
  ];

  const handleFilterClick = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsFiltered(true);
      setIsTransitioning(false);
    }, 300);
  };

  const handleResetClick = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsFiltered(false);
      setIsTransitioning(false);
    }, 200);
  };

  return (
    <section className="demo-section" id="demo">
      <div className="container">
        {/* Section Title & Subtitle */}
        <div className="demo-header">
          <span className="eyebrow">Interactive Demo</span>
          <h2 className="demo-title">Experience the Filter</h2>
          <p className="demo-subtitle">
            See how Signal converts workspace clutter into simple, prioritized clarity in real time.
          </p>
        </div>

        {/* Dashboard Window Mockup */}
        <div className="demo-window">
          {/* Dashboard Window Top Bar */}
          <div className="demo-window-bar">
            <div className="demo-window-brand">
              <Radio size={18} color="var(--accent-primary)" strokeWidth={2.5} />
              <span className="demo-brand-tag">SIGNAL TODAY</span>
            </div>
            <span className="demo-date-tag">LIVE DEMO</span>
          </div>

          {/* Indicator & Controls Bar */}
          <div className="demo-controls-bar">
            <div className="demo-status-indicator">
              <span>Status:</span>
              {isFiltered ? (
                <span className="demo-indicator-badge calm">
                  Today, only 3 things need you.
                </span>
              ) : (
                <span className="demo-indicator-badge noisy">
                  47 updates competing for your attention.
                </span>
              )}
            </div>

            <div>
              {isFiltered ? (
                <button className="demo-action-btn reset" onClick={handleResetClick}>
                  <RotateCcw size={16} />
                  Show all updates
                </button>
              ) : (
                <button className="demo-action-btn filter" onClick={handleFilterClick}>
                  <Filter size={16} />
                  Filter the noise
                </button>
              )}
            </div>
          </div>

          {/* Dashboard Body Content */}
          <div className="demo-content-body">
            {!isFiltered ? (
              <div className={`noisy-grid ${isTransitioning ? 'fading' : ''}`}>
                {noisyItems.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.id}
                      className={`noisy-item ${item.isImportant ? 'highlighted' : ''}`}
                    >
                      <div className="noisy-item-left">
                        <div className="noisy-item-icon">
                          <IconComp size={16} />
                        </div>
                        <span className="noisy-item-title">{item.title}</span>
                      </div>
                      <span className="noisy-item-tag">{item.tag}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="calm-list">
                {calmItems.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div key={item.id} className="calm-card">
                      <div className="calm-card-left">
                        <div className={`calm-card-icon ${item.badgeClass}`}>
                          <IconComp size={22} />
                        </div>
                        <div className="calm-card-info">
                          <div className="calm-card-title">{item.title}</div>
                          <div className="calm-card-desc">{item.desc}</div>
                        </div>
                      </div>
                      <span className={`calm-card-badge ${item.badgeClass}`}>
                        {item.priority}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
