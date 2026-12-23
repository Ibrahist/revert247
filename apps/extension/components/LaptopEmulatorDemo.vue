<!-- SPDX-License-Identifier: MIT -->
<template>
  <div class="w-full" role="region" aria-label="Interactive Revert247 laptop screen emulator">
    <!-- =================================================================== -->
    <!-- REALISTIC DARK LAPTOP LID / SPACE-BLACK ALUMINUM SHELL              -->
    <!-- =================================================================== -->
    <div class="mx-auto w-[92%] sm:w-[89%] md:w-[88%]">
      <!-- Outer anodized dark metal chamfered lid rim -->
      <div
        class="rounded-t-[16px] sm:rounded-t-[22px] md:rounded-t-[26px] bg-[#2E333E] p-[2px] sm:p-[2.5px] pb-0 shadow-[0_18px_36px_-18px_rgba(11,13,18,0.45)]"
      >
        <!-- Inner obsidian black glass bezel -->
        <div
          class="rounded-t-[14px] sm:rounded-t-[20px] md:rounded-t-[24px] bg-[#0B0D12] px-1.5 pt-1 pb-1 sm:px-3 sm:pt-2.5 sm:pb-2.5 md:px-3.5 md:pt-3 md:pb-3 ring-1 ring-inset ring-white/10"
        >
          <!-- Realistic Top Bezel Webcam Lens + Mic + Active Status LED -->
          <div
            class="flex items-center justify-center gap-1.5 sm:gap-2 pb-1 sm:pb-2"
            aria-hidden="true"
          >
            <span class="w-1 h-1 rounded-full bg-[#1F2430]" />
            <span
              class="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#171B24] ring-1 ring-[#353C4C] flex items-center justify-center"
            >
              <span class="w-1 h-1 rounded-full bg-[#080A0F] flex items-center justify-center">
                <span class="w-[2px] h-[2px] rounded-full bg-[#60A5FA]/80" />
              </span>
            </span>
            <span
              class="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full transition-colors"
              :class="
                activeStage === 1
                  ? 'bg-[#FACC15] r247-led-blink'
                  : isPopupOpen
                    ? 'bg-[#22C55E]'
                    : 'bg-[#262B36]'
              "
            />
          </div>

          <!-- =============================================================== -->
          <!-- INNER LAPTOP DISPLAY PANEL                                      -->
          <!-- =============================================================== -->
          <div
            class="relative rounded-[6px] sm:rounded-[10px] bg-white ring-1 ring-[#262B36] overflow-hidden"
          >
            <!-- Animated Demo Cursor (tablet/desktop while auto-playing) -->
            <div
              v-if="showDemoCursor"
              class="r247-demo-cursor hidden md:block pointer-events-none absolute z-40"
              :style="cursorStyle"
              aria-hidden="true"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 3L19.5 11.2L12.6 13.4L9.8 20.2L4 3Z"
                  fill="#0B0D12"
                  stroke="#FFFFFF"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
              </svg>
            </div>

            <!-- Dark Browser Tab Strip (Realistic Desktop Browser Top Chrome) -->
            <div
              class="bg-[#151820] px-2 sm:px-3 pt-1 pb-0.5 sm:pt-1.5 sm:pb-1 flex items-center justify-between gap-1.5 sm:gap-2 border-b border-[#252A36]"
            >
              <div class="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1">
                <!-- Authentic macOS Window Traffic Lights -->
                <div class="flex items-center gap-1 sm:gap-1.5 shrink-0" aria-hidden="true">
                  <span class="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FF5F56]" />
                  <span class="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span class="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#27C93F]" />
                </div>

                <!-- Clickable Browser Tabs -->
                <div
                  role="tablist"
                  aria-label="Sample websites"
                  class="flex items-center gap-0.5 sm:gap-1 overflow-x-auto r247-scroll-on-blue min-w-0"
                >
                  <button
                    v-for="(preset, idx) in heroPresets"
                    :key="preset.domain"
                    type="button"
                    role="tab"
                    :aria-selected="activePresetIndex === idx"
                    class="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-t-md text-[9px] sm:text-[11px] font-semibold font-mono-version transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                    :class="
                      activePresetIndex === idx
                        ? 'bg-[#232834] text-white'
                        : 'bg-transparent text-[#94A3B8] hover:text-white hover:bg-[#1D212C]'
                    "
                    @click="selectHeroPreset(idx)"
                  >
                    <span
                      class="w-1.5 h-1.5 rounded-full shrink-0"
                      :class="activePresetIndex === idx ? 'bg-[#FACC15]' : 'bg-[#475569]'"
                    />
                    <span>{{ preset.domain }}</span>
                  </button>
                </div>
              </div>

              <!-- Live Stage Pill -->
              <span
                class="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold font-mono-version shrink-0"
                :class="
                  activeStage === 1
                    ? 'bg-[#FACC15] text-[#0B0D12]'
                    : 'bg-[#232834] text-[#E2E8F0] border border-[#343B4C]'
                "
              >
                <span
                  class="w-1.5 h-1.5 rounded-full"
                  :class="activeStage === 1 ? 'bg-[#0B0D12] r247-led-blink' : 'bg-[#FACC15]'"
                />
                <span>{{ stageStatusLabel }}</span>
              </span>
            </div>

            <!-- Dark Browser Address Bar + Pinned Revert247 Extension Icon -->
            <div
              class="bg-[#232834] px-2 sm:px-3 py-1 sm:py-1.5 flex items-center gap-1.5 sm:gap-2.5 border-b border-[#11141B]"
            >
              <!-- Browser Back/Forward/Reload Buttons -->
              <div
                class="hidden sm:flex items-center gap-1 text-[#94A3B8] shrink-0"
                aria-hidden="true"
              >
                <span
                  class="w-6 h-6 rounded-md bg-[#191D26] flex items-center justify-center text-[11px] font-bold"
                >
                  &larr;
                </span>
                <span
                  class="w-6 h-6 rounded-md bg-[#191D26] flex items-center justify-center text-[11px] font-bold"
                >
                  &rarr;
                </span>
                <span class="w-6 h-6 rounded-md bg-[#191D26] flex items-center justify-center">
                  <ReactIcon
                    name="LuRefreshCw"
                    class="w-3 h-3 text-[#CBD5E1]"
                    :class="activeStage <= 1 && isPlaying ? 'r247-spin-slow' : ''"
                  />
                </span>
              </div>

              <!-- Recessed Dark Omnibox with Solid Yellow Scan Progress Bar -->
              <div
                class="relative flex-1 min-w-0 rounded-full bg-[#13161E] border border-[#323847] px-2 sm:px-3 py-0.5 sm:py-1 flex items-center justify-between gap-2 overflow-hidden"
              >
                <div class="flex items-center gap-1.5 min-w-0">
                  <ReactIcon
                    name="LuLock"
                    class="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#FACC15] shrink-0"
                  />
                  <span class="text-[10px] sm:text-xs font-mono-version text-[#F8FAFC] truncate">
                    https://{{ activePreset.domain }}
                  </span>
                </div>

                <span
                  class="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono-version font-semibold shrink-0"
                  :class="activeStage === 1 ? 'text-[#FACC15]' : 'text-[#94A3B8]'"
                >
                  <span v-if="activeStage === 0">Loading&hellip;</span>
                  <span v-else-if="activeStage === 1">Scanning locally&hellip;</span>
                  <span v-else-if="previewSitePaused">Paused on this site</span>
                  <span v-else>{{ activePreset.detectedCount }} detected &middot; 0 KB sent</span>
                </span>

                <span
                  v-if="activeStage === 0 || activeStage === 1"
                  :key="`${activePreset.domain}-${activeStage}`"
                  class="r247-url-progress absolute left-0 right-0 bottom-0 h-[2px] bg-[#FACC15]"
                  aria-hidden="true"
                />
              </div>

              <!-- Pinned Revert247 Extension Toolbar Button + Animated Yellow Badge -->
              <div class="relative shrink-0">
                <span
                  v-if="clickPulseVisible"
                  class="r247-click-ring pointer-events-none absolute -inset-1 rounded-lg border-2 border-[#FACC15]"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  :aria-expanded="isPopupOpen"
                  :aria-label="
                    isPopupOpen ? 'Close Revert247 popup preview' : 'Open Revert247 popup preview'
                  "
                  class="relative w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-white border-2 flex items-center justify-center transition-transform"
                  :class="
                    isPopupOpen || clickPulseVisible
                      ? 'border-[#FACC15] scale-95'
                      : 'border-[#3A4152] hover:border-[#FACC15]'
                  "
                  title="Click to toggle the Revert247 extension popup"
                  @click="togglePopupManually"
                >
                  <img
                    src="/icons/logo.svg"
                    alt="Revert247 toolbar icon"
                    width="22"
                    height="22"
                    class="w-4 h-4 sm:w-5 sm:h-5 rounded"
                  />
                  <span
                    :key="`${activePreset.domain}-${displayedBadgeText}`"
                    class="r247-badge-pop absolute -right-1.5 -bottom-1.5 min-w-[17px] sm:min-w-[19px] px-1 py-[1px] sm:py-0.5 rounded text-[8px] sm:text-[9px] font-bold font-mono-version leading-none border border-[#0B0D12] text-center"
                    :class="
                      previewSitePaused
                        ? 'bg-[#0B0D12] text-white'
                        : activeStage === 0
                          ? 'bg-white text-[#0B0D12]'
                          : 'bg-[#FACC15] text-[#0B0D12]'
                    "
                  >
                    {{ displayedBadgeText }}
                  </span>
                </button>
              </div>
            </div>

            <!-- ============================================================= -->
            <!-- BROWSER VIEWPORT (REALISTIC LANDSCAPE LAPTOP PROPORTIONS)     -->
            <!-- ============================================================= -->
            <div
              ref="viewportEl"
              class="relative bg-white h-[178px] sm:h-auto sm:min-h-[420px] md:min-h-[455px] lg:min-h-[505px] overflow-y-auto sm:overflow-hidden r247-scroll"
            >
              <!-- LAYER A: Simulated Target Website Inside the Laptop Screen -->
              <div
                class="p-2 sm:p-5 transition-opacity duration-300"
                :class="
                  isPopupOpen
                    ? 'hidden md:block md:absolute md:inset-0 pointer-events-none select-none'
                    : 'relative z-0'
                "
                :aria-hidden="isPopupOpen ? 'true' : undefined"
              >
                <!-- Simulated Site Top Bar -->
                <div
                  class="flex items-center justify-between gap-2 pb-1.5 sm:pb-3 border-b border-[#1447C9]/15"
                >
                  <div class="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <span
                      class="w-4 h-4 sm:w-7 sm:h-7 rounded sm:rounded-lg bg-[#1447C9] text-white flex items-center justify-center shrink-0"
                    >
                      <ReactIcon :name="activePreset.siteIcon" class="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                    </span>
                    <span class="text-[10px] sm:text-sm font-bold text-[#0B2E83] truncate">
                      {{ activePreset.siteBrand }}
                    </span>
                  </div>

                  <div
                    class="hidden sm:flex items-center gap-4 text-[11px] font-bold text-[#0B2E83]/70"
                  >
                    <span v-for="nav in activePreset.siteNav" :key="nav">{{ nav }}</span>
                  </div>

                  <span
                    class="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-bold bg-[#1447C9] text-white shrink-0"
                  >
                    Get Started
                  </span>
                </div>

                <!-- Simulated Site Hero + Observed Signals Grid -->
                <div
                  class="mt-1.5 sm:mt-5 grid grid-cols-1 md:grid-cols-12 gap-1.5 sm:gap-5 items-start"
                >
                  <div class="md:col-span-7">
                    <span
                      class="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FACC15] text-[#0B2E83] text-[10px] font-bold"
                    >
                      <ReactIcon name="LuGlobe" class="w-3 h-3" />
                      <span>{{ activePreset.siteBadge }}</span>
                    </span>

                    <h2
                      class="sm:mt-3 text-[11px] sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0B2E83] leading-tight truncate sm:whitespace-normal"
                    >
                      {{ activePreset.siteHeadline }}
                    </h2>

                    <p
                      class="hidden sm:block mt-2 text-xs sm:text-sm text-[#0B2E83]/75 leading-relaxed max-w-md"
                    >
                      {{ activePreset.siteSubcopy }}
                    </p>

                    <div class="hidden sm:flex mt-3.5 flex-wrap items-center gap-2">
                      <span
                        class="px-3.5 py-1.5 rounded-full bg-[#1447C9] text-white text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <span>Start Building</span>
                        <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5" />
                      </span>
                      <span
                        class="px-3.5 py-1.5 rounded-full bg-white text-[#1447C9] border-2 border-[#1447C9] text-xs font-bold"
                      >
                        Documentation
                      </span>
                    </div>

                    <!-- Site Metric Cards (hidden on extra-compact mobile so laptop stays true landscape!) -->
                    <div class="hidden sm:grid mt-4 grid-cols-3 gap-2">
                      <div
                        v-for="card in activePreset.siteCards"
                        :key="card.label"
                        class="rounded-xl border border-[#1447C9]/20 bg-white p-2.5"
                      >
                        <p class="text-sm font-bold font-mono-version text-[#1447C9]">
                          {{ card.value }}
                        </p>
                        <p class="text-[10px] font-semibold text-[#0B2E83]/70 mt-0.5 truncate">
                          {{ card.label }}
                        </p>
                      </div>
                    </div>
                  </div>

                  <!-- Live Local Signal Layers Card (compact 2x2 grid on mobile, vertical stack on md+) -->
                  <div class="md:col-span-5">
                    <div
                      class="rounded-lg sm:rounded-2xl border border-[#1447C9]/20 bg-white p-1.5 sm:p-3"
                    >
                      <div
                        class="flex items-center justify-between pb-1 sm:pb-2 mb-1 sm:mb-2 border-b border-[#1447C9]/15"
                      >
                        <span
                          class="text-[8px] sm:text-[11px] font-bold text-[#0B2E83] font-mono-version"
                        >
                          Page Signals Observed
                        </span>
                        <span
                          class="px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-bold font-mono-version"
                          :class="
                            activeStage >= 1
                              ? 'bg-[#FACC15] text-[#0B2E83]'
                              : 'bg-[#1447C9]/10 text-[#1447C9]'
                          "
                        >
                          {{ activeStage === 0 ? 'Waiting' : `${activeSignalCount}/4` }}
                        </span>
                      </div>

                      <div class="grid grid-cols-2 md:grid-cols-1 gap-1 sm:gap-2">
                        <div
                          v-for="(sig, sIdx) in activePreset.signals"
                          :key="sig.layer"
                          class="rounded-md sm:rounded-xl border px-1.5 py-1 sm:px-2.5 sm:py-2 flex items-center justify-between gap-1.5 transition-colors duration-200 min-w-0"
                          :class="
                            activeStage >= 1 && sIdx < activeSignalCount
                              ? 'bg-[#1447C9] border-[#1447C9] text-white'
                              : 'bg-white border-[#1447C9]/20 text-[#0B2E83]'
                          "
                        >
                          <div class="flex items-center gap-1.5 sm:gap-2 min-w-0">
                            <span
                              class="w-4 h-4 sm:w-6 sm:h-6 rounded sm:rounded-md flex items-center justify-center shrink-0"
                              :class="
                                activeStage >= 1 && sIdx < activeSignalCount
                                  ? 'bg-[#FACC15] text-[#0B2E83]'
                                  : 'bg-[#1447C9]/10 text-[#1447C9]'
                              "
                            >
                              <ReactIcon :name="sig.icon" class="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                            </span>
                            <div class="min-w-0">
                              <p class="text-[9px] sm:text-[11px] font-bold leading-tight truncate">
                                {{ sig.layer }}
                              </p>
                              <p
                                class="hidden sm:block text-[10px] font-mono-version truncate"
                                :class="
                                  activeStage >= 1 && sIdx < activeSignalCount
                                    ? 'text-[#FACC15]'
                                    : 'text-[#0B2E83]/65'
                                "
                              >
                                {{ sig.sample }}
                              </p>
                            </div>
                          </div>

                          <span
                            class="hidden sm:flex w-4 h-4 sm:w-5 sm:h-5 rounded-full items-center justify-center shrink-0"
                            :class="
                              activeStage >= 1 && sIdx < activeSignalCount
                                ? 'bg-[#FACC15] text-[#0B2E83]'
                                : 'border border-[#1447C9]/25 text-transparent'
                            "
                          >
                            <ReactIcon name="LuCheck" class="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Stage 1 & 2 Bottom Status Strip -->
                <div
                  class="mt-1.5 sm:mt-4 rounded-md sm:rounded-xl border px-2 py-1 sm:px-3.5 sm:py-2 flex items-center justify-between gap-2 text-[8px] sm:text-[11px] font-bold transition-colors"
                  :class="
                    activeStage === 1
                      ? 'bg-[#0B2E83] border-[#0B2E83] text-white'
                      : 'bg-white border-[#1447C9]/20 text-[#0B2E83]'
                  "
                >
                  <span class="inline-flex items-center gap-1.5 min-w-0 truncate">
                    <ReactIcon
                      name="LuRadar"
                      class="w-3 h-3 sm:w-4 sm:h-4 shrink-0"
                      :class="activeStage === 1 ? 'text-[#FACC15]' : 'text-[#1447C9]'"
                    />
                    <span v-if="activeStage === 0" class="truncate">
                      Step 1 &mdash; Visit any site. Revert247 waits locally.
                    </span>
                    <span v-else class="truncate">
                      Step 2 &mdash; Scanning headers, cookies, DOM &amp; JS locally&hellip;
                    </span>
                  </span>
                  <span
                    class="px-2 py-0.5 rounded-full font-mono-version text-[9px] sm:text-[10px] bg-[#FACC15] text-[#0B2E83] shrink-0"
                  >
                    {{
                      activeStage === 0
                        ? 'Ready'
                        : `${displayedBadgeCount}/${activePreset.detectedCount}`
                    }}
                  </span>
                </div>
              </div>

              <!-- LAYER B: Flat X-Ray Scan Beam Overlay (Stage 2 only) -->
              <div
                v-if="activeStage === 1"
                class="pointer-events-none absolute inset-0 z-10 overflow-hidden"
                aria-hidden="true"
              >
                <div class="r247-scan-beam absolute left-0 right-0">
                  <div class="h-[3px] w-full bg-[#FACC15]" />
                  <div class="h-1.5 w-full bg-[#1447C9]/25" />
                </div>
              </div>

              <!-- Subtle Dark Veil Behind Popup on Tablet/Desktop -->
              <div
                v-if="isPopupOpen"
                class="hidden md:block absolute inset-0 z-10 bg-[#0B0D12]/25 pointer-events-none"
                aria-hidden="true"
              />

              <!-- =========================================================== -->
              <!-- LAYER C: ANIMATED REVERT247 EXTENSION POPUP OVERLAY         -->
              <!-- =========================================================== -->
              <div v-if="isPopupOpen" class="relative z-20 p-1.5 sm:p-3 md:p-3.5 flex justify-end">
                <div
                  :key="`popup-${activePreset.domain}-${popupOpenNonce}`"
                  class="r247-popup-enter relative w-full md:w-[92%] lg:w-[82%] rounded-lg sm:rounded-2xl bg-white text-[#0B2E83] border-2 border-[#0B0D12] shadow-[0_12px_28px_-8px_rgba(11,13,18,0.38)] p-2 sm:p-4"
                >
                  <!-- Upward Pointer Caret Anchored to the Pinned Toolbar Icon -->
                  <span
                    class="hidden md:block absolute -top-2 right-2.5 w-3.5 h-3.5 rotate-45 bg-white border-l-2 border-t-2 border-[#0B0D12]"
                    aria-hidden="true"
                  />

                  <!-- Popup Header -->
                  <div
                    class="flex items-center justify-between gap-2 pb-2 sm:pb-3 mb-2 sm:mb-3 border-b border-[#1447C9]/15"
                  >
                    <div class="flex items-center gap-2 min-w-0">
                      <img
                        src="/icons/logo.svg"
                        alt="Revert247"
                        width="28"
                        height="28"
                        class="w-6 h-6 sm:w-7 sm:h-7 rounded-md shrink-0"
                      />
                      <div class="min-w-0">
                        <p class="text-xs sm:text-sm font-bold leading-tight text-[#0B2E83]">
                          Revert247
                        </p>
                        <p
                          class="text-[9px] sm:text-[11px] font-mono-version text-[#1447C9] truncate"
                        >
                          https://{{ activePreset.domain }}
                        </p>
                      </div>
                    </div>

                    <div class="flex items-center gap-1 sm:gap-1.5 shrink-0">
                      <span
                        class="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-bold font-mono-version bg-[#FACC15] text-[#0B2E83]"
                      >
                        {{ previewSitePaused ? 'Paused' : `${activePreset.detectedCount} Found` }}
                      </span>
                      <button
                        type="button"
                        :aria-pressed="!previewSitePaused"
                        class="min-h-[28px] sm:min-h-[32px] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-bold border-2 transition-colors inline-flex items-center gap-1"
                        :class="
                          previewSitePaused
                            ? 'bg-white border-[#0B2E83] text-[#0B2E83] hover:bg-[#FACC15]'
                            : 'bg-[#1447C9] border-[#1447C9] text-white hover:bg-[#0B2E83]'
                        "
                        @click="toggleSitePaused"
                      >
                        <ReactIcon name="LuPower" class="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        <span class="hidden sm:inline">{{
                          previewSitePaused ? 'Off for this site' : 'On for this site'
                        }}</span>
                        <span class="sm:hidden">{{ previewSitePaused ? 'Off' : 'On' }}</span>
                      </button>
                    </div>
                  </div>

                  <!-- Paused Per-Site State Inside Popup -->
                  <div
                    v-if="previewSitePaused"
                    class="rounded-xl border border-[#1447C9]/20 bg-white py-6 sm:py-10 px-4 text-center flex flex-col items-center gap-3"
                  >
                    <span
                      class="w-10 h-10 rounded-xl flex items-center justify-center bg-[#FACC15] text-[#0B2E83]"
                    >
                      <ReactIcon name="LuPower" class="w-5 h-5" />
                    </span>
                    <p class="text-xs sm:text-sm font-semibold max-w-md text-[#0B2E83]">
                      Revert247 is turned off for
                      <strong class="font-mono-version">{{ activePreset.domain }}</strong>. Toggle
                      back on anytime to resume automatic scanning.
                    </p>
                    <button
                      type="button"
                      class="min-h-[36px] px-4 py-1.5 rounded-full text-xs font-bold bg-[#FACC15] hover:bg-white text-[#0B2E83] border-2 border-[#0B2E83] inline-flex items-center gap-1.5 transition-colors"
                      @click="toggleSitePaused"
                    >
                      <ReactIcon name="LuPower" class="w-3.5 h-3.5" />
                      <span>On for this site</span>
                    </button>
                  </div>

                  <!-- Active Landscape 2-Column Popup Body (compact grids on mobile so laptop stays true landscape!) -->
                  <div v-else class="grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-3">
                    <!-- Left Column: Tech Stack + Secondary Categories -->
                    <div class="md:col-span-7 flex flex-col gap-2 sm:gap-3 min-w-0">
                      <!-- Tech Stack Card -->
                      <div
                        class="r247-stagger-in rounded-xl border border-[#1447C9]/20 bg-white p-2 sm:p-3"
                        style="animation-delay: 40ms"
                      >
                        <div class="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                          <div class="flex items-center gap-1.5">
                            <span
                              class="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-[#1447C9] text-white flex items-center justify-center"
                            >
                              <ReactIcon name="LuLayers" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            </span>
                            <span class="text-[11px] sm:text-xs font-bold">Tech Stack</span>
                          </div>
                          <span
                            class="px-1.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold font-mono-version bg-[#1447C9] text-white"
                          >
                            {{ activePreset.stack.length }}
                          </span>
                        </div>

                        <div class="grid grid-cols-2 gap-1.5">
                          <div
                            v-for="(item, idx) in activePreset.stack"
                            :key="item.name"
                            class="r247-stagger-in rounded-lg border border-[#1447C9]/20 bg-white px-2 py-1.5 flex items-center justify-between gap-1.5 min-w-0"
                            :style="{ animationDelay: `${80 + idx * 50}ms` }"
                          >
                            <div class="flex items-center gap-1.5 min-w-0">
                              <span
                                class="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-white border border-[#1447C9]/20 flex items-center justify-center shrink-0"
                              >
                                <ReactIcon
                                  :name="item.icon"
                                  :color="item.color"
                                  class="w-3 h-3 sm:w-3.5 sm:h-3.5"
                                />
                              </span>
                              <div class="min-w-0">
                                <p class="text-[10px] sm:text-xs font-bold text-[#1447C9] truncate">
                                  {{ item.name }}
                                </p>
                                <p class="hidden sm:block text-[10px] text-[#0B2E83]/70 truncate">
                                  {{ item.category }}
                                </p>
                              </div>
                            </div>
                            <span
                              v-if="item.version"
                              class="hidden lg:inline-block px-1.5 py-0.5 rounded text-[9px] font-bold font-mono-version bg-[#FACC15] text-[#0B2E83] shrink-0"
                            >
                              {{ item.version }}
                            </span>
                          </div>
                        </div>
                      </div>

                      <!-- Secondary Categories Row -->
                      <div class="grid grid-cols-2 gap-1.5 sm:gap-2.5">
                        <div
                          v-for="(extra, eIdx) in activePreset.extras"
                          :key="extra.category"
                          class="r247-stagger-in rounded-xl border border-[#1447C9]/20 bg-white p-2 sm:p-2.5 min-w-0"
                          :style="{ animationDelay: `${230 + eIdx * 60}ms` }"
                        >
                          <div class="flex items-center justify-between gap-1 mb-1 sm:mb-1.5">
                            <div class="flex items-center gap-1 min-w-0">
                              <ReactIcon
                                :name="extra.catIcon"
                                class="w-3 h-3 text-[#1447C9] shrink-0"
                              />
                              <span class="text-[9px] sm:text-[11px] font-bold truncate">
                                {{ extra.category }}
                              </span>
                            </div>
                            <span
                              class="px-1.5 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold font-mono-version bg-[#1447C9] text-white shrink-0"
                            >
                              1
                            </span>
                          </div>
                          <div
                            class="rounded-lg border border-[#1447C9]/20 bg-white px-2 py-1 flex items-center gap-1.5"
                          >
                            <span
                              class="w-5 h-5 rounded bg-white border border-[#1447C9]/20 flex items-center justify-center shrink-0"
                            >
                              <ReactIcon :name="extra.icon" :color="extra.color" class="w-3 h-3" />
                            </span>
                            <span class="text-[10px] sm:text-xs font-bold text-[#1447C9] truncate">
                              {{ extra.name }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Right Column: Interactive CIELAB Colors + Primary Fonts -->
                    <div class="md:col-span-5 flex flex-col gap-2 sm:gap-3 min-w-0">
                      <!-- Primary Colors -->
                      <div
                        class="r247-stagger-in rounded-xl border-2 bg-white p-2 sm:p-3 transition-colors"
                        :class="activeStage === 3 ? 'border-[#1447C9]' : 'border-[#1447C9]/20'"
                        style="animation-delay: 160ms"
                      >
                        <div class="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                          <div class="flex items-center gap-1.5">
                            <span
                              class="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-[#FACC15] text-[#0B2E83] flex items-center justify-center"
                            >
                              <ReactIcon name="LuPalette" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            </span>
                            <span class="text-[11px] sm:text-xs font-bold">Primary Colors</span>
                          </div>

                          <button
                            type="button"
                            class="min-h-[24px] sm:min-h-[28px] px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold font-mono-version bg-[#1447C9] text-white hover:bg-[#0B2E83] transition-colors"
                            @click="cycleColorFormat"
                          >
                            {{ heroColorFormat }}
                          </button>
                        </div>

                        <div class="grid grid-cols-2 gap-1.5">
                          <button
                            v-for="(swatch, swIdx) in activePreset.colors"
                            :key="swatch.hex"
                            type="button"
                            class="rounded-lg border-2 p-1.5 flex items-center gap-1.5 text-left transition-colors min-w-0"
                            :class="
                              isSwatchCopied(swatch.hex, swIdx)
                                ? 'bg-[#FACC15] border-[#0B2E83] text-[#0B2E83]'
                                : 'bg-white border-[#1447C9]/20 hover:border-[#1447C9] text-[#0B2E83]'
                            "
                            @click="copySwatchColor(formatColorValue(swatch.hex))"
                          >
                            <span
                              class="w-4 h-4 sm:w-5 sm:h-5 rounded border border-[#0B2E83]/30 shrink-0"
                              :style="{ backgroundColor: swatch.hex }"
                            />
                            <div class="min-w-0 flex-1">
                              <p
                                class="text-[9px] sm:text-[10px] font-bold font-mono-version truncate"
                              >
                                {{
                                  isSwatchCopied(swatch.hex, swIdx)
                                    ? 'Copied!'
                                    : formatColorValue(swatch.hex)
                                }}
                              </p>
                              <p class="hidden lg:block text-[9px] text-[#0B2E83]/70 truncate">
                                {{ swatch.role }}
                              </p>
                            </div>
                          </button>
                        </div>
                      </div>

                      <!-- Primary Fonts Provenance Card -->
                      <div
                        class="r247-stagger-in rounded-xl border border-[#1447C9]/20 bg-white p-2 sm:p-3"
                        style="animation-delay: 250ms"
                      >
                        <div class="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                          <div class="flex items-center gap-1.5">
                            <span
                              class="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-[#1447C9] text-white flex items-center justify-center"
                            >
                              <ReactIcon name="LuType" class="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            </span>
                            <span class="text-[11px] sm:text-xs font-bold">Primary Fonts</span>
                          </div>
                          <span
                            class="px-1.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold font-mono-version bg-[#1447C9] text-white"
                          >
                            {{ activePreset.fonts.length }}
                          </span>
                        </div>

                        <div class="grid grid-cols-2 md:grid-cols-1 gap-1.5">
                          <div
                            v-for="font in activePreset.fonts"
                            :key="font.family"
                            class="rounded-lg border border-[#1447C9]/20 bg-white px-2 py-1.5 flex items-center justify-between gap-1.5 min-w-0"
                          >
                            <div class="min-w-0">
                              <p class="text-[10px] sm:text-xs font-bold text-[#0B2E83] truncate">
                                {{ font.family }}
                              </p>
                              <p
                                class="text-[8px] sm:text-[10px] font-mono-version text-[#0B2E83]/70 truncate"
                              >
                                {{ font.weights }}
                              </p>
                            </div>
                            <span
                              class="hidden lg:inline-block px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#FACC15] text-[#0B2E83] shrink-0"
                            >
                              {{ font.source }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Popup Bottom Telemetry Strip -->
                  <div
                    class="mt-2 sm:mt-3 pt-2 border-t border-[#1447C9]/15 flex flex-wrap items-center justify-between gap-1.5 text-[9px] sm:text-[11px] font-semibold text-[#0B2E83]/85"
                  >
                    <span class="inline-flex items-center gap-1">
                      <ReactIcon name="LuZap" class="w-3 h-3 text-[#1447C9]" />
                      Scanned in
                      <strong class="font-mono-version text-[#0B2E83]"
                        >{{ activePreset.scanMs }}ms</strong
                      >
                      &middot; 0 requests
                    </span>
                    <span class="font-mono-version text-[9px] sm:text-[10px]">
                      JSON &middot; CSV &middot; Markdown
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Subtle Bottom Screen Chin Engraving -->
          <div class="pt-1 sm:pt-2 flex items-center justify-center" aria-hidden="true">
            <span
              class="text-[7px] sm:text-[8px] font-bold tracking-[0.28em] uppercase text-[#525B6E]"
            >
              REVERT247
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- =================================================================== -->
    <!-- REALISTIC DARK RECESSED HINGE + SPACE-BLACK ALUMINUM BASE CHASSIS   -->
    <!-- =================================================================== -->
    <div class="w-full" aria-hidden="true">
      <!-- Recessed Dark Hinge Bar -->
      <div class="mx-auto w-[78%] sm:w-[74%] h-1 sm:h-1.5 bg-[#07090D] border-x border-[#2B303C]" />

      <!-- Top Aluminum Deck Lip with Carved Thumb-Opening Scoop -->
      <div
        class="w-full h-2.5 sm:h-3.5 md:h-4 rounded-t-[4px] rounded-b-[2px] bg-[#2D323D] border-t border-x border-[#454D5E] flex items-start justify-center"
      >
        <span
          class="w-14 sm:w-24 md:w-28 h-1 sm:h-1.5 md:h-2 rounded-b-lg bg-[#14171F] border-x border-b border-[#3D4454]"
        />
      </div>

      <!-- Tapered Dark Graphite Lower Underbody -->
      <div
        class="mx-auto w-[98%] sm:w-[98.5%] h-1.5 sm:h-2 md:h-2.5 rounded-b-[12px] sm:rounded-b-[18px] bg-[#161920] border-x border-b border-[#0B0D12]"
      />

      <!-- Low-Profile Rubber Feet -->
      <div class="flex items-center justify-between px-7 sm:px-14 md:px-16">
        <span class="w-8 sm:w-14 h-1 sm:h-1.5 rounded-b-full bg-[#090B0E]" />
        <span class="w-8 sm:w-14 h-1 sm:h-1.5 rounded-b-full bg-[#090B0E]" />
      </div>

      <!-- Crisp Flat Desk Ground Shadow -->
      <div class="mx-auto mt-1 w-[88%] h-1.5 sm:h-2 rounded-full bg-[#0B0D12]/10" />
    </div>

    <!-- =================================================================== -->
    <!-- RESPONSIVE STORYBOARD CONTROLS BAR                                  -->
    <!-- =================================================================== -->
    <div
      class="mt-3.5 sm:mt-4 rounded-2xl border-2 border-[#1447C9]/20 bg-white px-2.5 py-2.5 sm:px-4 sm:py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5"
    >
      <!-- 4 Interactive Stage Pills (clean 2x2 grid on mobile, inline row on sm+) -->
      <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2">
        <button
          v-for="(step, idx) in storyboardSteps"
          :key="step.label"
          type="button"
          :aria-current="activeStage === idx ? 'step' : undefined"
          class="min-h-[36px] px-2.5 py-1.5 sm:px-3 rounded-full text-[11px] sm:text-xs font-bold border-2 transition-colors inline-flex items-center justify-center sm:justify-start gap-1.5"
          :class="
            activeStage === idx
              ? 'bg-[#1447C9] border-[#1447C9] text-white'
              : activeStage > idx
                ? 'bg-white border-[#1447C9] text-[#1447C9] hover:bg-[#FACC15] hover:border-[#0B2E83] hover:text-[#0B2E83]'
                : 'bg-white border-[#1447C9]/25 text-[#0B2E83]/80 hover:border-[#1447C9] hover:text-[#0B2E83]'
          "
          @click="jumpToStage(idx)"
        >
          <span
            class="w-4 h-4 rounded-full text-[10px] font-mono-version font-bold inline-flex items-center justify-center shrink-0"
            :class="
              activeStage === idx
                ? 'bg-[#FACC15] text-[#0B2E83]'
                : activeStage > idx
                  ? 'bg-[#1447C9] text-white'
                  : 'bg-[#1447C9]/15 text-[#0B2E83]'
            "
          >
            <ReactIcon v-if="activeStage > idx" name="LuCheck" class="w-2.5 h-2.5" />
            <span v-else>{{ idx + 1 }}</span>
          </span>
          <span class="truncate">{{ step.label }}</span>
        </button>
      </div>

      <!-- Playback Controls: Play/Pause + Next Site (equal 2-col on mobile, compact row on sm+) -->
      <div class="grid grid-cols-2 sm:flex items-center gap-2">
        <button
          type="button"
          :aria-pressed="!isPlaying"
          :aria-label="isPlaying ? 'Pause walkthrough animation' : 'Play walkthrough animation'"
          class="min-h-[36px] px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold border-2 transition-colors inline-flex items-center justify-center gap-1.5"
          :class="
            isPlaying
              ? 'bg-[#FACC15] border-[#0B2E83] text-[#0B2E83] hover:bg-[#0B2E83] hover:text-white'
              : 'bg-[#1447C9] border-[#1447C9] text-white hover:bg-[#0B2E83]'
          "
          @click="togglePlayback"
        >
          <svg
            v-if="isPlaying"
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="2" y="1.5" width="3" height="9" rx="1" />
            <rect x="7" y="1.5" width="3" height="9" rx="1" />
          </svg>
          <svg
            v-else
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M2.5 1.8L10 6L2.5 10.2V1.8Z" />
          </svg>
          <span>{{ isPlaying ? 'Pause' : 'Play' }}</span>
        </button>

        <button
          type="button"
          class="min-h-[36px] px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-white hover:bg-[#1447C9] text-[#1447C9] hover:text-white border-2 border-[#1447C9] transition-colors inline-flex items-center justify-center gap-1"
          @click="goNextPreset"
        >
          <span>Next Site</span>
          <ReactIcon name="LuArrowRight" class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { ReactIconName } from '~/src/utils/reactIconsData'

interface PresetSignal {
  layer: string
  sample: string
  icon: ReactIconName
}

interface HeroPreset {
  domain: string
  detectedCount: number
  scanMs: number
  siteBrand: string
  siteIcon: ReactIconName
  siteBadge: string
  siteHeadline: string
  siteSubcopy: string
  siteNav: string[]
  siteCards: Array<{ label: string; value: string }>
  signals: PresetSignal[]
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

const storyboardSteps = [
  { label: 'Visit site' },
  { label: 'Auto-scan locally' },
  { label: 'Open popup' },
  { label: 'Inspect & copy' },
] as const

const heroPresets: HeroPreset[] = [
  {
    domain: 'acme-cloud.dev',
    detectedCount: 14,
    scanMs: 12,
    siteBrand: 'Acme Cloud',
    siteIcon: 'SiVercel',
    siteBadge: 'Edge Cloud Platform',
    siteHeadline: 'Deploy full-stack apps to 35 global edge regions.',
    siteSubcopy:
      'Instant previews, zero-config serverless routing, and integrated billing for modern engineering teams.',
    siteNav: ['Platform', 'Pricing', 'Docs'],
    siteCards: [
      { label: 'Edge Regions', value: '35+' },
      { label: 'Cold Start', value: '18ms' },
      { label: 'Uptime SLA', value: '99.99%' },
    ],
    signals: [
      { layer: 'HTTP Headers', sample: 'x-vercel-id: iad1::8f2k', icon: 'LuGlobe' },
      { layer: 'Cookie Names', sample: '__cf_bm · auth0 (names)', icon: 'LuCookie' },
      { layer: 'DOM & CSS', sample: '#__next · @font-face', icon: 'LuCode' },
      { layer: 'JS Globals', sample: 'window.__NEXT_DATA__', icon: 'LuTerminal' },
    ],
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
    siteBrand: 'Nuxt',
    siteIcon: 'SiNuxt',
    siteBadge: 'Intuitive Vue Framework',
    siteHeadline: 'Build type-safe full-stack Vue apps with confidence.',
    siteSubcopy:
      'File-based routing, hybrid rendering, and a rich module ecosystem running cleanly at the edge.',
    siteNav: ['Docs', 'Modules', 'Showcase'],
    siteCards: [
      { label: 'Modules', value: '240+' },
      { label: 'SSR Speed', value: '14ms' },
      { label: 'License', value: 'MIT' },
    ],
    signals: [
      { layer: 'HTTP Headers', sample: 'cf-ray · server: cloudflare', icon: 'LuGlobe' },
      { layer: 'Cookie Names', sample: '__cf_bm (names only)', icon: 'LuCookie' },
      { layer: 'DOM & CSS', sample: '#__nuxt · data-v-*', icon: 'LuCode' },
      { layer: 'JS Globals', sample: 'window.__NUXT__', icon: 'LuTerminal' },
    ],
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
    siteBrand: 'Stripe',
    siteIcon: 'SiStripe',
    siteBadge: 'Financial Infrastructure',
    siteHeadline: 'Financial infrastructure to grow global revenue.',
    siteSubcopy:
      'Accept payments, automate subscriptions, and reconcile payouts across 135+ currencies.',
    siteNav: ['Products', 'Developers', 'Pricing'],
    siteCards: [
      { label: 'Currencies', value: '135+' },
      { label: 'API Uptime', value: '99.99%' },
      { label: 'Countries', value: '46' },
    ],
    signals: [
      { layer: 'HTTP Headers', sample: 'x-served-by: cache-fastly', icon: 'LuGlobe' },
      { layer: 'Cookie Names', sample: '__stripe_mid (names)', icon: 'LuCookie' },
      { layer: 'DOM & CSS', sample: 'js.stripe.com/v3/', icon: 'LuCode' },
      { layer: 'JS Globals', sample: 'window.Stripe · Sentry', icon: 'LuTerminal' },
    ],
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
    siteBrand: 'Shopify',
    siteIcon: 'SiShopify',
    siteBadge: 'Global Commerce Stack',
    siteHeadline: 'Making commerce better for every storefront.',
    siteSubcopy:
      'High-converting checkouts, storefront GraphQL APIs, and edge media optimization out of the box.',
    siteNav: ['Solutions', 'Enterprise', 'Developers'],
    siteCards: [
      { label: 'Storefronts', value: '2M+' },
      { label: 'Checkout', value: '1-Tap' },
      { label: 'CDN Edge', value: 'Global' },
    ],
    signals: [
      { layer: 'HTTP Headers', sample: 'x-shopid · cf-cache-status', icon: 'LuGlobe' },
      { layer: 'Cookie Names', sample: '_shopify_y (names only)', icon: 'LuCookie' },
      { layer: 'DOM & CSS', sample: 'cdn.shopify.com/s/files', icon: 'LuCode' },
      { layer: 'JS Globals', sample: 'window.Shopify · posthog', icon: 'LuTerminal' },
    ],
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

// 0 = visit site, 1 = auto-scan locally, 2 = open popup, 3 = inspect & copy
const activeStage = ref<number>(0)
const isPopupOpen = ref(false)
const popupOpenNonce = ref(0)
const activeSignalCount = ref(0)
const displayedBadgeCount = ref(0)
const clickPulseVisible = ref(false)
const demoAutoCopied = ref(false)
const isPlaying = ref(true)
const reducedMotion = ref(false)

const previewSitePaused = ref(false)
const heroColorFormat = ref<'HEX' | 'RGB' | 'HSL'>('HEX')
const copiedColor = ref('')

// Scrollable viewport ref (used to keep compact mobile screen showing the active stage cleanly)
const viewportEl = ref<{
  scrollHeight: number
  clientHeight: number
  scrollTo: (opts: { top: number; behavior?: 'auto' | 'smooth' }) => void
} | null>(null)

function syncMobileViewportScroll(position: 'top' | 'bottom'): void {
  const el = viewportEl.value
  if (!el || el.scrollHeight <= el.clientHeight + 4) return
  el.scrollTo({
    top: position === 'bottom' ? el.scrollHeight : 0,
    behavior: reducedMotion.value ? 'auto' : 'smooth',
  })
}

// Cursor position state (top/right relative to inner browser display panel)
const cursorPhase = ref<'idle' | 'scanning' | 'toolbar' | 'clicking' | 'swatch'>('idle')

const timers = new Set<number>()

function scheduleTimer(fn: () => void, ms: number): void {
  const id = window.setTimeout(() => {
    timers.delete(id)
    fn()
  }, ms)
  timers.add(id)
}

function clearAllTimers(): void {
  for (const id of timers) {
    window.clearTimeout(id)
  }
  timers.clear()
}

const displayedBadgeText = computed(() => {
  if (previewSitePaused.value) return 'OFF'
  if (activeStage.value === 0) return '...'
  return String(displayedBadgeCount.value)
})

const stageStatusLabel = computed(() => {
  if (previewSitePaused.value) return 'Site Paused'
  if (activeStage.value === 0) return '1/4 · Opening site'
  if (activeStage.value === 1) return '2/4 · Scanning locally'
  if (activeStage.value === 2) return '3/4 · Popup open'
  return '4/4 · Palette & fonts'
})

const showDemoCursor = computed(
  () => isPlaying.value && !reducedMotion.value && !previewSitePaused.value,
)

const cursorStyle = computed(() => {
  if (cursorPhase.value === 'toolbar') {
    return { top: '46px', right: '20px', transform: 'scale(1)', opacity: '1' }
  }
  if (cursorPhase.value === 'clicking') {
    return { top: '46px', right: '20px', transform: 'scale(0.84)', opacity: '1' }
  }
  if (cursorPhase.value === 'swatch') {
    return { top: '222px', right: '195px', transform: 'scale(0.92)', opacity: '1' }
  }
  if (cursorPhase.value === 'scanning') {
    return { top: '240px', right: '240px', transform: 'scale(1)', opacity: '0.9' }
  }
  return { top: '295px', right: '320px', transform: 'scale(1)', opacity: '0.85' }
})

function isSwatchCopied(hex: string, index: number): boolean {
  if (copiedColor.value === formatColorValue(hex)) return true
  return activeStage.value === 3 && demoAutoCopied.value && index === 0
}

function runStage(stage: number): void {
  clearAllTimers()
  activeStage.value = stage
  clickPulseVisible.value = false
  demoAutoCopied.value = false

  const targetCount = activePreset.value.detectedCount

  if (stage === 0) {
    isPopupOpen.value = false
    activeSignalCount.value = 0
    displayedBadgeCount.value = 0
    cursorPhase.value = 'idle'
    syncMobileViewportScroll('top')

    if (isPlaying.value) {
      scheduleTimer(() => runStage(1), 1350)
    }
    return
  }

  if (stage === 1) {
    isPopupOpen.value = false
    activeSignalCount.value = 1
    displayedBadgeCount.value = Math.max(2, Math.round(targetCount * 0.25))
    cursorPhase.value = 'scanning'
    syncMobileViewportScroll('top')

    const steps = [
      { delay: 420, sig: 2, count: Math.round(targetCount * 0.55) },
      { delay: 880, sig: 3, count: Math.round(targetCount * 0.82) },
      { delay: 1350, sig: 4, count: targetCount },
    ]
    for (const s of steps) {
      scheduleTimer(() => {
        activeSignalCount.value = s.sig
        displayedBadgeCount.value = s.count
      }, s.delay)
    }

    if (isPlaying.value) {
      scheduleTimer(() => runStage(2), 2100)
    }
    return
  }

  if (stage === 2) {
    activeSignalCount.value = 4
    displayedBadgeCount.value = targetCount

    if (isPlaying.value && !reducedMotion.value) {
      isPopupOpen.value = false
      cursorPhase.value = 'toolbar'

      scheduleTimer(() => {
        cursorPhase.value = 'clicking'
        clickPulseVisible.value = true
      }, 520)

      scheduleTimer(() => {
        cursorPhase.value = 'toolbar'
        popupOpenNonce.value += 1
        isPopupOpen.value = true
        scheduleTimer(() => syncMobileViewportScroll('top'), 40)
      }, 720)

      scheduleTimer(() => {
        clickPulseVisible.value = false
      }, 1250)

      scheduleTimer(() => runStage(3), 3300)
    } else {
      popupOpenNonce.value += 1
      isPopupOpen.value = true
      cursorPhase.value = 'toolbar'
    }
    return
  }

  // Stage 3: Inspect palette, fonts & auto-copy highlight
  activeSignalCount.value = 4
  displayedBadgeCount.value = targetCount
  if (!isPopupOpen.value) {
    popupOpenNonce.value += 1
    isPopupOpen.value = true
  }
  cursorPhase.value = 'swatch'
  scheduleTimer(() => syncMobileViewportScroll('bottom'), 120)

  if (isPlaying.value && !reducedMotion.value) {
    scheduleTimer(() => {
      demoAutoCopied.value = true
    }, 550)

    scheduleTimer(() => {
      demoAutoCopied.value = false
    }, 2200)

    scheduleTimer(() => {
      activePresetIndex.value = (activePresetIndex.value + 1) % heroPresets.length
      previewSitePaused.value = false
      runStage(0)
    }, 3200)
  }
}

function selectHeroPreset(idx: number): void {
  activePresetIndex.value = idx
  previewSitePaused.value = false
  copiedColor.value = ''
  if (isPlaying.value && !reducedMotion.value) {
    runStage(1)
  } else {
    runStage(3)
  }
}

function goNextPreset(): void {
  const next = (activePresetIndex.value + 1) % heroPresets.length
  selectHeroPreset(next)
}

function jumpToStage(idx: number): void {
  isPlaying.value = false
  previewSitePaused.value = false
  clearAllTimers()
  activeStage.value = idx
  clickPulseVisible.value = false
  demoAutoCopied.value = false

  if (idx === 0) {
    isPopupOpen.value = false
    activeSignalCount.value = 0
    displayedBadgeCount.value = 0
  } else if (idx === 1) {
    isPopupOpen.value = false
    activeSignalCount.value = 4
    displayedBadgeCount.value = activePreset.value.detectedCount
  } else if (idx === 2) {
    activeSignalCount.value = 4
    displayedBadgeCount.value = activePreset.value.detectedCount
    popupOpenNonce.value += 1
    isPopupOpen.value = true
    scheduleTimer(() => syncMobileViewportScroll('top'), 40)
  } else {
    activeSignalCount.value = 4
    displayedBadgeCount.value = activePreset.value.detectedCount
    if (!isPopupOpen.value) {
      popupOpenNonce.value += 1
      isPopupOpen.value = true
    }
    demoAutoCopied.value = true
    scheduleTimer(() => syncMobileViewportScroll('bottom'), 60)
  }
}

function togglePlayback(): void {
  if (isPlaying.value) {
    isPlaying.value = false
    clearAllTimers()
    return
  }
  previewSitePaused.value = false
  isPlaying.value = true
  const nextStage = activeStage.value >= 3 ? 0 : activeStage.value + 1
  if (nextStage === 0) {
    activePresetIndex.value = (activePresetIndex.value + 1) % heroPresets.length
  }
  runStage(nextStage)
}

function togglePopupManually(): void {
  isPlaying.value = false
  clearAllTimers()
  if (isPopupOpen.value) {
    isPopupOpen.value = false
    activeStage.value = 1
    activeSignalCount.value = 4
    displayedBadgeCount.value = activePreset.value.detectedCount
  } else {
    activeStage.value = 2
    activeSignalCount.value = 4
    displayedBadgeCount.value = activePreset.value.detectedCount
    popupOpenNonce.value += 1
    isPopupOpen.value = true
  }
}

function toggleSitePaused(): void {
  isPlaying.value = false
  clearAllTimers()
  previewSitePaused.value = !previewSitePaused.value
  if (!isPopupOpen.value) {
    popupOpenNonce.value += 1
    isPopupOpen.value = true
  }
}

function cycleColorFormat(): void {
  isPlaying.value = false
  clearAllTimers()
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

async function copySwatchColor(val: string): Promise<void> {
  isPlaying.value = false
  clearAllTimers()
  demoAutoCopied.value = false
  try {
    await navigator.clipboard.writeText(val)
  } catch {
    // Ignore clipboard failure in restricted contexts
  }
  copiedColor.value = val
  scheduleTimer(() => {
    if (copiedColor.value === val) copiedColor.value = ''
  }, 1400)
}

onMounted(() => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReduced) {
    reducedMotion.value = true
    isPlaying.value = false
    activeStage.value = 3
    activeSignalCount.value = 4
    displayedBadgeCount.value = activePreset.value.detectedCount
    isPopupOpen.value = true
    return
  }

  // Start right at the X-Ray auto-scan stage so visitors immediately see the animation in action
  runStage(1)
})

onBeforeUnmount(() => {
  clearAllTimers()
})
</script>
