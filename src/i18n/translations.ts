// src/i18n/translations.ts
import { DecisionModel } from '../types/decision';

export type Language = 'en' | 'ru';

export const LANGUAGE_LABELS: Record<Language, { short: string; native: string }> = {
  en: { short: 'EN', native: 'English' },
  ru: { short: 'RU', native: 'Русский' },
};

export interface UIStrings {
  languageLabel: string;
  closeModalLabel: string;
  removeOptionLabel: string;
  deleteDecisionLabel: string;
  deleteFactorLabel: string;
  deleteSwotItemLabel: string;
  requiredLabel: string;
  decisionTitleRequiredError: string;
  minimumOptionsError: string;
  factorDescriptionRequiredError: string;
  factorHeadlineRequiredError: string;
  unexpectedAnalysisError: string;
  scenarioGenerationError: string;
  stressTestError: string;
  scenarioOptionError: string;
  translatingDecision: string;
  decisionTranslationError: string;
  methodologyResetSuccess: string;
  excludedWeightLabel: string;
  baselineWeightLabel: string;
  increasedWeightLabel: string;
  scoreComparisonLabel: string;
  winnerLabel: string;
  runnerUpLabel: string;
  leadingReason: (factor: string) => string;
  overallBalance: string;
  deepDiveAnalysis: string;
  howToUseHeading: string;
  instructionPickTemplateHeading: string;
  instructionPickTemplateText: string;
  instructionGenerateHeading: string;
  instructionGenerateText: string;
  instructionRefineHeading: string;
  instructionRefineText: string;
  instructionExploreHeading: string;
  instructionExploreText: string;
  footerCredit: string;
  footerYear: string;
  footerOpenSource: string;
  starterTemplateHeading: string;
  starterCareerChoice: string;
  starterProductStrategy: string;
  starterCreativeDecision: string;
  starterRandomIdea: string;
  starterRandomIdeaAria: string;
  starterTemplateAria: (name: string) => string;
  exportRecommendation: (name: string, score: string) => string;
  exportRunnerUp: (name: string, score: string) => string;
  exportReason: (factor: string) => string;
  exportOptionScores: string;
  exportDecisionFactors: string;
  exportPro: string;
  exportCon: string;
  exportOption: string;
  exportWeight: string;
  fallbackOption: string;
  coreCategory: string;
  scoreLabel: string;
  scoreAriaLabel: (name: string) => string;
  actionsLabel: string;
  deleteCriterionLabel: (name: string) => string;
  addQuadrantFactor: (name: string) => string;
  decisionCategory: string;
  justNow: string;
  primaryPath: string;
  alternativePath: string;
  firstDecisionPathDescription: string;
  secondDecisionPathDescription: string;
  hideManualFactors: string;
  addManualFactors: string;

  navProsCons: string;
  navMatrix: string;
  navScenarios: string;
  navSwot: string;
  navSensitivity: string;
  themeDark: string;
  themeLight: string;
  exportBrief: string;
  newDecision: string;
  welcomeHeading: string;
  welcomeIntro: string;
  welcomeFeatures: string[];
  welcomeStart: string;
  terminologyHeading: string;
  terminologyDescription: string;
  terminology: Record<string, { label: string; description: string }>;
  
  briefConclusionHeading: string;
  theDecisionShouldBe: string;
  tieDecisionShouldBe: string;
  conclusionSummaryTemplate: (winnerName: string, winnerScore: string, runnerUpName: string, runnerUpScore: string, margin: string, topFactor: string) => string;
  conclusionTieTemplate: (optA: string, optB: string, scoreA: string, scoreB: string) => string;
  conclusionProsConsMetric: string;
  conclusionMatrixMetric: string;
  conclusionScenarioMetric: string;
  conclusionSwotMetric: string;
  
  leadPrefix: string;
  ptsSuffix: string;
  weightedScoreLabel: string;
  rankPrefix: string;
  leadingChoice: string;
  trailsBy: (pts: string) => string;
  
  allOptions: (count: number) => string;
  allChoices: (count: number) => string;
  filterProsConsPlaceholder: string;
  hideFactorForm: string;
  addProConBtn: string;
  listProConHeading: string;
  scaleExplanation: string;
  choiceOptionLabel: string;
  factorTypeLabel: string;
  proPlusWeight: string;
  conMinusWeight: string;
  categoryAspectLabel: string;
  categoryAspectPlaceholder: string;
  importanceWeightLabel: string;
  proOrConStatementLabel: string;
  proOrConStatementPlaceholder: string;
  impactNoteLabel: string;
  impactNotePlaceholder: string;
  addToScoreBtn: string;
  prosCountConsCount: (pros: number, cons: number) => string;
  proPts: (pts: number) => string;
  conPts: (pts: number) => string;
  netLabel: string;
  weightedProsHeader: string;
  weightedConsHeader: string;
  totalPrefix: string;
  noProsEmpty: string;
  noConsEmpty: string;
  proLabel: string;
  conLabel: string;
  importanceScaleLabel: string;
  weightLevels: Record<number, string>;

  loadSampleTemplateLabel: string;
  step3ProsConsLabel: string;
  step3ProsConsSub: string;

