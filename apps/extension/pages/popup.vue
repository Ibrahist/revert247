<!-- SPDX-License-Identifier: MIT -->
<template>
  <div
    class="w-full flex flex-col bg-wnx-bg text-wnx-text"
    :class="inExtension ? 'min-h-[480px]' : 'min-h-screen'"
  >
    <!-- Compact Extension Popup Header (Extension Context Only) -->
    <header
      v-if="inExtension"
      class="wnx-ext-header sticky top-0 z-30 w-full border-b border-wnx-border bg-white/95 backdrop-blur-md px-4 py-2.5 flex items-center justify-between gap-3"
    >
      <div class="flex items-center gap-2.5 min-w-0">
        <img
          src="/icons/logo.svg"
          alt="Revert247 logo"
          width="28"
          height="28"
          class="w-7 h-7 shrink-0"
        />
        <div class="min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="text-sm font-bold tracking-tight leading-none text-wnx-text">
              Revert247
            </span>
          </div>
          <p class="text-[11px] text-wnx-primary truncate font-mono-version max-w-[300px] mt-0.5">
            {{ store.scanResult?.url || store.activeTab.url || '—' }}
          </p>
        </div>
      </div>

      <div class="flex items-center gap-1.5 shrink-0">
        <span
          class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-wnx-accent text-wnx-black font-mono-version"
        >
          {{
            store.scanResult
              ? t('popup.detectedCount', { count: store.scanResult.technologies.length })
              : store.pingOk
                ? t('popup.workerOnline')
                : t('popup.loading')
          }}
        </span>

        <button
          type="button"
          :disabled="store.scanning || store.activeTab.status === 'unsupported' || isSiteDisabled"
          class="px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover disabled:opacity-50 text-white shadow-wnx-sm transition-colors inline-flex items-center gap-1.5"
          @click="store.scanActiveTab(true)"
        >
          <ReactIcon name="LuRefreshCw" class="w-3.5 h-3.5" />
          <span>{{ store.scanning ? t('popup.rescanning') : t('popup.rescan') }}</span>
        </button>

        <button
          type="button"
          :aria-label="t('popup.toggleTheme')"
          :title="t('popup.toggleTheme')"
          class="wnx-ext-control w-8 h-8 rounded-full bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text flex items-center justify-center transition-colors"
          @click="store.toggleTheme()"
        >
          <ReactIcon
            :name="store.theme === 'dark' ? 'LuSun' : 'LuMoon'"
            :color="store.theme === 'dark' ? '#FACC15' : '#2563EB'"
            class="w-3.5 h-3.5"
          />
        </button>

        <button
          type="button"
          :aria-label="t('nav.options')"
          :title="t('nav.options')"
          class="wnx-ext-control w-8 h-8 rounded-full bg-wnx-surface hover:bg-white border border-wnx-border hover:border-wnx-primary text-wnx-text flex items-center justify-center transition-colors"
          @click="openOptionsPage()"
        >
          <ReactIcon name="LuSlidersHorizontal" class="w-3.5 h-3.5" />
        </button>
      </div>
    </header>

    <AppNavbar v-else />

    <!-- Compact Search, Site Toggle & Export Strip for Extension Popup -->
    <section
      v-if="inExtension"
      class="w-full border-b border-wnx-border bg-wnx-surface px-4 py-2.5 flex flex-col gap-2"
    >
      <div class="flex items-center gap-2">
        <label for="wnx-search" class="sr-only">{{ t('popup.searchPlaceholder') }}</label>
        <div class="relative flex-1">
          <ReactIcon
            name="LuSearch"
            class="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-wnx-muted pointer-events-none"
          />
          <input
            id="wnx-search"
            ref="searchInput"
            v-model="searchQuery"
            type="search"
            :disabled="!store.scanResult"
            :placeholder="t('popup.searchPlaceholder')"
            class="wnx-ext-control w-full pl-8 pr-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-wnx-border text-wnx-text placeholder:text-wnx-muted disabled:opacity-50"
          />
        </div>
        <button
          v-if="searchQuery"
          type="button"
          class="wnx-ext-control px-2.5 py-1.5 rounded-full text-xs font-bold bg-white border border-wnx-border hover:border-wnx-primary transition-colors"
          @click="searchQuery = ''"
        >
          {{ t('popup.clearSearch') }}
        </button>

        <div class="flex items-center gap-1 shrink-0">
          <button
            type="button"
            :disabled="!store.scanResult"
            class="wnx-ext-control px-2.5 py-1 rounded-full text-[11px] font-bold bg-white border border-wnx-border hover:border-wnx-primary disabled:opacity-50 transition-colors"
            @click="downloadExport('json')"
          >
            JSON
          </button>
          <button
            type="button"
            :disabled="!store.scanResult"
            class="wnx-ext-control px-2.5 py-1 rounded-full text-[11px] font-bold bg-white border border-wnx-border hover:border-wnx-primary disabled:opacity-50 transition-colors"
            @click="downloadExport('csv')"
          >
            CSV
          </button>
          <button
            type="button"
            :disabled="!store.scanResult"
            class="wnx-ext-control px-2.5 py-1 rounded-full text-[11px] font-bold bg-white border border-wnx-border hover:border-wnx-primary disabled:opacity-50 transition-colors"
            @click="downloadExport('md')"
          >
            MD
          </button>
          <button
            type="button"
            :disabled="!store.scanResult"
            class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-wnx-accent hover:bg-wnx-accent-hover text-wnx-black disabled:opacity-50 transition-colors inline-flex items-center gap-1"
            @click="copySummary()"
          >
            <ReactIcon name="LuClipboardCheck" class="w-3 h-3" />
            <span>{{ summaryCopied ? t('popup.copied') : t('popup.copySummary') }}</span>
          </button>
        </div>
      </div>

      <div
        v-if="!store.hasHostPermission"
        class="flex items-center justify-between gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-[11px] font-semibold text-amber-900"
      >
        <span class="inline-flex items-center gap-1.5 min-w-0">
          <ReactIcon name="LuZap" class="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span class="truncate">{{ t('popup.autoDetectBanner') }}</span>
        </span>
        <button
          type="button"
          class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shrink-0 transition-colors"
          @click="store.requestHostPermission()"
        >
          {{ t('popup.enableAutoDetect') }}
        </button>
      </div>

      <div class="flex items-center justify-between gap-2 text-[11px] text-wnx-muted">
        <p aria-live="polite" class="truncate">
          {{
            store.scanning
              ? t('popup.scanning')
              : store.activeTab.rawMessage ||
                t(store.activeTab.messageKey, store.activeTab.messageParams)
          }}
        </p>

        <button
          v-if="activeHostname"
          type="button"
          :aria-pressed="!isSiteDisabled"
          class="px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors inline-flex items-center gap-1.5 shrink-0"
          :class="
            isSiteDisabled
              ? 'bg-rose-500/15 border-rose-400/50 text-rose-500 hover:bg-rose-500/20'
              : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-600 hover:bg-emerald-500/20'
          "
          @click="store.toggleSiteEnabled()"
        >
          <ReactIcon name="LuPower" class="w-3 h-3" />
          <span>{{ isSiteDisabled ? t('popup.siteDisabled') : t('popup.siteEnabled') }}</span>
        </button>
      </div>
    </section>

    <!-- Scanner Header Band (Web Preview Only) -->
    <section v-else class="wnx-hero-backdrop w-full border-b border-wnx-border">
      <div class="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-7 flex flex-col gap-5">
        <!-- Web Preview Banner -->
        <div
          v-if="store.activeTab.tabId === null"
          class="rounded-2xl bg-white/90 border border-blue-200/80 px-4 py-3 shadow-wnx-sm flex flex-wrap items-center justify-between gap-3"
        >
          <div class="flex items-center gap-2.5 text-xs font-semibold text-wnx-text">
            <span
              class="w-7 h-7 rounded-xl bg-blue-50 text-wnx-primary flex items-center justify-center shrink-0"
            >
              <ReactIcon name="LuGlobe" class="w-4 h-4" />
            </span>
            <span>{{ t('popup.webPreviewBanner') }}</span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button
              v-if="!store.scanResult"
              type="button"
              class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors"
              @click="store.loadDemoScan()"
            >
              {{ t('popup.loadDemo') }}
            </button>
            <NuxtLink
              to="/"
              class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-accent hover:bg-wnx-accent-hover text-wnx-black transition-colors"
            >
              {{ t('popup.fullDetails') }}
            </NuxtLink>
          </div>
        </div>

        <!-- Top Bar: Active Tab Summary + Search & Export in Full-Width Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          <!-- Active Tab Card -->
          <section
            data-reveal
            class="min-w-0 rounded-3xl bg-white border border-wnx-border p-4 sm:p-5 shadow-wnx-sm flex flex-col justify-between gap-3"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-wnx-muted">
                {{ t('popup.activeTab') }}
              </span>
              <span
                class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-accent text-wnx-black font-mono-version"
              >
                {{
                  store.scanResult
                    ? t('popup.detectedCount', { count: store.scanResult.technologies.length })
                    : store.pingOk
                      ? t('popup.workerOnline')
                      : t('popup.localPreview')
                }}
              </span>
            </div>

            <div class="min-w-0">
              <h1 class="text-lg font-bold truncate" :title="store.activeTab.title">
                {{
                  store.scanResult?.title ||
                  store.activeTab.title ||
                  (store.hydrated ? t('popup.untitledTab') : t('popup.loading'))
                }}
              </h1>
              <p class="text-xs text-wnx-primary truncate font-mono-version mt-0.5">
                {{ store.scanResult?.url || store.activeTab.url || '—' }}
              </p>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p aria-live="polite" class="text-xs text-wnx-muted truncate">
                {{
                  store.scanning
                    ? t('popup.scanning')
                    : store.activeTab.rawMessage ||
                      t(store.activeTab.messageKey, store.activeTab.messageParams)
                }}
              </p>
              <button
                type="button"
                :disabled="store.scanning || store.activeTab.status === 'unsupported'"
                class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover disabled:opacity-50 text-white shadow-wnx-sm transition-colors shrink-0 inline-flex items-center gap-1.5"
                @click="store.scanActiveTab(true)"
              >
                <ReactIcon name="LuRefreshCw" class="w-3.5 h-3.5" />
                <span>{{ store.scanning ? t('popup.rescanning') : t('popup.rescan') }}</span>
              </button>
            </div>
          </section>

          <!-- Search + Export Card -->
          <section
            data-reveal
            data-reveal-delay="1"
            class="min-w-0 rounded-3xl bg-white border border-wnx-border p-4 sm:p-5 shadow-wnx-sm flex flex-col justify-between gap-3"
          >
            <div class="flex items-center gap-2">
              <label for="wnx-search" class="sr-only">{{ t('popup.searchPlaceholder') }}</label>
              <div class="relative flex-1">
                <ReactIcon
                  name="LuSearch"
                  class="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-wnx-muted pointer-events-none"
                />
                <input
                  id="wnx-search"
                  ref="searchInput"
                  v-model="searchQuery"
                  type="search"
                  :disabled="!store.scanResult"
                  :placeholder="t('popup.searchPlaceholder')"
                  class="w-full pl-9 pr-3.5 py-2.5 rounded-full text-xs font-semibold bg-wnx-surface border border-wnx-border text-wnx-text placeholder:text-wnx-muted disabled:opacity-50"
                />
              </div>
              <button
                v-if="searchQuery"
                type="button"
                class="px-3 py-2 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary transition-colors"
                @click="searchQuery = ''"
              >
                {{ t('popup.clearSearch') }}
              </button>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-bold text-wnx-muted mr-1 inline-flex items-center gap-1">
                  <ReactIcon name="LuDownload" class="w-3.5 h-3.5" />
                  {{ t('popup.exportLabel') }}:
                </span>
                <button
                  type="button"
                  :disabled="!store.scanResult"
                  class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary disabled:opacity-50 transition-colors"
                  @click="downloadExport('json')"
                >
                  JSON
                </button>
                <button
                  type="button"
                  :disabled="!store.scanResult"
                  class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary disabled:opacity-50 transition-colors"
                  @click="downloadExport('csv')"
                >
                  CSV
                </button>
                <button
                  type="button"
                  :disabled="!store.scanResult"
                  class="px-3 py-1 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary disabled:opacity-50 transition-colors"
                  @click="downloadExport('md')"
                >
                  MD
                </button>
              </div>

              <button
                type="button"
                :disabled="!store.scanResult"
                class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-accent hover:bg-wnx-accent-hover text-wnx-black disabled:opacity-50 transition-colors inline-flex items-center gap-1.5"
                @click="copySummary()"
              >
                <ReactIcon name="LuClipboardCheck" class="w-3.5 h-3.5" />
                <span>{{ summaryCopied ? t('popup.copied') : t('popup.copySummary') }}</span>
              </button>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <button
                v-if="activeHostname"
                type="button"
                :aria-pressed="!isSiteDisabled"
                class="px-3 py-1.5 rounded-full text-xs font-bold border transition-colors inline-flex items-center gap-1.5"
                :class="
                  isSiteDisabled
                    ? 'bg-rose-500/15 border-rose-400/50 text-rose-600'
                    : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700'
                "
                @click="store.toggleSiteEnabled()"
              >
                <ReactIcon name="LuPower" class="w-3.5 h-3.5" />
                <span>{{ isSiteDisabled ? t('popup.siteDisabled') : t('popup.siteEnabled') }}</span>
              </button>

              <button
                type="button"
                :aria-label="t('popup.toggleTheme')"
                class="wnx-ext-control px-3 py-1.5 rounded-full text-xs font-bold bg-wnx-surface border border-wnx-border hover:border-wnx-primary transition-colors inline-flex items-center gap-1.5"
                @click="store.toggleTheme()"
              >
                <ReactIcon
                  :name="store.theme === 'dark' ? 'LuSun' : 'LuMoon'"
                  :color="store.theme === 'dark' ? '#FACC15' : '#2563EB'"
                  class="w-3.5 h-3.5"
                />
                <span>{{ store.theme === 'dark' ? 'Light' : 'Dark' }}</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </section>

    <!-- Boxed Results Workspace -->
    <main
      class="w-full flex-1 flex flex-col"
      :class="inExtension ? 'px-4 py-4' : 'px-4 sm:px-6 lg:px-8 py-6 sm:py-7'"
    >
      <!-- Responsive Masonry Category Layout -->
      <section
        v-if="store.scanResult"
        aria-label="Detected technologies by category"
        class="w-full"
      >
        <p
          v-if="visibleCategories.length === 0"
          class="rounded-3xl bg-wnx-surface border border-wnx-border p-8 text-center text-sm text-wnx-muted"
        >
          {{ t('popup.noResults', { query: searchQuery }) }}
        </p>

        <div v-else :class="inExtension ? 'columns-2 gap-3.5' : 'columns-1 md:columns-2 gap-5'">
          <article
            v-for="cat in visibleCategories"
            :key="cat.id"
            class="wnx-ext-card break-inside-avoid mb-5 rounded-3xl bg-white border border-wnx-border overflow-hidden shadow-wnx-sm"
          >
            <header
              class="px-4 py-3 flex items-center justify-between gap-2 border-b border-wnx-border bg-wnx-surface"
            >
              <div class="flex items-center gap-2.5 min-w-0">
                <span
                  class="w-7 h-7 rounded-xl bg-white border border-wnx-border shadow-wnx-sm flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <ReactIcon
                    :name="getCategoryReactIconSpec(cat.id).icon"
                    :color="getCategoryReactIconSpec(cat.id).color"
                    class="w-4 h-4"
                  />
                </span>
                <h2 class="text-sm font-bold truncate">{{ t(`categories.${cat.id}`) }}</h2>
              </div>
              <span
                class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-wnx-primary text-white font-mono-version shrink-0"
              >
                {{ cat.count }}
              </span>
            </header>

            <div class="p-3.5 flex flex-col gap-2.5">
              <!-- Font Provenance List inside primary-fonts -->
              <ul v-if="cat.id === 'primary-fonts' && filteredFonts.length > 0" class="space-y-2">
                <li
                  v-for="font in filteredFonts"
                  :key="font.family"
                  class="flex items-center justify-between gap-2 rounded-2xl bg-wnx-surface border border-wnx-border px-3.5 py-2.5"
                >
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span
                      class="w-8 h-8 rounded-xl bg-white border border-wnx-border shadow-wnx-sm flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <ReactIcon
                        :name="font.source === 'google-fonts' ? 'SiGooglefonts' : 'LuType'"
                        :color="font.source === 'google-fonts' ? '#4285F4' : '#7C3AED'"
                        class="w-4 h-4"
                      />
                    </span>
                    <div class="min-w-0">
                      <p class="text-xs font-bold truncate">{{ font.family }}</p>
                      <p class="text-[11px] text-wnx-muted font-mono-version truncate">
                        {{ font.weights.join(', ') }}
                      </p>
                    </div>
                  </div>
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-wnx-accent text-wnx-black shrink-0"
                  >
                    {{ t(`fonts.${font.source}`) }}
                  </span>
                </li>
              </ul>

              <!-- CIELAB Color Swatches inside primary-colors -->
              <div
                v-if="cat.id === 'primary-colors' && filteredColors.length > 0"
                class="space-y-2"
              >
                <div class="flex items-center justify-between">
                  <button
                    type="button"
                    class="text-xs font-bold text-wnx-primary hover:underline font-mono-version inline-flex items-center gap-1.5"
                    @click="cycleColorFormat()"
                  >
                    <ReactIcon name="LuPalette" color="#EC4899" class="w-3.5 h-3.5" />
                    <span>{{
                      t('popup.colorFormatToggle', { format: colorFormat.toUpperCase() })
                    }}</span>
                  </button>
                  <span
                    v-if="copiedColorValue"
                    aria-live="polite"
                    class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-wnx-accent text-wnx-black inline-flex items-center gap-1"
                  >
                    <ReactIcon name="LuCheck" class="w-3 h-3" />
                    <span>{{ t('popup.copiedColor', { value: copiedColorValue }) }}</span>
                  </span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    v-for="color in filteredColors"
                    :key="color.hex"
                    type="button"
                    class="group flex items-center justify-between gap-2 rounded-2xl bg-wnx-surface border border-wnx-border px-3 py-2 text-left hover:border-wnx-primary transition-colors"
                    :title="`${color.hex} | ${color.rgb} | ${color.hsl}`"
                    @click="copyColor(color[colorFormat])"
                  >
                    <span class="flex items-center gap-2.5 min-w-0">
                      <span
                        class="w-6 h-6 rounded-lg border border-black/10 shrink-0"
                        :style="{ backgroundColor: color.hex }"
                      />
                      <span class="min-w-0">
                        <span class="block text-xs font-mono-version font-bold truncate">
                          {{ color[colorFormat] }}
                        </span>
                        <span class="block text-[10px] text-wnx-muted truncate">
                          {{ t(`colors.${color.role}`) }}
                        </span>
                      </span>
                    </span>
                    <ReactIcon
                      name="LuCopy"
                      class="w-3.5 h-3.5 text-wnx-muted group-hover:text-wnx-primary shrink-0 transition-colors"
                    />
                  </button>
                </div>
              </div>

              <!-- Technology Items -->
              <ul v-if="cat.items.length > 0" class="space-y-2">
                <li
                  v-for="tech in cat.items"
                  :key="`${cat.id}-${tech.id}`"
                  class="rounded-2xl bg-wnx-surface border border-wnx-border px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div class="flex items-center gap-2.5 min-w-0">
                    <TechIconBadge :name="tech.name" :categories="tech.categories" />
                    <div class="min-w-0">
                      <div class="flex items-center gap-1.5">
                        <a
                          v-if="sanitizeWebsiteUrl(tech.website)"
                          :href="sanitizeWebsiteUrl(tech.website)"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="text-xs font-bold text-wnx-primary hover:underline truncate"
                          :aria-label="t('popup.visitWebsite', { name: tech.name })"
                        >
                          {{ tech.name }}
                        </a>
                        <span v-else class="text-xs font-bold truncate">{{ tech.name }}</span>

                        <span
                          v-if="tech.version"
                          class="wnx-ext-control px-1.5 py-0.5 rounded-md bg-white border border-wnx-border text-[10px] font-mono-version font-semibold shrink-0"
                        >
                          v{{ tech.version }}
                        </span>
                      </div>
                      <p
                        v-if="tech.impliedBy && tech.impliedBy.length > 0"
                        class="text-[10px] text-wnx-muted truncate"
                      >
                        {{ t('popup.impliedBy', { source: tech.impliedBy.join(', ') }) }}
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </article>
        </div>

        <!-- Bottom Contribute / Donate & Privacy Footer -->
        <div
          class="mt-4 pt-3 border-t border-wnx-border flex flex-wrap items-center justify-center gap-2"
        >
          <NuxtLink
            to="/privacy"
            class="wnx-ext-control px-4 py-2 rounded-full text-xs font-bold bg-wnx-surface hover:bg-wnx-primary border border-wnx-border hover:border-wnx-primary text-wnx-text hover:text-white transition-all inline-flex items-center gap-1.5 shadow-wnx-sm"
          >
            <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5 text-wnx-primary" />
            <span>{{ t('nav.privacy') }}</span>
          </NuxtLink>

          <a
            href="https://github.com/Ibrahist"
            target="_blank"
            rel="noopener noreferrer"
            class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-surface hover:bg-wnx-primary border border-wnx-border hover:border-wnx-primary text-wnx-text hover:text-white transition-all inline-flex items-center gap-2 shadow-wnx-sm"
          >
            <ReactIcon name="LuHeart" color="#E11D48" class="w-3.5 h-3.5" />
            <span>{{ t('popup.donatePrompt') }}</span>
            <ReactIcon name="SiGithub" class="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <section
        v-else
        class="rounded-3xl bg-wnx-surface border border-wnx-border p-10 flex-1 flex flex-col items-center justify-center text-center gap-4"
      >
        <span
          class="w-14 h-14 rounded-2xl bg-wnx-bg border border-wnx-border text-wnx-primary flex items-center justify-center"
        >
          <ReactIcon :name="isSiteDisabled ? 'LuPower' : 'LuRadar'" class="w-7 h-7" />
        </span>
        <p class="text-sm text-wnx-muted leading-relaxed max-w-md">
          {{
            isSiteDisabled
              ? t('popup.sitePausedHint', { host: activeHostname })
              : t('popup.emptyHint')
          }}
        </p>
        <button
          v-if="isSiteDisabled && activeHostname"
          type="button"
          class="px-5 py-2.5 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors inline-flex items-center gap-1.5"
          @click="store.toggleSiteEnabled()"
        >
          <ReactIcon name="LuPower" class="w-3.5 h-3.5" />
          <span>{{ t('popup.siteEnabled') }}</span>
        </button>
        <button
          v-else-if="store.activeTab.tabId === null"
          type="button"
          class="px-5 py-2.5 rounded-full text-xs font-bold bg-wnx-primary hover:bg-wnx-primary-hover text-white shadow-wnx-sm transition-colors"
          @click="store.loadDemoScan()"
        >
          {{ t('popup.loadDemo') }}
        </button>

        <div class="mt-2 flex flex-wrap items-center justify-center gap-2">
          <NuxtLink
            to="/privacy"
            class="wnx-ext-control px-4 py-2 rounded-full text-xs font-bold bg-wnx-bg hover:bg-wnx-primary border border-wnx-border hover:border-wnx-primary text-wnx-text hover:text-white transition-all inline-flex items-center gap-1.5"
          >
            <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5 text-wnx-primary" />
            <span>{{ t('nav.privacy') }}</span>
          </NuxtLink>

          <a
            href="https://github.com/Ibrahist"
            target="_blank"
            rel="noopener noreferrer"
            class="px-4 py-2 rounded-full text-xs font-bold bg-wnx-bg hover:bg-wnx-primary border border-wnx-border hover:border-wnx-primary text-wnx-text hover:text-white transition-all inline-flex items-center gap-2"
          >
            <ReactIcon name="LuHeart" color="#E11D48" class="w-3.5 h-3.5" />
            <span>{{ t('popup.donatePrompt') }}</span>
            <ReactIcon name="SiGithub" class="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </main>

    <AppFooter v-if="!inExtension" />
  </div>
