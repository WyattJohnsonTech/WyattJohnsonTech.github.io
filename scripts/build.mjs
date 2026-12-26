import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const srcDataPath = path.join(rootDir, 'src', 'data.json');
const staticDir = path.join(rootDir, 'static');
const distDir = path.join(rootDir, 'dist');

const data = JSON.parse(fs.readFileSync(srcDataPath, 'utf8'));
const currentYear = new Date().getUTCFullYear();
const todayIso = new Date().toISOString().slice(0, 10);

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function slugOrDerived(project) {
    if (project.slug) return project.slug;
    return project.name
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/^-+|-+$/g, '')
        .replace(/--+/g, '-');
}

function socialIcon(key, sizeClass = 'h-5 w-5') {
    switch (key) {
        case 'github':
            return `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 016 0C17.3 5.1 18.3 5.4 18.3 5.4c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>`;
        case 'linkedin':
            return `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33 0-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`;
        case 'credly':
            return `<svg class="${sizeClass}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
        case 'x':
            return `<svg class="${sizeClass === 'h-5 w-5' ? 'h-4 w-4' : sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.966 6.817H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z"/></svg>`;
        case 'discord':
            return `<svg class="${sizeClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.369a19.79 19.79 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.6 12.6 0 00-.617-1.25.077.077 0 00-.079-.037A19.74 19.74 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.1 13.1 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.009c.12.099.246.198.373.292a.077.077 0 01-.006.127c-.598.349-1.225.645-1.873.891a.076.076 0 00-.04.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.029 19.84 19.84 0 006.002-3.03.077.077 0 00.032-.056c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 00-.031-.029zM8.02 15.331c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.956-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.946 2.419-2.157 2.419z"/></svg>`;
        case 'dustbowl':
            return `<svg class="${sizeClass}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
        default:
            return `<svg class="${sizeClass}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101"/></svg>`;
    }
}

function renderSocialLinks({ variant = 'icons', className = '', items = data.socials } = {}) {
    if (variant === 'strip') {
        return `
    <div class="grid gap-px border border-brand-line bg-brand-line sm:grid-cols-2 lg:grid-cols-4 ${className}">
        ${items.map(s => `
            <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener"
               class="group flex min-w-0 flex-col justify-between bg-brand-card/75 p-5 transition-colors hover:bg-brand-card">
                <div>
                    <div class="flex items-center justify-between gap-3">
                        <span class="inline-flex items-center gap-2.5 font-heading text-base font-semibold text-white transition-colors group-hover:text-brand-accent">
                            <span class="shrink-0 text-brand-accent" aria-hidden="true">${socialIcon(s.icon)}</span>
                            <span>${escapeHtml(s.name)}</span>
                        </span>
                        <svg class="h-4 w-4 shrink-0 text-slate-500 transition-colors group-hover:text-brand-accent" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </div>
                    ${s.blurb ? `<p class="mt-2.5 text-xs leading-relaxed text-slate-400">${escapeHtml(s.blurb)}</p>` : ''}
                </div>
                ${s.handle ? `<span class="mt-4 block border-t border-brand-line pt-2.5 font-mono text-[11px] text-slate-400 transition-colors group-hover:text-slate-300">${escapeHtml(s.handle)}</span>` : ''}
            </a>`).join('')}
    </div>`;
    }

    return `
    <div class="flex flex-wrap items-center gap-1 ${className}">
        ${items.map(s => `
            <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener" title="${escapeHtml(s.name)}" aria-label="${escapeHtml(s.name)}"
               class="grid h-10 w-10 place-items-center text-slate-400 transition-colors hover:bg-white/[0.04] hover:text-brand-accent">
                ${socialIcon(s.icon)}
            </a>`).join('')}
    </div>`;
}

function projectGlyph(key) {
    switch (key) {
        case 'server':
            return `<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-14-3h.01M7 17h.01"/></svg>`;
        case 'lock':
            return `<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>`;
        case 'wrench':
            return `<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5.5a3.5 3.5 0 004.6 4.6l3.9 3.9a2 2 0 01-2.8 2.8l-3.9-3.9A3.5 3.5 0 015.2 8.2l2.3 2.3 2.1-2.1-2.3-2.3A3.5 3.5 0 0111 5.5z"/></svg>`;
        case 'beaker':
            return `<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 3h6m-5 0v5L5 18a2 2 0 002 3h10a2 2 0 002-3l-5-10V3"/></svg>`;
        case 'cube':
            return `<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`;
        default:
            return `<svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`;
    }
}

function projectLinkIcon(key) {
    switch (key) {
        case 'status':
            return `<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12h4l2.5 7 5-14 2.5 7H21"/></svg>`;
        case 'globe':
            return `<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0zM3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"/></svg>`;
        case 'github':
            return `<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 016 0C17.3 5.1 18.3 5.4 18.3 5.4c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>`;
        case 'discord':
            return `<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.369a19.79 19.79 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.6 12.6 0 00-.617-1.25.077.077 0 00-.079-.037A19.74 19.74 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.1 13.1 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.009c.12.099.246.198.373.292a.077.077 0 01-.006.127c-.598.349-1.225.645-1.873.891a.076.076 0 00-.04.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.029 19.84 19.84 0 006.002-3.03.077.077 0 00.032-.056c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 00-.031-.029zM8.02 15.331c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.956-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.946 2.419-2.157 2.419z"/></svg>`;
        default:
            return `<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.8 10.2a4 4 0 00-5.6 0l-4 4a4 4 0 105.6 5.6l1.1-1.1M10.2 13.8a4 4 0 005.6 0l4-4a4 4 0 10-5.6-5.6l-1.1 1.1"/></svg>`;
    }
}

