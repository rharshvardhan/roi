/**
 * Calculation Engine
 * Interprets formulas from config and performs year-by-year calculations
 */

class CalculationEngine {
  constructor(config, appState) {
    this.config = config;
    this.appState = appState;
    this.calculations = config.calculations || [];
    this.assumptions = config.assumptions || {};
    this.results = {};
  }

  /**
   * Main entry point: Calculate all metrics for 5 years
   */
  calculate() {
    console.log('🔢 Starting Calculation Engine...');
    
    this.results = {
      years: [],
      summary: {}
    };

    // Calculate for each year
    for (let year = 1; year <= this.assumptions.years; year++) {
      const yearData = this.calculateYear(year);
      this.results.years.push(yearData);
    }

    // Calculate summary metrics
    this.calculateSummary();

    console.log('✅ Calculations Complete', this.results);
    return this.results;
  }

  /**
   * Calculate all metrics for a specific year
   */
  calculateYear(yearNumber) {
    console.log(`\n📅 Calculating Year ${yearNumber}...`);
    
    const yearAssumptions = this.assumptions.yearlyData[yearNumber - 1] || {};
    const yearResults = {
      year: yearNumber,
      inputs: {},
      calculations: {}
    };

    // Merge inputs: appState inputs + year-specific assumptions
    const inputs = {
      ...this.appState.inputs,
      ...yearAssumptions,
      year_number: yearNumber
    };

    yearResults.inputs = inputs;

    // Calculate in two passes:
    // Pass 1: Non-year-specific calculations (like annual_fax_volume)
    this.calculations.forEach(calc => {
      if (!calc.yearSpecific) {
        const value = this.evaluateFormula(calc.formula, inputs, calc.id, yearResults.calculations);
        yearResults.calculations[calc.id] = {
          value: value,
          formula: calc.formula,
          name: calc.name
        };
      }
    });

    // Pass 2: Year-specific calculations in dependency order
    // Sort by dependencies
    const yearSpecificCalcs = this.calculations.filter(c => c.yearSpecific);
    const sorted = this.sortByDependencies(yearSpecificCalcs);

    sorted.forEach(calc => {
      const value = this.evaluateFormula(calc.formula, inputs, calc.id, yearResults.calculations);
      yearResults.calculations[calc.id] = {
        value: value,
        formula: calc.formula,
        name: calc.name
      };
    });

    console.log(`Year ${yearNumber} Results:`, {
      adoption_rate: inputs.adoption_rate,
      annual_fax_volume: yearResults.calculations.annual_fax_volume?.value,
      faxes_processed_by_ai: yearResults.calculations.faxes_processed_by_ai?.value,
      gross_savings: yearResults.calculations.gross_savings?.value,
      operating_costs: yearResults.calculations.operating_costs?.value,
      amc: yearResults.calculations.amc?.value,
      net_benefit: yearResults.calculations.net_benefit?.value
    });

    return yearResults;
  }

  /**
   * Sort calculations by dependencies to ensure correct evaluation order
   */
  sortByDependencies(calcs) {
    const sorted = [];
    const visited = new Set();
    const visiting = new Set();

    const visit = (calc) => {
      if (visited.has(calc.id)) return;
      if (visiting.has(calc.id)) {
        console.warn(`⚠️ Circular dependency detected for ${calc.id}`);
        return;
      }

      visiting.add(calc.id);

      // Visit dependencies first
      if (calc.dependencies) {
        calc.dependencies.forEach(depId => {
          const depCalc = calcs.find(c => c.id === depId);
          if (depCalc) {
            visit(depCalc);
          }
        });
      }

      visiting.delete(calc.id);
      visited.add(calc.id);
      sorted.push(calc);
    };

    calcs.forEach(calc => visit(calc));
    return sorted;
  }

