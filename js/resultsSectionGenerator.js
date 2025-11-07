/**
 * Results Section Generator
 * Creates the results display section with hero cards and annual breakdown table
 */

class ResultsSectionGenerator {
  /**
   * Generate complete results section
   */
  static generate(config, results) {
    const section = config.sections.find(s => s.id === 'results-display');
    if (!section) return '';

    const html = `
      <section class="results-section py-12 px-4 bg-gradient-to-b from-slate-50 to-white">
        <div class="max-w-5xl mx-auto">
          <!-- Section Header -->
          <div class="mb-12">
            <h2 class="text-3xl font-bold text-slate-900 mb-2">${section.icon} ${section.title}</h2>
            <p class="text-slate-600">${section.description}</p>
          </div>

          <!-- Hero Cards Grid -->
          <div id="hero-cards-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            ${this.createHeroCards(section, results)}
          </div>

          <!-- Annual Breakdown Table -->
          <div id="annual-breakdown-container" class="mt-12">
            ${this.createAnnualTable(results)}
          </div>

          <!-- Summary Stats -->
          <div id="summary-stats-container" class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            ${this.createSummaryStats(results)}
          </div>
        </div>
      </section>
    `;

    return html;
  }

  /**
   * Create hero metric cards
   */
  static createHeroCards(section, results) {
    if (!section.cards || results.summary === undefined) return '';

    const summary = results.summary;
    const colorMap = {
      emerald: 'from-emerald-50 to-emerald-100 border-emerald-200',
      blue: 'from-blue-50 to-blue-100 border-blue-200',
      purple: 'from-purple-50 to-purple-100 border-purple-200',
      indigo: 'from-indigo-50 to-indigo-100 border-indigo-200'
    };

    return section.cards.map(card => {
      let metricValue = summary[card.metric];
      let displayValue = this.formatMetricValue(metricValue, card.format);

      // Special handling for break-even month
      if (card.metric === 'break_even_month' && !metricValue) {
        displayValue = summary.years_to_break_even 
          ? `${summary.years_to_break_even} more yrs` 
          : 'Beyond 5 yrs';
      }

      // Special handling for break-even year
      if (card.metric === 'break_even_year' && !metricValue) {
        displayValue = summary.years_to_break_even 
          ? `Year ${(5 + Math.ceil(summary.years_to_break_even)).toFixed(0)}` 
          : 'Beyond Year 5';
      }

      return `
        <div class="hero-card bg-gradient-to-br ${colorMap[card.color] || 'from-slate-50 to-slate-100'} border rounded-lg p-6 hover:shadow-lg transition-shadow">
          <div class="flex items-start justify-between mb-4">
            <h3 class="text-sm font-semibold text-slate-700">${card.title}</h3>
            <span class="text-2xl">${card.icon}</span>
          </div>
          <div class="mb-2">
            <div class="text-3xl font-bold text-slate-900">${displayValue}</div>
            ${card.suffix && !displayValue.includes('more') && !displayValue.includes('Beyond') ? `<div class="text-xs text-slate-500 mt-1">${card.suffix}</div>` : ''}
          </div>
          <p class="text-xs text-slate-600">${card.description}</p>
        </div>
      `;
    }).join('');
  }