function renderProjectCard(project, { extraClass = '', headingTag = 'h3' } = {}) {
    const cardClass = `group relative flex h-full min-w-0 flex-col border border-brand-line bg-brand-card/75 p-5 transition-colors duration-200 hover:border-brand-accent/50 hover:bg-brand-card ${extraClass}`.trim();
    const hasDetail = Boolean(project.detail);
    const modalId = `project-${slugOrDerived(project)}`;

    function renderInner(mode) {
        return `
        <div class="flex items-start justify-between gap-3">
            <${headingTag} class="font-heading text-[17px] font-semibold leading-snug text-white transition-colors group-hover:text-brand-accent">${escapeHtml(project.name)}</${headingTag}>
            ${project.badgeText
                ? `<span class="mt-0.5 shrink-0 border border-brand-accent/35 bg-brand-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-accent">${escapeHtml(project.badgeText)}</span>`
                : ''}
        </div>

        <p class="mt-1 text-sm font-medium text-slate-200">${escapeHtml(project.tagline)}</p>
        <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-400">${escapeHtml(project.description)}</p>

        ${project.tech && project.tech.length > 0 ? `
        <div class="mt-4 flex flex-wrap gap-1.5">
            ${project.tech.map(t => `<span class="border border-brand-line bg-brand-darker/80 px-2 py-0.5 font-mono text-[11px] text-slate-300 whitespace-nowrap">${escapeHtml(t)}</span>`).join('')}
        </div>` : ''}

        <div class="mt-4 flex items-center justify-between gap-3 border-t border-brand-line pt-3">
            <span class="font-mono text-[11px] text-slate-400">${escapeHtml(project.category)}</span>
            ${mode === 'detail'
                ? `<span class="shrink-0 font-mono text-xs font-medium text-brand-accent transition-colors group-hover:text-brand-accent-hover">Architecture →</span>`
                : mode === 'link'
                    ? `<span class="shrink-0 font-mono text-xs font-medium text-brand-accent transition-colors group-hover:text-brand-accent-hover">Open ↗</span>`
                    : ''}
        </div>`;
    }

    function renderModalContent(d) {
        return `
        <div class="flex items-start justify-between gap-4 border-b border-brand-line p-6">
            <div class="flex items-center gap-3">
                <span class="grid h-11 w-11 shrink-0 place-items-center border border-brand-line bg-brand-darker text-brand-accent">
                    ${projectGlyph(project.icon)}
                </span>
                <div>
                    <h3 id="title-${escapeHtml(modalId)}" class="font-heading text-xl font-semibold text-white">${escapeHtml(project.name)}</h3>
                    <p class="text-sm font-medium text-brand-accent/90">${escapeHtml(d.subtitle || project.tagline)}</p>
                </div>
            </div>
            <label for="${escapeHtml(modalId)}" role="button" tabindex="0" class="grid h-10 w-10 shrink-0 cursor-pointer place-items-center border border-brand-line text-slate-300 transition-colors hover:border-brand-accent/50 hover:text-white" aria-label="Close dialog">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </label>
        </div>

        <div class="max-h-[68vh] space-y-6 overflow-y-auto p-6">
            ${d.overview ? `<p class="max-w-3xl text-sm leading-relaxed text-slate-300">${escapeHtml(d.overview)}</p>` : ''}

            ${d.stats && d.stats.length > 0 ? `
                <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    ${d.stats.map(s => `
                        <div class="border border-brand-line bg-brand-darker px-4 py-3 text-center">
                            <p class="font-heading text-xl font-bold text-white tabular-nums">${escapeHtml(s.value)}</p>
                            <p class="mt-0.5 text-xs text-slate-400">${escapeHtml(s.label)}</p>
                        </div>`).join('')}
                </div>` : ''}

            ${d.gallery && d.gallery.length > 0 ? `
                <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    ${d.gallery.map(img => `
                        <img src="${escapeHtml(img)}" alt="${escapeHtml(project.name)}" loading="lazy" class="aspect-video w-full border border-brand-line object-cover" />`).join('')}
                </div>` : ''}

            ${d.architectureTopology ? `
                <div class="space-y-2">
                    <h4 class="font-heading text-sm font-semibold text-white">Infrastructure topology</h4>
                    <div class="overflow-x-auto border border-brand-line bg-brand-darker p-4">
                        <pre class="font-mono text-[11px] leading-tight text-brand-accent/90">${escapeHtml(d.architectureTopology)}</pre>
                    </div>
                </div>` : ''}

            ${(d.sections || []).map(sec => `
                <div>
                    <h4 class="font-heading text-sm font-semibold text-white">${escapeHtml(sec.heading)}</h4>
                    ${sec.body ? `<p class="mt-1.5 text-sm leading-relaxed text-slate-400">${escapeHtml(sec.body)}</p>` : ''}
                    ${sec.items && sec.items.length > 0 ? `
                        <ul class="mt-2 space-y-1.5">
                            ${sec.items.map(it => `
                                <li class="flex gap-2.5 text-sm text-slate-300">
                                    <svg class="mt-1 h-3.5 w-3.5 shrink-0 text-brand-accent" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    <span>${escapeHtml(it)}</span>
                                </li>`).join('')}
                        </ul>` : ''}
                </div>`).join('')}
        </div>

        ${d.links && d.links.length > 0 ? `
            <div class="flex flex-wrap gap-2.5 border-t border-brand-line p-6">
                ${d.links.map(l => `
                    <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 border border-brand-line bg-brand-darker px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-accent/50 hover:text-white">
                        ${projectLinkIcon(l.icon)}
                        ${escapeHtml(l.label)}
                    </a>`).join('')}
            </div>` : ''}`;
    }

    if (hasDetail) {
        return `
    <div class="contents" data-category="${escapeHtml(project.category)}" data-project-card="true">
        <input type="checkbox" id="${escapeHtml(modalId)}" class="peer sr-only" aria-hidden="true" tabindex="-1" />
        <label for="${escapeHtml(modalId)}" role="button" tabindex="0" aria-haspopup="dialog" aria-expanded="false" aria-controls="modal-${escapeHtml(modalId)}"
               class="${cardClass} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark">
            ${renderInner('detail')}
        </label>

        <div id="modal-${escapeHtml(modalId)}" role="dialog" aria-modal="true" aria-labelledby="title-${escapeHtml(modalId)}"
             class="fixed inset-0 z-[60] hidden items-start justify-center overflow-y-auto p-4 peer-checked:flex sm:p-6">
            <label for="${escapeHtml(modalId)}" role="button" tabindex="0" class="fixed inset-0 cursor-pointer bg-black/75 backdrop-blur-sm" aria-label="Close details"></label>
            <div class="relative z-10 my-6 w-full min-w-0 max-w-5xl xl:max-w-6xl border border-brand-line bg-brand-card shadow-2xl shadow-black/80">
                ${renderModalContent(project.detail)}
            </div>
        </div>
    </div>`;
    }

    if (project.url) {
        return `
    <a href="${escapeHtml(project.url)}" target="_blank" rel="noopener" class="${cardClass}" data-category="${escapeHtml(project.category)}" data-project-card="true">
        ${renderInner('link')}
    </a>`;
    }

    return `
    <div class="${cardClass}" data-category="${escapeHtml(project.category)}" data-project-card="true">
        ${renderInner('static')}
    </div>`;
}

const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Person',
            '@id': `${data.baseUrl}/#wyatt`,
            name: data.name,
            url: data.baseUrl,
            jobTitle: data.role,
            description: 'Infrastructure and automation engineer in Hickory, NC. Founder of DustBowl.Games and operator of bare-metal Kubernetes platforms.',
            image: `${data.baseUrl}${data.photo}`,
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Hickory',
                addressRegion: 'NC',
                addressCountry: 'US'
            },
            worksFor: {
                '@type': 'Organization',
                name: 'BrightFlow Technologies'
            },
            knowsAbout: [
                'Systems Administration',
                'Kubernetes',
                'Harvester HCI',
                'RKE2',
                'Cloud Infrastructure',
                'Network Engineering',
                'Automation',
                'PowerShell',
                'Microsoft 365',
                'Self-Hosting',
                'DevOps',
                'Linux'
            ],
            makesOffer: {
                '@type': 'Offer',
                itemOffered: {
                    '@type': 'Service',
                    serviceType: 'Infrastructure, automation, and self-hosting engineering',
                    areaServed: ['Hickory, NC', 'Catawba County, NC']
                }
            },
            sameAs: [
                'https://github.com/WyattJohnsonTech',
                'https://www.linkedin.com/in/wyatt-johnson-479342347/',
                'https://x.com/DeckedDust',
                'https://dustbowl.games',
                'https://www.credly.com/users/wyattjohnsontech'
            ]
        },
        {
            '@type': 'WebSite',
            '@id': `${data.baseUrl}/#website`,
            url: data.baseUrl,
            name: data.siteName,
            description: 'Personal portfolio and technical resume for Wyatt Johnson, Systems and Infrastructure Engineer.',
            publisher: {
                '@id': `${data.baseUrl}/#wyatt`
            },
            inLanguage: 'en-US'
        },
        {
            '@type': 'ProfilePage',
            '@id': `${data.baseUrl}/#profilepage`,
            url: data.baseUrl,
            name: `${data.name} — ${data.role}`,
            isPartOf: {
                '@id': `${data.baseUrl}/#website`
            },
            mainEntity: {
                '@id': `${data.baseUrl}/#wyatt`
            }
        }
    ]
}, null, 4);