  /**
   * Calculate summary metrics across all 5 years
   */
  calculateSummary() {
    console.log('\n📊 Calculating Summary Metrics...');

    const years = this.results.years;
    
    // Total investment
    const totalInvestment = this.calculateTotalInvestment();
    
    // 5-year totals
    const total5yrGrossSavings = years.reduce((sum, y) => 
      sum + (y.calculations.gross_savings?.value || 0), 0);
    const total5yrOperatingCosts = years.reduce((sum, y) => 
      sum + (y.calculations.operating_costs?.value || 0), 0);
    const total5yrAMC = years.reduce((sum, y) => 
      sum + (y.calculations.amc?.value || 0), 0);
    const total5yrNetBenefit = years.reduce((sum, y) => 
      sum + (y.calculations.net_benefit?.value || 0), 0);

    // Break-even analysis
    let cumulativeBenefit = 0;
    let breakEvenMonth = null;
    let breakEvenYear = null;
    let breakEvenFound = false;
    let yearsToBreakEven = null;

    for (let i = 0; i < years.length; i++) {
      const yearData = years[i];
      const netBenefit = yearData.calculations.net_benefit?.value || 0;
      
      cumulativeBenefit += netBenefit;

      console.log(`Year ${yearData.year}: Cumulative = $${cumulativeBenefit.toLocaleString()}, Investment = $${totalInvestment.toLocaleString()}, Gap = $${(totalInvestment - cumulativeBenefit).toLocaleString()}`);

      if (!breakEvenFound && cumulativeBenefit >= totalInvestment) {
        breakEvenYear = yearData.year;
        
        // Calculate break-even month within the year
        const previousYearCumulative = cumulativeBenefit - netBenefit;
        const remainingToBreakEven = totalInvestment - previousYearCumulative;
        const monthsNeeded = Math.ceil((remainingToBreakEven / netBenefit) * 12);
        breakEvenMonth = monthsNeeded;
        
        breakEvenFound = true;
      }
    }

    // If not reached, calculate how many more months would be needed
    if (!breakEvenFound) {
      const finalNetBenefit = years[years.length - 1]?.calculations.net_benefit?.value || 0;
      const remainingGap = totalInvestment - cumulativeBenefit;
      yearsToBreakEven = (remainingGap / finalNetBenefit).toFixed(1);
    }

    // FTE freed calculation (Year 3)
    const year3 = years[2];
    const laborSavingsYear3 = year3.calculations.labor_savings?.value || 0;
    const fteFriedYear3 = laborSavingsYear3 / (this.appState.inputs.annual_salary_per_staff || 65000);

    // ROI Calculation
    const roi = ((total5yrNetBenefit - totalInvestment) / totalInvestment) * 100;

    this.results.summary = {
      total_investment: totalInvestment,
      total_5yr_gross_savings: total5yrGrossSavings,
      total_5yr_operating_costs: total5yrOperatingCosts,
      total_5yr_amc: total5yrAMC,
      total_5yr_net_benefit: total5yrNetBenefit,
      break_even_month: breakEvenMonth,
      break_even_year: breakEvenYear,
      years_to_break_even: yearsToBreakEven,
      fte_freed_year3: fteFriedYear3,
      roi_percentage: roi,
      cumulative_benefit_final: cumulativeBenefit
    };

    console.log('\n📈 Summary Metrics:', this.results.summary);
  }

  /**
   * Calculate total investment (dev + infrastructure)
   */
  calculateTotalInvestment() {
    const inputs = this.appState.inputs;
    return (inputs.team_size * inputs.monthly_cost_per_resource * inputs.development_months) +
           inputs.training_data_cost +
           inputs.infrastructure_training_cost +
           inputs.tools_licenses_cost;
  }

