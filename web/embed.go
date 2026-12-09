// Package web embeds the dashboard (no build step).
package web

import "embed"

//go:embed index.html themes.js app.js editor.js theme.css limits.html limits.js limits.css stats.html stats.js stats.css term.html term.js agents.js agentkit.js profiles.js usage.js sounds.js profiles.html profiles-page.js profiles-page.css ui.html ui.js icons vendor fonts
var FS embed.FS