const globalStyles = `
        html {
            scroll-behavior: smooth;
            color-scheme: dark;
            scrollbar-width: thin;
            scrollbar-color: rgba(148, 163, 184, 0.24) #070a11;
        }
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            caret-color: #38bdf8;
        }
        h1, h2, h3, h4, h5, h6 {
            font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
            text-wrap: balance;
        }
        p, li, dd {
            text-wrap: pretty;
        }
        a {
            text-underline-offset: 4px;
        }
        .tabular-nums {
            font-variant-numeric: tabular-nums;
        }
        ::selection {
            background: rgba(56, 189, 248, 0.30);
            color: #ffffff;
        }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #070a11; }
        ::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.24); }
        ::-webkit-scrollbar-thumb:hover { background: rgba(56, 189, 248, 0.45); }
        a:focus-visible, button:focus-visible, [role="button"]:focus-visible, [tabindex]:focus-visible {
            outline: 2px solid #38bdf8;
            outline-offset: 2px;
        }
        .prose table { display: block; overflow-x: auto; }
        .prose pre { overflow-x: auto; }

        /* ─── Executive Print Stylesheet (Clean 2-Page Executive/CIO Resume) ─── */
        #executive-print-resume {
            display: none;
        }

        @page {
            size: letter portrait;
            margin: 0 !important;
        }

        @media print {
            *, *::before, *::after {
                box-sizing: border-box !important;
            }

            html, body, html body, body.bg-brand-dark, body.h-full {
                background: #ffffff !important;
                background-color: #ffffff !important;
                background-image: none !important;
                color: #0f172a !important;
                margin: 0 !important;
                padding: 0 !important;
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important;
                font-size: 9.5pt !important;
                line-height: 1.4 !important;
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
            }

            body > div, .min-h-full, #main-content {
                background: #ffffff !important;
                background-color: #ffffff !important;
                background-image: none !important;
                box-shadow: none !important;
                border: none !important;
                margin: 0 !important;
                padding: 0 !important;
                max-width: 100% !important;
                width: 100% !important;
                display: block !important;
            }

            #site-header, #site-footer, header#site-header, footer#site-footer,
            nav, .print\\:hidden, #resume-screen-view,
            #nav-toggle, #nav-toggle-btn {
                display: none !important;
            }

            #executive-print-resume {
                display: block !important;
                visibility: visible !important;
                background: #ffffff !important;
                background-color: #ffffff !important;
                color: #0f172a !important;
                margin: 0 !important;
                padding: 0 !important;
                width: 100% !important;
            }

            .print-page {
                width: 8.5in !important;
                min-height: 11in !important;
                max-height: 11in !important;
                padding: 0.5in 0.6in 0.5in 0.6in !important;
                background: #ffffff !important;
                background-color: #ffffff !important;
                box-sizing: border-box !important;
                overflow: hidden !important;
            }

            .print-page-break {
                page-break-before: always !important;
                break-before: page !important;
            }

            .exec-header {
                border-bottom: 2px solid #0f172a !important;
                padding-bottom: 9px !important;
                margin-bottom: 14px !important;
            }

            .exec-header-main {
                display: flex !important;
                justify-content: space-between !important;
                align-items: flex-start !important;
            }

            .exec-name-block {
                flex: 1 !important;
            }

            .exec-name {
                font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif !important;
                font-size: 24pt !important;
                font-weight: 800 !important;
                color: #0f172a !important;
                letter-spacing: -0.025em !important;
                text-transform: uppercase !important;
                margin: 0 !important;
                line-height: 1.05 !important;
            }

            .exec-title-primary {
                font-size: 11pt !important;
                font-weight: 700 !important;
                color: #0369a1 !important;
                letter-spacing: 0.04em !important;
                text-transform: uppercase !important;
                margin-top: 4px !important;
            }

            .exec-title-secondary {
                font-size: 9pt !important;
                font-weight: 500 !important;
                color: #475569 !important;
                letter-spacing: 0.015em !important;
                margin-top: 2px !important;
            }

            .exec-header-aside {
                text-align: right !important;
                white-space: nowrap !important;
                margin-left: 20px !important;
            }

            .exec-location {
                font-family: ui-monospace, Menlo, Consolas, monospace !important;
                font-size: 10pt !important;
                font-weight: 700 !important;
                color: #0f172a !important;
            }

            .exec-site {
                font-family: ui-monospace, Menlo, Consolas, monospace !important;
                font-size: 9pt !important;
                font-weight: 500 !important;
                color: #0369a1 !important;
                margin-top: 2px !important;
            }

            .exec-contact-strip {
                display: flex !important;
                flex-wrap: wrap !important;
                align-items: center !important;
                gap: 12px !important;
                margin-top: 9px !important;
                padding-top: 6px !important;
                border-top: 1px solid #e2e8f0 !important;
                font-size: 8.8pt !important;
                color: #334155 !important;
            }

            .exec-contact-strip .sep {
                color: #94a3b8 !important;
            }

            .exec-section {
                margin-top: 14px !important;
                page-break-inside: avoid !important;
                break-inside: avoid !important;
            }

            .exec-heading {
                font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif !important;
                font-size: 10.5pt !important;
                font-weight: 700 !important;
                text-transform: uppercase !important;
                letter-spacing: 0.07em !important;
                color: #0f172a !important;
                border-bottom: 1.5px solid #cbd5e1 !important;
                padding-bottom: 3px !important;
                margin-bottom: 7px !important;
                page-break-after: avoid !important;
                break-after: avoid !important;
            }

            .exec-summary-body {
                font-size: 9.2pt !important;
                line-height: 1.42 !important;
                color: #1e293b !important;
                margin: 0 !important;
                text-align: left !important;
            }

            .exec-skills-taxonomy {
                display: flex !important;
                flex-direction: column !important;
                gap: 4px !important;
            }

            .exec-skill-item {
                font-size: 8.8pt !important;
                line-height: 1.35 !important;
            }

            .exec-skill-label {
                font-weight: 700 !important;
                color: #0f172a !important;
            }

            .exec-skill-values {
                color: #334155 !important;
            }

            .exec-role {
                margin-bottom: 12px !important;
                page-break-inside: avoid !important;
                break-inside: avoid !important;
            }

            .exec-role-header {
                display: flex !important;
                justify-content: space-between !important;
                align-items: baseline !important;
                font-size: 10pt !important;
            }

            .exec-role-lead {
                flex: 1 !important;
            }

            .exec-role-title {
                font-weight: 700 !important;
                color: #0f172a !important;
            }

            .exec-role-divider {
                color: #94a3b8 !important;
                margin: 0 4px !important;
            }

            .exec-role-company {
                font-weight: 600 !important;
                color: #0369a1 !important;
            }

            .exec-role-meta {
                font-family: ui-monospace, Menlo, Consolas, monospace !important;
                font-size: 8.6pt !important;
                font-weight: 600 !important;
                color: #475569 !important;
                white-space: nowrap !important;
                margin-left: 12px !important;
            }

            .exec-role-overview {
                font-size: 8.8pt !important;
                font-style: italic !important;
                color: #334155 !important;
                margin-top: 1.5px !important;
                margin-bottom: 3.5px !important;
                line-height: 1.32 !important;
            }

            .exec-role-bullets {
                list-style-type: disc !important;
                margin-left: 16px !important;
                margin-top: 2px !important;
                margin-bottom: 0 !important;
                padding-left: 0 !important;
            }

            .exec-role-bullets li {
                font-size: 8.8pt !important;
                line-height: 1.34 !important;
                color: #1e293b !important;
                margin-bottom: 2.5px !important;
            }

            .exec-running-header {
                display: flex !important;
                justify-content: space-between !important;
                align-items: center !important;
                border-bottom: 1.5px solid #cbd5e1 !important;
                padding-bottom: 4px !important;
                margin-bottom: 14px !important;
                font-family: ui-monospace, Menlo, Consolas, monospace !important;
                font-size: 8pt !important;
                font-weight: 600 !important;
                color: #64748b !important;
                letter-spacing: 0.12em !important;
                text-transform: uppercase !important;
            }

            .exec-infra-grid {
                display: flex !important;
                flex-direction: column !important;
                gap: 6px !important;
            }

            .exec-infra-card {
                page-break-inside: avoid !important;
                break-inside: avoid !important;
            }

            .exec-infra-name {
                font-size: 9.2pt !important;
                font-weight: 700 !important;
                color: #0f172a !important;
            }

            .exec-infra-detail {
                font-size: 8.8pt !important;
                line-height: 1.34 !important;
                color: #334155 !important;
                margin-top: 1px !important;
                margin-bottom: 0 !important;
            }

            .exec-edu-list {
                display: flex !important;
                flex-direction: column !important;
                gap: 5px !important;
            }

            .exec-edu-item {
                page-break-inside: avoid !important;
                break-inside: avoid !important;
            }

            .exec-edu-top {
                display: flex !important;
                justify-content: space-between !important;
                align-items: baseline !important;
                font-size: 9.2pt !important;
            }

            .exec-edu-title {
                font-weight: 700 !important;
                color: #0f172a !important;
            }

            .exec-edu-period {
                font-family: ui-monospace, Menlo, Consolas, monospace !important;
                font-size: 8.2pt !important;
                font-weight: 600 !important;
                color: #475569 !important;
            }

            .exec-edu-desc {
                font-size: 8.6pt !important;
                line-height: 1.3 !important;
                color: #334155 !important;
                margin-top: 1px !important;
                margin-bottom: 0 !important;
            }

            .exec-cred-panel {
                display: flex !important;
                justify-content: space-between !important;
                align-items: center !important;
                border: 1px solid #cbd5e1 !important;
                background-color: #f8fafc !important;
                padding: 9px 13px !important;
                margin-top: 8px !important;
                page-break-inside: avoid !important;
                break-inside: avoid !important;
            }

            .exec-cred-info {
                flex: 1 !important;
            }

            .exec-cred-lead {
                font-size: 8.6pt !important;
                color: #334155 !important;
                margin: 0 !important;
                line-height: 1.25 !important;
            }

            .exec-cred-domains {
                display: flex !important;
                flex-wrap: wrap !important;
                gap: 8px !important;
                margin-top: 4px !important;
                font-size: 7.8pt !important;
                font-weight: 600 !important;
                color: #0369a1 !important;
            }

            .exec-cred-verification {
                text-align: right !important;
                margin-left: 16px !important;
                white-space: nowrap !important;
            }

            .exec-cred-auth {
                display: block !important;
                font-size: 8.2pt !important;
                font-weight: 700 !important;
                text-transform: uppercase !important;
                letter-spacing: 0.05em !important;
                color: #0f172a !important;
            }

            .exec-cred-link {
                font-family: ui-monospace, Menlo, Consolas, monospace !important;
                font-size: 8.2pt !important;
                font-weight: 600 !important;
                color: #0369a1 !important;
            }
        }`;