  matrixHeading: string;
  matrixSubtitle: string;
  addMatrixFactorBtn: string;
  addMatrixFactorModalHeading: string;
  addMatrixFactorModalSub: string;
  factorCriterionNameLabel: string;
  factorCriterionPlaceholder: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  ratingLabel: string;
  rationalePlaceholder: (optName: string) => string;
  cancelBtn: string;
  saveFactorRowBtn: string;
  colDecisionFactor: string;
  colImportanceWeight: string;
  priorityLevels: Record<number, string>;
  weightedMatrixTotalScore: string;
  maxPossiblePrefix: string;
  normalizedScoreLabel: string;
  shareSuffix: string;

  scenariosHeading: string;
  scenariosSubtitle: string;
  updatingScenariosBtn: string;
  recalcScenariosBtn: string;
  scenarioExpectedScoreLabel: string;
  outcomeSpreadLabel: string;
  bestCaseTitle: string;
  mostLikelyTitle: string;
  worstCaseTitle: string;
  probLabel: string;
  impactOfWeightedProsCons: string;
  primaryCatalyst: string;
  unlockingCondition: string;
  netLedgerBalance: string;
  operationalFocus: string;
  primaryRiskDriver: string;
  contingencySafeguard: string;

  combinedView: (count: number) => string;
  swotReadinessLabel: string;
  addSwotFactorBtn: string;
  addSwotModalHeading: string;
  addSwotModalSub: string;
  targetOptionLabel: string;
  swotQuadrantLabel: string;
  factorHeadlineLabel: string;
  factorHeadlinePlaceholder: string;
  strategicDetailLabel: string;
  strategicDetailPlaceholder: string;
  tacticalLeverageLabel: string;
  tacticalLeveragePlaceholder: string;
  addToSwotMatrixBtn: string;
  noFactorsInQuadrant: string;
  howToLeverage: string;
  mitigationPlan: string;
  quadrants: {
    strength: { title: string; subtitle: string; polarity: string };
    weakness: { title: string; subtitle: string; polarity: string };
    opportunity: { title: string; subtitle: string; polarity: string };
    threat: { title: string; subtitle: string; polarity: string };
  };

  crossFrameworkHeading: string;
  crossFrameworkSub: string;
  leadMarginLabel: string;
  colRankOption: string;
  colProsConsScore: string;
  colMatrixScore: string;
  colScenarioExpected: string;
  colSwotReadiness: string;
  colCompositeIndex: string;
  rangeSuffix: string;
  methodologyMixerHeading: string;
  methodologyMixerSub: string;
  mixerProsConsWeight: string;
  mixerMatrixWeight: string;
  mixerSwotWeight: string;
  resetBalanceHint: string;
  resetBalanceBtn: string;
  blindSpotsHeading: string;
  blindSpotsSub: (leaderName: string) => string;
  stressTestBadge: string;
  stressTestWinnerHeading: (leaderName: string) => string;
  stressTestWinnerSub: (runnerUpName: string) => string;
  runningStressTestBtn: string;
  runDevilsAdvocateBtn: string;
  counterThesisHeading: string;
  reversalTriggerHeading: string;
  suggestedCounterFactorsHeading: string;
  addBtn: string;
  addedBtn: string;

  modalHeading: string;
  modalSubtitle: string;
  step1DecisionLabel: string;
  step1DecisionPlaceholder: string;
  step2OptionsLabel: string;
  addOptionBtn: string;
  optionLabel: string;
  typeLabel: string;
  factorDescriptionLabel: string;
  factorDescriptionPlaceholder: string;
  weightShortLabel: string;
  step4ContextLabel: string;
  step4ContextPlaceholder: string;
  modalFooterNote: string;
  buildingDecisionModelBtn: string;
  generateWeightedModelBtn: string;
  
  emptyStateHeading: string;
  emptyStateSubheading: string;
  emptyStateFeature1: string;
  emptyStateFeature2: string;
  emptyStateFeature3: string;
}

