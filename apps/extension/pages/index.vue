<!-- SPDX-License-Identifier: MIT -->
<template>
  <div
    class="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-[#0B1120] text-[#0B2E83] dark:text-white transition-colors duration-200"
  >
    <AppNavbar />

    <!-- =================================================================== -->
    <!-- 1. CRISP FLAT WHITE HERO + SOLID BLUE INTERACTIVE WORKBENCH         -->
    <!-- =================================================================== -->
    <section
      class="w-full bg-white dark:bg-[#0B1120] border-b-2 border-[#1447C9]/15 dark:border-white/10"
    >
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
            class="text-3xl sm:text-5xl lg:text-[66px] font-bold tracking-[-0.035em] leading-[1.08] sm:leading-[1.06] text-[#0B2E83] dark:text-white text-balance"
          >
            See what powers
            <span
              class="block text-[#1447C9] dark:text-[#60A5FA] underline decoration-[#FACC15] decoration-4 sm:decoration-[6px] underline-offset-[6px] sm:underline-offset-[10px] pb-1.5 sm:pb-2"
            >
              every website.
            </span>
          </h1>

          <p
            class="mt-4 sm:mt-6 text-sm sm:text-lg text-[#0B2E83]/80 dark:text-slate-300 leading-relaxed max-w-2xl"
          >
            Revert247 is a free, open-source web technology profiler for
            <strong class="text-[#0B2E83] dark:text-white font-bold"
              >Chrome, Brave, Edge, and Firefox</strong
            >. Automatically detect frameworks, servers, fonts, and CIELAB color palettes — entirely
            on your device with zero telemetry.
          </p>

          <!-- Sharp Flat CTA Row (compact side-by-side on mobile & desktop) -->
          <div class="mt-5 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <NuxtLink
              to="/popup"
              class="px-4 py-2 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#FACC15] hover:bg-[#0B2E83] text-[#0B2E83] hover:text-white transition-colors inline-flex items-center gap-1.5 sm:gap-2"
            >
              <ReactIcon name="LuRadar" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Try Live Scanner</span>
            </NuxtLink>

            <a
              href="https://github.com/Ibrahist"
              target="_blank"
              rel="noopener noreferrer"
              class="px-4 py-2 sm:px-5 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-white dark:bg-[#111827] hover:bg-[#1447C9] text-[#1447C9] dark:text-white hover:text-white border-2 border-[#1447C9] dark:border-[#60A5FA] transition-colors inline-flex items-center gap-1.5 sm:gap-2"
            >
              <ReactIcon name="LuHeart" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Donate</span>
            </a>
          </div>

          <!-- Supported Browsers Strip (all 4 browser icons stay on one row) -->
          <div
            class="mt-5 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold text-[#0B2E83] dark:text-white max-w-full"
          >
            <span class="text-[#0B2E83]/65 dark:text-slate-400 shrink-0">Works natively on:</span>
            <div class="flex flex-nowrap items-center justify-center gap-1 sm:gap-2">
              <span
                class="px-2 py-1 sm:px-3 rounded-full bg-white dark:bg-[#111827] border border-[#1447C9]/20 dark:border-white/20 inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs whitespace-nowrap shrink-0"
              >
                <ReactIcon
                  name="SiGooglechrome"
                  color="#4285F4"
                  class="w-3 h-3 sm:w-3.5 sm:h-3.5"
                />
                <span>Chrome</span>
              </span>
              <span
                class="px-2 py-1 sm:px-3 rounded-full bg-white dark:bg-[#111827] border border-[#1447C9]/20 dark:border-white/20 inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs whitespace-nowrap shrink-0"
              >
                <ReactIcon name="SiBrave" color="#FB542B" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Brave</span>
              </span>
              <span
                class="px-2 py-1 sm:px-3 rounded-full bg-white dark:bg-[#111827] border border-[#1447C9]/20 dark:border-white/20 inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs whitespace-nowrap shrink-0"
              >
                <ReactIcon name="FaEdge" color="#0078D7" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>Edge</span>
              </span>
              <span
                class="px-2 py-1 sm:px-3 rounded-full bg-white dark:bg-[#111827] border border-[#1447C9]/20 dark:border-white/20 inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs whitespace-nowrap shrink-0"
              >
                <ReactIcon
                  name="SiFirefoxbrowser"
                  color="#FF7139"
                  class="w-3 h-3 sm:w-3.5 sm:h-3.5"
                />
                <span>Firefox</span>
              </span>
            </div>
          </div>
        </div>

        <!-- =============================================================== -->
        <!-- INTERACTIVE LIVE X-RAY WORKBENCH (FLAT SOLID BLUE FRAME)        -->
        <!-- =============================================================== -->
        <div class="mt-8 sm:mt-14 max-w-5xl mx-auto">
          <div
            class="rounded-2xl sm:rounded-3xl border-2 border-[#1447C9] bg-white overflow-hidden"
          >
            <!-- Solid Royal Blue Browser Chrome -->
            <div
              class="r247-surface-blue px-3 sm:px-5 py-2.5 sm:py-3 bg-[#1447C9] flex flex-wrap items-center justify-between gap-2 sm:gap-3"
            >
              <div class="flex items-center gap-2 sm:gap-3 min-w-0 max-w-full">
                <div class="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span class="w-2.5 h-2.5 rounded-full bg-white" />
                  <span class="w-2.5 h-2.5 rounded-full bg-[#FACC15]" />
                  <span class="w-2.5 h-2.5 rounded-full bg-[#0B2E83]" />
                </div>

                <!-- Selectable Website Tabs -->
                <div
                  role="tablist"
                  aria-label="Sample websites"
                  class="flex items-center gap-1 p-1 rounded-full bg-[#0B2E83] max-w-full overflow-x-auto r247-scroll-on-blue"
                >
                  <button
                    v-for="(preset, idx) in heroPresets"
                    :key="preset.domain"
                    type="button"
                    role="tab"
                    :aria-selected="activePresetIndex === idx"
                    class="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold font-mono-version transition-colors whitespace-nowrap shrink-0"
                    :class="
                      activePresetIndex === idx
                        ? 'bg-[#FACC15] text-[#0B2E83]'
                        : 'text-white/85 hover:text-white'
                    "
                    @click="selectHeroPreset(idx)"
                  >
                    {{ preset.domain }}
                  </button>
                </div>
              </div>

              <!-- Right Toolbar Controls: White / Blue Flip + Pinned Badge -->
              <div class="flex items-center gap-2 shrink-0">
                <div
                  role="group"
                  aria-label="Preview theme"
                  class="flex items-center p-0.5 rounded-full bg-[#0B2E83]"
                >
                  <button
                    type="button"
                    :aria-pressed="previewTheme === 'light'"
                    class="px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
                    :class="
                      previewTheme === 'light'
                        ? 'bg-white text-[#0B2E83]'
                        : 'text-white/85 hover:text-white'
                    "
                    @click="previewTheme = 'light'"
                  >
                    <ReactIcon name="LuSun" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    :aria-pressed="previewTheme === 'dark'"
                    class="px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
                    :class="
                      previewTheme === 'dark'
                        ? 'bg-[#FACC15] text-[#0B2E83]'
                        : 'text-white/85 hover:text-white'
                    "
                    @click="previewTheme = 'dark'"
                  >
                    <ReactIcon name="LuMoon" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    <span>Dark</span>
                  </button>
                </div>

                <!-- Pinned Extension Icon + Live Yellow Count Badge -->
                <div
                  class="relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white flex items-center justify-center"
                  title="Auto-scan pinned toolbar badge"
                >
                  <img
                    src="/icons/logo.svg"
                    alt="Revert247 toolbar icon"
                    width="24"
                    height="24"
                    class="w-5 h-5 sm:w-6 sm:h-6 rounded-md"
                  />
                  <span
                    class="absolute -right-1.5 -bottom-1.5 px-1.5 py-0.5 rounded-md text-[10px] font-bold font-mono-version leading-none border border-[#0B2E83]"
                    :class="
                      previewSitePaused ? 'bg-[#0B2E83] text-white' : 'bg-[#FACC15] text-[#0B2E83]'
                    "
                  >
                    {{ previewSitePaused ? 'OFF' : activePreset.detectedCount }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Extension Popup Simulation Canvas -->
            <div
              class="p-4 sm:p-6 transition-colors duration-200"
              :class="
                previewTheme === 'dark'
                  ? 'r247-surface-blue bg-[#0B2E83] text-white'
                  : 'bg-white text-[#0B2E83]'
              "
            >
              <!-- Popup Top Bar -->
              <div
                class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b-2"
                :class="previewTheme === 'dark' ? 'border-white/15' : 'border-[#1447C9]/15'"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <img
                    src="/icons/logo.svg"
                    alt="Revert247"
                    width="32"
                    height="32"
                    class="w-8 h-8 rounded-lg shrink-0"
                  />
                  <div class="min-w-0">
                    <p class="text-sm font-bold leading-tight">Revert247</p>
                    <p
                      class="text-xs font-mono-version truncate"
                      :class="previewTheme === 'dark' ? 'text-[#FACC15]' : 'text-[#1447C9]'"
                    >
                      https://{{ activePreset.domain }}
                    </p>
                  </div>
                </div>

                <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span
                    class="px-2.5 py-1 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold font-mono-version bg-[#FACC15] text-[#0B2E83]"
                  >
                    {{
                      previewSitePaused ? 'Worker Online' : `${activePreset.detectedCount} Detected`
                    }}
                  </span>
                  <button
                    type="button"
                    :aria-pressed="!previewSitePaused"
                    class="px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold border-2 transition-colors inline-flex items-center gap-1 sm:gap-1.5"
                    :class="
                      previewSitePaused
                        ? previewTheme === 'dark'
                          ? 'bg-transparent border-white text-white'
                          : 'bg-white border-[#0B2E83] text-[#0B2E83]'
                        : previewTheme === 'dark'
                          ? 'bg-[#1447C9] border-white/30 text-white hover:bg-[#FACC15] hover:text-[#0B2E83] hover:border-[#FACC15]'
                          : 'bg-[#1447C9] border-[#1447C9] text-white hover:bg-[#0B2E83]'
                    "
                    @click="previewSitePaused = !previewSitePaused"
                  >
                    <ReactIcon name="LuPower" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    <span>{{ previewSitePaused ? 'Off for this site' : 'On for this site' }}</span>
                  </button>
                </div>
              </div>

              <!-- Paused Per-Site State Preview -->
              <div
                v-if="previewSitePaused"
                class="rounded-2xl border-2 py-12 px-6 text-center flex flex-col items-center gap-4"
                :class="
                  previewTheme === 'dark'
                    ? 'bg-[#1447C9] border-white/20 text-white'
                    : 'bg-white border-[#1447C9]/20 text-[#0B2E83]'
                "
              >
                <span
                  class="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#FACC15] text-[#0B2E83]"
                >
                  <ReactIcon name="LuPower" class="w-6 h-6" />
                </span>
                <p class="text-sm font-semibold max-w-md">
                  Revert247 is turned off for
                  <strong class="font-mono-version">{{ activePreset.domain }}</strong>. Toggle back
                  on anytime to resume automatic scanning.
                </p>
                <button
                  type="button"
                  class="min-h-[44px] px-5 py-2.5 rounded-full text-xs font-bold bg-[#FACC15] hover:bg-white text-[#0B2E83] border-2 border-[#0B2E83] inline-flex items-center gap-1.5 transition-colors"
                  @click="previewSitePaused = false"
                >
                  <ReactIcon name="LuPower" class="w-3.5 h-3.5" />
                  <span>On for this site</span>
                </button>
              </div>

              <!-- Active 2-Column Extension Masonry Preview -->
              <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <!-- Left Column: Tech Stack + Infra Cards -->
                <div class="lg:col-span-7 flex flex-col gap-4 min-w-0">
                  <!-- Tech Stack Card -->
                  <div
                    class="rounded-2xl border-2 p-4"
                    :class="
                      previewTheme === 'dark'
                        ? 'bg-[#1447C9] border-white/20'
                        : 'bg-white border-[#1447C9]/20'
                    "
                  >
                    <div class="flex items-center justify-between gap-2 mb-3">
                      <div class="flex items-center gap-2">
                        <span
                          class="w-7 h-7 rounded-lg flex items-center justify-center"
                          :class="
                            previewTheme === 'dark'
                              ? 'bg-[#FACC15] text-[#0B2E83]'
                              : 'bg-[#1447C9] text-white'
                          "
                        >
                          <ReactIcon name="LuLayers" class="w-4 h-4" />
                        </span>
                        <span class="text-sm font-bold">Tech Stack</span>
                      </div>
                      <span
                        class="px-2 py-0.5 rounded-full text-[11px] font-bold font-mono-version"
                        :class="
                          previewTheme === 'dark'
                            ? 'bg-[#FACC15] text-[#0B2E83]'
                            : 'bg-[#1447C9] text-white'
                        "
                      >
                        {{ activePreset.stack.length }}
                      </span>
                    </div>

                    <div class="grid sm:grid-cols-2 gap-2">
                      <div
                        v-for="item in activePreset.stack"
                        :key="item.name"
                        class="rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 min-w-0"
                        :class="
                          previewTheme === 'dark'
                            ? 'bg-[#0B2E83] border-white/15'
                            : 'bg-white border-[#1447C9]/20'
                        "
                      >
                        <div class="flex items-center gap-2.5 min-w-0">
                          <span
                            class="w-8 h-8 rounded-lg bg-white border border-[#1447C9]/20 flex items-center justify-center shrink-0"
                          >
                            <ReactIcon :name="item.icon" :color="item.color" class="w-4 h-4" />
                          </span>
                          <div class="min-w-0">
                            <p
                              class="text-xs font-bold truncate"
                              :class="previewTheme === 'dark' ? 'text-white' : 'text-[#1447C9]'"
                            >
                              {{ item.name }}
                            </p>
                            <p
                              class="text-[10px] truncate"
                              :class="
                                previewTheme === 'dark' ? 'text-white/75' : 'text-[#0B2E83]/70'
                              "
                            >
                              {{ item.category }}
                            </p>
                          </div>
                        </div>
                        <span
                          v-if="item.version"
                          class="px-1.5 py-0.5 rounded text-[10px] font-bold font-mono-version shrink-0"
                          :class="
                            previewTheme === 'dark'
                              ? 'bg-[#FACC15] text-[#0B2E83]'
                              : 'bg-[#FACC15] text-[#0B2E83]'
                          "
                        >
                          {{ item.version }}
                        </span>
                      </div>
                    </div>
                  </div>

                  <!-- Secondary Categories Row -->
                  <div class="grid sm:grid-cols-2 gap-4">
                    <div
                      v-for="extra in activePreset.extras"
                      :key="extra.category"
                      class="rounded-2xl border-2 p-4"
                      :class="
                        previewTheme === 'dark'
                          ? 'bg-[#1447C9] border-white/20'
                          : 'bg-white border-[#1447C9]/20'
                      "
                    >
                      <div class="flex items-center justify-between gap-2 mb-2.5">
                        <div class="flex items-center gap-2 min-w-0">
                          <ReactIcon
                            :name="extra.catIcon"
                            class="w-4 h-4 shrink-0"
                            :class="previewTheme === 'dark' ? 'text-[#FACC15]' : 'text-[#1447C9]'"
                          />
                          <span class="text-xs font-bold truncate">{{ extra.category }}</span>
                        </div>
                        <span
                          class="px-1.5 py-0.5 rounded-full text-[10px] font-bold font-mono-version"
                          :class="
                            previewTheme === 'dark'
                              ? 'bg-[#FACC15] text-[#0B2E83]'
                              : 'bg-[#1447C9] text-white'
                          "
                        >
                          1
                        </span>
                      </div>
                      <div
                        class="rounded-xl border px-3 py-2 flex items-center gap-2.5"
                        :class="
                          previewTheme === 'dark'
                            ? 'bg-[#0B2E83] border-white/15'
                            : 'bg-white border-[#1447C9]/20'
                        "
                      >
                        <span
                          class="w-7 h-7 rounded-lg bg-white border border-[#1447C9]/20 flex items-center justify-center shrink-0"
                        >
                          <ReactIcon :name="extra.icon" :color="extra.color" class="w-4 h-4" />
                        </span>
                        <span
                          class="text-xs font-bold truncate"
                          :class="previewTheme === 'dark' ? 'text-white' : 'text-[#1447C9]'"
                        >
                          {{ extra.name }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Right Column: Interactive CIELAB Colors + Primary Fonts -->
                <div class="lg:col-span-5 flex flex-col gap-4 min-w-0">
                  <!-- Primary Colors -->
                  <div
                    class="rounded-2xl border-2 p-4"
                    :class="
                      previewTheme === 'dark'
                        ? 'bg-[#1447C9] border-white/20'
                        : 'bg-white border-[#1447C9]/20'
                    "
                  >
                    <div class="flex items-center justify-between gap-2 mb-3">
                      <div class="flex items-center gap-2">
                        <span
                          class="w-7 h-7 rounded-lg bg-[#FACC15] text-[#0B2E83] flex items-center justify-center"
                        >
                          <ReactIcon name="LuPalette" class="w-4 h-4" />
                        </span>
                        <span class="text-sm font-bold">Primary Colors</span>
                      </div>

                      <button
                        type="button"
                        class="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold font-mono-version transition-colors"
                        :class="
                          previewTheme === 'dark'
                            ? 'bg-[#0B2E83] text-[#FACC15] hover:bg-[#FACC15] hover:text-[#0B2E83]'
                            : 'bg-[#1447C9] text-white hover:bg-[#0B2E83]'
                        "
                        @click="cycleColorFormat"
                      >
                        Format: {{ heroColorFormat }}
                      </button>
                    </div>

                    <div class="grid grid-cols-2 gap-2">
                      <button
                        v-for="swatch in activePreset.colors"
                        :key="swatch.hex"
                        type="button"
                        class="rounded-xl border p-2.5 flex items-center gap-2.5 text-left transition-colors"
                        :class="
                          previewTheme === 'dark'
                            ? 'bg-[#0B2E83] border-white/15 hover:border-[#FACC15]'
                            : 'bg-white border-[#1447C9]/20 hover:border-[#1447C9]'
                        "
                        @click="copyHeroColor(formatColorValue(swatch.hex))"
                      >
                        <span
                          class="w-7 h-7 rounded-lg border border-[#0B2E83]/25 shrink-0"
                          :style="{ backgroundColor: swatch.hex }"
                        />
                        <div class="min-w-0 flex-1">
                          <p class="text-[11px] font-bold font-mono-version truncate">
                            {{
                              copiedHeroColor === formatColorValue(swatch.hex)
                                ? 'Copied!'
                                : formatColorValue(swatch.hex)
                            }}
                          </p>
                          <p
                            class="text-[10px] truncate"
                            :class="previewTheme === 'dark' ? 'text-white/75' : 'text-[#0B2E83]/70'"
                          >
                            {{ swatch.role }}
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>

                  <!-- Primary Fonts Provenance Card -->
                  <div
                    class="rounded-2xl border-2 p-4"
                    :class="
                      previewTheme === 'dark'
                        ? 'bg-[#1447C9] border-white/20'
                        : 'bg-white border-[#1447C9]/20'
                    "
                  >
                    <div class="flex items-center justify-between gap-2 mb-3">
                      <div class="flex items-center gap-2">
                        <span
                          class="w-7 h-7 rounded-lg flex items-center justify-center"
                          :class="
                            previewTheme === 'dark'
                              ? 'bg-[#FACC15] text-[#0B2E83]'
                              : 'bg-[#1447C9] text-white'
                          "
                        >
                          <ReactIcon name="LuType" class="w-4 h-4" />
                        </span>
                        <span class="text-sm font-bold">Primary Fonts</span>
                      </div>
                      <span
                        class="px-2 py-0.5 rounded-full text-[11px] font-bold font-mono-version"
                        :class="
                          previewTheme === 'dark'
                            ? 'bg-[#FACC15] text-[#0B2E83]'
                            : 'bg-[#1447C9] text-white'
                        "
                      >
                        {{ activePreset.fonts.length }}
                      </span>
                    </div>

                    <div class="space-y-2">
                      <div
                        v-for="font in activePreset.fonts"
                        :key="font.family"
                        class="rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2"
                        :class="
                          previewTheme === 'dark'
                            ? 'bg-[#0B2E83] border-white/15'
                            : 'bg-white border-[#1447C9]/20'
                        "
                      >
                        <div class="min-w-0">
                          <p class="text-xs font-bold truncate">{{ font.family }}</p>
                          <p
                            class="text-[10px] font-mono-version truncate"
                            :class="previewTheme === 'dark' ? 'text-white/75' : 'text-[#0B2E83]/70'"
                          >
                            {{ font.weights }}
                          </p>
                        </div>
                        <span
                          class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FACC15] text-[#0B2E83] shrink-0"
                        >
                          {{ font.source }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Workbench Bottom Telemetry Strip -->
              <div
                class="mt-4 pt-3.5 border-t-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold"
                :class="
                  previewTheme === 'dark'
                    ? 'border-white/15 text-white/85'
                    : 'border-[#1447C9]/15 text-[#0B2E83]/80'
                "
              >
                <span class="inline-flex items-center gap-1.5">
                  <ReactIcon
                    name="LuZap"
                    class="w-3.5 h-3.5"
                    :class="previewTheme === 'dark' ? 'text-[#FACC15]' : 'text-[#1447C9]'"
                  />
                  Scanned locally in
                  <strong class="font-mono-version">{{ activePreset.scanMs }}ms</strong> &middot;
                  Zero external requests
                </span>
                <span class="font-mono-version">Export: JSON &middot; CSV &middot; Markdown</span>
              </div>
            </div>
          </div>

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
      class="scroll-mt-16 sm:scroll-mt-20 w-full bg-white dark:bg-[#0B1120] text-[#0B2E83] dark:text-white border-b-2 border-[#1447C9]/15 dark:border-white/10"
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
              class="mt-3 sm:mt-4 text-2xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] sm:leading-[1.08] text-[#0B2E83] dark:text-white"
            >
              Built like a developer tool.
              <span class="text-[#1447C9] dark:text-[#60A5FA]">Polished for everyday speed.</span>
            </h2>
          </div>
          <p
            class="text-xs sm:text-base text-[#0B2E83]/80 dark:text-slate-300 max-w-md leading-relaxed"
          >
            Every layer of Revert247 runs locally inside your browser — combining deep multi-signal
            inspection with instant visual reporting.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          <!-- Card 1 (WHITE): Interactive 8-Layer Signal Engine -->
          <article
            data-reveal
            class="lg:col-span-7 min-w-0 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#111827] border-2 border-[#1447C9] dark:border-[#3B82F6]/60 p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <span
                  class="px-2.5 py-1 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold bg-[#1447C9] text-white"
                >
                  8-Layer Signal Engine
                </span>
                <ReactIcon name="LuCpu" class="w-5 h-5 text-[#1447C9] dark:text-[#60A5FA]" />
              </div>
              <h3
                class="text-xl sm:text-2xl font-bold tracking-tight text-[#0B2E83] dark:text-white mt-3 sm:mt-4"
              >
                Deterministic Multi-Signal Fingerprinting
              </h3>
              <p
                class="text-xs sm:text-sm text-[#0B2E83]/80 dark:text-slate-300 mt-2 leading-relaxed"
              >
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
                    : 'bg-white dark:bg-[#0B1120] text-[#0B2E83] dark:text-slate-200 border-[#1447C9]/25 dark:border-white/20 hover:border-[#1447C9] dark:hover:border-[#FACC15]'
                "
                @click="activeSignalIdx = idx"
              >
                <ReactIcon
                  :name="layer.icon"
                  class="w-3 h-3 sm:w-3.5 sm:h-3.5"
                  :class="
                    activeSignalIdx === idx
                      ? 'text-[#FACC15]'
                      : 'text-[#1447C9] dark:text-[#60A5FA]'
                  "
                />
                <span>{{ layer.label }}</span>
              </button>
            </div>

            <div
              class="rounded-2xl bg-white dark:bg-[#0B1120] border-2 border-[#1447C9]/25 dark:border-white/15 border-l-4 border-l-[#FACC15] p-4 flex items-start gap-3"
            >
              <span
                class="w-9 h-9 rounded-xl bg-[#1447C9] text-[#FACC15] flex items-center justify-center shrink-0"
              >
                <ReactIcon :name="activeSignal.icon" class="w-4 h-4" />
              </span>
              <div class="min-w-0">
                <p class="text-xs font-bold text-[#0B2E83] dark:text-white">
                  {{ activeSignal.label }}
                </p>
                <p class="text-xs text-[#0B2E83]/80 dark:text-slate-300 mt-1 leading-relaxed">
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
      class="scroll-mt-16 sm:scroll-mt-20 w-full bg-white dark:bg-[#0B1120] text-[#0B2E83] dark:text-white"
    >
      <div class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div
          data-reveal
          class="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8"
        >
          <div>
            <span
              class="text-xs font-bold uppercase tracking-widest text-[#1447C9] dark:text-[#60A5FA] inline-flex items-center gap-1.5"
            >
              <ReactIcon name="LuTerminal" class="w-3.5 h-3.5" />
              Instant Recognition
            </span>
            <h2
              class="text-2xl sm:text-4xl font-bold tracking-tight text-[#0B2E83] dark:text-white mt-2"
            >
              Every major language &amp; full-stack architecture
            </h2>
          </div>

          <!-- Flat Segmented Tab Control -->
          <div
            role="tablist"
            aria-label="Languages and tech stacks"
            class="w-full sm:w-auto inline-flex p-1 rounded-full bg-white dark:bg-[#111827] border-2 border-[#1447C9] self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              :aria-selected="showcaseTab === 'languages'"
              class="flex-1 sm:flex-initial justify-center px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold transition-colors inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
              :class="
                showcaseTab === 'languages'
                  ? 'bg-[#1447C9] text-white'
                  : 'text-[#0B2E83] dark:text-slate-200 hover:text-[#1447C9] dark:hover:text-[#FACC15]'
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
                  : 'text-[#0B2E83] dark:text-slate-200 hover:text-[#1447C9] dark:hover:text-[#FACC15]'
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
            class="group rounded-xl sm:rounded-2xl bg-white dark:bg-[#111827] hover:bg-[#FACC15] dark:hover:bg-[#FACC15] border-2 border-[#1447C9]/20 dark:border-white/15 hover:border-[#0B2E83] p-2.5 sm:p-3.5 transition-colors flex items-center gap-2 sm:gap-3 text-left min-w-0"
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
              <span
                class="block text-xs font-bold text-[#0B2E83] dark:text-white group-hover:text-[#0B2E83] truncate"
                >{{ item.name }}</span
              >
              <span
                class="block text-[10px] font-bold font-mono-version text-[#1447C9] dark:text-[#60A5FA] group-hover:text-[#0B2E83] mt-0.5"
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
      class="scroll-mt-16 sm:scroll-mt-20 w-full bg-white dark:bg-[#0B1120] text-[#0B2E83] dark:text-white border-b-2 border-[#1447C9]/15 dark:border-white/10"
    >
      <div class="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-12 sm:py-24">
        <!-- 3-Step Local Architecture Strip -->
        <div data-reveal class="mb-10 sm:mb-14">
          <span
            class="text-xs font-bold uppercase tracking-widest text-[#1447C9] dark:text-[#60A5FA] inline-flex items-center gap-1.5"
          >
            <ReactIcon name="LuNetwork" class="w-3.5 h-3.5" />
            Local-First Architecture
          </span>
          <h2
            class="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B2E83] dark:text-white"
          >
            Three local stages — never touching a remote server
          </h2>

          <div class="mt-6 sm:mt-8 grid md:grid-cols-3 gap-4 sm:gap-6">
            <article
              v-for="(step, idx) in architectureSteps"
              :key="step.num"
              data-reveal
              :data-reveal-delay="idx"
              class="min-w-0 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#111827] border-2 border-[#1447C9]/25 dark:border-white/15 p-4 sm:p-6 flex flex-col gap-3 sm:gap-4"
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
                <h3 class="text-base sm:text-lg font-bold text-[#0B2E83] dark:text-white">
                  {{ step.title }}
                </h3>
                <p
                  class="text-xs sm:text-sm text-[#0B2E83]/80 dark:text-slate-300 mt-1.5 sm:mt-2 leading-relaxed"
                >
                  {{ step.description }}
                </p>
              </div>
            </article>
          </div>
        </div>

        <!-- Privacy Commitments + Permissions Table -->
        <div
          id="architecture"
          class="pt-8 sm:pt-12 border-t-2 border-[#1447C9]/15 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start"
        >
          <div data-reveal class="lg:col-span-5 min-w-0">
            <span
              class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-[#FACC15] text-[#0B2E83]"
            >
              <ReactIcon name="LuShieldCheck" class="w-3.5 h-3.5" />
              Privacy &amp; Least Privilege
            </span>
            <h2 class="mt-4 text-3xl font-bold tracking-tight text-[#0B2E83] dark:text-white">
              Auditable permissions, zero tracking
            </h2>
            <p class="mt-3 text-sm text-[#0B2E83]/80 dark:text-slate-300 leading-relaxed">
              Every font, icon, and fingerprint signature ships inside the extension package under a
              strict Manifest V3 CSP (<code
                class="font-mono-version font-bold text-[#1447C9] dark:text-[#60A5FA]"
                >script-src 'self'</code
              >). Optional same-origin deep probes stay disabled unless you explicitly enable them.
            </p>

            <ul class="mt-6 space-y-3 text-sm font-semibold text-[#0B2E83] dark:text-slate-200">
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
            class="lg:col-span-7 min-w-0 rounded-3xl bg-white dark:bg-[#111827] border-2 border-[#1447C9] dark:border-[#3B82F6]/60 overflow-hidden"
          >
            <!-- Stacked Permission Cards on Mobile (< sm) -->
            <div class="sm:hidden divide-y divide-[#1447C9]/15 dark:divide-white/10">
              <div
                class="bg-[#1447C9] text-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider"
              >
                Manifest V3 Permissions
              </div>
              <article v-for="perm in permissionsList" :key="perm.name" class="p-4 space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    class="text-xs font-mono-version font-bold text-[#1447C9] dark:text-[#60A5FA] break-all"
                  >
                    {{ perm.name }}
                  </h3>
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FACC15] text-[#0B2E83] shrink-0"
                  >
                    {{ perm.scope }}
                  </span>
                </div>
                <p class="text-xs text-[#0B2E83] dark:text-slate-200 leading-relaxed">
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
                <tbody class="divide-y divide-[#1447C9]/15 dark:divide-white/10">
                  <tr
                    v-for="perm in permissionsList"
                    :key="perm.name"
                    class="hover:bg-[#FACC15]/15 dark:hover:bg-white/5 transition-colors"
                  >
                    <td
                      class="py-3.5 px-5 font-mono-version font-bold text-[#1447C9] dark:text-[#60A5FA] whitespace-nowrap align-top"
                    >
                      {{ perm.name }}
                    </td>
                    <td
                      class="py-3.5 px-5 text-[#0B2E83] dark:text-slate-200 leading-relaxed align-top"
                    >
                      {{ perm.purpose }}
                    </td>
                    <td
                      class="py-3.5 px-5 font-semibold text-[#0B2E83]/75 dark:text-slate-400 whitespace-nowrap align-top"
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
    <section
      id="install"
      class="scroll-mt-16 sm:scroll-mt-20 w-full bg-white dark:bg-[#0B1120] text-[#0B2E83] dark:text-white"
    >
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
            <h2
              class="mt-3 sm:mt-4 text-2xl sm:text-4xl font-bold tracking-tight text-[#0B2E83] dark:text-white"
            >
              Install Revert247 in under 60 seconds
            </h2>
            <p class="mt-2 text-xs sm:text-sm text-[#0B2E83]/80 dark:text-slate-300 max-w-xl">
              Choose your browser below to download the matching Manifest V3 release package or
              build directly from source.
            </p>
          </div>

          <a
            href="https://github.com/Ibrahist/Revert247/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            class="px-4 py-2 sm:px-5 sm:py-3 rounded-full text-[11px] sm:text-xs font-bold bg-[#1447C9] hover:bg-[#0B2E83] text-white transition-colors inline-flex items-center gap-1.5 sm:gap-2 self-start md:self-auto shrink-0"
          >
            <ReactIcon name="SiGithub" class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>GitHub Latest Release</span>
            <ReactIcon name="LuDownload" class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FACC15]" />
          </a>
        </div>

        <!-- Interactive Browser Selector Pills -->
        <div
          role="tablist"
          aria-label="Supported browsers"
          class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-5 sm:mb-6"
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
                : 'bg-white dark:bg-[#111827] text-[#0B2E83] dark:text-white border-[#1447C9]/25 dark:border-white/15 hover:border-[#1447C9] dark:hover:border-[#FACC15]'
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
                :class="
                  activeBrowserId === browserItem.id
                    ? 'text-[#FACC15]'
                    : 'text-[#1447C9] dark:text-[#60A5FA]'
                "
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
            class="lg:col-span-7 min-w-0 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#111827] border-2 border-[#1447C9] dark:border-[#3B82F6]/60 p-4 sm:p-8"
          >
            <div
              class="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-5 mb-5 sm:mb-6 border-b-2 border-[#1447C9]/15 dark:border-white/10"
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
                  <h3 class="text-base sm:text-xl font-bold text-[#0B2E83] dark:text-white">
                    {{ activeBrowser.name }}
                  </h3>
                  <p
                    class="text-[11px] sm:text-xs font-bold font-mono-version text-[#1447C9] dark:text-[#60A5FA]"
                  >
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

            <!-- Copyable Extensions URL Bar -->
            <div
              class="rounded-2xl bg-white dark:bg-[#0B1120] border-2 border-[#1447C9]/25 dark:border-white/15 px-3 sm:px-4 py-2.5 sm:py-3 mb-5 sm:mb-6 flex items-center justify-between gap-2.5 sm:gap-3"
            >
              <div class="min-w-0">
                <span
                  class="block text-[10px] font-bold uppercase tracking-wider text-[#0B2E83]/65 dark:text-slate-400"
                >
                  Extensions Page URL
                </span>
                <code
                  class="text-[11px] sm:text-xs font-bold font-mono-version text-[#1447C9] dark:text-[#60A5FA] break-all"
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
                class="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-[#0B2E83] dark:text-slate-200"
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
    <section class="w-full bg-white dark:bg-[#0B1120] pb-12 sm:pb-20">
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
              href="https://github.com/Ibrahist/Revert247/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold bg-[#1447C9] hover:bg-[#0B2E83] text-white transition-colors inline-flex items-center gap-1.5 sm:gap-2"
            >
              <ReactIcon name="LuDownload" class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FACC15]" />
              <span>Download Latest Release</span>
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
import { computed, ref, watch } from 'vue'
import { useI18n } from '~/composables/useI18n'
import { useScrollReveal } from '~/composables/useScrollReveal'
import { getCategoryReactIcon, getTechnologyReactIcon } from '~/src/utils/icons'
import { REACT_ICONS, type ReactIconName } from '~/src/utils/reactIconsData'
import { useExtensionStore } from '~/stores/extension'

const store = useExtensionStore()
const { t } = useI18n()
useScrollReveal()

const totalCategories = FINGERPRINT_CATEGORIES.length
const totalTechnologies = getFingerprints().length
const totalReactIcons = Object.keys(REACT_ICONS).length

// ---------------------------------------------------------------------------
// Hero Interactive Workbench State
// ---------------------------------------------------------------------------
interface HeroPreset {
  domain: string
  detectedCount: number
  scanMs: number
  colors: Array<{ hex: string; role: string }>
  fonts: Array<{ family: string; weights: string; source: string }>
  stack: Array<{
    name: string
    category: string
    version?: string
    icon: ReactIconName
    color: string
  }>
  extras: Array<{
    category: string
    catIcon: ReactIconName
    name: string
    icon: ReactIconName
    color: string
  }>
}

const heroPresets: HeroPreset[] = [
  {
    domain: 'acme-cloud.dev',
    detectedCount: 14,
    scanMs: 12,
    colors: [
      { hex: '#1447C9', role: 'Primary Blue' },
      { hex: '#0B2E83', role: 'Deep Blue' },
      { hex: '#FACC15', role: 'Yellow' },
      { hex: '#FFFFFF', role: 'White' },
    ],
    fonts: [
      { family: 'Inter', weights: '400, 500, 600, 700', source: 'Google Fonts' },
      { family: 'JetBrains Mono', weights: '500, 600', source: 'Self-hosted' },
    ],
    stack: [
      {
        name: 'Next.js',
        category: 'Web Framework',
        version: 'v15.2.0',
        icon: 'SiNextdotjs',
        color: '#0B2E83',
      },
      {
        name: 'React',
        category: 'JS Framework',
        version: 'v19.0.0',
        icon: 'SiReact',
        color: '#1447C9',
      },
      {
        name: 'Tailwind CSS',
        category: 'UI Framework',
        version: 'v4.0',
        icon: 'SiTailwindcss',
        color: '#1447C9',
      },
      { name: 'Vercel', category: 'PaaS & Edge', icon: 'SiVercel', color: '#0B2E83' },
    ],
    extras: [
      {
        category: 'Payment Processors',
        catIcon: 'LuCreditCard',
        name: 'Stripe',
        icon: 'SiStripe',
        color: '#1447C9',
      },
      {
        category: 'Authentication',
        catIcon: 'LuKeyRound',
        name: 'Auth0',
        icon: 'SiAuth0',
        color: '#0B2E83',
      },
    ],
  },
  {
    domain: 'nuxt.com',
    detectedCount: 11,
    scanMs: 14,
    colors: [
      { hex: '#1447C9', role: 'Primary Blue' },
      { hex: '#0B2E83', role: 'Deep Blue' },
      { hex: '#FACC15', role: 'Yellow' },
      { hex: '#FFFFFF', role: 'White' },
    ],
    fonts: [
      { family: 'DM Sans', weights: '400, 500, 700', source: 'Self-hosted' },
      { family: 'Fira Code', weights: '400, 500', source: 'Google Fonts' },
    ],
    stack: [
      {
        name: 'Nuxt',
        category: 'JS Framework',
        version: 'v3.16',
        icon: 'SiNuxt',
        color: '#1447C9',
      },
      {
        name: 'Vue.js',
        category: 'UI Library',
        version: 'v3.5',
        icon: 'SiVuedotjs',
        color: '#1447C9',
      },
      {
        name: 'Tailwind CSS',
        category: 'UI Framework',
        version: 'v4.0',
        icon: 'SiTailwindcss',
        color: '#1447C9',
      },
      { name: 'Cloudflare', category: 'CDN & Edge', icon: 'SiCloudflare', color: '#0B2E83' },
    ],
    extras: [
      {
        category: 'Analytics',
        catIcon: 'LuChartNoAxesCombined',
        name: 'Plausible',
        icon: 'SiPlausibleanalytics',
        color: '#1447C9',
      },
      {
        category: 'Search Engines',
        catIcon: 'LuSearchCode',
        name: 'Algolia',
        icon: 'SiAlgolia',
        color: '#1447C9',
      },
    ],
  },
  {
    domain: 'stripe.com',
    detectedCount: 12,
    scanMs: 16,
    colors: [
      { hex: '#1447C9', role: 'Primary Blue' },
      { hex: '#0B2E83', role: 'Deep Blue' },
      { hex: '#FACC15', role: 'Yellow' },
      { hex: '#FFFFFF', role: 'White' },
    ],
    fonts: [
      { family: 'Sohne', weights: '400, 500, 600', source: 'Self-hosted' },
      { family: 'Source Code Pro', weights: '500, 600', source: 'Google Fonts' },
    ],
    stack: [
      { name: 'Stripe', category: 'Payments', icon: 'SiStripe', color: '#1447C9' },
      {
        name: 'React',
        category: 'JS Framework',
        version: 'v18.3',
        icon: 'SiReact',
        color: '#1447C9',
      },
      { name: 'Fastly', category: 'CDN', icon: 'SiFastly', color: '#0B2E83' },
      { name: 'Mapbox', category: 'Maps', version: 'v3.7.0', icon: 'SiMapbox', color: '#0B2E83' },
    ],
    extras: [
      {
        category: 'RUM & Errors',
        catIcon: 'LuActivity',
        name: 'Sentry',
        icon: 'SiSentry',
        color: '#0B2E83',
      },
      {
        category: 'Security',
        catIcon: 'LuShieldCheck',
        name: 'HSTS & CSP',
        icon: 'LuLock',
        color: '#1447C9',
      },
    ],
  },
  {
    domain: 'shopify.com',
    detectedCount: 9,
    scanMs: 18,
    colors: [
      { hex: '#1447C9', role: 'Primary Blue' },
      { hex: '#0B2E83', role: 'Deep Blue' },
      { hex: '#FACC15', role: 'Yellow' },
      { hex: '#FFFFFF', role: 'White' },
    ],
    fonts: [
      { family: 'Inter', weights: '400, 600, 700', source: 'Self-hosted' },
      { family: 'IBM Plex Mono', weights: '400, 500', source: 'Google Fonts' },
    ],
    stack: [
      { name: 'Shopify', category: 'Ecommerce', icon: 'SiShopify', color: '#1447C9' },
      { name: 'React', category: 'JS Framework', icon: 'SiReact', color: '#1447C9' },
      { name: 'Cloudflare', category: 'Reverse Proxy', icon: 'SiCloudflare', color: '#0B2E83' },
      { name: 'GraphQL', category: 'API Layer', icon: 'SiGraphql', color: '#1447C9' },
    ],
    extras: [
      {
        category: 'Analytics',
        catIcon: 'LuChartNoAxesCombined',
        name: 'PostHog',
        icon: 'SiPosthog',
        color: '#1447C9',
      },
      {
        category: 'Digital Assets',
        catIcon: 'LuImages',
        name: 'Cloudinary',
        icon: 'SiCloudinary',
        color: '#1447C9',
      },
    ],
  },
]

const activePresetIndex = ref(0)
const activePreset = computed(() => heroPresets[activePresetIndex.value] ?? heroPresets[0]!)
const previewTheme = ref<'light' | 'dark'>(store.theme)
watch(
  () => store.theme,
  (mode) => {
    previewTheme.value = mode
  },
)
const previewSitePaused = ref(false)
const heroColorFormat = ref<'HEX' | 'RGB' | 'HSL'>('HEX')
const copiedHeroColor = ref('')

function selectHeroPreset(idx: number): void {
  activePresetIndex.value = idx
  previewSitePaused.value = false
}

function cycleColorFormat(): void {
  const order: Array<'HEX' | 'RGB' | 'HSL'> = ['HEX', 'RGB', 'HSL']
  const next = (order.indexOf(heroColorFormat.value) + 1) % order.length
  heroColorFormat.value = order[next] ?? 'HEX'
}

function formatColorValue(hex: string): string {
  if (heroColorFormat.value === 'HEX') return hex
  const clean = hex.replace('#', '')
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  if (heroColorFormat.value === 'RGB') return `rgb(${r},${g},${b})`

  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const l = (max + min) / 2
  let h = 0
  let s = 0
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0)
    else if (max === gn) h = (bn - rn) / d + 2
    else h = (rn - gn) / d + 4
    h /= 6
  }
  return `hsl(${Math.round(h * 360)},${Math.round(s * 100)}%,${Math.round(l * 100)}%)`
}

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

const buildCommands = `git clone https://github.com/Ibrahist/Revert247.git
cd Revert247
pnpm install
pnpm build:all`
</script>