function renderLayout({ title, description, ogTitle, ogDescription, canonicalPath, noindex = false, activeRoute = '', content }) {
    const robotsTags = noindex
        ? `<meta name="robots" content="noindex" />`
        : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`;

    const canonicalTag = canonicalPath
        ? `<meta property="og:url" content="${escapeHtml(`${data.baseUrl}${canonicalPath}`)}" />
    <link rel="canonical" href="${escapeHtml(`${data.baseUrl}${canonicalPath}`)}" />`
        : '';

    const socialMeta = noindex
        ? ''
        : `
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeHtml(data.siteName)}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content="${escapeHtml(ogTitle)}" />
    <meta property="og:description" content="${escapeHtml(ogDescription)}" />
    <meta property="og:image" content="${escapeHtml(`${data.baseUrl}/images/og.jpg`)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Wyatt Johnson — Infrastructure &amp; Automation Engineer" />
    ${canonicalTag}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@DeckedDust" />
    <meta name="twitter:creator" content="@DeckedDust" />
    <meta name="twitter:title" content="${escapeHtml(ogTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(ogDescription)}" />
    <meta name="twitter:image" content="${escapeHtml(`${data.baseUrl}/images/og.jpg`)}" />
    <meta name="twitter:image:alt" content="Wyatt Johnson — Infrastructure &amp; Automation Engineer" />`;

    const isContactActive = activeRoute === '/contact/';
    const contactDesktopClasses = isContactActive
        ? 'border border-brand-accent bg-brand-accent/15 px-3.5 py-1.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-brand-accent/25'
        : 'border border-brand-accent bg-brand-accent px-3.5 py-1.5 text-sm font-semibold text-brand-darker transition-colors hover:bg-brand-accent-hover';
    const contactMobileClasses = isContactActive
        ? 'block border border-brand-accent bg-brand-accent/15 px-3 py-2 text-center text-sm font-semibold text-brand-accent'
        : 'block border border-brand-accent bg-brand-accent px-3 py-2 text-center text-sm font-semibold text-brand-darker';

    return `<!DOCTYPE html>
<html lang="en" class="h-full">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="author" content="${escapeHtml(data.name)}" />
    <meta name="creator" content="${escapeHtml(data.name)}" />
    <meta name="publisher" content="${escapeHtml(data.name)}" />
    <meta name="keywords" content="Wyatt Johnson, Infrastructure Engineer, Systems Engineer, Automation Engineer, Kubernetes, Harvester HCI, RKE2, Microsoft 365, PowerShell Automation, Hickory NC, Catawba County IT, Bare-Metal Cloud, DustBowl Games" />
    ${robotsTags}${socialMeta}
    <meta name="theme-color" content="#070a11" />
    <meta name="color-scheme" content="dark" />
    <meta name="geo.region" content="US-NC" />
    <meta name="geo.placename" content="Hickory, North Carolina" />
    <meta name="geo.position" content="35.7345;-81.3445" />
    <meta name="ICBM" content="35.7345, -81.3445" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <script type="application/ld+json">
${jsonLd}
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" onload="this.rel='stylesheet'" />
    <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" /></noscript>
    <script src="https://cdn.tailwindcss.com?plugins=typography"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            dark: '#0b0f17',
                            darker: '#070a11',
                            card: '#111824',
                            line: 'rgba(255,255,255,0.08)',
                            accent: '#38bdf8',
                            'accent-hover': '#7dd3fc',
                            accent2: '#818cf8',
                            glow: '#0ea5e9',
                        }
                    },
                    fontFamily: {
                        body: ['Inter', 'sans-serif'],
                        heading: ['"Space Grotesk"', 'sans-serif'],
                        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
                    }
                }
            }
        }
    </script>
    <style>${globalStyles}
    </style>
</head>
<body class="h-full bg-brand-dark print:bg-white text-slate-200 print:text-slate-900 font-body antialiased">
<div class="min-h-full flex flex-col bg-brand-dark print:bg-white print:bg-none">
    <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-brand-accent focus:px-4 focus:py-2 focus:text-brand-darker focus:font-semibold focus:shadow-xl focus:ring-2 focus:ring-white">
        Skip to main content
    </a>

    <!-- ─── Header ─────────────────────────────────────────────── -->
    <header id="site-header" class="sticky top-0 z-50 border-b border-brand-line bg-brand-darker/90 backdrop-blur-md print:hidden">
        <nav class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
            <input type="checkbox" id="nav-toggle" class="peer hidden" aria-controls="mobile-menu" aria-expanded="false" />

            <div class="flex h-14 items-center justify-between gap-4">
                <a href="/" class="shrink-0 font-heading text-base font-semibold tracking-tight text-white" aria-label="Wyatt Johnson Home">
                    Wyatt<span class="text-brand-accent">Johnson</span>
                </a>

                <label for="nav-toggle" id="nav-toggle-btn" class="md:hidden grid h-11 w-11 place-items-center cursor-pointer text-slate-300 hover:text-white" aria-label="Toggle navigation menu" role="button" tabindex="0">
                    <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                </label>

                <ul class="hidden md:flex items-center gap-1">
                    ${data.nav.map(item => {
                        if (item.external) {
                            return `
                    <li>
                        <a href="${escapeHtml(item.href)}" target="_blank" rel="noopener"
                           class="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white">
                            ${escapeHtml(item.label)}
                            <svg class="h-3 w-3 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                    </li>`;
                        }
                        const isActive = activeRoute === item.href;
                        const activeClass = isActive ? ' !text-brand-accent' : '';
                        const ariaCurrent = isActive ? ' aria-current="page"' : '';
                        return `
                    <li>
                        <a href="${escapeHtml(item.href)}"${ariaCurrent}
                           class="block px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-white${activeClass}">
                            ${escapeHtml(item.label)}
                        </a>
                    </li>`;
                    }).join('')}
                    <li class="ml-2">
                        <a href="/contact/"${isContactActive ? ' aria-current="page"' : ''} class="${contactDesktopClasses}">
                            Contact
                        </a>
                    </li>
                </ul>
            </div>

            <div id="mobile-menu" class="hidden peer-checked:block md:!hidden pb-4">
                <ul class="space-y-1">
                    ${data.nav.map(item => {
                        const isActive = !item.external && activeRoute === item.href;
                        return `
                    <li>
                        <a href="${escapeHtml(item.href)}"${item.external ? ' target="_blank" rel="noopener"' : ''}${isActive ? ' aria-current="page"' : ''}
                           class="block px-3 py-2.5 text-sm font-medium ${isActive ? 'text-brand-accent bg-white/[0.03]' : 'text-slate-300'} hover:bg-white/5 hover:text-white">${escapeHtml(item.label)}${item.external ? ' ↗' : ''}</a>
                    </li>`;
                    }).join('')}
                    <li class="pt-1">
                        <a href="/contact/"${isContactActive ? ' aria-current="page"' : ''} class="${contactMobileClasses}">Contact</a>
                    </li>
                </ul>
            </div>
        </nav>
    </header>

    <!-- ─── Page content ───────────────────────────────────────── -->
    <main id="main-content" class="flex-1 focus:outline-none" tabindex="-1">
        ${content}
    </main>

    <!-- ─── Footer ─────────────────────────────────────────────── -->
    <footer id="site-footer" class="border-t border-brand-line bg-brand-darker print:hidden">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
            <div class="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div class="flex flex-col items-center gap-1.5 text-xs text-slate-400 sm:flex-row sm:flex-wrap sm:gap-x-3 sm:gap-y-1">
                    <span class="tabular-nums">© ${currentYear} ${escapeHtml(data.name)} · ${escapeHtml(data.location)}</span>
                    <span class="hidden sm:inline text-slate-600" aria-hidden="true">·</span>
                    <a href="https://uptime.dustbowl.games" target="_blank" rel="noopener"
                       class="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-brand-accent">
                        <span class="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true"></span>
                        <span>Infrastructure status ↗</span>
                    </a>
                </div>
                ${renderSocialLinks({ className: 'text-slate-400' })}
            </div>
        </div>
    </footer>
</div>
<script src="/js/site.js?v=${escapeHtml(data.version)}"></script>
</body>
</html>
`;
}

function renderHomePage() {
    const content = `