</template>

<script setup lang="ts">
import type { DetectedTechnology } from '@revert247/detector'
import { FINGERPRINT_CATEGORIES, type CategoryId } from '@revert247/fingerprints'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '~/composables/useI18n'
import { useScrollReveal } from '~/composables/useScrollReveal'
import { sortCategoriesForDisplay } from '~/src/utils/categories'
import { isBrowserExtensionContext } from '~/src/utils/env'
import {
  formatAsCsv,
  formatAsJson,
  formatAsMarkdown,
  formatShareableSummary,
  sanitizeWebsiteUrl,
} from '~/src/utils/export'
import { getCategoryReactIconSpec } from '~/src/utils/icons'
import { isHostIgnored, normalizeIgnoredHost } from '~/src/utils/signals'
import { useExtensionStore } from '~/stores/extension'

const store = useExtensionStore()
const router = useRouter()
const { t } = useI18n()
const inExtension = isBrowserExtensionContext()
if (!inExtension) {
  useScrollReveal()
}

const currentTabUrl = computed(() => store.scanResult?.url || store.activeTab.url || '')
const activeHostname = computed(() => normalizeIgnoredHost(currentTabUrl.value))
const isSiteDisabled = computed(
  () =>
    Boolean(activeHostname.value) &&
    isHostIgnored(currentTabUrl.value, store.settings.ignoredHosts),
)

