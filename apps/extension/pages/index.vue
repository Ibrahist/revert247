<!-- SPDX-License-Identifier: MIT -->
<template>
  <div class="min-h-screen w-full overflow-x-clip flex flex-col bg-white text-[#0B2E83]">
    <AppNavbar />

    <!-- =================================================================== -->
    <!-- 1. CRISP FLAT WHITE HERO + SOLID BLUE INTERACTIVE WORKBENCH         -->
    <!-- =================================================================== -->
    <section class="w-full bg-white border-b-2 border-[#1447C9]/15">
      <div class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-8 sm:pt-16 pb-12 sm:pb-20">
        <!-- Centered Editorial Hero Copy -->
        <div class="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div
            class="inline-flex flex-wrap items-center justify-center gap-x-1.5 sm:gap-x-2 gap-y-0.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#FACC15] text-[#0B2E83] text-[11px] sm:text-xs font-bold mb-5 sm:mb-6 max-w-full"
          >
            <span>Manifest V3</span>
            <span>&middot;</span>
            <span>{{ totalCategories }} Categories</span>
            <span>&middot;</span>
            <span>{{ totalTechnologies }} Signatures</span>
            <span>&middot;</span>
            <span>100% Local</span>
          </div>

          <h1
            class="text-3xl sm:text-5xl lg:text-[66px] font-bold tracking-[-0.035em] leading-[1.08] sm:leading-[1.06] text-[#0B2E83] text-balance"
          >
            See what powers
            <span
              class="block text-[#1447C9] underline decoration-[#FACC15] decoration-4 sm:decoration-[6px] underline-offset-[6px] sm:underline-offset-[10px] pb-1.5 sm:pb-2"
            >
              every website.
            </span>
          </h1>

          <p class="mt-4 sm:mt-6 text-sm sm:text-lg text-[#0B2E83]/80 leading-relaxed max-w-2xl">
            Revert247 is a free, open-source web technology profiler for
            <strong class="text-[#0B2E83] font-bold">Chrome, Brave, Edge, and Firefox</strong>.
            Automatically detect frameworks, servers, fonts, and CIELAB color palettes — entirely on
            your device with zero telemetry.
          </p>

          <!-- Store Availability Status Pills -->
          <div
            class="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs font-bold"
          >
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#059669]/45 text-[#065F46]"
            >
              <ReactIcon name="LuCheck" class="w-3.5 h-3.5 text-[#059669] shrink-0" />
              <span>Available on {{ chromeListing.label }} &middot; Works in Brave</span>
            </span>
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEFCE8] border border-[#CA8A04]/50 text-[#0B2E83]"
            >
              <span class="w-2 h-2 rounded-full bg-[#CA8A04] shrink-0" aria-hidden="true" />
              <span>Edge &amp; Firefox: under review</span>
            </span>
          </div>

          <!-- Sharp Flat CTA Row (full-width stacked on mobile, primary first) -->
          <div
            class="mt-5 sm:mt-7 w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-2.5 sm:gap-3"
          >
            <a
              v-if="chromeListing.status === 'available' && chromeStoreUrl"
              :href="chromeStoreUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Add Revert247 to Chrome from the Chrome Web Store"
              class="w-full sm:w-auto min-h-[44px] px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#1447C9] hover:bg-[#0B2E83] text-white transition-colors inline-flex items-center justify-center gap-2"
            >
              <span class="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                <ReactIcon name="SiGooglechrome" color="#4285F4" class="w-3.5 h-3.5" />
              </span>
              <span>{{ chromeStoreCtaLabel }}</span>
            </a>

            <NuxtLink
              to="/popup"
              class="w-full sm:w-auto min-h-[44px] px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#FACC15] hover:bg-[#0B2E83] text-[#0B2E83] hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 sm:gap-2"
            >
              <ReactIcon name="LuRadar" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Try Live Scanner</span>
            </NuxtLink>

            <a
              href="https://github.com/Ibrahist"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full sm:w-auto min-h-[44px] px-5 py-2.5 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-white hover:bg-[#1447C9] text-[#1447C9] hover:text-white border-2 border-[#1447C9] transition-colors inline-flex items-center justify-center gap-1.5 sm:gap-2"
            >
              <ReactIcon name="LuHeart" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Donate</span>
            </a>
          </div>

          <!-- Supported Browsers Strip (Store / Soon status driven from STORE_LISTINGS) -->
          <div
            class="mt-5 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold text-[#0B2E83] max-w-full"
          >
            <span class="text-[#0B2E83]/65 shrink-0">Works natively on:</span>
            <div class="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-2">
              <span
                v-for="chip in heroBrowserChips"
                :key="chip.id"
                class="px-2 py-1 sm:px-2.5 rounded-full bg-white border border-[#1447C9]/20 inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs whitespace-nowrap shrink-0"
              >
                <ReactIcon
                  :name="chip.icon"
                  :color="chip.color"
                  class="w-3 h-3 sm:w-3.5 sm:h-3.5"
                />
                <span>{{ chip.shortName }}</span>
                <span
                  class="px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none"
                  :class="
                    chip.status === 'available'
                      ? 'bg-[#ECFDF5] text-[#065F46]'
                      : 'bg-[#FEF9C3] text-[#0B2E83]'
                  "
                >
                  {{ chip.badge }}
                </span>
              </span>
            </div>
          </div>
        </div>

        <!-- =============================================================== -->
        <!-- ANIMATED LAPTOP SCREEN EMULATOR (FLAT WHITE / BLUE / YELLOW)    -->
        <!-- =============================================================== -->
        <div class="mt-8 sm:mt-14 max-w-5xl mx-auto">
          <LaptopEmulatorDemo />

          <!-- Solid Flat Royal Blue 4-Metric Strip -->
          <div
            class="mt-6 sm:mt-8 rounded-2xl sm:rounded-3xl bg-[#1447C9] text-white p-5 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            <div>
              <p class="text-2xl sm:text-4xl font-bold font-mono-version text-white">
                {{ totalTechnologies }}
              </p>
              <p
                class="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FACC15] mt-1"
              >
                Built-in Signatures
              </p>
            </div>
            <div>
              <p class="text-2xl sm:text-4xl font-bold font-mono-version text-white">
                {{ totalCategories }}
              </p>
              <p
                class="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FACC15] mt-1"
              >
                Detection Categories
              </p>
            </div>
            <div>
              <p class="text-2xl sm:text-4xl font-bold font-mono-version text-white">
                {{ totalReactIcons }}
              </p>
              <p
                class="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FACC15] mt-1"
              >
                Self-Hosted React Icons
              </p>
            </div>
            <div>
              <p class="text-2xl sm:text-4xl font-bold font-mono-version text-[#FACC15]">0</p>
              <p class="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white mt-1">
                External Telemetry Calls
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 2. FLAT INFINITE TECHNOLOGY TICKER RIBBON (ZERO GRADIENTS)          -->
    <!-- =================================================================== -->
    <div
      class="r247-marquee-wrap r247-surface-blue w-full bg-[#0B2E83] py-3 sm:py-4 overflow-hidden"
    >
      <div class="r247-marquee-track gap-2 sm:gap-3">
        <button
          v-for="(chip, idx) in duplicatedTicker"
          :key="`${chip.name}-${idx}`"
          type="button"
          class="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white hover:bg-[#FACC15] text-[#0B2E83] text-[11px] sm:text-xs font-bold inline-flex items-center gap-1.5 sm:gap-2 transition-colors shrink-0"
          @click="inspectTechnology(chip.name, chip.category)"
        >
          <span
            class="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white flex items-center justify-center shrink-0"
          >
            <ReactIcon :name="chip.icon" :color="chip.color" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </span>
          <span>{{ chip.name }}</span>
        </button>
      </div>
    </div>

    <!-- =================================================================== -->
    <!-- 3. FLAT 3-COLOR SWISS BENTO CAPABILITIES (WHITE / BLUE / YELLOW)    -->
    <!-- =================================================================== -->
    <section
      id="capabilities"
      class="scroll-mt-16 sm:scroll-mt-20 w-full bg-white text-[#0B2E83] border-b-2 border-[#1447C9]/15"
    >
      <div class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-12 sm:py-24">
        <div
          data-reveal
          class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12"
        >
          <div class="max-w-2xl">
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 rounded-full text-[11px] sm:text-xs font-bold bg-[#1447C9] text-white"
            >
              <ReactIcon name="LuLayoutGrid" class="w-3.5 h-3.5 text-[#FACC15]" />
              Precision Capabilities
            </span>
            <h2
              class="mt-3 sm:mt-4 text-2xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] sm:leading-[1.08] text-[#0B2E83]"
            >
              Built like a developer tool.
              <span class="text-[#1447C9]">Polished for everyday speed.</span>
            </h2>
          </div>
          <p class="text-xs sm:text-base text-[#0B2E83]/80 max-w-md leading-relaxed">
            Every layer of Revert247 runs locally inside your browser — combining deep multi-signal
            inspection with instant visual reporting.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          <!-- Card 1 (WHITE): Interactive 8-Layer Signal Engine -->
          <article
            data-reveal
            class="lg:col-span-7 min-w-0 rounded-2xl sm:rounded-3xl bg-white border-2 border-[#1447C9] p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span
                  class="px-2.5 py-1 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold bg-[#1447C9] text-white"
                >
                  8-Layer Signal Engine
                </span>
                <ReactIcon name="LuCpu" class="w-5 h-5 text-[#1447C9]" />
              </div>
              <h3 class="text-xl sm:text-2xl font-bold tracking-tight text-[#0B2E83] mt-3 sm:mt-4">
                Deterministic Multi-Signal Fingerprinting
              </h3>
              <p class="text-xs sm:text-sm text-[#0B2E83]/80 mt-2 leading-relaxed">
                Select any signal layer below to inspect how Revert247 verifies frameworks, servers,
                and SaaS platforms with minimal false positives.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Detection signal layers"
              class="flex flex-wrap gap-1.5 sm:gap-2"
            >
              <button
                v-for="(layer, idx) in signalLayers"
                :key="layer.label"
                type="button"
                role="tab"
                :aria-selected="activeSignalIdx === idx"
                class="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold border-2 transition-colors inline-flex items-center gap-1.5"
                :class="
                  activeSignalIdx === idx
                    ? 'bg-[#1447C9] text-white border-[#1447C9]'
                    : 'bg-white text-[#0B2E83] border-[#1447C9]/25 hover:border-[#1447C9]'
                "
                @click="activeSignalIdx = idx"
              >
                <ReactIcon
                  :name="layer.icon"
                  class="w-3 h-3 sm:w-3.5 sm:h-3.5"
                  :class="activeSignalIdx === idx ? 'text-[#FACC15]' : 'text-[#1447C9]'"
                />
                <span>{{ layer.label }}</span>
              </button>
            </div>

            <div
              class="rounded-2xl bg-white border-2 border-[#1447C9]/25 border-l-4 border-l-[#FACC15] p-4 flex items-start gap-3"
            >
              <span
                class="w-9 h-9 rounded-xl bg-[#1447C9] text-[#FACC15] flex items-center justify-center shrink-0"
              >
                <ReactIcon :name="activeSignal.icon" class="w-4 h-4" />
              </span>
              <div class="min-w-0">
                <p class="text-xs font-bold text-[#0B2E83]">
                  {{ activeSignal.label }}
                </p>
                <p class="text-xs text-[#0B2E83]/80 mt-1 leading-relaxed">
                  {{ activeSignal.detail }}
                </p>
              </div>
            </div>
          </article>

          <!-- Card 2 (SOLID ROYAL BLUE): Automatic Background Scanning & Live Badge -->
          <article
            data-reveal
            data-reveal-delay="1"
            class="lg:col-span-5 min-w-0 rounded-2xl sm:rounded-3xl bg-[#1447C9] text-white p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#FACC15] text-[#0B2E83]">
                  Auto-Scan Badge
                </span>
                <ReactIcon name="LuZap" class="w-5 h-5 text-[#FACC15]" />
              </div>
              <h3 class="text-2xl font-bold tracking-tight text-white mt-4">
                Zero-Click Awareness While You Browse
              </h3>
              <p class="text-sm text-white/85 mt-2 leading-relaxed">
                Scans automatically on tab load and navigation, debounces async tag-manager scripts,
                and displays the live count on your pinned toolbar icon.
              </p>
            </div>

            <div class="rounded-2xl bg-[#0B2E83] text-white p-4 border-2 border-white/20 space-y-3">
              <div class="flex items-center justify-between gap-2 text-[11px] text-white/80">
                <span class="font-mono-version">tabs.onUpdated &rarr; auto-scan</span>
                <span class="px-2 py-0.5 rounded-full bg-[#FACC15] text-[#0B2E83] font-bold">
                  Live
                </span>
              </div>
              <div
                class="rounded-xl bg-white text-[#0B2E83] px-3.5 py-2.5 flex items-center justify-between gap-3"
              >
                <span class="text-xs font-bold font-mono-version truncate">
                  https://acme-cloud.dev
                </span>
                <div class="relative shrink-0">
                  <img
                    src="/icons/logo.svg"
                    alt="Revert247"
                    width="24"
                    height="24"
                    class="w-6 h-6 rounded-md"
                  />
                  <span
                    class="absolute -right-1.5 -bottom-1 px-1 py-0.5 rounded text-[9px] font-bold font-mono-version bg-[#FACC15] text-[#0B2E83] leading-none"
                  >
                    14
                  </span>
                </div>
              </div>
              <div
                class="flex items-center justify-between text-[11px] text-white/85 font-semibold"
              >
                <span>{{ totalReactIcons }} bundled SVG icons</span>
                <span class="text-[#FACC15]">Instant Light / Dark mode</span>
              </div>
            </div>
          </article>

          <!-- Card 3 (SOLID SOLAR YELLOW): Typography Provenance & CIELAB Studio -->
          <article
            data-reveal
            class="r247-surface-yellow lg:col-span-5 min-w-0 rounded-2xl sm:rounded-3xl bg-[#FACC15] text-[#0B2E83] p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#0B2E83] text-white">
                  Design Audit
                </span>
                <ReactIcon name="LuPalette" class="w-5 h-5 text-[#0B2E83]" />
              </div>
              <h3 class="text-2xl font-bold tracking-tight text-[#0B2E83] mt-4">
                Font Provenance &amp; CIELAB Colors
              </h3>
              <p class="text-sm text-[#0B2E83]/85 mt-2 leading-relaxed font-medium">
                Ranks active fonts by rendered surface area, detects Google Fonts, Adobe Fonts, or
                self-hosted WOFF2, and extracts perceptually clustered colors using CIELAB
                <code class="font-mono-version font-bold">&Delta;E</code> distance.
              </p>
            </div>

            <div class="space-y-3">
              <div
                class="rounded-2xl bg-white border-2 border-[#0B2E83] p-3.5 flex items-center justify-between gap-3"
              >
                <div>
                  <p class="text-xl font-bold tracking-tight text-[#0B2E83]">Aa Bb 123</p>
                  <p class="text-[11px] font-mono-version text-[#1447C9] font-bold">
                    DM Sans &middot; 400 / 500 / 700
                  </p>
                </div>
                <span
                  class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#1447C9] text-white"
                >
                  Self-hosted WOFF2
                </span>
              </div>

              <div class="grid grid-cols-4 gap-2">
                <button
                  v-for="swatch in bentoPalette"
                  :key="swatch"
                  type="button"
                  :aria-label="`Copy color ${swatch}`"
                  class="min-w-0 min-h-[52px] rounded-xl border-2 border-[#0B2E83] p-1.5 bg-white hover:bg-[#0B2E83] hover:text-white transition-colors text-center"
                  :title="`Copy ${swatch}`"
                  @click="copyHeroColor(swatch)"
                >
                  <span
                    class="block w-full h-7 rounded-lg border border-[#0B2E83]/25"
                    :style="{ backgroundColor: swatch }"
                  />
                  <span class="block text-[9px] font-bold font-mono-version mt-1 truncate">
                    {{ copiedHeroColor === swatch ? 'Copied' : swatch }}
                  </span>
                </button>
              </div>
            </div>
          </article>

          <!-- Card 4 (SOLID DEEP BLUE): Exports & Custom JSON Rules -->
          <article
            data-reveal
            data-reveal-delay="1"
            class="r247-surface-blue lg:col-span-7 min-w-0 rounded-2xl sm:rounded-3xl bg-[#0B2E83] text-white p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6"
          >
            <div class="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
              <div class="max-w-lg">
                <span
                  class="px-2.5 py-1 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold bg-[#1447C9] text-white"
                >
                  Exports &amp; Extensibility
                </span>
                <h3 class="text-xl sm:text-2xl font-bold tracking-tight text-white mt-3 sm:mt-4">
                  One-Click Reports &amp; Custom Fingerprints
                </h3>
                <p class="text-xs sm:text-sm text-white/80 mt-2 leading-relaxed">
                  Export structured scan snapshots in JSON, CSV, or Markdown, or import your team’s
                  private JSON signature rules locally in Settings.
                </p>
              </div>

              <!-- Format Preview Switcher -->
              <div
                role="tablist"
                aria-label="Export format preview"
                class="flex items-center gap-1 p-1 rounded-full bg-[#1447C9] shrink-0"
              >
                <button
                  v-for="tab in exportTabs"
                  :key="tab.id"
                  type="button"
                  role="tab"
                  :aria-selected="activeExportTab === tab.id"
                  class="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold font-mono-version transition-colors"
                  :class="
                    activeExportTab === tab.id
                      ? 'bg-[#FACC15] text-[#0B2E83]'
                      : 'text-white hover:text-[#FACC15]'
                  "
                  @click="activeExportTab = tab.id"
                >
                  {{ tab.label }}
                </button>
              </div>
            </div>

            <div class="rounded-2xl bg-[#1447C9] border-2 border-white/20 overflow-hidden">
              <div
                class="px-4 py-1.5 border-b border-white/15 flex items-center justify-between gap-2 text-[11px] text-white font-mono-version"
              >
                <span class="truncate">{{ currentExportSnippet.filename }}</span>
                <button
                  type="button"
                  aria-label="Copy export snippet"
                  class="inline-flex items-center gap-1 px-2.5 py-1 sm:px-3 rounded-full bg-[#FACC15] text-[#0B2E83] text-[11px] font-bold shrink-0"
                  @click="copySnippet(currentExportSnippet.code, 'export')"
                >
                  <ReactIcon
                    :name="copiedSnippetKey === 'export' ? 'LuCheck' : 'LuCopy'"
                    class="w-3.5 h-3.5"
                  />
                  <span>{{ copiedSnippetKey === 'export' ? 'Copied' : 'Copy' }}</span>
                </button>
              </div>
              <pre
                class="p-4 text-xs font-mono-version leading-relaxed text-white whitespace-pre-wrap break-words sm:whitespace-pre sm:break-normal overflow-x-auto r247-scroll-on-blue bg-[#0B2E83]"
              ><code>{{ currentExportSnippet.code }}</code></pre>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 4. TABBED LANGUAGES & TECH STACKS OBSERVATORY (PURE WHITE)          -->
    <!-- =================================================================== -->
    <section
      id="languages-stacks"
      class="scroll-mt-16 sm:scroll-mt-20 w-full bg-white text-[#0B2E83]"
    >
      <div class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div
          data-reveal
          class="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8"
        >
          <div>
            <span
              class="text-xs font-bold uppercase tracking-widest text-[#1447C9] inline-flex items-center gap-1.5"
            >
              <ReactIcon name="LuTerminal" class="w-3.5 h-3.5" />
              Instant Recognition
            </span>
            <h2 class="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B2E83] mt-2">
              Every major language &amp; full-stack architecture
            </h2>
          </div>

          <!-- Flat Segmented Tab Control -->
          <div
            role="tablist"
            aria-label="Languages and tech stacks"
            class="w-full sm:w-auto inline-flex p-1 rounded-full bg-white border-2 border-[#1447C9] self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              :aria-selected="showcaseTab === 'languages'"
              class="flex-1 sm:flex-initial justify-center px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold transition-colors inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
              :class="
                showcaseTab === 'languages'
                  ? 'bg-[#1447C9] text-white'
                  : 'text-[#0B2E83] hover:text-[#1447C9]'
              "
              @click="showcaseTab = 'languages'"
            >
              <ReactIcon
                name="LuTerminal"
                class="w-3.5 h-3.5"
                :class="showcaseTab === 'languages' ? 'text-[#FACC15]' : ''"
              />
              <span>Languages</span>
              <span class="font-mono-version">{{ programmingLanguages.length }}</span>
            </button>

            <button
              type="button"
              role="tab"
              :aria-selected="showcaseTab === 'stacks'"
              class="flex-1 sm:flex-initial justify-center px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold transition-colors inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
              :class="
                showcaseTab === 'stacks'
                  ? 'bg-[#1447C9] text-white'
                  : 'text-[#0B2E83] hover:text-[#1447C9]'
              "
              @click="showcaseTab = 'stacks'"
            >
              <ReactIcon
                name="LuLayers"
                class="w-3.5 h-3.5"
                :class="showcaseTab === 'stacks' ? 'text-[#FACC15]' : ''"
              />
              <span>Tech Stacks</span>
              <span class="font-mono-version">{{ techStacks.length }}</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3">
          <button
            v-for="item in activeShowcaseItems"
            :key="item.name"
            type="button"
            class="group rounded-xl sm:rounded-2xl bg-white hover:bg-[#FACC15] border-2 border-[#1447C9]/20 hover:border-[#0B2E83] p-2.5 sm:p-3.5 transition-colors flex items-center gap-2 sm:gap-3 text-left min-w-0"
            @click="
              inspectTechnology(
                item.name,
                showcaseTab === 'languages' ? 'programming-languages' : 'tech-stack',
              )
            "
          >
            <span
              class="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white border border-[#1447C9]/20 flex items-center justify-center shrink-0"
            >
              <ReactIcon
                :name="getTechnologyReactIcon(item.name, item.categories).icon"
                :color="getTechnologyReactIcon(item.name, item.categories).color"
                :monogram="getTechnologyReactIcon(item.name, item.categories).monogram"
                class="w-4 h-4 sm:w-5 sm:h-5"
              />
            </span>
            <div class="min-w-0">
              <span class="block text-xs font-bold text-[#0B2E83] truncate">{{ item.name }}</span>
              <span
                class="block text-[10px] font-bold font-mono-version text-[#1447C9] group-hover:text-[#0B2E83] mt-0.5"
              >
                Inspect &rarr;
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 5. MASTER-DETAIL FINGERPRINT EXPLORER (SOLID ROYAL BLUE #1447C9)    -->
    <!-- =================================================================== -->
    <section
      id="categories"
      class="r247-surface-blue scroll-mt-16 sm:scroll-mt-20 w-full bg-[#1447C9] text-white"
    >
      <div class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-12 sm:py-24">
        <div
          data-reveal
          class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-10"
        >
          <div>
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 rounded-full text-[11px] sm:text-xs font-bold bg-[#FACC15] text-[#0B2E83]"
            >
              <ReactIcon name="LuDatabase" class="w-3.5 h-3.5" />
              Interactive Fingerprint Database
            </span>
            <h2 class="mt-3 sm:mt-4 text-2xl sm:text-5xl font-bold tracking-tight text-white">
              {{ totalCategories }} Categories.
              <span class="text-[#FACC15]">{{ totalTechnologies }} Signatures.</span>
            </h2>
            <p class="mt-2 text-xs sm:text-sm text-white/85">
              Browse every built-in detection category or search instantly across all rules.
            </p>
          </div>

          <!-- Crisp White Search Input -->
          <div class="relative w-full lg:w-[26rem]">
            <ReactIcon
              name="LuSearch"
              class="w-4 h-4 absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-[#1447C9] pointer-events-none"
            />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search technologies, e.g. React, Stripe…"
              aria-label="Filter fingerprint catalog"
              class="w-full min-h-[44px] pl-10 sm:pl-11 pr-14 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold bg-white border-2 border-[#0B2E83] text-[#0B2E83] placeholder:text-[#0B2E83]/55"
            />
            <span
              class="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded-md text-[10px] font-bold font-mono-version bg-[#FACC15] text-[#0B2E83] pointer-events-none"
            >
              {{ filteredTechnologies.length }}
            </span>
          </div>
        </div>

        <!-- Mobile Horizontal Category Strip -->
        <div class="flex lg:hidden gap-1.5 overflow-x-auto pb-3 mb-4 r247-scroll-on-blue">
          <button
            v-for="cat in orderedCategories"
            :key="cat.category"
            type="button"
            :aria-pressed="selectedCategory === cat.category && !searchQuery"
            class="px-2.5 py-1.5 rounded-full text-[11px] font-bold border-2 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            :class="
              selectedCategory === cat.category && !searchQuery
                ? 'bg-[#FACC15] text-[#0B2E83] border-[#FACC15]'
                : 'bg-[#0B2E83] text-white border-white/20'
            "
            @click="selectCategory(cat.category)"
          >
            <ReactIcon :name="getCategoryReactIcon(cat.category)" class="w-3.5 h-3.5" />
            <span>{{ formatCategoryLabel(cat.category) }}</span>
            <span class="font-mono-version text-[10px]">
              {{ cat.technologies.length }}
            </span>
          </button>
        </div>

        <!-- Master-Detail Container -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left Crisp White Scrollable Category Rail (Desktop) -->
          <aside
            class="hidden lg:block lg:col-span-3 rounded-3xl bg-white border-2 border-[#0B2E83] p-2.5 max-h-[620px] overflow-y-auto r247-scroll"
            aria-label="Detection categories"
          >
            <div class="space-y-1">
              <button
                v-for="cat in orderedCategories"
                :key="cat.category"
                type="button"
                :aria-pressed="selectedCategory === cat.category && !searchQuery"
                class="w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold transition-colors flex items-center justify-between gap-2 text-left"
                :class="
                  selectedCategory === cat.category && !searchQuery
                    ? 'bg-[#1447C9] text-white'
                    : 'text-[#0B2E83] hover:bg-[#FACC15]'
                "
                @click="selectCategory(cat.category)"
              >
                <span class="flex items-center gap-2 min-w-0">
                  <ReactIcon
                    :name="getCategoryReactIcon(cat.category)"
                    class="w-3.5 h-3.5 shrink-0"
                    :class="
                      selectedCategory === cat.category && !searchQuery
                        ? 'text-[#FACC15]'
                        : 'text-[#1447C9]'
                    "
                  />
                  <span class="truncate">{{ formatCategoryLabel(cat.category) }}</span>
                </span>
                <span
                  class="px-1.5 py-0.5 rounded-md text-[10px] font-mono-version shrink-0"
                  :class="
                    selectedCategory === cat.category && !searchQuery
                      ? 'bg-[#FACC15] text-[#0B2E83]'
                      : 'bg-[#1447C9]/10 text-[#1447C9]'
                  "
                >
                  {{ cat.technologies.length }}
                </span>
              </button>
            </div>
          </aside>

          <!-- Right Crisp White Technology Cards Pane -->
          <div class="lg:col-span-9 min-w-0">
            <div
              class="flex flex-wrap items-center justify-between gap-2 mb-4 px-1 text-xs text-white"
            >
              <span v-if="searchQuery">
                Showing <strong>{{ filteredTechnologies.length }}</strong> matches for "<strong
                  class="text-[#FACC15]"
                  >{{ searchQuery }}</strong
                >"
              </span>
              <span v-else class="inline-flex items-center gap-2">
                <ReactIcon
                  :name="getCategoryReactIcon(selectedCategory)"
                  class="w-4 h-4 text-[#FACC15]"
                />
                <strong class="text-sm">{{ formatCategoryLabel(selectedCategory) }}</strong>
                <span class="text-white/80">
                  &middot; {{ filteredTechnologies.length }} built-in signatures
                </span>
              </span>

              <button
                v-if="searchQuery"
                type="button"
                class="min-h-[40px] px-3.5 py-1.5 rounded-full bg-[#FACC15] text-[#0B2E83] font-bold"
                @click="searchQuery = ''"
              >
                Clear search
              </button>
            </div>

            <div v-if="filteredTechnologies.length > 0" class="relative">
              <div
                class="grid sm:grid-cols-2 xl:grid-cols-3 gap-3.5 max-h-[580px] overflow-y-auto pr-2 r247-scroll-on-blue"
                :class="filteredTechnologies.length > 6 ? 'pb-12 r247-scroll-fade-bottom' : ''"
              >
                <div
                  v-for="tech in filteredTechnologies"
                  :key="`${tech.name}-${tech.website}`"
                  class="rounded-2xl bg-white border-2 border-[#0B2E83] p-4 flex flex-col justify-between gap-3 text-[#0B2E83]"
                >
                  <div class="flex items-start justify-between gap-2">
                    <div class="flex items-center gap-2.5 min-w-0">
                      <TechIconBadge :name="tech.name" :categories="tech.categories" />
                      <div class="min-w-0">
                        <p class="text-sm font-bold text-[#0B2E83] truncate">{{ tech.name }}</p>
                        <p
                          class="text-[11px] text-[#1447C9] truncate font-mono-version font-semibold"
                        >
                          {{ tech.website.replace(/^https?:\/\//, '') }}
                        </p>
                      </div>
                    </div>
                    <span
                      v-if="tech.implies"
                      class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FACC15] text-[#0B2E83] shrink-0"
                    >
                      implies
                    </span>
                  </div>

                  <div class="flex flex-wrap gap-1">
                    <span
                      v-for="sig in describeSignals(tech)"
                      :key="sig"
                      class="px-2 py-0.5 rounded-md text-[10px] font-bold font-mono-version bg-white border border-[#1447C9]/30 text-[#1447C9]"
                    >
                      {{ sig }}
                    </span>
                  </div>
                </div>
              </div>

              <p
                v-if="filteredTechnologies.length > 6"
                class="mt-3 text-center text-xs font-bold text-white/90 flex items-center justify-center gap-1.5"
              >
                <span>Scroll list to explore all {{ filteredTechnologies.length }} signatures</span>
                <span aria-hidden="true" class="text-[#FACC15]">&darr;</span>
              </p>
            </div>

            <div
              v-else
              class="rounded-3xl bg-white border-2 border-[#0B2E83] p-12 text-center text-sm text-[#0B2E83]"
            >
              No fingerprints matched "<strong>{{ searchQuery }}</strong
              >".
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 6. 3-STAGE PIPELINE & AUDITABLE PRIVACY VAULT (PURE WHITE)          -->
    <!-- =================================================================== -->
    <section
      id="privacy"
      class="scroll-mt-16 sm:scroll-mt-20 w-full bg-white text-[#0B2E83] border-b-2 border-[#1447C9]/15"
    >
      <div class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-12 sm:py-24">
        <!-- 3-Step Local Architecture Strip -->
        <div data-reveal class="mb-10 sm:mb-14">
          <span
            class="text-xs font-bold uppercase tracking-widest text-[#1447C9] inline-flex items-center gap-1.5"
          >
            <ReactIcon name="LuNetwork" class="w-3.5 h-3.5" />
            Local-First Architecture
          </span>
          <h2 class="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B2E83]">
            Three local stages — never touching a remote server
          </h2>

          <div class="mt-6 sm:mt-8 grid md:grid-cols-3 gap-4 sm:gap-6">
            <article
              v-for="(step, idx) in architectureSteps"
              :key="step.num"
              data-reveal
              :data-reveal-delay="idx"
              class="min-w-0 rounded-2xl sm:rounded-3xl bg-white border-2 border-[#1447C9]/25 p-4 sm:p-6 flex flex-col gap-3 sm:gap-4"
            >
              <div class="flex items-center justify-between">
                <span
                  class="px-2.5 py-1 sm:px-3 rounded-full bg-[#FACC15] text-[#0B2E83] font-mono-version text-[11px] sm:text-xs font-bold"
                >
                  STEP {{ step.num }}
                </span>
                <span
                  class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[#1447C9] text-white flex items-center justify-center"
                >
                  <ReactIcon :name="step.icon" class="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-bold text-[#0B2E83]">
                  {{ step.title }}
                </h3>
                <p class="text-xs sm:text-sm text-[#0B2E83]/80 mt-1.5 sm:mt-2 leading-relaxed">
                  {{ step.description }}
                </p>
              </div>
            </article>
          </div>
        </div>

        <!-- Privacy Commitments + Permissions Table -->
        <div
          id="architecture"
          class="pt-8 sm:pt-12 border-t-2 border-[#1447C9]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start"
        >
          <div data-reveal class="lg:col-span-5 min-w-0">
            <span
              class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-[#FACC15] text-[#0B2E83]"
            >
              <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5" />
              Privacy &amp; Least Privilege
            </span>
            <h2 class="mt-4 text-3xl font-bold tracking-tight text-[#0B2E83]">
              Auditable permissions, zero tracking
            </h2>
            <p class="mt-3 text-sm text-[#0B2E83]/80 leading-relaxed">
              Every font, icon, and fingerprint signature ships inside the extension package under a
              strict Manifest V3 CSP (<code class="font-mono-version font-bold text-[#1447C9]"
                >script-src 'self'</code
              >). Optional same-origin deep probes stay disabled unless you explicitly enable them.
            </p>

            <ul class="mt-6 space-y-3 text-sm font-semibold text-[#0B2E83]">
              <li class="flex items-start gap-2.5">
                <span
                  class="w-5 h-5 rounded-full bg-[#1447C9] text-[#FACC15] flex items-center justify-center shrink-0 mt-0.5"
                >
                  <ReactIcon name="LuCheck" class="w-3.5 h-3.5" />
                </span>
                <span>Cookie values are immediately discarded — only cookie names are matched</span>
              </li>
              <li class="flex items-start gap-2.5">
                <span
                  class="w-5 h-5 rounded-full bg-[#1447C9] text-[#FACC15] flex items-center justify-center shrink-0 mt-0.5"
                >
                  <ReactIcon name="LuCheck" class="w-3.5 h-3.5" />
                </span>
                <span>
                  CI automatically blocks remote scripts, remote fonts, and dynamic code evaluation
                </span>
              </li>
              <li class="flex items-start gap-2.5">
                <span
                  class="w-5 h-5 rounded-full bg-[#1447C9] text-[#FACC15] flex items-center justify-center shrink-0 mt-0.5"
                >
                  <ReactIcon name="LuCheck" class="w-3.5 h-3.5" />
                </span>
                <span>One-click On/Off per-site pause &amp; ephemeral session scan buffers</span>
              </li>
            </ul>

            <div class="mt-6">
              <NuxtLink
                to="/privacy"
                class="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-bold bg-[#1447C9] hover:bg-[#0B2E83] text-white transition-colors"
              >
                <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FACC15]" />
                <span>{{ t('privacy.readFullPolicy') }}</span>
                <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5 text-[#FACC15]" />
              </NuxtLink>
            </div>
          </div>

          <div
            data-reveal
            data-reveal-delay="1"
            class="lg:col-span-7 min-w-0 rounded-3xl bg-white border-2 border-[#1447C9] overflow-hidden"
          >
            <!-- Stacked Permission Cards on Mobile (< sm) -->
            <div class="sm:hidden divide-y divide-[#1447C9]/15">
              <div
                class="bg-[#1447C9] text-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider"
              >
                Manifest V3 Permissions
              </div>
              <article v-for="perm in permissionsList" :key="perm.name" class="p-4 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="text-xs font-mono-version font-bold text-[#1447C9] break-all">
                    {{ perm.name }}
                  </h3>
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FACC15] text-[#0B2E83] shrink-0"
                  >
                    {{ perm.scope }}
                  </span>
                </div>
                <p class="text-xs text-[#0B2E83] leading-relaxed">
                  {{ perm.purpose }}
                </p>
              </article>
            </div>

            <!-- Structured Table on sm+ -->
            <div class="hidden sm:block overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="bg-[#1447C9] text-white uppercase">
                    <th scope="col" class="py-3.5 px-5 font-bold">Permission</th>
                    <th scope="col" class="py-3.5 px-5 font-bold">Purpose</th>
                    <th scope="col" class="py-3.5 px-5 font-bold">Scope</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#1447C9]/15">
                  <tr
                    v-for="perm in permissionsList"
                    :key="perm.name"
                    class="hover:bg-[#FACC15]/15 transition-colors"
                  >
                    <td
                      class="py-3.5 px-5 font-mono-version font-bold text-[#1447C9] whitespace-nowrap align-top"
                    >
                      {{ perm.name }}
                    </td>
                    <td class="py-3.5 px-5 text-[#0B2E83] leading-relaxed align-top">
                      {{ perm.purpose }}
                    </td>
                    <td
                      class="py-3.5 px-5 font-semibold text-[#0B2E83]/75 whitespace-nowrap align-top"
                    >
                      {{ perm.scope }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 7. INTERACTIVE CROSS-BROWSER INSTALL HUB (PURE WHITE + SOLID BLUE)  -->
    <!-- =================================================================== -->
    <section id="install" class="scroll-mt-16 sm:scroll-mt-20 w-full bg-white text-[#0B2E83]">
      <div class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-12 sm:py-24">
        <div
          data-reveal
          class="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-10"
        >
          <div>
            <span
              class="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 rounded-full text-[11px] sm:text-xs font-bold bg-[#1447C9] text-white"
            >
              <ReactIcon name="LuBoxes" class="w-3.5 h-3.5 text-[#FACC15]" />
              Cross-Browser Setup
            </span>
            <h2 class="mt-3 sm:mt-4 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B2E83]">
              Install Revert247 in under 60 seconds
            </h2>
            <p class="mt-2 text-xs sm:text-sm text-[#0B2E83]/80 max-w-xl">
              Install from the {{ chromeListing.label }} in one click, or use the GitHub release
              package for any browser.
            </p>
          </div>

          <a
            href="https://github.com/Ibrahist/Revert247/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            class="min-h-[40px] px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-bold bg-white hover:bg-[#1447C9] text-[#1447C9] hover:text-white border-2 border-[#1447C9] transition-colors inline-flex items-center gap-1.5 sm:gap-2 self-start md:self-auto shrink-0"
          >
            <ReactIcon name="SiGithub" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>GitHub Latest Release</span>
            <ReactIcon name="LuDownload" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </a>
        </div>

        <!-- Store Availability Highlight + Under-Review Browser Cards -->
        <div data-reveal class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 mb-6 sm:mb-8">
          <!-- Primary Available Store Card (Chrome & Brave) -->
          <div
            class="r247-surface-blue lg:col-span-7 min-w-0 rounded-2xl sm:rounded-3xl bg-[#1447C9] text-white border-2 border-[#0B2E83] p-5 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                <div class="flex items-center gap-2">
                  <span
                    class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white flex items-center justify-center shrink-0"
                  >
                    <ReactIcon
                      name="SiGooglechrome"
                      color="#4285F4"
                      class="w-5 h-5 sm:w-6 sm:h-6"
                    />
                  </span>
                  <span
                    class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white flex items-center justify-center shrink-0"
                  >
                    <ReactIcon name="SiBrave" color="#FB542B" class="w-5 h-5 sm:w-6 sm:h-6" />
                  </span>
                </div>

                <span
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#ECFDF5] text-[#065F46]"
                >
                  <ReactIcon name="LuCheck" class="w-3.5 h-3.5 text-[#059669]" />
                  <span>Available now</span>
                </span>
              </div>

              <h3 class="text-xl sm:text-2xl font-bold text-white leading-tight">
                Available on {{ chromeListing.label }}
              </h3>
              <p class="mt-2 text-xs sm:text-sm text-white/90 leading-relaxed max-w-lg">
                Chrome and Brave users: install in one click and get automatic updates.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <a
                v-if="chromeListing.status === 'available' && chromeStoreUrl"
                :href="chromeStoreUrl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Add Revert247 to Chrome from the Chrome Web Store"
                class="w-full sm:w-auto min-h-[44px] px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#FACC15] hover:bg-white text-[#0B2E83] transition-colors inline-flex items-center justify-center gap-2"
              >
                <ReactIcon name="SiGooglechrome" color="#0B2E83" class="w-4 h-4 shrink-0" />
                <span>{{ chromeStoreCtaLabel }}</span>
                <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5 shrink-0" />
              </a>
              <span class="text-[11px] font-semibold text-white/85">
                Works natively in Chrome &amp; Brave
              </span>
            </div>
          </div>

          <!-- Compact Muted Under-Review Store Cards (Edge & Firefox) -->
          <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 min-w-0">
            <article
              v-for="reviewListing in reviewListings"
              :key="reviewListing.id"
              class="min-w-0 rounded-2xl bg-white border-2 border-[#1447C9]/20 p-4 sm:p-5 flex flex-col justify-between gap-3"
            >
              <div class="flex items-start justify-between gap-2.5">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span
                    class="w-9 h-9 rounded-xl bg-white border border-[#1447C9]/20 flex items-center justify-center shrink-0"
                  >
                    <ReactIcon
                      :name="browserMeta[reviewListing.id].icon"
                      :color="browserMeta[reviewListing.id].color"
                      class="w-5 h-5"
                    />
                  </span>
                  <div class="min-w-0">
                    <h3 class="text-sm font-bold text-[#0B2E83] truncate">
                      {{ reviewListing.label }}
                    </h3>
                    <p class="text-[11px] font-semibold text-[#0B2E83]/70">
                      Coming soon / under review
                    </p>
                  </div>
                </div>

                <span
                  class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FEF9C3] border border-[#CA8A04]/45 text-[#0B2E83] shrink-0"
                >
                  Under review
                </span>
              </div>

              <button
                type="button"
                class="min-h-[40px] w-full sm:w-fit px-3.5 py-2 rounded-full text-xs font-bold bg-white hover:bg-[#1447C9] text-[#1447C9] hover:text-white border-2 border-[#1447C9]/35 hover:border-[#1447C9] transition-colors inline-flex items-center justify-center gap-1.5"
                @click="selectInstallBrowser(reviewListing.id)"
              >
                <span>Install from GitHub for now</span>
                <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5" />
              </button>
            </article>
          </div>
        </div>

        <!-- Interactive Browser Selector Pills -->
        <div
          id="install-browser-guide"
          role="tablist"
          aria-label="Supported browsers"
          class="scroll-mt-20 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-5 sm:mb-6"
        >
          <button
            v-for="browserItem in browserGuides"
            :key="browserItem.id"
            type="button"
            role="tab"
            :aria-selected="activeBrowserId === browserItem.id"
            class="rounded-xl sm:rounded-2xl border-2 p-2.5 sm:p-4 text-left transition-colors flex items-center gap-2 sm:gap-3"
            :class="
              activeBrowserId === browserItem.id
                ? 'bg-[#1447C9] text-white border-[#1447C9]'
                : 'bg-white text-[#0B2E83] border-[#1447C9]/25 hover:border-[#1447C9]'
            "
            @click="activeBrowserId = browserItem.id"
          >
            <span
              class="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white border border-[#1447C9]/15 flex items-center justify-center shrink-0"
            >
              <ReactIcon
                :name="browserItem.icon"
                :color="browserItem.color"
                class="w-4 h-4 sm:w-5 sm:h-5"
              />
            </span>
            <div class="min-w-0">
              <p class="text-xs sm:text-sm font-bold truncate">{{ browserItem.name }}</p>
              <p
                class="text-[10px] sm:text-[11px] font-semibold truncate"
                :class="activeBrowserId === browserItem.id ? 'text-[#FACC15]' : 'text-[#1447C9]'"
              >
                {{ browserItem.subtitle }}
              </p>
            </div>
          </button>
        </div>

        <!-- Selected Browser Walkthrough + Build From Source -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          <!-- Selected Browser Guide (White) -->
          <div
            class="lg:col-span-7 min-w-0 rounded-2xl sm:rounded-3xl bg-white border-2 border-[#1447C9] p-4 sm:p-8"
          >
            <div
              class="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 mb-5 sm:mb-6 border-b-2 border-[#1447C9]/15"
            >
              <div class="flex items-center gap-2.5 sm:gap-3">
                <span
                  class="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-white border-2 border-[#1447C9]/20 flex items-center justify-center"
                >
                  <ReactIcon
                    :name="activeBrowser.icon"
                    :color="activeBrowser.color"
                    class="w-5 h-5 sm:w-6 sm:h-6"
                  />
                </span>
                <div>
                  <h3 class="text-base sm:text-xl font-bold text-[#0B2E83]">
                    {{ activeBrowser.name }}
                  </h3>
                  <p class="text-[11px] sm:text-xs font-bold font-mono-version text-[#1447C9]">
                    {{ activeBrowser.archive }}
                  </p>
                </div>
              </div>

              <a
                href="https://github.com/Ibrahist/Revert247/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                class="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold bg-[#FACC15] hover:bg-[#0B2E83] text-[#0B2E83] hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <ReactIcon name="LuDownload" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Download Archive</span>
              </a>
            </div>

            <!-- Store Fast-Path or Under-Review Note (driven from STORE_LISTINGS) -->
            <div
              v-if="activeBrowserStore.status === 'available' && activeBrowserStore.url"
              class="rounded-2xl bg-[#ECFDF5] border-2 border-[#059669]/40 p-3.5 sm:p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <p class="text-xs sm:text-sm font-semibold text-[#065F46] leading-relaxed">
                <strong class="font-bold">Easiest:</strong> open the
                {{ chromeListing.label }} listing and click <strong>Add to Chrome</strong> (Brave:
                <strong>Add to Brave</strong>) — or follow the manual steps below.
              </p>
              <a
                :href="activeBrowserStore.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="
                  activeBrowser.id === 'brave'
                    ? 'Add Revert247 to Brave from the Chrome Web Store'
                    : 'Add Revert247 to Chrome from the Chrome Web Store'
                "
                class="min-h-[40px] px-4 py-2 rounded-full text-xs font-bold bg-[#1447C9] hover:bg-[#0B2E83] text-white transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <ReactIcon name="SiGooglechrome" color="#FACC15" class="w-3.5 h-3.5" />
                <span>{{ chromeStoreCtaLabel }}</span>
              </a>
            </div>

            <div
              v-else-if="activeBrowserStore.status === 'review'"
              class="rounded-2xl bg-[#FEFCE8] border-2 border-[#CA8A04]/45 px-4 py-3 mb-5 text-xs sm:text-sm font-semibold text-[#0B2E83]"
            >
              Store listing under review ({{ activeBrowserStore.label }}). Use the manual steps
              below for now.
            </div>

            <p class="text-[11px] font-bold uppercase tracking-wider text-[#0B2E83]/70 mb-2.5">
              Manual install from GitHub (developer mode)
            </p>

            <!-- Copyable Extensions URL Bar -->
            <div
              class="rounded-2xl bg-white border-2 border-[#1447C9]/25 px-3 sm:px-4 py-2.5 sm:py-3 mb-5 sm:mb-6 flex items-center justify-between gap-2.5 sm:gap-3"
            >
              <div class="min-w-0">
                <span
                  class="block text-[10px] font-bold uppercase tracking-wider text-[#0B2E83]/65"
                >
                  Extensions Page URL
                </span>
                <code
                  class="text-[11px] sm:text-xs font-bold font-mono-version text-[#1447C9] break-all"
                >
                  {{ activeBrowser.extensionsUrl }}
                </code>
              </div>
              <button
                type="button"
                aria-label="Copy extensions page URL"
                class="px-2.5 py-1.5 sm:px-3.5 rounded-xl text-[11px] sm:text-xs font-bold bg-[#1447C9] hover:bg-[#0B2E83] text-white inline-flex items-center gap-1 sm:gap-1.5 shrink-0 transition-colors"
                @click="copySnippet(activeBrowser.extensionsUrl, 'browserUrl')"
              >
                <ReactIcon
                  :name="copiedSnippetKey === 'browserUrl' ? 'LuCheck' : 'LuCopy'"
                  class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FACC15]"
                />
                <span>{{ copiedSnippetKey === 'browserUrl' ? 'Copied' : 'Copy URL' }}</span>
              </button>
            </div>

            <ol class="space-y-3 sm:space-y-3.5">
              <li
                v-for="(stepText, sIdx) in activeBrowser.steps"
                :key="stepText"
                class="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-[#0B2E83]"
              >
                <span
                  class="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#1447C9] text-[#FACC15] font-mono-version text-[11px] sm:text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
                >
                  {{ sIdx + 1 }}
                </span>
                <span class="leading-relaxed">{{ stepText }}</span>
              </li>
            </ol>
          </div>

          <!-- Build From Source Solid Deep Blue Terminal -->
          <div
            class="r247-surface-blue lg:col-span-5 min-w-0 rounded-2xl sm:rounded-3xl bg-[#0B2E83] text-white p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6"
          >
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#FACC15] text-[#0B2E83]">
                  Build From Source
                </span>
                <ReactIcon name="LuTerminal" class="w-4 h-4 text-[#FACC15]" />
              </div>
              <h3 class="text-xl font-bold text-white">Reproducible Local Build</h3>
              <p class="text-xs text-white/80 mt-1.5 leading-relaxed">
                Requires Node.js &ge; 22 and pnpm &ge; 10. Builds Chromium, Edge, and Firefox MV3
                packages in one command.
              </p>

              <div class="mt-5 rounded-2xl bg-[#1447C9] border-2 border-white/20 overflow-hidden">
                <div
                  class="px-4 py-1.5 border-b border-white/15 flex items-center justify-between text-[11px] font-mono-version text-white"
                >
                  <span>terminal</span>
                  <button
                    type="button"
                    aria-label="Copy build commands"
                    class="inline-flex items-center gap-1 px-2.5 py-1 sm:px-3 rounded-full bg-[#FACC15] text-[#0B2E83] text-[11px] font-bold"
                    @click="copySnippet(buildCommands, 'buildCmd')"
                  >
                    <ReactIcon
                      :name="copiedSnippetKey === 'buildCmd' ? 'LuCheck' : 'LuCopy'"
                      class="w-3.5 h-3.5"
                    />
                    <span>{{ copiedSnippetKey === 'buildCmd' ? 'Copied' : 'Copy' }}</span>
                  </button>
                </div>
                <pre
                  class="p-4 text-xs font-mono-version leading-relaxed text-[#FACC15] whitespace-pre-wrap break-all sm:whitespace-pre sm:break-normal overflow-x-auto r247-scroll-on-blue bg-[#0B2E83]"
                ><code>{{ buildCommands }}</code></pre>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 text-center font-mono-version text-[11px]">
              <div class="rounded-xl bg-[#1447C9] border border-white/20 py-2 px-2">
                <span class="block text-white/75 text-[10px]">Chrome / Brave</span>
                <span class="text-white font-bold">dist/chrome</span>
              </div>
              <div class="rounded-xl bg-[#1447C9] border border-white/20 py-2 px-2">
                <span class="block text-white/75 text-[10px]">Edge</span>
                <span class="text-white font-bold">dist/edge</span>
              </div>
              <div class="rounded-xl bg-[#1447C9] border border-white/20 py-2 px-2">
                <span class="block text-white/75 text-[10px]">Firefox</span>
                <span class="text-[#FACC15] font-bold">dist/firefox</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- 8. BOLD FLAT YELLOW FINAL CTA BANNER (ZERO GRADIENTS)               -->
    <!-- =================================================================== -->
    <section class="w-full bg-white pb-12 sm:pb-20">
      <div class="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div
          data-reveal
          class="r247-surface-yellow rounded-2xl sm:rounded-3xl bg-[#FACC15] border-2 border-[#0B2E83] p-6 sm:p-12 text-center text-[#0B2E83]"
        >
          <img
            src="/icons/logo.svg"
            alt="Revert247"
            width="52"
            height="52"
            class="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl mx-auto mb-4 sm:mb-5 border-2 border-white"
          />
          <h2 class="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B2E83]">
            Ready to inspect any website locally?
          </h2>
          <p
            class="mt-2.5 sm:mt-3 text-xs sm:text-base text-[#0B2E83]/85 max-w-xl mx-auto font-medium"
          >
            Free, open-source under MIT, and engineered for zero telemetry across Chrome, Brave,
            Edge, and Firefox.
          </p>

          <div class="mt-5 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <a
              v-if="chromeListing.status === 'available' && chromeStoreUrl"
              :href="chromeStoreUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Add Revert247 to Chrome from the Chrome Web Store"
              class="min-h-[44px] px-4 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#1447C9] hover:bg-[#0B2E83] text-white transition-colors inline-flex items-center gap-2"
            >
              <span class="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0">
                <ReactIcon name="SiGooglechrome" color="#4285F4" class="w-3.5 h-3.5" />
              </span>
              <span>{{ chromeStoreCtaLabel }}</span>
            </a>

            <a
              href="https://github.com/Ibrahist/Revert247/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              class="min-h-[44px] px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-white hover:bg-[#0B2E83] text-[#0B2E83] hover:text-white border-2 border-[#0B2E83] transition-colors inline-flex items-center gap-1.5 sm:gap-2"
            >
              <ReactIcon name="LuDownload" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>GitHub Releases</span>
            </a>

            <a
              href="https://github.com/Ibrahist/Revert247"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-white hover:bg-[#0B2E83] text-[#0B2E83] hover:text-white border-2 border-[#0B2E83] transition-colors inline-flex items-center gap-1.5 sm:gap-2"
            >
              <ReactIcon name="SiGithub" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Star on GitHub</span>
            </a>

            <NuxtLink
              to="/options"
              class="px-3.5 py-2 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-[#0B2E83] hover:underline inline-flex items-center gap-1.5"
            >
              <ReactIcon name="LuSlidersHorizontal" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Configure Settings</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import {
  CATEGORY_FINGERPRINT_FILES,
  FINGERPRINT_CATEGORIES,
  getFingerprints,
  type CategoryId,
  type TechnologyFingerprint,
} from '@revert247/fingerprints'
import { computed, ref } from 'vue'
import { useI18n } from '~/composables/useI18n'
import { useScrollReveal } from '~/composables/useScrollReveal'
import { getCategoryReactIcon, getTechnologyReactIcon } from '~/src/utils/icons'
import { REACT_ICONS, type ReactIconName } from '~/src/utils/reactIconsData'
import {
  CHROME_STORE_CTA_LABEL,
  STORE_LISTINGS,
  getStoreListing,
  type StoreListing,
} from '~/src/utils/storeListings'

const { t } = useI18n()
useScrollReveal()

const totalCategories = FINGERPRINT_CATEGORIES.length
const totalTechnologies = getFingerprints().length
const totalReactIcons = Object.keys(REACT_ICONS).length

const chromeListing = getStoreListing('chrome')
const chromeStoreUrl = chromeListing.url ?? ''
const chromeStoreCtaLabel = CHROME_STORE_CTA_LABEL
const reviewListings = STORE_LISTINGS.filter((listing) => listing.status === 'review')

const browserMeta: Record<
  StoreListing['id'],
  { shortName: string; icon: ReactIconName; color: string }
> = {
  chrome: { shortName: 'Chrome', icon: 'SiGooglechrome', color: '#4285F4' },
  brave: { shortName: 'Brave', icon: 'SiBrave', color: '#FB542B' },
  edge: { shortName: 'Edge', icon: 'FaEdge', color: '#0078D7' },
  firefox: { shortName: 'Firefox', icon: 'SiFirefoxbrowser', color: '#FF7139' },
}

const heroBrowserChips = STORE_LISTINGS.map((listing) => ({
  ...listing,
  ...browserMeta[listing.id],
  badge: listing.status === 'available' ? 'Store' : 'Soon',
}))

// ---------------------------------------------------------------------------
// Palette Swatch Copy Feedback (used in Bento Palette Card)
// ---------------------------------------------------------------------------
const copiedHeroColor = ref('')

async function copyHeroColor(val: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(val)
  } catch {
    // Ignore clipboard failure in restricted contexts
  }
  copiedHeroColor.value = val
  window.setTimeout(() => {
    if (copiedHeroColor.value === val) copiedHeroColor.value = ''
  }, 1400)
}

// ---------------------------------------------------------------------------
// Marquee Tech Ticker (authentic brand colors on borderless white pills)
// ---------------------------------------------------------------------------
const tickerItems: Array<{
  name: string
  category: CategoryId
  icon: ReactIconName
  color: string
}> = [
  { name: 'React', category: 'javascript-frameworks', icon: 'SiReact', color: '#0EA5E9' },
  { name: 'Nuxt', category: 'javascript-frameworks', icon: 'SiNuxt', color: '#00DC82' },
  { name: 'Next.js', category: 'javascript-frameworks', icon: 'SiNextdotjs', color: '#000000' },
  { name: 'Vue.js', category: 'javascript-frameworks', icon: 'SiVuedotjs', color: '#4FC08D' },
  { name: 'Tailwind CSS', category: 'ui-frameworks', icon: 'SiTailwindcss', color: '#06B6D4' },
  { name: 'Cloudflare', category: 'cdn', icon: 'SiCloudflare', color: '#F38020' },
  { name: 'Vercel', category: 'paas', icon: 'SiVercel', color: '#000000' },
  { name: 'Stripe', category: 'payment-processors', icon: 'SiStripe', color: '#635BFF' },
  { name: 'Supabase', category: 'databases', icon: 'SiSupabase', color: '#3ECF8E' },
  { name: 'Auth0', category: 'authentication', icon: 'SiAuth0', color: '#EB5424' },
  { name: 'PostHog', category: 'analytics', icon: 'SiPosthog', color: '#1D4AFF' },
  { name: 'Sentry', category: 'issue-trackers', icon: 'SiSentry', color: '#362D59' },
  { name: 'Shopify', category: 'ecommerce', icon: 'SiShopify', color: '#7AB55C' },
  { name: 'WordPress', category: 'cms', icon: 'SiWordpress', color: '#21759B' },
  { name: 'Astro', category: 'static-site-generators', icon: 'SiAstro', color: '#FF5D01' },
  { name: 'Svelte', category: 'javascript-frameworks', icon: 'SiSvelte', color: '#FF3E00' },
  { name: 'Laravel', category: 'web-frameworks', icon: 'SiLaravel', color: '#FF2D20' },
  { name: 'Mapbox', category: 'maps', icon: 'SiMapbox', color: '#000000' },
  { name: 'Nginx', category: 'web-servers', icon: 'SiNginx', color: '#009639' },
  { name: 'PostgreSQL', category: 'databases', icon: 'SiPostgresql', color: '#4169E1' },
  { name: 'Rust', category: 'programming-languages', icon: 'SiRust', color: '#000000' },
  { name: 'Go', category: 'programming-languages', icon: 'SiGo', color: '#00ADD8' },
]

const duplicatedTicker = [...tickerItems, ...tickerItems]

// ---------------------------------------------------------------------------
// Capabilities Bento Interactive State
// ---------------------------------------------------------------------------
const signalLayers: Array<{ label: string; icon: ReactIconName; detail: string }> = [
  {
    label: 'HTTP Headers',
    icon: 'LuServer',
    detail:
      'Passively inspects main-document headers and every same-origin XHR/fetch header used by a built-in or custom fingerprint (Server, Via, CF-*, X-Vercel-*, X-Powered-By, HSTS, CSP).',
  },
  {
    label: 'Cookie Names',
    icon: 'LuCookie',
    detail:
      'Matches exact and wildcard/dotted cookie prefixes (_shopify_*, BIGipServer*, _pk_id.*) while discarding all cookie values immediately.',
  },
  {
    label: 'Meta Tags',
    icon: 'LuTag',
    detail:
      'Parses generator tags, Open Graph markers, CMS hints, and platform verification meta attributes across the document head.',
  },
  {
    label: 'Resource URLs',
    icon: 'LuGlobe',
    detail:
      'Collects Performance Resource Timing entries, responsive srcset/data-src assets, @font-face sources, iframes, and web manifests.',
  },
  {
    label: 'HTML & DOM',
    icon: 'LuCode',
    detail:
      'Runs targeted CSS selector queries and head+tail HTML sampling so large enterprise pages stay fast without missing footer loaders.',
  },
  {
    label: 'CSS Variables',
    icon: 'LuPalette',
    detail:
      'Inspects :root custom properties and computed styles to differentiate Tailwind v3/v4, Bootstrap 5, Chakra, Radix, and design systems.',
  },
  {
    label: 'Main-World JS',
    icon: 'LuTerminal',
    detail:
      'A small main-world probe reads wildcard globals (webpackChunk*, __sveltekit_*), React 18/19 fibers, Vue 3 mounts, and Next.js App Router.',
  },
  {
    label: 'Implies Graph',
    icon: 'LuNetwork',
    detail:
      'Resolves transitive implies and excludes relationships with weighted confidence scoring and regex version extraction.',
  },
]

const activeSignalIdx = ref(0)
const activeSignal = computed(() => signalLayers[activeSignalIdx.value] ?? signalLayers[0]!)

const bentoPalette = ['#1447C9', '#0B2E83', '#FACC15', '#FFFFFF']

const exportTabs: Array<{ id: 'json' | 'md' | 'rule'; label: string }> = [
  { id: 'json', label: 'JSON' },
  { id: 'md', label: 'Markdown' },
  { id: 'rule', label: 'Custom Rule' },
]

const activeExportTab = ref<'json' | 'md' | 'rule'>('json')

const exportSnippets: Record<'json' | 'md' | 'rule', { filename: string; code: string }> = {
  json: {
    filename: 'revert247-acme-cloud.dev.json',
    code: `{
  "url": "https://acme-cloud.dev",
  "detected": 14,
  "technologies": [
    { "name": "Next.js", "version": "15.2.0", "category": "Web Frameworks" },
    { "name": "Tailwind CSS", "version": "4.0", "category": "UI Frameworks" },
    { "name": "Stripe", "category": "Payment Processors" }
  ],
  "primaryColors": ["#1447C9", "#0B2E83", "#FACC15", "#FFFFFF"]
}`,
  },
  md: {
    filename: 'revert247-acme-cloud.dev.md',
    code: `# Revert247 Report — acme-cloud.dev

- **Tech Stack:** Next.js v15.2.0, React v19.0.0, Tailwind CSS v4.0, Vercel, Cloudflare
- **Payment Processors:** Stripe
- **Authentication:** Auth0, Clerk
- **Primary Fonts:** Inter (Google Fonts), JetBrains Mono (Self-hosted)
- **Primary Colors:** \`#1447C9\`, \`#0B2E83\`, \`#FACC15\`, \`#FFFFFF\``,
  },
  rule: {
    filename: 'custom-fingerprints.json',
    code: `[
  {
    "name": "Internal Design System",
    "website": "https://design.acme.internal",
    "categories": ["ui-frameworks"],
    "css": ["--acme-brand-primary"],
    "dom": ["[data-acme-ui]"]
  }
]`,
  },
}

const currentExportSnippet = computed(() => exportSnippets[activeExportTab.value])
const copiedSnippetKey = ref('')

async function copySnippet(text: string, key: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // Ignore clipboard failure in restricted contexts
  }
  copiedSnippetKey.value = key
  window.setTimeout(() => {
    if (copiedSnippetKey.value === key) copiedSnippetKey.value = ''
  }, 1500)
}

// ---------------------------------------------------------------------------
// Languages & Tech Stacks Tabbed Showcase
// ---------------------------------------------------------------------------
const categoryList = CATEGORY_FINGERPRINT_FILES
const showcaseTab = ref<'languages' | 'stacks'>('languages')

const programmingLanguages = computed(
  () => categoryList.find((file) => file.category === 'programming-languages')?.technologies ?? [],
)

const techStacks = computed(
  () => categoryList.find((file) => file.category === 'tech-stack')?.technologies ?? [],
)

const activeShowcaseItems = computed(() =>
  showcaseTab.value === 'languages' ? programmingLanguages.value : techStacks.value,
)

// ---------------------------------------------------------------------------
// Fingerprint Explorer (Tech Stack first, then A-Z — matches popup order)
// ---------------------------------------------------------------------------
const selectedCategory = ref<CategoryId>('javascript-frameworks')
const searchQuery = ref('')

const orderedCategories = computed(() => {
  const copy = [...categoryList]
  copy.sort((a, b) => {
    if (a.category === 'tech-stack') return -1
    if (b.category === 'tech-stack') return 1
    return formatCategoryLabel(a.category).localeCompare(formatCategoryLabel(b.category))
  })
  return copy
})

const filteredTechnologies = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const pool = query
    ? categoryList.flatMap((file) => file.technologies)
    : (categoryList.find((file) => file.category === selectedCategory.value)?.technologies ?? [])

  if (!query) return pool
  return pool.filter(
    (tech) =>
      tech.name.toLowerCase().includes(query) ||
      tech.categories.some((c) => c.toLowerCase().includes(query)),
  )
})

function formatCategoryLabel(category: CategoryId): string {
  return t(`categories.${category}`)
}

function describeSignals(tech: TechnologyFingerprint): string[] {
  const signals: string[] = []
  if (tech.headers) signals.push('headers')
  if (tech.cookies) signals.push('cookies')
  if (tech.meta) signals.push('meta')
  if (tech.scripts) signals.push('scripts')
  if (tech.html) signals.push('html')
  if (tech.dom) signals.push('dom')
  if (tech.js) signals.push('js')
  if (tech.css) signals.push('css')
  if (tech.url) signals.push('url')
  return signals
}

function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function selectCategory(catId: CategoryId): void {
  searchQuery.value = ''
  selectedCategory.value = catId
}

function inspectTechnology(name: string, category: CategoryId): void {
  selectedCategory.value = category
  searchQuery.value = name
  scrollToSection('categories')
}

// ---------------------------------------------------------------------------
// Architecture & Permissions (Synced with Manifest V3)
// ---------------------------------------------------------------------------
const architectureSteps: Array<{
  num: string
  icon: ReactIconName
  title: string
  description: string
}> = [
  {
    num: '01',
    icon: 'LuRadio',
    title: 'Passive & Automatic Capture',
    description:
      'Service worker passively reads response headers and cookie names while the content script and a small main-world probe inspect DOM, CSS, fonts, and globals.',
  },
  {
    num: '02',
    icon: 'LuCpu',
    title: 'Deterministic Local Engine',
    description: `Signals run locally through the TypeScript detector across ${totalCategories} categories and ${totalTechnologies} signatures with version regexes and transitive implies resolution.`,
  },
  {
    num: '03',
    icon: 'LuFileCode',
    title: 'Instant Popup & Exports',
    description:
      'Updates the pinned toolbar badge automatically and renders a crisp two-column breakdown with Light/Dark themes and JSON, CSV, or Markdown exports.',
  },
]

const permissionsList = [
  {
    name: 'activeTab',
    purpose: 'Access active tab context when opening the popup or triggering a manual re-scan',
    scope: 'Active tab',
  },
  {
    name: 'scripting',
    purpose: 'Inject the bundled content script and a small main-world JS global probe',
    scope: 'HTTP / HTTPS tabs',
  },
  {
    name: 'storage',
    purpose: 'Save preferences in storage.local and ephemeral per-tab buffers in storage.session',
    scope: 'Local device only',
  },
  {
    name: 'webRequest',
    purpose: 'Passively observe HTTP response headers and cookie names (values always discarded)',
    scope: 'Read-only session',
  },
  {
    name: 'http://*/* & https://*/*',
    purpose: 'Enable automatic background scanning and live toolbar badge counts on web pages',
    scope: 'Per-site toggleable',
  },
]

// ---------------------------------------------------------------------------
// Cross-Browser Install Hub
// ---------------------------------------------------------------------------
interface BrowserGuide {
  id: 'chrome' | 'brave' | 'edge' | 'firefox'
  name: string
  subtitle: string
  icon: ReactIconName
  color: string
  archive: string
  extensionsUrl: string
  steps: string[]
}

const browserGuides: BrowserGuide[] = [
  {
    id: 'chrome',
    name: 'Google Chrome',
    subtitle: 'Chrome MV3',
    icon: 'SiGooglechrome',
    color: '#4285F4',
    archive: 'revert247-chrome-*.zip',
    extensionsUrl: 'chrome://extensions',
    steps: [
      'Download revert247-chrome-*.zip from GitHub Latest Release and extract it into a permanent folder.',
      'Open chrome://extensions in your address bar.',
      'Enable Developer mode using the toggle in the top-right corner.',
      'Click Load unpacked, choose the extracted folder, and pin Revert247 to your toolbar.',
    ],
  },
  {
    id: 'brave',
    name: 'Brave Browser',
    subtitle: 'Chromium MV3',
    icon: 'SiBrave',
    color: '#FB542B',
    archive: 'revert247-chrome-*.zip',
    extensionsUrl: 'brave://extensions',
    steps: [
      'Download revert247-chrome-*.zip from GitHub Latest Release and extract it.',
      'Open brave://extensions in Brave’s address bar.',
      'Turn on Developer mode in the top-right corner.',
      'Click Load unpacked, select the extracted folder, and pin Revert247 to the toolbar.',
    ],
  },
  {
    id: 'edge',
    name: 'Microsoft Edge',
    subtitle: 'Edge MV3',
    icon: 'FaEdge',
    color: '#0078D7',
    archive: 'revert247-edge-*.zip',
    extensionsUrl: 'edge://extensions',
    steps: [
      'Download revert247-edge-*.zip from GitHub Latest Release and extract it.',
      'Open edge://extensions in Microsoft Edge.',
      'Enable Developer mode in the left sidebar or top bar.',
      'Click Load unpacked, select the extracted folder, and pin Revert247 to the toolbar.',
    ],
  },
  {
    id: 'firefox',
    name: 'Mozilla Firefox',
    subtitle: 'Gecko MV3',
    icon: 'SiFirefoxbrowser',
    color: '#FF7139',
    archive: 'revert247-firefox-*.zip',
    extensionsUrl: 'about:debugging#/runtime/this-firefox',
    steps: [
      'Download revert247-firefox-*.zip from GitHub Latest Release and extract the archive.',
      'Open about:debugging#/runtime/this-firefox in Firefox.',
      'Click Load Temporary Add-on... near the top of the page.',
      'Select manifest.json inside the extracted folder and pin Revert247 to your toolbar.',
    ],
  },
]

const activeBrowserId = ref<BrowserGuide['id']>('chrome')
const activeBrowser = computed(
  () => browserGuides.find((b) => b.id === activeBrowserId.value) ?? browserGuides[0]!,
)
const activeBrowserStore = computed(() => getStoreListing(activeBrowser.value.id))

function selectInstallBrowser(id: BrowserGuide['id']): void {
  activeBrowserId.value = id
  scrollToSection('install-browser-guide')
}

const buildCommands = `git clone https://github.com/Ibrahist/Revert247.git
cd Revert247
pnpm install
pnpm build:all`
</script>