<!-- ─── Hero ─────────────────────────────────────────────────── -->
<section class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
    <div class="grid items-center gap-8 lg:grid-cols-[1fr_264px]">
        <div class="min-w-0">
            <h1 class="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
                ${escapeHtml(data.name)}
            </h1>
            <p class="mt-2 font-heading text-lg font-medium text-brand-accent sm:text-xl">
                ${escapeHtml(data.role)} <span class="text-slate-500">·</span> <span class="text-base font-normal text-slate-400">${escapeHtml(data.location)}</span>
            </p>

            <p class="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
                ${escapeHtml(data.tagline)}
            </p>

            <div class="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <a href="/Wyatt_Johnson_Resume.pdf" download="Wyatt_Johnson_Systems_Infrastructure_Engineer_Resume.pdf"
                   class="col-span-2 inline-flex min-h-[42px] items-center justify-center bg-brand-accent px-5 py-2.5 text-center text-sm font-semibold text-brand-darker transition-colors hover:bg-brand-accent-hover">
                    Download Executive PDF
                </a>
                <a href="/resume/"
                   class="inline-flex min-h-[42px] items-center justify-center border border-brand-line bg-brand-card px-4 py-2.5 text-center text-sm font-semibold text-slate-200 transition-colors hover:border-brand-accent/50 hover:text-white">
                    View Resume
                </a>
                <a href="/portfolio/"
                   class="inline-flex min-h-[42px] items-center justify-center border border-brand-line px-4 py-2.5 text-center text-sm font-semibold text-slate-300 transition-colors hover:border-brand-accent/50 hover:text-white">
                    Explore Systems
                </a>
            </div>

            <div class="mt-4">
                ${renderSocialLinks()}
            </div>
        </div>

        <!-- Compact Portrait & Cluster Spec -->
        <div class="w-full max-w-[264px]">
            <img src="${escapeHtml(data.photo)}" alt="${escapeHtml(data.photoAlt)}" width="264" height="280"
                 class="w-full aspect-[4/4.2] border border-brand-line object-cover object-top" />
            <div class="flex items-center justify-between border-x border-b border-brand-line bg-brand-darker/80 px-3 py-2 font-mono text-[11px] text-slate-400">
                <span>6-node RKE2 · Harvester</span>
                <span class="text-emerald-400">Live</span>
            </div>
        </div>
    </div>
</section>

<!-- ─── About & Key Facts ────────────────────────────────────── -->
<section class="border-t border-brand-line bg-brand-darker/40">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div class="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-start">
            <div class="max-w-2xl">
                <h2 class="font-heading text-xl font-semibold text-white sm:text-2xl">How I got here</h2>
                <p class="mt-3 text-base leading-relaxed text-slate-300">${escapeHtml(data.shortBio)}</p>
                <p class="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">${escapeHtml(data.localWork)}</p>
                <a href="/resume/" class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-brand-accent-hover">
                    Full Resume &amp; Experience →
                </a>
            </div>

            <dl class="grid grid-cols-2 border border-brand-line bg-brand-card/50">
                <div class="border-b border-r border-brand-line p-4 sm:p-5">
                    <dt class="font-mono text-[11px] uppercase tracking-wider text-slate-400">Based in</dt>
                    <dd class="mt-1 font-heading text-base font-semibold text-white sm:text-lg">${escapeHtml(data.location)}</dd>
                </div>
                <div class="border-b border-brand-line p-4 sm:p-5">
                    <dt class="font-mono text-[11px] uppercase tracking-wider text-slate-400">Experience</dt>
                    <dd class="mt-1 font-heading text-base font-semibold text-white tabular-nums sm:text-lg">7+ years</dd>
                </div>
                <div class="border-r border-brand-line p-4 sm:p-5">
                    <dt class="font-mono text-[11px] uppercase tracking-wider text-slate-400 tabular-nums">Founded · 2024</dt>
                    <dd class="mt-1 font-heading text-base font-semibold text-white sm:text-lg">DustBowl.Games</dd>
                </div>
                <div class="p-4 sm:p-5">
                    <dt class="font-mono text-[11px] uppercase tracking-wider text-slate-400">Focus</dt>
                    <dd class="mt-1 font-heading text-base font-semibold text-white sm:text-lg">Cloud &amp; K8s</dd>
                </div>
            </dl>
        </div>
    </div>
</section>

<!-- ─── Featured Systems ─────────────────────────────────────── -->
<section class="border-t border-brand-line">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h2 class="font-heading text-xl font-semibold text-white sm:text-2xl">Live platforms &amp; systems</h2>
            <a href="/portfolio/" class="shrink-0 text-sm font-semibold text-brand-accent hover:text-brand-accent-hover">All Systems &amp; Projects →</a>
        </div>
        <div class="mt-5 grid gap-4 md:grid-cols-2">
            ${data.projects.slice(0, 4).map(p => renderProjectCard(p)).join('')}
        </div>
    </div>
</section>

<!-- ─── Closing Contact Strip ────────────────────────────────── -->
<section class="border-t border-brand-line bg-brand-darker/40">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div class="max-w-2xl">
                <h2 class="font-heading text-xl font-bold text-white sm:text-2xl">${escapeHtml(data.homeCtaTitle)}</h2>
                <p class="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">${escapeHtml(data.homeCtaBody)}</p>
                <p class="mt-2 font-mono text-xs text-slate-400">Hickory, NC &amp; Catawba County · Kubernetes · M365 · PowerShell · ~1 business day response</p>
            </div>

            <div class="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 shrink-0">
                <a href="/contact/" class="inline-flex min-h-[42px] items-center justify-center bg-brand-accent px-5 py-2.5 text-sm font-semibold text-brand-darker transition-colors hover:bg-brand-accent-hover">
                    Get in Touch →
                </a>
                <a href="https://www.linkedin.com/in/wyatt-johnson-479342347/" target="_blank" rel="noopener" class="inline-flex min-h-[42px] items-center justify-center border border-brand-line bg-brand-card px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-accent/50 hover:text-white">
                    Connect on LinkedIn
                </a>
            </div>
        </div>
    </div>
</section>`;

    return renderLayout({
        title: 'Wyatt Johnson | Infrastructure & Automation Engineer',
        description: 'Wyatt Johnson is an infrastructure and automation engineer in Hickory, NC specializing in bare-metal Kubernetes, Microsoft cloud, client networks, and self-hosting.',
        ogTitle: 'Wyatt Johnson | Infrastructure & Automation Engineer',
        ogDescription: 'Infrastructure, automation, Microsoft cloud, client networks, Kubernetes, and DustBowl.Games.',
        canonicalPath: '/',
        activeRoute: '/',
        content
    });
}

function renderResumeRolePrint(job) {
    return `
                <article class="exec-role">
                    <div class="exec-role-header">
                        <div class="exec-role-lead">
                            <span class="exec-role-title">${escapeHtml(job.title)}</span>
                            <span class="exec-role-divider">&mdash;</span>
                            <span class="exec-role-company">${escapeHtml(job.company)}</span>
                        </div>
                        <div class="exec-role-meta">
                            ${job.location ? `<span>${escapeHtml(job.location)} &middot; </span>` : ''}
                            <span>${escapeHtml(job.period)}</span>
                        </div>
                    </div>
                    ${job.summary ? `<div class="exec-role-overview">${escapeHtml(job.summary)}</div>` : ''}
                    ${job.highlights && job.highlights.length > 0 ? `
                        <ul class="exec-role-bullets">
                            ${job.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}
                        </ul>` : ''}
                </article>`;
}

function renderResumePage() {
    const metricBorders = [
        'border-r border-b sm:border-b-0 border-brand-line',
        'border-b sm:border-b-0 sm:border-r border-brand-line',
        'border-r border-brand-line',
        ''
    ];

    const content = `
