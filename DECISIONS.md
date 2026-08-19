# Architectural & Design Decisions — Signal

## 1. Why this approach?

Signal is a concept for reducing digital information overload. I designed the page around one simple product demonstration: a workspace starts with many competing updates, and the user can click **“Filter the noise”** to reduce the view to the few items that need attention.

I chose an interactive React state-based demo instead of a static dashboard image because the interaction explains the product more clearly. The user can experience the main idea rather than only reading about it.

I rejected building real integrations with tools such as Slack, GitHub, or Notion because the goal of this challenge is a premium home page, not a complete production backend. Simulating the interaction allowed me to spend more time on the product story, visual hierarchy, responsiveness, and UI quality.

## 2. Trade-off under the time limit

The main trade-off was using predefined sample updates instead of connecting Signal to real data sources.

With more time, I would build a backend that receives updates from connected services, stores them, and applies configurable priority rules. I would also add user preferences, persistent state, and a more realistic attention scoring system.

For this submission, I focused on making the core interaction understandable and polished rather than building functionality that would not be visible on the home page.

## 3. AI usage and personal verification

I used AI tools to help generate the initial React component structure, CSS foundation, and some early layout ideas.

I personally reviewed and changed the generated code, including the product interaction, content, layout, spacing, responsive behavior, and styling. I also checked the page at mobile and desktop widths and adjusted elements to avoid horizontal overflow.

The final product concept, copy, UI decisions, and implementation choices were reviewed and modified by me. I can explain how the main components, React state, CSS, and interactive demo work.