  /**
   * Create annual breakdown table
   */
  static createAnnualTable(results) {
    if (!results.years || results.years.length === 0) return '';

    const tableRows = results.years.map(yearData => {
      const calcs = yearData.calculations;
      const adoption = (yearData.inputs.adoption_rate * 100).toFixed(0);
      const grossSavings = calcs.gross_savings?.value || 0;
      const operatingCosts = calcs.operating_costs?.value || 0;
      const amc = calcs.amc?.value || 0;
      const netBenefit = calcs.net_benefit?.value || 0;

      return `
        <tr class="border-b hover:bg-slate-50 transition-colors">
          <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">Year ${yearData.year}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-700">${adoption}%</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-emerald-600 font-semibold">$${grossSavings.toLocaleString('en-US', {maximumFractionDigits: 0})}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-semibold">$${operatingCosts.toLocaleString('en-US', {maximumFractionDigits: 0})}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-orange-600 font-semibold">$${amc.toLocaleString('en-US', {maximumFractionDigits: 0})}</td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-bold ${netBenefit >= 0 ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'} px-3 py-2 rounded">
            $${netBenefit.toLocaleString('en-US', {maximumFractionDigits: 0})}
          </td>
        </tr>
      `;
    }).join('');

    return `
      <div class="overflow-x-auto rounded-lg border border-slate-200">
        <table class="w-full bg-white">
          <thead class="bg-slate-100 border-b-2 border-slate-200">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-semibold text-slate-900">Year</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-slate-900">Adoption</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-emerald-700">Gross Savings</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-red-700">Operating Costs</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-orange-700">AMC</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-slate-900">Net Benefit</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>
    `;
  }

  /**
   * Create summary statistics boxes
   */
  static createSummaryStats(results) {
    const summary = results.summary;

    const stats = [
      {
        label: 'Total Investment',
        value: '$' + summary.total_investment.toLocaleString('en-US', {maximumFractionDigits: 0}),
        color: 'bg-blue-50 border-blue-200 text-blue-900',
        icon: '💡'
      },
      {
        label: 'ROI',
        value: summary.roi_percentage.toFixed(1) + '%',
        color: 'bg-green-50 border-green-200 text-green-900',
        icon: '📈'
      },
      {
        label: 'FTE Staff Freed (Year 3)',
        value: summary.fte_freed_year3.toFixed(2) + ' FTE',
        color: 'bg-purple-50 border-purple-200 text-purple-900',
        icon: '👥'
      }
    ];

    return stats.map(stat => `
      <div class="${stat.color} border rounded-lg p-6">
        <div class="flex items-center justify-between mb-2">
          <h4 class="text-sm font-semibold">${stat.label}</h4>
          <span class="text-2xl">${stat.icon}</span>
        </div>
        <div class="text-3xl font-bold">${stat.value}</div>
      </div>
    `).join('');
  }

  /**
   * Format metric value based on display format
   */
  static formatMetricValue(value, format) {
    // Handle non-numeric values first
    if (value === null || value === undefined || typeof value === 'string') {
      return value || 'N/A';
    }

    switch (format) {
      case 'currency':
        return '$' + Number(value).toLocaleString('en-US', { maximumFractionDigits: 0 });
      case 'percentage':
        return Number(value).toFixed(1) + '%';
      case 'decimal':
        return Number(value).toFixed(2);
      case 'number':
      default:
        return Number(value).toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
  }

  /**
   * Update results display after calculation
   */
  static updateDisplay(config, results) {
    const resultsContainer = document.getElementById('results-container');
    const section = config.sections.find(s => s.id === 'results-display');
    
    if (!resultsContainer || !section) return;

    // Clear existing results
    resultsContainer.innerHTML = '';

    // Create results HTML
    const resultsHTML = `
      <!-- Section Header -->
      <div class="mb-12">
        <h2 class="text-3xl font-bold text-slate-900 mb-2">${section.icon} ${section.title}</h2>
        <p class="text-slate-600">${section.description}</p>
      </div>

      <!-- Hero Cards Grid -->
      <div id="hero-cards-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        ${ResultsSectionGenerator.createHeroCards(section, results)}
      </div>

      <!-- Annual Breakdown Table -->
      <div id="annual-breakdown-container" class="mt-12">
        ${ResultsSectionGenerator.createAnnualTable(results)}
      </div>

      <!-- Summary Stats -->
      <div id="summary-stats-container" class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        ${ResultsSectionGenerator.createSummaryStats(results)}
      </div>
    `;

    resultsContainer.innerHTML = resultsHTML;
  }
}