async function openOptionsPage() {
  try {
    const mod = await import('webextension-polyfill')
    if (mod.default?.runtime?.openOptionsPage) {
      await mod.default.runtime.openOptionsPage()
      return
    }
  } catch {
    // Fallback to in-app route
  }
  await router.push('/options')
}

const searchQuery = ref('')
const searchInput = ref<HTMLInputElement | null>(null)
const colorFormat = ref<'hex' | 'rgb' | 'hsl'>('hex')
const copiedColorValue = ref('')
const summaryCopied = ref(false)

function onKeyDown(e: KeyboardEvent) {
  const el = document.activeElement
  const isTyping =
    !!el &&
    (['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) ||
      (el as { isContentEditable?: boolean }).isContentEditable === true)
  if (e.key === '/' && !isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
    e.preventDefault()
    searchInput.value?.focus()
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeyDown))

function cycleColorFormat() {
  const order: Array<'hex' | 'rgb' | 'hsl'> = ['hex', 'rgb', 'hsl']
  const idx = order.indexOf(colorFormat.value)
  colorFormat.value = order[(idx + 1) % order.length] ?? 'hex'
}

const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase())

const filteredFonts = computed(() => {
  const fonts = store.scanResult?.fonts ?? []
  const q = normalizedQuery.value
  if (!q) return fonts
  return fonts.filter(
    (f) => f.family.toLowerCase().includes(q) || f.source.toLowerCase().includes(q),
  )
})