  /**
   * Evaluate a formula string with given inputs
   * Supports basic math operations and conditional logic
   */
  evaluateFormula(formula, inputs, calcId, previousCalculations = {}) {
    try {
      // Create a safe evaluation context
      const context = {
        ...inputs,
        ...Object.fromEntries(
          Object.entries(previousCalculations).map(([key, val]) => [key, val.value])
        ),
        Math: Math,
        // Add helper functions
        max: Math.max,
        min: Math.min
      };

      // Replace variable names with their values
      let evaluableFormula = formula;
      Object.keys(context).forEach(key => {
        // Use word boundary to avoid partial replacements
        const regex = new RegExp(`\\b${key}\\b`, 'g');
        const value = context[key];
        
        // Handle numbers and conditions
        if (typeof value === 'number') {
          evaluableFormula = evaluableFormula.replace(regex, value);
        } else if (typeof value === 'boolean') {
          evaluableFormula = evaluableFormula.replace(regex, value ? 1 : 0);
        }
      });

      console.log(`  Formula [${calcId}]: ${formula} → ${evaluableFormula}`);

      // Evaluate the expression
      // eslint-disable-next-line no-eval
      const result = Function('"use strict"; return (' + evaluableFormula + ')')();
      
      const finalResult = Math.max(0, result); // Ensure non-negative results
      console.log(`  Result [${calcId}]: ${finalResult.toFixed(2)}`);
      
      return finalResult;
    } catch (error) {
      console.error(`❌ Error evaluating formula for ${calcId}:`, formula, error);
      console.error(`   Context:`, previousCalculations, inputs);
      return 0;
    }
  }

  /**
   * Get calculations in year-by-year table format
   */
  getYearlyTableData() {
    return this.results.years.map(yearData => ({
      year: yearData.year,
      adoption_rate: (yearData.inputs.adoption_rate * 100).toFixed(0) + '%',
      faxes_processed_by_ai: yearData.calculations.faxes_processed_by_ai?.value?.toLocaleString() || 0,
      gross_savings: yearData.calculations.gross_savings?.value || 0,
      operating_costs: yearData.calculations.operating_costs?.value || 0,
      amc: yearData.calculations.amc?.value || 0,
      net_benefit: yearData.calculations.net_benefit?.value || 0
    }));
  }

  /**
   * Log detailed calculation breakdown to console
   */
  logDetailedBreakdown() {
    console.group('🔍 DETAILED CALCULATION BREAKDOWN');

    this.results.years.forEach(yearData => {
      console.group(`📅 Year ${yearData.year}`);
      
      console.log('Inputs:', {
        monthly_fax_volume: yearData.inputs.monthly_fax_volume,
        adoption_rate: (yearData.inputs.adoption_rate * 100).toFixed(0) + '%',
        ai_accuracy: (yearData.inputs.ai_accuracy * 100).toFixed(1) + '%',
        processing_time_minutes: yearData.inputs.processing_time_minutes,
        annual_salary_per_staff: yearData.inputs.annual_salary_per_staff
      });

      console.log('Calculations:', {
        annual_fax_volume: yearData.calculations.annual_fax_volume?.value,
        faxes_processed_by_ai: yearData.calculations.faxes_processed_by_ai?.value,
        labor_savings: yearData.calculations.labor_savings?.value,
        error_savings: yearData.calculations.error_savings?.value,
        compliance_savings: yearData.calculations.compliance_savings?.value,
        gross_savings: yearData.calculations.gross_savings?.value,
        operating_costs: yearData.calculations.operating_costs?.value,
        amc: yearData.calculations.amc?.value,
        net_benefit: yearData.calculations.net_benefit?.value
      });

      console.groupEnd();
    });

    console.group('📊 SUMMARY METRICS');
    console.log('Investment Required:', '$' + this.results.summary.total_investment.toLocaleString());
    console.log('5-Year Gross Savings:', '$' + this.results.summary.total_5yr_gross_savings.toLocaleString());
    console.log('5-Year Operating Costs:', '$' + this.results.summary.total_5yr_operating_costs.toLocaleString());
    console.log('5-Year AMC:', '$' + this.results.summary.total_5yr_amc.toLocaleString());
    console.log('5-Year Net Benefit:', '$' + this.results.summary.total_5yr_net_benefit.toLocaleString());
    console.log('Break-Even:', this.results.summary.break_even_month + ' months (Year ' + this.results.summary.break_even_year + ')');
    console.log('ROI:', this.results.summary.roi_percentage.toFixed(1) + '%');
    console.log('FTE Freed (Year 3):', this.results.summary.fte_freed_year3.toFixed(2));
    console.groupEnd();

    console.groupEnd();
  }
}