<div id="resume-screen-view" class="print:hidden">
<section class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
    <!-- Header -->
    <div class="flex flex-col gap-5 border-b border-brand-line pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div class="flex min-w-0 items-center gap-4">
            <img src="${escapeHtml(data.photo)}" alt="${escapeHtml(data.photoAlt)}" width="96" height="96"
                 class="h-20 w-20 shrink-0 border border-brand-line object-cover object-top sm:h-24 sm:w-24" />
            <div class="min-w-0">
                <h1 class="font-heading text-2xl font-bold text-white sm:text-4xl">${escapeHtml(data.name)}</h1>
                <p class="mt-1 text-sm text-slate-400 sm:text-base">${escapeHtml(data.role)} · ${escapeHtml(data.location)}</p>
            </div>
        </div>
        <!-- Executive Actions Bar -->
        <div class="flex shrink-0 flex-wrap items-center gap-2.5 print:hidden">
            <a href="/Wyatt_Johnson_Resume.pdf" download="Wyatt_Johnson_Systems_Infrastructure_Engineer_Resume.pdf"
               class="inline-flex min-h-[38px] items-center gap-2 border border-brand-accent bg-brand-accent px-4 py-2 text-xs font-bold text-brand-darker transition-colors hover:bg-brand-accent-hover"
               title="Download Verified Executive PDF">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                <span>Download Executive PDF</span>
            </a>
            <button type="button" onclick="window.print()"
                    class="inline-flex min-h-[38px] items-center gap-1.5 border border-brand-line bg-brand-card px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-brand-accent/50 hover:text-white"
                    title="Print Document">
                <svg class="h-3.5 w-3.5 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
                <span>Print</span>
            </button>
            <a href="/contact/" class="inline-flex min-h-[38px] shrink-0 items-center border border-brand-line bg-brand-card px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-brand-accent/50 hover:text-white">
                Contact
            </a>
        </div>
    </div>

    <!-- Summary -->
    <div class="py-5">
        <p class="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">${escapeHtml(data.shortBio)}</p>
    </div>

    <!-- Operational Highlights / Metrics Strip -->
    <div class="grid grid-cols-2 border border-brand-line bg-brand-card/50 sm:grid-cols-4 print:grid-cols-4">
        ${data.metrics.map((m, i) => `
            <div class="p-4 sm:p-5 ${metricBorders[i] || ''}">
                <span class="block font-mono text-xl font-bold tracking-tight text-white tabular-nums sm:text-2xl">${escapeHtml(m.value)}</span>
                <span class="mt-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-accent">${escapeHtml(m.label)}</span>
                <p class="mt-2 text-xs leading-relaxed text-slate-400">${escapeHtml(m.sub)}</p>
            </div>`).join('')}
    </div>

    <!-- Experience timeline -->
    <div class="mt-10">
        <h2 class="font-heading text-xl font-semibold text-white sm:text-2xl">Experience</h2>
        <div class="mt-4 divide-y divide-brand-line border-y border-brand-line">
            ${data.experience.map(job => `
                <article class="grid gap-2 py-6 md:grid-cols-[200px_1fr] md:gap-8">
                    <div class="font-mono text-xs text-slate-400 tabular-nums">
                        <div class="font-semibold text-slate-200">${escapeHtml(job.period)}</div>
                        ${job.location ? `<div class="mt-0.5 text-slate-400">${escapeHtml(job.location)}</div>` : ''}
                    </div>
                    <div class="max-w-3xl">
                        <h3 class="font-heading text-lg font-semibold text-white">${escapeHtml(job.title)}</h3>
                        <p class="text-sm font-medium text-brand-accent">${escapeHtml(job.company)}</p>
                        ${job.summary ? `<p class="mt-2 text-sm leading-relaxed text-slate-300">${escapeHtml(job.summary)}</p>` : ''}
                        ${job.highlights && job.highlights.length > 0 ? `
                            <ul class="mt-2.5 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-slate-400">
                                ${job.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}
                            </ul>` : ''}
                    </div>
                </article>`).join('')}
        </div>
    </div>

    <!-- Education / development -->
    <div class="mt-10">
        <h2 class="font-heading text-xl font-semibold text-white sm:text-2xl">Education &amp; Development</h2>
        <div class="mt-4 grid gap-4 md:grid-cols-3">
            ${data.education.map(ed => `
                <div class="border border-brand-line bg-brand-card/50 p-5">
                    <div class="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 class="font-heading text-base font-semibold text-white">${escapeHtml(ed.title)}</h3>
                        <span class="font-mono text-xs text-brand-accent tabular-nums">${escapeHtml(ed.period)}</span>
                    </div>
                    ${ed.summary ? `<p class="mt-2 text-sm leading-relaxed text-slate-400">${escapeHtml(ed.summary)}</p>` : ''}
                </div>`).join('')}
        </div>
    </div>

    <!-- Skills grid -->
    <div class="mt-10">
        <h2 class="font-heading text-xl font-semibold text-white sm:text-2xl">Skills &amp; Technologies</h2>
        <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            ${data.skills.map(group => `
                <div class="border border-brand-line bg-brand-card/50 p-5">
                    <h3 class="font-heading text-sm font-semibold text-white">${escapeHtml(group.category)}</h3>
                    <p class="mt-2 text-sm leading-relaxed text-slate-300">${escapeHtml(group.skills.join(' · '))}</p>
                </div>`).join('')}
        </div>
    </div>

    <!-- Closing Row: Credentials & Portfolio -->
    <div class="mt-10 grid gap-4 border-t border-brand-line pt-8 md:grid-cols-2">
        <div class="flex flex-col justify-between gap-4 border border-brand-line bg-brand-card/50 p-5 sm:p-6">
            <div>
                <h2 class="font-heading text-lg font-semibold text-white">Certifications &amp; Badges</h2>
                <p class="mt-1.5 text-sm leading-relaxed text-slate-400">
                    Active industry certifications published and verifiable on Credly for Microsoft, CompTIA, and vendor credentials.
                </p>
            </div>
            <a href="https://www.credly.com/users/wyattjohnsontech" target="_blank" rel="noopener"
               class="inline-flex min-h-[40px] items-center gap-2 self-start border border-brand-line bg-brand-darker px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-accent/60 hover:text-white">
                <span>View Verified Badges on Credly</span>
                <svg class="h-4 w-4 text-brand-accent" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
        </div>

        <div class="flex flex-col justify-between gap-4 border border-brand-line bg-brand-card/50 p-5 sm:p-6">
            <div>
                <h2 class="font-heading text-lg font-semibold text-white">See the Infrastructure in Action</h2>
                <p class="mt-1.5 text-sm leading-relaxed text-slate-300">
                    ${escapeHtml(data.resumePortfolioCtaBody)}
                </p>
            </div>
            <a href="/portfolio/"
               class="inline-flex min-h-[40px] items-center gap-2 self-start bg-brand-accent px-4 py-2 text-sm font-semibold text-brand-darker transition-colors hover:bg-brand-accent-hover">
                <span>Explore Live Infrastructure &amp; Projects →</span>
            </a>
        </div>
    </div>
</section>
</div>