const filteredColors = computed(() => {
  const colors = store.scanResult?.colors ?? []
  const q = normalizedQuery.value
  if (!q) return colors
  return colors.filter(
    (c) =>
      c.hex.toLowerCase().includes(q) ||
      c.rgb.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q),
  )
})

const visibleCategories = computed(() => {
  const res = store.scanResult
  if (!res) return []
  const q = normalizedQuery.value
  const enabled = new Set(store.settings.enabledCategories)

  const cards: Array<{ id: CategoryId; items: DetectedTechnology[]; count: number }> = []

  for (const catId of FINGERPRINT_CATEGORIES) {
    if (!enabled.has(catId)) continue

    let items = res.grouped[catId] ?? []
    if (catId === 'tech-stack' && items.length === 0) {
      const summaryPool = res.technologies.filter((tech) =>
        tech.categories.some((c) =>
          [
            'javascript-frameworks',
            'web-frameworks',
            'cms',
            'ecommerce',
            'programming-languages',
            'ui-frameworks',
            'web-servers',
            'paas',
            'iaas',
            'hosting',
            'databases',
            'cdn',
            'operating-systems',
            'payment-processors',
            'static-site-generators',
            'mobile-frameworks',
          ].includes(c),
        ),
      )
      items = summaryPool.slice(0, 5)
    }

    if (q) {
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.version?.toLowerCase().includes(q) ?? false) ||
          catId.toLowerCase().includes(q),
      )
    }

    let extraCount = 0
    if (catId === 'primary-fonts') extraCount = filteredFonts.value.length
    if (catId === 'primary-colors') extraCount = filteredColors.value.length

    const count = items.length + extraCount
    if (count > 0) {
      cards.push({ id: catId, items, count })
    }
  }

  return sortCategoriesForDisplay(
    cards,
    (card) => card.id,
    (id) => t(`categories.${id}`),
  )
})