const EN_TRANSLATION: UIStrings = {
    languageLabel: 'Language',
    closeModalLabel: 'Close modal',
    removeOptionLabel: 'Remove option',
    deleteDecisionLabel: 'Delete Decision',
    deleteFactorLabel: 'Remove factor',
    deleteSwotItemLabel: 'Delete SWOT item',
    requiredLabel: 'Required',
    decisionTitleRequiredError: 'Please fill in Decision Title to continue.',
    minimumOptionsError: 'Please provide at least 2 options to compare.',
    factorDescriptionRequiredError: 'Please enter a factor description.',
    factorHeadlineRequiredError: 'Please enter a factor headline.',
    unexpectedAnalysisError: 'An unexpected error occurred while analyzing your decision.',
    scenarioGenerationError: 'Unable to regenerate scenarios. Please try again.',
    stressTestError: 'Unable to reach the stress-test service.',
    scenarioOptionError: 'The analysis service did not return scenarios for every option.',
    translatingDecision: 'Translating decision content…',
    decisionTranslationError: 'Unable to translate this decision. Please try again.',
    methodologyResetSuccess: 'Balanced equally at 1x each.',
    excludedWeightLabel: 'Excluded',
    baselineWeightLabel: 'Baseline',
    increasedWeightLabel: 'Increased influence',
    scoreComparisonLabel: 'Score comparison',
    winnerLabel: 'Winner',
    runnerUpLabel: 'Runner-up',
    leadingReason: (factor) => `Leading primarily due to strength in ${factor}.`,
    overallBalance: 'the overall balance of available factors',
    deepDiveAnalysis: 'Deep Dive Analysis',
    howToUseHeading: 'How to use TieBreaker',
    instructionPickTemplateHeading: '1. Pick a template or start blank',
    instructionPickTemplateText: 'Choose a starter card below or begin with your own decision.',
    instructionGenerateHeading: '2. Generate your baseline',
    instructionGenerateText: 'AI drafts factors and scores. Wt means importance: 1 = Low, 3 = Medium, and 5 = Critical; higher weights count more.',
    instructionRefineHeading: '3. Refine your factors',
    instructionRefineText: 'Edit Pros & Cons and their weights. In Decision Matrix, add shared criteria, set their weights, and rate each option from 1 to 5.',
    instructionExploreHeading: '4. Explore and export',
    instructionExploreText: 'Deep Dive Analysis contains Scenarios, SWOT, and Sensitivity, including framework weights and the AI Devil\'s Advocate. Export Brief downloads a text summary of your comparison.',
    footerCredit: 'Vibecoded by',
    footerYear: 'in 2026',
    footerOpenSource: 'Open source:',
    starterTemplateHeading: 'Or start with a template:',
    starterCareerChoice: 'Career Choice',
    starterProductStrategy: 'Product Strategy',
    starterCreativeDecision: 'Creative Decision',
    starterRandomIdea: 'Give Me an Idea',
    starterRandomIdeaAria: 'Generate a random decision idea',
    starterTemplateAria: (name) => `Start a ${name} decision`,
    exportRecommendation: (name, score) => `Recommendation: ${name} (${score}/100)`,
    exportRunnerUp: (name, score) => `Runner-up: ${name} (${score}/100)`,
    exportReason: (factor) => `Why: Leading primarily due to strength in ${factor}.`,
    exportOptionScores: 'Option scores:',
    exportDecisionFactors: 'Decision factors:',
    exportPro: 'Pro',
    exportCon: 'Con',
    exportOption: 'an option',
    exportWeight: 'weight',
    fallbackOption: 'Option',
    coreCategory: 'Core',
    scoreLabel: 'Score:',
    scoreAriaLabel: (name) => `${name} score`,
    actionsLabel: 'Actions',
    deleteCriterionLabel: (name) => `Delete criterion ${name}`,
    addQuadrantFactor: (name) => `+ Add ${name.toLowerCase()} factor`,
    decisionCategory: 'Strategic Decision',
    justNow: 'Just now',
    primaryPath: 'Primary path',
    alternativePath: 'Alternative path',
    firstDecisionPathDescription: 'First decision path',
    secondDecisionPathDescription: 'Second decision path',
    hideManualFactors: '− Hide manual factors',
    addManualFactors: '+ Add manual factors before generating (Optional)',
    navProsCons: 'Pros & Cons',
    navMatrix: 'Decision Matrix',
    navScenarios: 'Scenarios',
    navSwot: 'SWOT Analysis',
    navSensitivity: 'Sensitivity',
    themeDark: 'Dark Mode',
    themeLight: 'Light Mode',
    exportBrief: 'Export Brief',
    newDecision: 'New Decision',
    welcomeHeading: 'Make your next big decision with confidence.',
    welcomeIntro: 'Transform complex personal, career, and business choices into structured, mathematically-backed comparisons.',
    welcomeFeatures: [
      'Weighted Pros & Cons with net ledger balances',
      'Side-by-side Decision Matrix scoring',
      'Scenario Explorer & Strategic SWOT Analysis',
    ],
    welcomeStart: 'Create Your First Decision',
    terminologyHeading: 'How it works',
    terminologyDescription: 'A quick guide to the analytical frameworks.',
    terminology: {
      prosCons: { label: 'Pros & Cons', description: 'Identify and weight positive and negative factors for each option.' },
      matrix: { label: 'Decision Matrix', description: 'Score options against shared criteria multiplied by importance weight.' },
      scenarios: { label: 'Scenarios', description: 'Project best-case, most likely, and worst-case future outcomes.' },
      swot: { label: 'SWOT', description: 'Map internal strengths/weaknesses and external opportunities/threats.' },
      sensitivity: { label: 'Sensitivity', description: 'Stress-test the decision by adjusting framework weights.' },
    },
    briefConclusionHeading: 'Brief Conclusion',
    theDecisionShouldBe: 'The decision should be:',
    tieDecisionShouldBe: 'Statistical Dead Heat:',
    conclusionSummaryTemplate: (w, ws, r, rs, m, f) => `${w} leads ${r} by ${m} pts, driven primarily by: ${f}.`,
    conclusionTieTemplate: (a, b, sa, sb) => `${a} (${sa}) and ${b} (${sb}) are within the 1.5 pt tie threshold.`,
    conclusionProsConsMetric: 'Pros/Cons',
    conclusionMatrixMetric: 'Matrix',
    conclusionScenarioMetric: 'Scenario Exp.',
    conclusionSwotMetric: 'SWOT',
    leadPrefix: 'Lead:',
    ptsSuffix: 'pts',
    weightedScoreLabel: 'Weighted Score',
    rankPrefix: 'Rank',
    leadingChoice: 'Leading Choice',
    trailsBy: (pts) => `Trails by ${pts} pts`,
    allOptions: (count) => `All Options (${count})`,
    allChoices: (count) => `All Choices (${count})`,
    filterProsConsPlaceholder: 'Filter factors...',
    hideFactorForm: 'Hide Form',
    addProConBtn: 'Add Factor',
    listProConHeading: 'Add New Factor',
    scaleExplanation: 'Importance: 1 = Low, 3 = Medium, 5 = Critical.',
    choiceOptionLabel: 'Target Option',
    factorTypeLabel: 'Factor Type',
    proPlusWeight: '+ Pro',
    conMinusWeight: '- Con',
    categoryAspectLabel: 'Category / Domain',
    categoryAspectPlaceholder: 'e.g., Growth, Team, Creative',
    importanceWeightLabel: 'Importance Weight',
    proOrConStatementLabel: 'Factor Headline',
    proOrConStatementPlaceholder: 'e.g., High initial capital requirement',
    impactNoteLabel: 'Impact Note',
    impactNotePlaceholder: 'Briefly explain the real-world impact...',
    addToScoreBtn: 'Add to Ledger',
    prosCountConsCount: (p, c) => `${p} Pros · ${c} Cons`,
    proPts: (pts) => `+${pts} pts`,
    conPts: (pts) => `-${pts} pts`,
    netLabel: 'Net:',
    weightedProsHeader: 'Weighted Pros',
    weightedConsHeader: 'Weighted Cons',
    totalPrefix: 'Total:',
    noProsEmpty: 'No pros added yet.',
    noConsEmpty: 'No cons added yet.',
    proLabel: 'PRO',
    conLabel: 'CON',
    importanceScaleLabel: 'Weight:',
    weightLevels: { 1: '1 (Low)', 2: '2 (Low-medium)', 3: '3 (Medium)', 4: '4 (High)', 5: '5 (Critical)' },
    matrixHeading: 'Decision Matrix',
    matrixSubtitle: 'Compare options side-by-side on shared criteria.',
    addMatrixFactorBtn: 'Add Criterion',
    addMatrixFactorModalHeading: 'Add a Decision Criterion',
    addMatrixFactorModalSub: 'Score each option against this factor.',
    factorCriterionNameLabel: 'Criterion Name',
    factorCriterionPlaceholder: 'e.g., Time-to-Market',
    descriptionLabel: 'Description',
    descriptionPlaceholder: 'What does this measure?',
    ratingLabel: 'Performance (1-5)',
    rationalePlaceholder: (opt) => `Why this score for ${opt}?`,
    cancelBtn: 'Cancel',
    saveFactorRowBtn: 'Save Criterion',
    colDecisionFactor: 'Decision Factor',
    colImportanceWeight: 'Weight',
    priorityLevels: { 1: '1 (Low)', 2: '2 (Low-medium)', 3: '3 (Medium)', 4: '4 (High)', 5: '5 (Critical)' },
    weightedMatrixTotalScore: 'Matrix Score',
    maxPossiblePrefix: 'Max:',
    normalizedScoreLabel: 'Normalized',
    shareSuffix: 'share',
    scenariosHeading: 'Scenario Explorer',
    scenariosSubtitle: 'Project future outcomes based on current weighted factors.',
    updatingScenariosBtn: 'Updating...',
    recalcScenariosBtn: 'Recalculate Scenarios',
    scenarioExpectedScoreLabel: 'Expected Score',
    outcomeSpreadLabel: 'Outcome Spread',
    bestCaseTitle: 'Best Case',
    mostLikelyTitle: 'Most Likely',
    worstCaseTitle: 'Worst Case',
    probLabel: 'Prob:',
    impactOfWeightedProsCons: 'Impact of Weighted Factors',
    primaryCatalyst: 'Primary Catalyst',
    unlockingCondition: 'Unlocking Condition',
    netLedgerBalance: 'Net Ledger Balance',
    operationalFocus: 'Operational Focus',
    primaryRiskDriver: 'Primary Risk Driver',
    contingencySafeguard: 'Contingency Safeguard',
    combinedView: (count) => `Combined View (${count})`,
    swotReadinessLabel: 'SWOT Readiness',
    addSwotFactorBtn: 'Add SWOT Factor',
    addSwotModalHeading: 'Add a SWOT Factor',
    addSwotModalSub: 'Capture a strength, weakness, opportunity, or threat.',
    targetOptionLabel: 'Target Option',
    swotQuadrantLabel: 'Quadrant',
    factorHeadlineLabel: 'Factor Headline',
    factorHeadlinePlaceholder: 'e.g., Strong brand recognition',
    strategicDetailLabel: 'Strategic Detail',
    strategicDetailPlaceholder: 'Elaborate on this factor...',
    tacticalLeverageLabel: 'Leverage / Mitigation',
    tacticalLeveragePlaceholder: 'Actionable next step...',
    addToSwotMatrixBtn: 'Add to SWOT',
    noFactorsInQuadrant: 'No factor has been added for this quadrant yet.',
    howToLeverage: 'How to Leverage',
    mitigationPlan: 'Mitigation Plan',
    quadrants: {
      strength: { title: 'Strengths', subtitle: 'Internal', polarity: 'positive' },
      weakness: { title: 'Weaknesses', subtitle: 'Internal', polarity: 'negative' },
      opportunity: { title: 'Opportunities', subtitle: 'External', polarity: 'positive' },
      threat: { title: 'Threats', subtitle: 'External', polarity: 'negative' },
    },
    crossFrameworkHeading: 'Sensitivity & Devil\'s Advocate',
    crossFrameworkSub: 'Stress-test the mathematical verdict.',
    leadMarginLabel: 'Lead Margin',
    colRankOption: 'Rank & Option',
    colProsConsScore: 'Pros/Cons',
    colMatrixScore: 'Matrix',
    colScenarioExpected: 'Scenario Exp.',
    colSwotReadiness: 'SWOT',
    colCompositeIndex: 'Composite',
    rangeSuffix: '/ 100',
    methodologyMixerHeading: 'Methodology Mixer',
    methodologyMixerSub: 'Choose 0–5: 0 excludes a framework, 1 is baseline, and higher values increase its influence.',
    mixerProsConsWeight: 'Pros & Cons Weight',
    mixerMatrixWeight: 'Matrix Weight',
    mixerSwotWeight: 'SWOT Weight',
    resetBalanceHint: 'Reset to equal 1.0 weights',
    resetBalanceBtn: 'Reset Balance',
    blindSpotsHeading: 'Pre-commitment Blind Spots',
    blindSpotsSub: (leader) => `Critical questions to ask before committing to ${leader}.`,
    stressTestBadge: 'AI Stress Test',
    stressTestWinnerHeading: (leader) => `Stress-testing: ${leader}`,
    stressTestWinnerSub: (runner) => `What would it take for ${runner} to win?`,
    runningStressTestBtn: 'Running Analysis...',
    runDevilsAdvocateBtn: 'Run Devil\'s Advocate',
    counterThesisHeading: 'Counter-Thesis',
    reversalTriggerHeading: 'Reversal Trigger',
    suggestedCounterFactorsHeading: 'Suggested Counter-Factors',
    addBtn: 'Add',
    addedBtn: 'Added',
    modalHeading: 'New Decision',
    modalSubtitle: 'Define the core parameters of your choice.',
    step1DecisionLabel: 'Decision Title',
    step1DecisionPlaceholder: 'e.g., Accept Job Offer A vs. Stay at Current Role',
    step2OptionsLabel: 'Options',
    addOptionBtn: 'Add Option',
    optionLabel: 'Option Name',
    typeLabel: 'Type',
    factorDescriptionLabel: 'Description',
    factorDescriptionPlaceholder: 'Brief context...',
    weightShortLabel: 'Weight (1-5)',
    step4ContextLabel: 'Context / Summary',
    step4ContextPlaceholder: 'Any additional background information...',
    modalFooterNote: 'You can refine all weights and details after creation.',
    buildingDecisionModelBtn: 'Generating your decision...',
    generateWeightedModelBtn: 'Generate Weighted Model',
    loadSampleTemplateLabel: 'Load Sample Template',
    step3ProsConsLabel: 'Initial Factors',
    step3ProsConsSub: 'Optional: 1 = Low importance, 3 = Medium, 5 = Critical. Higher weights count more.',
    
    emptyStateHeading: 'Make your next big decision with confidence.',
    emptyStateSubheading: 'Transform complex personal, career, and business choices into structured, mathematically-backed comparisons.',
    emptyStateFeature1: 'Weighted Pros & Cons with net ledger balances',
    emptyStateFeature2: 'Side-by-side Decision Matrix scoring',
    emptyStateFeature3: 'Scenario Explorer & Strategic SWOT Analysis',
};

