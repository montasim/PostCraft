# Graph Report - supportkori-postcraft  (2026-08-28)

## Corpus Check
- 325 files · ~92,137 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1267 nodes · 3848 edges · 56 communities (50 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 41 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `551d097f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Groq Gemini|Groq Gemini]]
- [[_COMMUNITY_App Api|App Api]]
- [[_COMMUNITY_Errors App|Errors App]]
- [[_COMMUNITY_Errors Inngest|Errors Inngest]]
- [[_COMMUNITY_Generate Brand|Generate Brand]]
- [[_COMMUNITY_Layout Brand|Layout Brand]]
- [[_COMMUNITY_Preview Facebook|Preview Facebook]]
- [[_COMMUNITY_Prompts Judge|Prompts Judge]]
- [[_COMMUNITY_Generate Brand|Generate Brand]]
- [[_COMMUNITY_Insights Checkbox|Insights Checkbox]]
- [[_COMMUNITY_Generate Constants|Generate Constants]]
- [[_COMMUNITY_Library Card|Library Card]]
- [[_COMMUNITY_Auth Form|Auth Form]]
- [[_COMMUNITY_Library Activity|Library Activity]]
- [[_COMMUNITY_Error Brand|Error Brand]]
- [[_COMMUNITY_Layout Header|Layout Header]]
- [[_COMMUNITY_Shared Useautocompletetimepicker|Shared Useautocompletetimepicker]]
- [[_COMMUNITY_Generation Schema|Generation Schema]]
- [[_COMMUNITY_Trending Runs|Trending Runs]]
- [[_COMMUNITY_Library App|Library App]]
- [[_COMMUNITY_Constants Options|Constants Options]]
- [[_COMMUNITY_Trending Prompts|Trending Prompts]]
- [[_COMMUNITY_Profile Content|Profile Content]]
- [[_COMMUNITY_Insights Index|Insights Index]]
- [[_COMMUNITY_Dropdown Menu|Dropdown Menu]]
- [[_COMMUNITY_Queue Functions|Queue Functions]]
- [[_COMMUNITY_Preview Slices|Preview Slices]]
- [[_COMMUNITY_Brand Guard|Brand Guard]]
- [[_COMMUNITY_Library Repository|Library Repository]]
- [[_COMMUNITY_Shared Trending|Shared Trending]]
- [[_COMMUNITY_Settings Schema|Settings Schema]]
- [[_COMMUNITY_Insights Content|Insights Content]]
- [[_COMMUNITY_Prefs Schema|Prefs Schema]]
- [[_COMMUNITY_Variant Schema|Variant Schema]]
- [[_COMMUNITY_Workspace Schema|Workspace Schema]]
- [[_COMMUNITY_Trending Global|Trending Global]]
- [[_COMMUNITY_Trending Empty|Trending Empty]]
- [[_COMMUNITY_Community 37|Community 37]]
- [[_COMMUNITY_App Layout|App Layout]]
- [[_COMMUNITY_Constants Status|Constants Status]]
- [[_COMMUNITY_Ranking Service|Ranking Service]]
- [[_COMMUNITY_Community 41|Community 41]]
- [[_COMMUNITY_Community 42|Community 42]]
- [[_COMMUNITY_Generation Prompt|Generation Prompt]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 50|Community 50]]
- [[_COMMUNITY_Community 52|Community 52]]
- [[_COMMUNITY_App Opengraph|App Opengraph]]
- [[_COMMUNITY_Hooks Use|Hooks Use]]
- [[_COMMUNITY_Ranking Schema|Ranking Schema]]
- [[_COMMUNITY_Inngest Route|Inngest Route]]
- [[_COMMUNITY_Inngest Route|Inngest Route]]
- [[_COMMUNITY_Inngest Route|Inngest Route]]
- [[_COMMUNITY_Community 65|Community 65]]

## God Nodes (most connected - your core abstractions)
1. `cn()` - 167 edges
2. `connectDB()` - 95 edges
3. `handleApiError()` - 57 edges
4. `Button()` - 52 edges
5. `getEnv()` - 47 edges
6. `getWorkspaceId()` - 40 edges
7. `useAppSelector()` - 34 edges
8. `Skeleton()` - 31 edges
9. `Card()` - 26 edges
10. `Badge()` - 25 edges

## Surprising Connections (you probably didn't know these)
- `GET()` --calls--> `connectDB()`  [INFERRED]
  app/api/stats/route.ts → core/config/database.ts
- `PATCH()` --calls--> `connectDB()`  [INFERRED]
  app/api/brand-guard/[id]/route.ts → core/config/database.ts
- `DELETE()` --calls--> `connectDB()`  [INFERRED]
  app/api/brand-guard/[id]/route.ts → core/config/database.ts
- `DELETE()` --calls--> `connectDB()`  [INFERRED]
  app/api/facebook/post/[id]/route.ts → core/config/database.ts
- `PATCH()` --calls--> `connectDB()`  [INFERRED]
  app/api/facebook/post/[id]/route.ts → core/config/database.ts

## Import Cycles
- None detected.

## Communities (56 total, 6 thin omitted)

### Community 0 - "Groq Gemini"
Cohesion: 0.06
Nodes (62): GET(), AiErrorType, AiProviderError, classifyError(), getDefaultModel(), getGeminiClient(), getGroqClient(), getGroqModel() (+54 more)

### Community 1 - "App Api"
Cohesion: 0.11
Nodes (25): PLATFORM_DISPLAY_NAMES, PlatformId, PLATFORMS, PREVIEW_CONFIG_DEFAULTS, PostVariantsCarouselProps, FacebookPreview(), FacebookPreviewProps, LinkedInPreview() (+17 more)

### Community 2 - "Errors App"
Cohesion: 0.09
Nodes (23): GenerationWithVariants, LibraryListFilters, LibraryListResult, libraryRepository, SORT_MAP, SortMap, VariantDoc, GuardrailDetail (+15 more)

### Community 3 - "Errors Inngest"
Cohesion: 0.14
Nodes (17): callWithTaskFallback(), AI_CONFIG, AI_MAX_TOKENS, AI_TASKS, AI_TEMPERATURE, AITask, LANGUAGE_MAP, LANGUAGE_TO_CODE (+9 more)

### Community 4 - "Generate Brand"
Cohesion: 0.08
Nodes (5): metadata, metadata, metadata, metadata, Skeleton()

### Community 5 - "Layout Brand"
Cohesion: 0.20
Nodes (9): useMediaQuery(), LibraryContent(), LibraryDetail(), metadata, HighTrafficAlert(), QuotaAlert(), selectQuotaExceeded(), TrendingEmptyState() (+1 more)

### Community 6 - "Preview Facebook"
Cohesion: 0.23
Nodes (11): ConfirmDialog(), ConfirmDialogProps, UpgradeModalProps, Dialog(), DialogContent(), DialogDescription(), DialogFooter(), DialogHeader() (+3 more)

### Community 7 - "Prompts Judge"
Cohesion: 0.33
Nodes (8): workspaceRepository, brandPersonaSchema, customHashtagSchema, personaOptionSchema, UpdateWorkspaceInput, updateWorkspaceSchema, DEFAULT_PERSONA, workspaceService

### Community 8 - "Generate Brand"
Cohesion: 0.20
Nodes (10): logger, runGenerationPipeline(), ScoreComponents, scoreComponentsSchema, WEIGHTS, PLATFORM_LENGTH_RANGES, ScoredVariantOutput, scoreLength() (+2 more)

### Community 9 - "Insights Checkbox"
Cohesion: 0.22
Nodes (11): GUARDRAIL_CATEGORIES, DEFAULT_GUARDRAILS, DefaultGuardrail, guardrailSchema, IGuardrail, guardrailRepository, CreateGuardrailInput, createGuardrailSchema (+3 more)

### Community 10 - "Generate Constants"
Cohesion: 0.12
Nodes (22): AUDIENCE_OPTIONS, INDUSTRY_OPTIONS, LANGUAGE_OPTIONS, PLATFORM_OPTIONS, SORT_OPTIONS, TONE_OPTIONS, TOPIC_OPTIONS, PostCreationFormInner() (+14 more)

### Community 11 - "Library Card"
Cohesion: 0.06
Nodes (38): SCORE_RANGES, FacebookPostItem(), DEFAULT_FILTERS, LibraryStats, ActivityHeatmapProps, BestPostHighlight(), BestPostHighlightProps, formatRelativeDate() (+30 more)

### Community 12 - "Auth Form"
Cohesion: 0.27
Nodes (9): RANGE_COLORS, metadata, Card(), CardAction(), CardContent(), CardDescription(), CardHeader(), CardTitle() (+1 more)

### Community 13 - "Library Activity"
Cohesion: 0.09
Nodes (24): NAV_ACCOUNT, NAV_CONFIG, NAV_MAIN, MobileSidebar(), MobileSidebarProps, DAYS, PLATFORMS, TrendingSettingsPanelProps (+16 more)

### Community 14 - "Error Brand"
Cohesion: 0.08
Nodes (16): getQuotaFooter(), getQuotaMessage(), HighDemandCard(), HighDemandCardProps, MotivationTip(), TIPS, NavGroup(), NavGroupProps (+8 more)

### Community 15 - "Layout Header"
Cohesion: 0.22
Nodes (7): GenerationStatus, STATUS_LABELS, requestNotificationPermission(), sendBrowserNotification(), metadata, selectUserName(), fetchWorkspace

### Community 16 - "Shared Useautocompletetimepicker"
Cohesion: 0.13
Nodes (18): useAutocompleteTimepicker(), UseAutocompleteTimepickerProps, SettingsContent(), SettingsData, MultiSelect(), MultiSelectProps, TimePicker(), TimePickerProps (+10 more)

### Community 17 - "Generation Schema"
Cohesion: 0.13
Nodes (21): GET(), GENERATION_STATUS, GENERATION_STATUSES, generationSchema, IGeneration, generationRepository, aiGenerationOutputSchema, CreateGenerationInput (+13 more)

### Community 18 - "Trending Runs"
Cohesion: 0.10
Nodes (28): PLATFORM_ABBREV, RunItem(), SOURCE_META, STATUS_STYLES, toVariant(), TrendingRunGroup(), TrendingRunGroupProps, TrendingVariant() (+20 more)

### Community 19 - "Library App"
Cohesion: 0.14
Nodes (12): metadata, DashboardClient(), AppShell(), Sidebar(), ConnectedAccountsCard(), useAppDispatch(), useAppSelector(), metadata (+4 more)

### Community 20 - "Constants Options"
Cohesion: 0.20
Nodes (5): BannedWordsGroupProps, BrandGuardPanel(), BrandGuardPanelProps, GuardRule, RuleGroupProps

### Community 21 - "Trending Prompts"
Cohesion: 0.17
Nodes (17): buildShortlistPrompt(), ShortlistItem, ShortlistPromptData, getLatestGlobalTopics(), countUndismissedRuns(), createRun(), findRunsByWorkspace(), dismissAllRuns() (+9 more)

### Community 22 - "Profile Content"
Cohesion: 0.28
Nodes (8): InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea()

### Community 23 - "Insights Index"
Cohesion: 0.17
Nodes (19): EMPTY_DATA, InsightsContent(), InsightsData, InsightsOverviewCards(), MetricCard(), InsightsScoreDistribution(), InsightsDashboard, InsightsStyleBreakdown() (+11 more)

### Community 24 - "Dropdown Menu"
Cohesion: 0.08
Nodes (30): API, AppShellProps, ROUTE_MAP, SidebarProps, connectedPlatformsSlice, ConnectedPlatformsState, fetchConnectedPlatforms, initialState (+22 more)

### Community 25 - "Queue Functions"
Cohesion: 0.20
Nodes (12): handler, insightsRepository, insightsService, fetchGlobalTrendingTopics, generatePosts, recoverScheduledTrending, runTrendingPipeline, scheduledTrendingRunner (+4 more)

### Community 26 - "Preview Slices"
Cohesion: 0.10
Nodes (31): DELETE(), GET(), DELETE(), PATCH(), POST(), POST(), DELETE(), PATCH() (+23 more)

### Community 27 - "Brand Guard"
Cohesion: 0.18
Nodes (10): accountSchema, appearanceSchema, IAccountSettings, IAppearanceSettings, INotificationSettings, IRssFeed, ISettings, notificationSchema (+2 more)

### Community 28 - "Library Repository"
Cohesion: 0.13
Nodes (29): DELETE(), PATCH(), GET(), GET(), GET(), GET(), getUserId(), getWorkspaceId() (+21 more)

### Community 29 - "Shared Trending"
Cohesion: 0.12
Nodes (30): { GET, POST }, buildAuthConfig(), EmailPayload, sendEmail(), buildEmailButton(), buildEmailDivider(), buildEmailLayout(), EMAIL_COMMON (+22 more)

### Community 30 - "Settings Schema"
Cohesion: 0.18
Nodes (14): settingsRepository, accountSettingsSchema, appearanceSettingsSchema, notificationSettingsSchema, rssFeedSchema, UpdateSettingsInput, updateSettingsSchema, DEFAULT_ACCOUNT (+6 more)

### Community 31 - "Insights Content"
Cohesion: 0.14
Nodes (12): metadata, ProfileContent(), fetchProfile, initialState, profileSlice, ProfileState, selectProfile(), selectProfileStats() (+4 more)

### Community 32 - "Prefs Schema"
Cohesion: 0.06
Nodes (43): AUTH_TOKEN, CRON, MILLISECONDS, SCHEDULE_DEFAULTS, SECONDS, SESSION, generationPrefsSubSchema, IGenerationPrefsDoc (+35 more)

### Community 33 - "Variant Schema"
Cohesion: 0.39
Nodes (6): InsightsHeader(), Tabs(), TabsContent(), TabsList(), tabsListVariants, TabsTrigger()

### Community 34 - "Workspace Schema"
Cohesion: 0.12
Nodes (12): ERROR_CODES, RETRYABLE_ERROR_PATTERNS, AIServiceError, AppError, DatabaseError, ForbiddenError, GuardrailLimitExceededError, NotFoundError (+4 more)

### Community 35 - "Trending Global"
Cohesion: 0.11
Nodes (20): GlobalTrendingTopicSchema, IGlobalTrendingTopicDoc, saveGlobalTopics(), saveGlobalTopicsFailure(), ConfigSnapshotSchema, ISourceItemDoc, ITrendingRawItemDoc, ITrendingRunDoc (+12 more)

### Community 36 - "Trending Empty"
Cohesion: 0.20
Nodes (19): ActivityHeatmap(), getDaysAgo(), HeatmapDay, BG_MAP, COLOR_MAP, ScorePillProps, Avatar(), AvatarFallback() (+11 more)

### Community 37 - "Community 37"
Cohesion: 0.22
Nodes (8): brandPersonaSchema, customHashtagSchema, IBrandPersona, ICustomHashtag, IPersonaOption, IWorkspace, personaOptionSchema, workspaceSchema

### Community 38 - "App Layout"
Cohesion: 0.24
Nodes (7): fontMono, geist, metadata, RootLayout(), ThemeProvider(), ReduxProvider(), store

### Community 39 - "Constants Status"
Cohesion: 0.25
Nodes (7): DRAFT_STATUS, DRAFT_STATUSES, EXPORT_FORMATS, GUARDRAIL_CATEGORY, RUN_STATUS, RUN_STATUSES, THEME_OPTIONS

### Community 40 - "Ranking Service"
Cohesion: 0.15
Nodes (8): ApiGuardrail, BrandGuardContent(), Rule, RuleSectionProps, metadata, StreakWidget(), StreakWidgetProps, Progress()

### Community 41 - "Community 41"
Cohesion: 0.14
Nodes (15): CarouselNavigation(), CarouselNavigationProps, PostCreationForm(), PostVariantsCarousel(), STATUS_HEADERS, STATUS_MESSAGES, useCarousel(), useClipboard() (+7 more)

### Community 42 - "Community 42"
Cohesion: 0.22
Nodes (12): GET(), requireAuth(), GET(), PUT(), prefsService, GET(), PUT(), GET() (+4 more)

### Community 46 - "Generation Prompt"
Cohesion: 0.18
Nodes (8): CACHE_CONTROL, SCORE_WEIGHTS, buildPromptPayload(), GenerationData, GuardrailData, buildGenerationPrompt(), GenerationPromptData, PLATFORM_PSYCHOLOGY

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (31): TopicSuggestions(), TopicSuggestionsProps, BREADCRUMB_CONFIG, BreadcrumbConfig, cn(), AvatarBadge(), AvatarGroup(), AvatarGroupCount() (+23 more)

### Community 50 - "Community 50"
Cohesion: 0.35
Nodes (11): calculateHeuristicScore(), clamp(), HeuristicInput, HeuristicResult, scoreAICliche(), scoreBannedWords(), scoreCTAClarity(), scoreFormatting() (+3 more)

### Community 52 - "Community 52"
Cohesion: 0.16
Nodes (10): authClient, ForgotPasswordForm(), LoginForm(), ResetPasswordForm(), SignupForm(), VerifyEmailContent(), metadata, CardFooter() (+2 more)

### Community 65 - "Community 65"
Cohesion: 0.13
Nodes (15): fontMono, geist, GlobalError(), formatNumber(), Header(), HeaderProps, PageBreadcrumb(), ThemeToggle() (+7 more)

## Knowledge Gaps
- **225 isolated node(s):** `metadata`, `metadata`, `metadata`, `metadata`, `metadata` (+220 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Community 48` to `App Api`, `Generate Brand`, `Layout Brand`, `Preview Facebook`, `Generate Constants`, `Library Card`, `Auth Form`, `Library Activity`, `Error Brand`, `Shared Useautocompletetimepicker`, `Trending Runs`, `Library App`, `Constants Options`, `Profile Content`, `Insights Index`, `Prefs Schema`, `Variant Schema`, `Trending Empty`, `App Layout`, `Ranking Service`, `Community 41`, `Community 52`, `Community 65`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Why does `connectDB()` connect `Preview Slices` to `Groq Gemini`, `Trending Global`, `Generate Brand`, `Community 42`, `Library Card`, `Generation Schema`, `Trending Prompts`, `Queue Functions`, `Library Repository`, `Shared Trending`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Why does `getEnv()` connect `Groq Gemini` to `Preview Slices`, `Shared Trending`, `App Layout`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Are the 18 inferred relationships involving `connectDB()` (e.g. with `DELETE()` and `PATCH()`) actually correct?**
  _`connectDB()` has 18 INFERRED edges - model-reasoned connections that need verification._
- **Are the 8 inferred relationships involving `handleApiError()` (e.g. with `DELETE()` and `PATCH()`) actually correct?**
  _`handleApiError()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `metadata`, `metadata`, `metadata` to the rest of the system?**
  _225 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Groq Gemini` be split into smaller, more focused modules?**
  _Cohesion score 0.05898876404494382 - nodes in this community are weakly interconnected._