async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Popups without clipboard permission/focus (notably Firefox): try the legacy path
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  } catch {
    return false
  }
}

async function copyColor(value: string) {
  if (!(await writeClipboard(value))) return
  copiedColorValue.value = value
  window.setTimeout(() => {
    if (copiedColorValue.value === value) copiedColorValue.value = ''
  }, 1500)
}

async function copySummary() {
  if (!store.scanResult) return
  if (!(await writeClipboard(formatShareableSummary(store.scanResult)))) return
  summaryCopied.value = true
  window.setTimeout(() => {
    summaryCopied.value = false
  }, 1500)
}

function downloadExport(format: 'json' | 'csv' | 'md') {
  if (!store.scanResult) return
  const host = (() => {
    try {
      return new URL(store.scanResult.url).hostname.replace(/[^a-z0-9.-]/gi, '_')
    } catch {
      return 'scan'
    }
  })()

  const content =
    format === 'json'
      ? formatAsJson(store.scanResult)
      : format === 'csv'
        ? formatAsCsv(store.scanResult)
        : formatAsMarkdown(store.scanResult)

  const mime =
    format === 'json'
      ? 'application/json;charset=utf-8'
      : format === 'csv'
        ? 'text/csv;charset=utf-8'
        : 'text/markdown;charset=utf-8'

  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `revert247-${host}.${format}`
  document.body.appendChild(link)
  link.click()
  link.remove()
  // Revoking synchronously can cancel the download in Firefox/Safari
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>