const RU_TRANSLATION: UIStrings = {
  ...EN_TRANSLATION,
  languageLabel: 'Язык',
  closeModalLabel: 'Закрыть окно',
  removeOptionLabel: 'Удалить вариант',
  deleteDecisionLabel: 'Удалить решение',
  deleteFactorLabel: 'Удалить фактор',
  deleteSwotItemLabel: 'Удалить SWOT-фактор',
  requiredLabel: 'Обязательно',
  decisionTitleRequiredError: 'Введите название решения, чтобы продолжить.',
  minimumOptionsError: 'Добавьте как минимум 2 варианта для сравнения.',
  factorDescriptionRequiredError: 'Введите описание фактора.',
  factorHeadlineRequiredError: 'Введите название фактора.',
  unexpectedAnalysisError: 'При анализе решения произошла непредвиденная ошибка.',
  scenarioGenerationError: 'Не удалось пересчитать сценарии. Попробуйте ещё раз.',
  stressTestError: 'Не удалось связаться со службой стресс-тестирования.',
  scenarioOptionError: 'Служба анализа не вернула сценарии для каждого варианта.',
  translatingDecision: 'Переводим содержание решения…',
  decisionTranslationError: 'Не удалось перевести это решение. Попробуйте ещё раз.',
  methodologyResetSuccess: 'Все веса установлены на 1×.',
  excludedWeightLabel: 'Не учитывается',
  baselineWeightLabel: 'Базовый',
  increasedWeightLabel: 'Повышенное влияние',
  scoreComparisonLabel: 'Сравнение оценок',
  winnerLabel: 'Лидер',
  runnerUpLabel: 'На втором месте',
  leadingReason: (factor) => `Лидерство в первую очередь обусловлено фактором: ${factor}.`,
  overallBalance: 'общий баланс факторов',
  deepDiveAnalysis: 'Подробный анализ',
  howToUseHeading: 'Как пользоваться TieBreaker',
  instructionPickTemplateHeading: '1. Выберите шаблон или начните с нуля',
  instructionPickTemplateText: 'Выберите карточку ниже или сформулируйте собственное решение.',
  instructionGenerateHeading: '2. Создайте исходную модель',
  instructionGenerateText: 'ИИ подготовит факторы и оценки. Важность: 1 — низкая, 3 — средняя, 5 — критическая. Чем выше вес, тем сильнее его влияние.',
  instructionRefineHeading: '3. Уточните факторы',
  instructionRefineText: 'Изменяйте плюсы, минусы и их веса. В матрице решений добавляйте общие критерии, задавайте им веса и оценивайте варианты от 1 до 5.',
  instructionExploreHeading: '4. Изучите результаты и экспортируйте их',
  instructionExploreText: 'В разделе «Подробный анализ» доступны сценарии, SWOT-анализ и анализ чувствительности, включая веса методик и проверку аргументов ИИ. Экспорт сохранит текстовое резюме сравнения.',
  footerCredit: 'Автор:',
  footerYear: 'в 2026 году',
  footerOpenSource: 'Открытый код:',
  starterTemplateHeading: 'Или выберите шаблон:',
  starterCareerChoice: 'Выбор карьеры',
  starterProductStrategy: 'Стратегия продукта',
  starterCreativeDecision: 'Творческий проект',
  starterRandomIdea: 'Предложить идею',
  starterRandomIdeaAria: 'Предложить случайную идею для решения',
  starterTemplateAria: (name) => `Начать решение: «${name}»`,
  exportRecommendation: (name, score) => `Рекомендация: ${name} (${score}/100)`,
  exportRunnerUp: (name, score) => `Второй вариант: ${name} (${score}/100)`,
  exportReason: (factor) => `Причина: преимущество в первую очередь связано с фактором «${factor}».`,
  exportOptionScores: 'Оценки вариантов:',
  exportDecisionFactors: 'Факторы решения:',
  exportPro: 'Плюс',
  exportCon: 'Минус',
  exportOption: 'вариант',
  exportWeight: 'вес',
  fallbackOption: 'Вариант',
  coreCategory: 'Основное',
  scoreLabel: 'Оценка:',
  scoreAriaLabel: (name) => `Оценка варианта «${name}»`,
  actionsLabel: 'Действия',
  deleteCriterionLabel: (name) => `Удалить критерий «${name}»`,
  addQuadrantFactor: (name) => `+ Добавить фактор: ${name.toLowerCase()}`,
  decisionCategory: 'Стратегическая модель решения',
  justNow: 'Только что',
  primaryPath: 'Основной путь',
  alternativePath: 'Альтернативный путь',
  firstDecisionPathDescription: 'Первый вариант решения.',
  secondDecisionPathDescription: 'Второй вариант решения.',
  hideManualFactors: '− Скрыть дополнительные факторы',
  addManualFactors: '+ Добавить факторы перед созданием модели (необязательно)',
  navProsCons: 'Плюсы и минусы',
  navMatrix: 'Матрица решений',
  navScenarios: 'Сценарии',
  navSwot: 'SWOT-анализ',
  navSensitivity: 'Чувствительность',
  themeDark: 'Тёмная тема',
  themeLight: 'Светлая тема',
  exportBrief: 'Экспорт резюме',
  newDecision: 'Новое решение',
  welcomeHeading: 'Принимайте важные решения уверенно.',
  welcomeIntro: 'Сравнивайте сложные личные, карьерные и деловые решения структурированно и на основе данных.',
  welcomeFeatures: [
    'Взвешенные плюсы и минусы с итоговым балансом',
    'Сравнение вариантов в матрице решений',
    'Сценарии, SWOT-анализ и стратегическая оценка',
  ],
  welcomeStart: 'Создать первое решение',
  terminologyHeading: 'Как это работает',
  terminologyDescription: 'Кратко об аналитических методах.',
  terminology: {
    prosCons: { label: 'Плюсы и минусы', description: 'Определите положительные и отрицательные факторы каждого варианта и задайте их вес.' },
    matrix: { label: 'Матрица решений', description: 'Оцените варианты по общим критериям с учётом их важности.' },
    scenarios: { label: 'Сценарии', description: 'Оцените лучший, наиболее вероятный и худший исход для каждого варианта.' },
    swot: { label: 'SWOT-анализ', description: 'Определите внутренние сильные и слабые стороны, внешние возможности и угрозы.' },
    sensitivity: { label: 'Анализ чувствительности', description: 'Проверьте устойчивость решения, изменяя веса аналитических методов.' },
  },
  briefConclusionHeading: 'Краткий вывод',
  theDecisionShouldBe: 'Рекомендуемое решение:',
  tieDecisionShouldBe: 'Статистически равные варианты:',
  conclusionSummaryTemplate: (w, _ws, r, _rs, m, f) => `${w} опережает вариант «${r}» на ${m} баллов. Основной фактор: ${f}.`,
  conclusionTieTemplate: (a, b, sa, sb) => `Варианты «${a}» (${sa}) и «${b}» (${sb}) отличаются менее чем на 1,5 балла.`,
  conclusionProsConsMetric: 'Плюсы и минусы',
  conclusionMatrixMetric: 'Матрица',
  conclusionScenarioMetric: 'Ожидание по сценариям',
  conclusionSwotMetric: 'SWOT',
  leadPrefix: 'Лидер:',
  ptsSuffix: 'баллов',
  weightedScoreLabel: 'Взвешенная оценка',
  rankPrefix: 'Место',
  leadingChoice: 'Лидирующий вариант',
  trailsBy: (pts) => `Отстаёт на ${pts} баллов`,
  allOptions: (count) => `Все варианты (${count})`,
  allChoices: (count) => `Все варианты (${count})`,
  filterProsConsPlaceholder: 'Фильтр факторов...',
  hideFactorForm: 'Скрыть форму',
  addProConBtn: 'Добавить фактор',
  listProConHeading: 'Добавить фактор',
  scaleExplanation: 'Важность: 1 — низкая, 3 — средняя, 5 — критическая.',
  choiceOptionLabel: 'Вариант решения',
  factorTypeLabel: 'Тип фактора',
  proPlusWeight: '+ Плюс',
  conMinusWeight: '− Минус',
  categoryAspectLabel: 'Категория / область',
  categoryAspectPlaceholder: 'Например: рост, команда, творчество',
  importanceWeightLabel: 'Важность',
  proOrConStatementLabel: 'Название фактора',
  proOrConStatementPlaceholder: 'Например: высокие первоначальные затраты',
  impactNoteLabel: 'Влияние',
  impactNotePlaceholder: 'Кратко опишите влияние на практике...',
  addToScoreBtn: 'Добавить в список',
  prosCountConsCount: (p, c) => `${p} плюсов · ${c} минусов`,
  proPts: (pts) => `+${pts} баллов`,
  conPts: (pts) => `−${pts} баллов`,
  netLabel: 'Итого:',
  weightedProsHeader: 'Взвешенные плюсы',
  weightedConsHeader: 'Взвешенные минусы',
  totalPrefix: 'Сумма:',
  noProsEmpty: 'Плюсов пока нет.',
  noConsEmpty: 'Минусов пока нет.',
  proLabel: 'ПЛЮС',
  conLabel: 'МИНУС',
  importanceScaleLabel: 'Вес:',
  weightLevels: { 1: '1 (Низкий)', 2: '2 (Ниже среднего)', 3: '3 (Средний)', 4: '4 (Высокий)', 5: '5 (Критический)' },
  loadSampleTemplateLabel: 'Загрузить пример',
  step3ProsConsLabel: 'Исходные факторы',
  step3ProsConsSub: 'Необязательно: 1 — низкая важность, 3 — средняя, 5 — критическая. Больший вес сильнее влияет на результат.',
  matrixHeading: 'Матрица решений',
  matrixSubtitle: 'Сравните варианты по общим критериям.',
  addMatrixFactorBtn: 'Добавить критерий',
  addMatrixFactorModalHeading: 'Добавить критерий решения',
  addMatrixFactorModalSub: 'Оцените каждый вариант по этому критерию.',
  factorCriterionNameLabel: 'Название критерия',
  factorCriterionPlaceholder: 'Например: время выхода на рынок',
  descriptionLabel: 'Описание',
  descriptionPlaceholder: 'Что измеряет этот критерий?',
  ratingLabel: 'Оценка (1–5)',
  rationalePlaceholder: (opt) => `Почему такая оценка для варианта «${opt}»?`,
  cancelBtn: 'Отмена',
  saveFactorRowBtn: 'Сохранить критерий',
  colDecisionFactor: 'Критерий решения',
  colImportanceWeight: 'Вес',
  priorityLevels: { 1: '1 (Низкий)', 2: '2 (Ниже среднего)', 3: '3 (Средний)', 4: '4 (Высокий)', 5: '5 (Критический)' },
  weightedMatrixTotalScore: 'Оценка матрицы',
  maxPossiblePrefix: 'Макс.:',
  normalizedScoreLabel: 'Нормированная оценка',
  shareSuffix: 'доля',
  scenariosHeading: 'Анализ сценариев',
  scenariosSubtitle: 'Прогноз исходов на основе текущих взвешенных факторов.',
  updatingScenariosBtn: 'Обновление...',
  recalcScenariosBtn: 'Пересчитать сценарии',
  scenarioExpectedScoreLabel: 'Ожидаемая оценка',
  outcomeSpreadLabel: 'Диапазон исходов',
  bestCaseTitle: 'Лучший сценарий',
  mostLikelyTitle: 'Наиболее вероятный',
  worstCaseTitle: 'Худший сценарий',
  probLabel: 'Вероятность:',
  impactOfWeightedProsCons: 'Влияние взвешенных факторов',
  primaryCatalyst: 'Главный фактор успеха',
  unlockingCondition: 'Условие реализации',
  netLedgerBalance: 'Итоговый баланс факторов',
  operationalFocus: 'Основной фокус',
  primaryRiskDriver: 'Главный источник риска',
  contingencySafeguard: 'План снижения риска',
  combinedView: (count) => `Общий обзор (${count})`,
  swotReadinessLabel: 'Готовность по SWOT',
  addSwotFactorBtn: 'Добавить SWOT-фактор',
  addSwotModalHeading: 'Добавить SWOT-фактор',
  addSwotModalSub: 'Укажите сильную или слабую сторону, возможность либо угрозу.',
  targetOptionLabel: 'Вариант решения',
  swotQuadrantLabel: 'Категория SWOT',
  factorHeadlineLabel: 'Название фактора',
  factorHeadlinePlaceholder: 'Например: высокая узнаваемость бренда',
  strategicDetailLabel: 'Подробности',
  strategicDetailPlaceholder: 'Опишите фактор подробнее...',
  tacticalLeverageLabel: 'Использование / снижение риска',
  tacticalLeveragePlaceholder: 'Практический следующий шаг...',
  addToSwotMatrixBtn: 'Добавить в SWOT',
  noFactorsInQuadrant: 'В этой категории пока нет факторов.',
  howToLeverage: 'Как использовать',
  mitigationPlan: 'План снижения риска',
  quadrants: {
    strength: { title: 'Сильные стороны', subtitle: 'Внутренние факторы', polarity: 'положительный фактор' },
    weakness: { title: 'Слабые стороны', subtitle: 'Внутренние факторы', polarity: 'отрицательный фактор' },
    opportunity: { title: 'Возможности', subtitle: 'Внешние факторы', polarity: 'положительный фактор' },
    threat: { title: 'Угрозы', subtitle: 'Внешние факторы', polarity: 'отрицательный фактор' },
  },
  crossFrameworkHeading: 'Анализ чувствительности и адвокат дьявола',
  crossFrameworkSub: 'Проверьте устойчивость математического результата.',
  leadMarginLabel: 'Отрыв лидера',
  colRankOption: 'Место и вариант',
  colProsConsScore: 'Плюсы/минусы',
  colMatrixScore: 'Матрица',
  colScenarioExpected: 'Оценка сценариев',
  colSwotReadiness: 'SWOT',
  colCompositeIndex: 'Итог',
  rangeSuffix: '/ 100',
  methodologyMixerHeading: 'Настройка весов методик',
  methodologyMixerSub: 'Выберите вес от 0 до 5: 0 исключает методику, 1 — базовый вес, более высокие значения усиливают её влияние.',
  mixerProsConsWeight: 'Вес плюсов и минусов',
  mixerMatrixWeight: 'Вес матрицы',
  mixerSwotWeight: 'Вес SWOT-анализа',
  resetBalanceHint: 'Установить одинаковый вес 1,0',
  resetBalanceBtn: 'Сбросить веса',
  blindSpotsHeading: 'Что важно проверить заранее',
  blindSpotsSub: (leader) => `Критические вопросы перед выбором варианта «${leader}».`,
  stressTestBadge: 'Проверка ИИ',
  stressTestWinnerHeading: (leader) => `Проверка лидирующего варианта: ${leader}`,
  stressTestWinnerSub: (runner) => `Что должно произойти, чтобы вариант «${runner}» стал лучшим?`,
  runningStressTestBtn: 'Анализ...',
  runDevilsAdvocateBtn: 'Проверить альтернативу',
  counterThesisHeading: 'Контраргумент',
  reversalTriggerHeading: 'Условие смены решения',
  suggestedCounterFactorsHeading: 'Предлагаемые контрфакторы',
  addBtn: 'Добавить',
  addedBtn: 'Добавлено',
  modalHeading: 'Новое решение',
  modalSubtitle: 'Опишите основные параметры выбора.',
  step1DecisionLabel: 'Название решения',
  step1DecisionPlaceholder: 'Например: принять предложение о работе или остаться на текущем месте',
  step2OptionsLabel: 'Варианты',
  addOptionBtn: 'Добавить вариант',
  optionLabel: 'Название варианта',
  typeLabel: 'Тип',
  factorDescriptionLabel: 'Описание',
  factorDescriptionPlaceholder: 'Краткий контекст...',
  weightShortLabel: 'Вес (1–5)',
  step4ContextLabel: 'Контекст / краткое описание',
  step4ContextPlaceholder: 'Дополнительная информация...',
  modalFooterNote: 'После создания можно изменить веса и подробности.',
  buildingDecisionModelBtn: 'Создаём модель решения...',
  generateWeightedModelBtn: 'Создать взвешенную модель',
  emptyStateHeading: 'Принимайте важные решения уверенно.',
  emptyStateSubheading: 'Превращайте сложные личные, карьерные и деловые выборы в структурированное сравнение на основе данных.',
  emptyStateFeature1: 'Взвешенные плюсы и минусы с итоговым балансом',
  emptyStateFeature2: 'Сравнение вариантов в матрице решений',
  emptyStateFeature3: 'Сценарии, SWOT-анализ и стратегическая оценка',
};

export const TRANSLATIONS: Record<Language, UIStrings> = {
  en: EN_TRANSLATION,
  ru: RU_TRANSLATION,
};

export function getLocalizedSampleDecisions(lang: Language): DecisionModel[] {
  return []; 
}