<!-- ─── Executive Print & PDF Document (Publication-Grade 2-Page Executive CV) ─── -->
<div id="executive-print-resume">
    <!-- ════════ PAGE 1: Profile, Core Competencies, Senior Operations ════════ -->
    <div class="print-page print-page-1">
        <header class="exec-header">
            <div class="exec-header-main">
                <div class="exec-name-block">
                    <h1 class="exec-name">${escapeHtml(data.name)}</h1>
                    <div class="exec-title-primary">Systems &amp; Infrastructure Engineer</div>
                    <div class="exec-title-secondary">Enterprise Systems &middot; Hybrid Cloud &middot; Bare-Metal Kubernetes &middot; Automation</div>
                </div>
                <div class="exec-header-aside">
                    <div class="exec-location">${escapeHtml(data.location)}</div>
                    <div class="exec-site">${escapeHtml(data.baseUrl)}</div>
                </div>
            </div>
            <div class="exec-contact-strip">
                <span><strong>Portfolio:</strong> ${escapeHtml(data.site)}</span>
                <span class="sep">&bull;</span>
                <span><strong>LinkedIn:</strong> linkedin.com/in/wyatt-johnson-479342347</span>
                <span class="sep">&bull;</span>
                <span><strong>GitHub:</strong> github.com/WyattJohnsonTech</span>
                <span class="sep">&bull;</span>
                <span><strong>Credly:</strong> credly.com/users/wyattjohnsontech</span>
            </div>
        </header>

        <section class="exec-section">
            <h2 class="exec-heading">Executive Summary</h2>
            <p class="exec-summary-body">
                ${escapeHtml(data.executiveSummary)}
            </p>
        </section>

        <section class="exec-section">
            <h2 class="exec-heading">Core Competencies &amp; Technical Proficiencies</h2>
            <div class="exec-skills-taxonomy">
                ${data.skills.map(group => `
                    <div class="exec-skill-item">
                        <span class="exec-skill-label">${escapeHtml(group.category)}:</span>
                        <span class="exec-skill-values">${escapeHtml(group.skills.join(', '))}</span>
                    </div>`).join('')}
            </div>
        </section>

        <section class="exec-section">
            <h2 class="exec-heading">Professional Experience</h2>
            ${data.experience.slice(0, 3).map(renderResumeRolePrint).join('')}
        </section>
    </div>

    <!-- ════════ PAGE 2: Experience Continued, Infrastructure Platform, Credentials ════════ -->
    <div class="print-page print-page-2 print-page-break">
        <div class="exec-running-header">
            <span>WYATT JOHNSON &mdash; CURRICULUM VITAE</span>
            <span>PAGE 2 OF 2</span>
        </div>

        <section class="exec-section">
            <h2 class="exec-heading">Professional Experience (Continued)</h2>
            ${data.experience.slice(3).map(renderResumeRolePrint).join('')}
        </section>

        <section class="exec-section">
            <h2 class="exec-heading">Production Systems &amp; Infrastructure Engineering</h2>
            <div class="exec-infra-grid">
                <div class="exec-infra-card">
                    <div class="exec-infra-name">Bare-Metal Kubernetes &amp; Virtualization (DustBowl.Games)</div>
                    <p class="exec-infra-detail">
                        Founder and systems architect for production gaming and web platforms. Architected and operate an automated multi-node RKE2 Kubernetes cluster hosted on Harvester HCI bare-metal hypervisors with automated GitOps deployment workflows.
                    </p>
                </div>
                <div class="exec-infra-card">
                    <div class="exec-infra-name">High-Availability Storage, Clustering &amp; Ingress</div>
                    <p class="exec-infra-detail">
                        Engineered distributed replicated block storage via Longhorn; deployed high-availability PostgreSQL clusters with continuous WAL replication and automated failover via CloudNativePG; managed Traefik ingress with automated cert-manager TLS.
                    </p>
                </div>
                <div class="exec-infra-card">
                    <div class="exec-infra-name">Automation Tooling, Perimeter Security &amp; Observability</div>
                    <p class="exec-infra-detail">
                        Automated infrastructure lifecycle management using PowerShell Core 7, Bash, Helm, and CI/CD pipelines. Hardened network perimeters with Cloudflare Zero Trust tunnels, SonicWall NSa firewalls, and Prometheus / Healthchecks observability.
                    </p>
                </div>
            </div>
        </section>

        <section class="exec-section">
            <h2 class="exec-heading">Education &amp; Professional Development</h2>
            <div class="exec-edu-list">
                ${data.education.map(ed => `
                    <div class="exec-edu-item">
                        <div class="exec-edu-top">
                            <span class="exec-edu-title">${escapeHtml(ed.title)}</span>
                            <span class="exec-edu-period">${escapeHtml(ed.period)}</span>
                        </div>
                        ${ed.summary ? `<p class="exec-edu-desc">${escapeHtml(ed.summary)}</p>` : ''}
                    </div>`).join('')}
            </div>
        </section>

        <section class="exec-section">
            <h2 class="exec-heading">Verifiable Industry Credentials &amp; Badges</h2>
            <div class="exec-cred-panel">
                <div class="exec-cred-info">
                    <p class="exec-cred-lead">
                        All industry certifications, professional badges, and credentials authenticated in real time:
                    </p>
                    <div class="exec-cred-domains">
                        <span>Systems Administration</span>
                        <span>Cloud Architecture</span>
                        <span>Enterprise Networking</span>
                        <span>Information Security</span>
                        <span>ITIL Operations</span>
                    </div>
                </div>
                <div class="exec-cred-verification">
                    <span class="exec-cred-auth">Credly Verified Profile</span>
                    <span class="exec-cred-link">credly.com/users/wyattjohnsontech</span>
                </div>
            </div>
        </section>
    </div>
</div>`;

    return renderLayout({
        title: 'Resume | Wyatt Johnson — Infrastructure & Automation Engineer',
        description: 'Resume of Wyatt Johnson, an infrastructure and automation engineer with 7+ years across MSP operations, enterprise infrastructure, Microsoft 365, PowerShell automation, and Kubernetes.',
        ogTitle: 'Resume | Wyatt Johnson — Infrastructure & Automation Engineer',
        ogDescription: '7+ years of systems engineering, Microsoft cloud, networking, automation, and bare-metal Kubernetes.',
        canonicalPath: '/resume/',
        activeRoute: '/resume/',
        content
    });
}

function renderPortfolioPage() {
    const content = `
<section class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
    <div class="max-w-3xl">
        <h1 class="font-heading text-2xl font-bold text-white sm:text-4xl">Systems I operate</h1>
        <p class="mt-2 text-base leading-relaxed text-slate-300">${escapeHtml(data.portfolioIntro)}</p>
    </div>

    <div class="mt-5 flex flex-wrap gap-2" id="portfolio-filter-tabs" role="group" aria-label="Filter projects by category">
        ${data.projectCategories.map(cat => {
            const count = cat === 'All'
                ? data.projects.length
                : data.projects.filter(p => p.category === cat).length;
            const isAll = cat === 'All';
            const btnState = isAll
                ? 'border-brand-accent bg-brand-accent/10 text-brand-accent'
                : 'border-brand-line bg-brand-card text-slate-300';
            return `
            <button type="button" data-cat="${escapeHtml(cat)}" aria-pressed="${isAll ? 'true' : 'false'}"
                    class="portfolio-filter-btn inline-flex min-h-[38px] items-center gap-1.5 border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-brand-accent/50 hover:text-white ${btnState}">
                <span>${escapeHtml(cat)}</span>
                <span class="font-mono text-[11px] tabular-nums opacity-75">(${count})</span>
            </button>`;
        }).join('')}
    </div>

    <div class="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3" id="portfolio-grid">
        ${data.projects.map(p => renderProjectCard(p, { headingTag: 'h2' })).join('')}
    </div>

    <!-- Closing CTA -->
    <div class="mt-10 border-t border-brand-line pt-8">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div class="max-w-2xl">
                <h2 class="font-heading text-xl font-bold text-white sm:text-2xl">${escapeHtml(data.portfolioCtaTitle)}</h2>
                <p class="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">${escapeHtml(data.portfolioCtaBody)}</p>
            </div>

            <div class="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 shrink-0">
                <a href="https://www.linkedin.com/in/wyatt-johnson-479342347/" target="_blank" rel="noopener" class="col-span-2 inline-flex min-h-[42px] items-center justify-center bg-brand-accent px-5 py-2.5 text-sm font-semibold text-brand-darker transition-colors hover:bg-brand-accent-hover">
                    Connect on LinkedIn →
                </a>
                <a href="/contact/" class="inline-flex min-h-[42px] items-center justify-center border border-brand-line bg-brand-card px-4 py-2.5 text-center text-sm font-semibold text-slate-200 transition-colors hover:border-brand-accent/50 hover:text-white">
                    All Contact Options
                </a>
                <a href="https://github.com/WyattJohnsonTech" target="_blank" rel="noopener" class="inline-flex min-h-[42px] items-center justify-center border border-brand-line px-4 py-2.5 text-center text-sm font-semibold text-slate-300 transition-colors hover:border-brand-accent/50 hover:text-white">
                    GitHub Profile
                </a>
            </div>
        </div>
    </div>
</section>`;

    return renderLayout({
        title: 'Systems & Infrastructure Portfolio | Wyatt Johnson',
        description: 'Production systems and bare-metal Kubernetes platforms operated by Wyatt Johnson: DustBowl.Games, 6-node RKE2 cluster, Harvester HCI, CloudNativePG, and PowerShell RMM automation.',
        ogTitle: 'Systems & Infrastructure Portfolio | Wyatt Johnson',
        ogDescription: 'Projects and self-hosted platforms running on a bare-metal Kubernetes cluster with high availability.',
        canonicalPath: '/portfolio/',
        activeRoute: '/portfolio/',
        content
    });
}

function renderContactPage() {
    const linkedin = data.socials.find(s => s.icon === 'linkedin');
    const discord = data.socials.find(s => s.icon === 'discord');
    const verificationProfiles = data.socials.filter(s => s.icon !== 'linkedin' && s.icon !== 'discord');

    const content = `
<section class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
    <!-- Top Header & Operational Availability -->
    <div class="flex flex-col gap-5 border-b border-brand-line pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
            <h1 class="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">${escapeHtml(data.contactTitle)}</h1>
            <p class="mt-3 text-base leading-relaxed text-slate-300">${escapeHtml(data.contactIntro)}</p>
        </div>

        <div class="shrink-0 border border-brand-line bg-brand-darker/80 px-4 py-3 font-mono text-xs lg:text-right">
            <div class="text-slate-200">${escapeHtml(data.contactAvailability)}</div>
            <div class="mt-1 inline-flex items-center gap-1.5 text-emerald-400">
                <span class="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true"></span>
                <span>${escapeHtml(data.contactResponse)}</span>
            </div>
        </div>
    </div>

    <!-- Primary Direct Outreach Channels -->
    <div class="mt-7 grid gap-4 md:grid-cols-2">
        <a href="${escapeHtml(linkedin.url)}" target="_blank" rel="noopener"
           class="group flex flex-col justify-between border border-brand-accent/40 bg-brand-card/90 p-6 transition-colors hover:border-brand-accent hover:bg-brand-card">
            <div>
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-center gap-3">
                        <span class="grid h-10 w-10 shrink-0 place-items-center border border-brand-accent/30 bg-brand-darker text-brand-accent" aria-hidden="true">
                            ${socialIcon('linkedin')}
                        </span>
                        <div>
                            <h2 class="font-heading text-lg font-semibold text-white transition-colors group-hover:text-brand-accent">LinkedIn</h2>
                            <span class="block font-mono text-xs text-slate-400">in/wyatt-johnson-479342347</span>
                        </div>
                    </div>
                    <span class="shrink-0 border border-brand-accent/35 bg-brand-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-accent">Primary</span>
                </div>
                <p class="mt-4 text-sm leading-relaxed text-slate-300">
                    Best channel for hiring managers, engineering leads, and infrastructure consulting inquiries. Direct messages are screened daily without automated form spam.
                </p>
            </div>
            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-line pt-4">
                <span class="font-mono text-xs text-slate-400">Direct message · Screened daily</span>
                <span class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-brand-accent px-4 py-2 text-xs font-semibold text-brand-darker transition-colors group-hover:bg-brand-accent-hover">
                    Connect on LinkedIn ↗
                </span>
            </div>
        </a>

        <a href="${escapeHtml(discord.url)}" target="_blank" rel="noopener"
           class="group flex flex-col justify-between border border-brand-line bg-brand-card/75 p-6 transition-colors hover:border-brand-accent/50 hover:bg-brand-card">
            <div>
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-center gap-3">
                        <span class="grid h-10 w-10 shrink-0 place-items-center border border-brand-line bg-brand-darker text-brand-accent" aria-hidden="true">
                            ${socialIcon('discord')}
                        </span>
                        <div>
                            <h2 class="font-heading text-lg font-semibold text-white transition-colors group-hover:text-brand-accent">DustBowl Discord</h2>
                            <span class="block font-mono text-xs text-slate-400">discord.dustbowl.games</span>
                        </div>
                    </div>
                    <span class="shrink-0 border border-brand-line bg-brand-darker px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">Real-Time</span>
                </div>
                <p class="mt-4 text-sm leading-relaxed text-slate-300">
                    Fastest path for real-time technical conversation, bare-metal Kubernetes and self-hosting discussions, DustBowl.Games infrastructure questions, or informal pings.
                </p>
            </div>
            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-brand-line pt-4">
                <span class="font-mono text-xs text-slate-400">Public community server</span>
                <span class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-brand-line bg-brand-darker px-4 py-2 text-xs font-semibold text-slate-200 transition-colors group-hover:border-brand-accent/50 group-hover:text-white">
                    Join the Discord ↗
                </span>
            </div>
        </a>
    </div>

    <!-- Engagement Scope & Outreach Context Ledger -->
    <div class="mt-10 grid gap-8 border-t border-brand-line pt-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
            <h2 class="font-heading text-xl font-semibold text-white">Where I can help</h2>
            <div class="mt-4 divide-y divide-brand-line border-y border-brand-line">
                ${(data.contactScope || []).map(item => `
                    <div class="py-4">
                        <h3 class="font-heading text-sm font-semibold text-white sm:text-base">${escapeHtml(item.title)}</h3>
                        <p class="mt-1 text-sm leading-relaxed text-slate-400">${escapeHtml(item.detail)}</p>
                    </div>`).join('')}
            </div>
        </div>

        <div class="flex flex-col justify-between">
            <div>
                <h2 class="font-heading text-xl font-semibold text-white">Helpful context to include</h2>
                <div class="mt-4 divide-y divide-brand-line border-y border-brand-line">
                    ${(data.contactPrep || []).map(item => `
                        <div class="py-4">
                            <h3 class="font-heading text-sm font-semibold text-slate-200 sm:text-base">${escapeHtml(item.label)}</h3>
                            <p class="mt-1 text-sm leading-relaxed text-slate-400">${escapeHtml(item.detail)}</p>
                        </div>`).join('')}
                </div>
            </div>

            <div class="mt-5 flex flex-col gap-3 border border-brand-line bg-brand-darker/80 p-4 sm:flex-row sm:items-center sm:justify-between">
                <span class="text-xs leading-relaxed text-slate-300">Need a forwardable summary for a hiring lead or team?</span>
                <div class="flex shrink-0 flex-wrap items-center gap-3">
                    <a href="/Wyatt_Johnson_Resume.pdf" download="Wyatt_Johnson_Systems_Infrastructure_Engineer_Resume.pdf"
                       class="font-mono text-xs font-semibold text-brand-accent transition-colors hover:text-brand-accent-hover">
                        Executive PDF ↓
                    </a>
                    <span class="text-slate-600" aria-hidden="true">·</span>
                    <a href="/resume/" class="font-mono text-xs font-medium text-slate-300 transition-colors hover:text-white">
                        Full Resume →
                    </a>
                </div>
            </div>
        </div>
    </div>

    <!-- Verified Profiles & Live Platforms -->
    <div class="mt-10 border-t border-brand-line pt-8">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h2 class="font-heading text-xl font-semibold text-white">Verified profiles &amp; platforms</h2>
            <span class="font-mono text-xs text-slate-400">Code repositories, vendor credentials, and live infrastructure</span>
        </div>
        <div class="mt-4">
            ${renderSocialLinks({ variant: 'strip', items: verificationProfiles })}
        </div>
    </div>
</section>`;

    return renderLayout({
        title: 'Contact & Connect | Wyatt Johnson',
        description: 'Contact Wyatt Johnson about infrastructure engineering, PowerShell automation, Kubernetes consulting, networking, or self-hosting work.',
        ogTitle: 'Contact & Connect | Wyatt Johnson',
        ogDescription: 'Direct communication channels for Wyatt Johnson: connect via LinkedIn, GitHub, or the DustBowl Discord.',
        canonicalPath: '/contact/',
        activeRoute: '/contact/',
        content
    });
}

function renderNotFoundPage() {
    const content = `
<section class="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
    <p class="font-heading text-7xl font-bold text-brand-accent tabular-nums">404</p>
    <h1 class="mt-4 font-heading text-2xl font-semibold text-white">Page not found</h1>
    <p class="mt-3 text-slate-400">The page you're looking for doesn't exist or has moved.</p>

    <div class="mt-8 flex gap-3">
        <a href="/" class="inline-flex min-h-[42px] items-center justify-center bg-brand-accent px-5 py-2.5 text-sm font-semibold text-brand-darker transition-colors hover:bg-brand-accent-hover">Back Home</a>
        <a href="/contact/" class="inline-flex min-h-[42px] items-center justify-center border border-brand-line bg-brand-card px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-accent/50 hover:text-white">Contact</a>
    </div>
</section>`;

    return renderLayout({
        title: 'Page not found — Wyatt Johnson',
        noindex: true,
        content
    });
}

function renderSitemap() {
    const routes = [
        { path: '/', priority: '1.0', changefreq: 'monthly' },
        { path: '/resume/', priority: '0.9', changefreq: 'monthly' },
        { path: '/portfolio/', priority: '0.8', changefreq: 'monthly' },
        { path: '/contact/', priority: '0.6', changefreq: 'yearly' }
    ];

    const urls = routes
        .map(
            r => `  <url>
    <loc>${escapeHtml(`${data.baseUrl}${r.path}`)}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
        )
        .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function renderRobots() {
    return `User-agent: *
Allow: /
Sitemap: ${data.baseUrl}/sitemap.xml
`;
}

function writeOut(relPath, content) {
    const fullPath = path.join(distDir, relPath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf8');
}

// Clean & rebuild dist/
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

if (fs.existsSync(staticDir)) {
    fs.cpSync(staticDir, distDir, { recursive: true });
}

writeOut('index.html', renderHomePage());
writeOut(path.join('resume', 'index.html'), renderResumePage());
writeOut(path.join('portfolio', 'index.html'), renderPortfolioPage());
writeOut(path.join('contact', 'index.html'), renderContactPage());
writeOut('404.html', renderNotFoundPage());
writeOut('sitemap.xml', renderSitemap());
writeOut('robots.txt', renderRobots());
writeOut('.nojekyll', '');

console.log(`Built static site into ${distDir}`);
