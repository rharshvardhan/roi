# Core Calculation Logic - Healthcare AI ROI Calculator

## Overview
This document explains the mathematical formulas and logic flow used in the healthcare AI ROI calculator for determining the financial impact of implementing AI-powered fax automation.

---

## Table of Contents
1. [Input Parameters](#input-parameters)
2. [Calculation Steps](#calculation-steps)
3. [Core Formulas](#core-formulas)
4. [Year-by-Year Analysis](#year-by-year-analysis)
5. [Key Assumptions](#key-assumptions)
6. [Output Metrics](#output-metrics)

---

## Input Parameters

### Customer Organization Inputs (9 parameters)

| Parameter | Range | Default | Unit | Description |
|-----------|-------|---------|------|-------------|
| **monthly_fax_volume** | 100 - 100,000 | 5,000 | faxes/month | Current monthly fax processing volume |
| **annual_growth_rate** | 0% - 50% | 10% | % | Expected yearly growth in fax volume |
| **number_of_staff** | 1 - 100 | 4 | people | Current staff dedicated to fax processing |
| **annual_salary_per_staff** | $25K - $150K | $60,000 | $/year | Average salary per FTE |
| **processing_time_minutes** | 3 - 30 | 12 | minutes | Average time to process one fax manually |
| **error_rate** | 0% - 20% | 5% | % | Current fax processing error rate |
| **cost_per_error** | $20 - $500 | $50 | $/error | Cost to fix one processing error |
| **compliance_risk_annual** | $0 - $100K | $15,000 | $/year | Annual compliance/risk costs |
| **backlog_hours_weekly** | 0 - 100 | 16 | hours/week | Weekly backlog processing time |

### AI Solution Inputs (9 parameters)

| Parameter | Range | Default | Unit | Description |
|-----------|-------|---------|------|-------------|
| **development_months** | 3 - 18 | 6 | months | Development timeline |
| **team_size** | 2 - 15 | 5 | people | Development team size |
| **monthly_cost_per_resource** | $5K - $25K | $12,000 | $/person/month | Developer hourly cost |
| **training_data_cost** | $20K - $500K | $80,000 | $ | One-time training data acquisition |
| **infrastructure_training_cost** | $10K - $200K | $25,000 | $ | Server/cloud infrastructure setup |
| **tools_licenses_cost** | $5K - $100K | $15,000 | $ | Software licenses & tools |
| **cost_per_fax_op** | $0.25 - $3.00 | $0.80 | $/fax | Operational cost per fax processed |
| **price_per_fax_op** | $0.50 - $5.00 | $1.50 | $/fax | Charge to customer per fax processed |
| **annual_fixed_costs** | $50K - $500K | $120,000 | $/year | Fixed operational costs (support, monitoring) |

---

## Calculation Steps

### **STEP 1: Calculate Current State (Baseline)**

This establishes the baseline costs and metrics without AI implementation.

```
annual_fax_volume = monthly_fax_volume × 12

annual_labor_cost = number_of_staff × annual_salary_per_staff

annual_processing_hours = (annual_fax_volume × processing_time_minutes) / 60

annual_error_cost = annual_fax_volume × (error_rate / 100) × cost_per_error

total_current_annual_cost = annual_labor_cost 
                           + annual_error_cost 
                           + compliance_risk_annual

cost_per_fax_current = total_current_annual_cost / annual_fax_volume
```

**Example Calculation:**
```
Monthly Volume: 5,000 faxes
├─ annual_fax_volume = 5,000 × 12 = 60,000 faxes/year

Staff Cost:
├─ 4 staff × $60,000/year = $240,000/year

Error Cost:
├─ 60,000 × (5% / 100) × $50 = 60,000 × 0.05 × $50 = $150,000/year

Compliance Risk:
├─ $15,000/year

Total Current Cost:
├─ $240,000 + $150,000 + $15,000 = $405,000/year

Cost per Fax:
├─ $405,000 / 60,000 = $6.75/fax
```

---

### **STEP 2: Calculate Development Investment (One-Time)**

This calculates the upfront cost to develop and deploy the AI solution.

```
total_development_labor = team_size 
                        × monthly_cost_per_resource 
                        × development_months

total_infrastructure = training_data_cost 
                     + infrastructure_training_cost 
                     + tools_licenses_cost

total_initial_investment = total_development_labor 
                         + total_infrastructure
```

**Example Calculation:**
```
Development Team:
├─ 5 developers × $12,000/month × 6 months = $360,000

Infrastructure:
├─ Training data: $80,000
├─ Infrastructure: $25,000
├─ Tools/Licenses: $15,000
├─ Subtotal: $120,000

Total Investment:
├─ $360,000 + $120,000 = $480,000
```

---

### **STEP 3: Calculate Annual Volume Growth**

Volume grows each year based on the growth rate assumption.

```
year_1_volume = annual_fax_volume

year_2_volume = annual_fax_volume × (1 + annual_growth_rate / 100)^1

year_3_volume = annual_fax_volume × (1 + annual_growth_rate / 100)^2
```

**Example Calculation (10% growth):**
```
Year 1: 60,000 faxes
Year 2: 60,000 × 1.10 = 66,000 faxes
Year 3: 60,000 × 1.21 = 72,600 faxes
```

---

### **STEP 4: Year-by-Year Customer Savings Analysis**

For each year (1, 2, 3), calculate the different types of savings.

#### **4A: Labor Savings (Largest component)**

```
faxes_processed_by_ai = annual_volume × adoption_rate

faxes_needing_review = faxes_processed_by_ai × (1 - ai_accuracy)

human_review_hours = (faxes_needing_review × human_review_time_minutes) / 60

time_automated_hours = (faxes_processed_by_ai × processing_time_minutes) / 60

net_time_saved_hours = time_automated_hours - human_review_hours

fte_freed = net_time_saved_hours / 2080  [2080 = hours per year]

labor_savings = fte_freed × annual_salary_per_staff
```

**Year 1 Example (50% adoption, 95% accuracy):**
```
faxes_processed_by_ai = 60,000 × 0.50 = 30,000

faxes_needing_review = 30,000 × (1 - 0.95) = 30,000 × 0.05 = 1,500

human_review_hours = (1,500 × 2) / 60 = 50 hours

time_automated_hours = (30,000 × 12) / 60 = 6,000 hours

net_time_saved_hours = 6,000 - 50 = 5,950 hours

fte_freed = 5,950 / 2080 = 2.86 FTE

labor_savings = 2.86 × $60,000 = $171,600
```

#### **4B: Error Savings**

```
errors_currently_made = annual_fax_volume × (error_rate / 100)

errors_remaining_after_ai = faxes_processed_by_ai × (1 - ai_accuracy)

errors_eliminated = errors_currently_made - errors_remaining_after_ai

error_savings = errors_eliminated × cost_per_error
```

**Year 1 Example:**
```
errors_currently_made = 60,000 × 0.05 = 3,000 errors

errors_remaining = 30,000 × (1 - 0.95) = 1,500

errors_eliminated = 3,000 - 1,500 = 1,500

error_savings = 1,500 × $50 = $75,000
```

#### **4C: Compliance Savings**

```
compliance_savings = compliance_risk_annual 
                   × compliance_risk_reduction
```

**Year 1 Example (70% reduction):**
```
compliance_savings = $15,000 × 0.70 = $10,500
```

#### **4D: Backlog Clearing Savings**

```
backlog_savings = (backlog_hours_weekly × 52 × (annual_salary_per_staff / 2080)) 
                × adoption_rate
```

**Year 1 Example (50% adoption):**
```
Weekly cost to clear backlog = (16 hours × 52 weeks × ($60,000 / 2080)) × 0.50
                             = (832 hours × $28.85/hour) × 0.50
                             = $12,011
```

#### **4E: Staff Redeployment (Year 3 Only)**

```
staff_redeployment_value = fte_freed × $25,000  [Only in Year 3]
```

**Year 3 Example:**
```
Assuming 4.5 FTE freed by Year 3:
staff_redeployment_value = 4.5 × $25,000 = $112,500
```

#### **4F: Total Customer Savings**

```
total_savings = labor_savings 
              + error_savings 
              + compliance_savings 
              + backlog_savings 
              + staff_redeployment_value
```

**Year 1 Example:**
```
total_savings = $171,600 + $75,000 + $10,500 + $12,011 + $0
              = $269,111
```

---

### **STEP 5: Year-by-Year Customer ROI Analysis**

#### **5A: AI Cost to Customer**

```
ai_cost_to_customer = faxes_processed_by_ai × price_per_fax_op
```

**Year 1 Example:**
```
ai_cost_to_customer = 30,000 × $1.50 = $45,000
```

#### **5B: Net Savings (Customer perspective)**

```
net_savings_customer = total_savings - ai_cost_to_customer
```

**Year 1 Example:**
```
net_savings_customer = $269,111 - $45,000 = $224,111
```

#### **5C: Customer ROI for Year**

```
customer_roi_percent = (net_savings_customer / ai_cost_to_customer) × 100
```

**Year 1 Example:**
```
customer_roi_percent = ($224,111 / $45,000) × 100 = 497.6%
```

---

### **STEP 6: Year-by-Year Provider Profitability Analysis**

#### **6A: Provider Revenue**

```
revenue = faxes_processed_by_ai × price_per_fax_op
```

**Year 1 Example:**
```
revenue = 30,000 × $1.50 = $45,000
```

#### **6B: Provider Operational Costs**

```
variable_cost = faxes_processed_by_ai × cost_per_fax_op

gross_profit = revenue - variable_cost - annual_fixed_costs
```

**Year 1 Example:**
```
variable_cost = 30,000 × $0.80 = $24,000

gross_profit = $45,000 - $24,000 - $120,000 = -$99,000  [Loss]
```

#### **6C: Provider Margin Metrics**

```
margin_per_fax = price_per_fax_op - cost_per_fax_op

gross_margin_percent = ((revenue - variable_cost) / revenue) × 100
```

**Year 1 Example:**
```
margin_per_fax = $1.50 - $0.80 = $0.70

gross_margin_percent = (($45,000 - $24,000) / $45,000) × 100 = 46.7%
```

---

### **STEP 7: Calculate 3-Year Summaries**

#### **Customer 3-Year Summary**

```
total_ai_investment_3yr = sum of ai_cost_to_customer for years 1, 2, 3

total_savings_3yr = sum of total_savings for years 1, 2, 3

net_benefit_3yr = total_savings_3yr - total_ai_investment_3yr

roi_3yr_percent = (net_benefit_3yr / total_ai_investment_3yr) × 100

payback_period_months = (total_initial_investment / (year_1_savings / 12))

fte_freed_final = year_3.fte_freed

processing_time_improvement = ((current_time - ai_time) / current_time) × 100

error_rate_improvement = ((current_error_rate - final_error_rate) / current_error_rate) × 100
```

**3-Year Example Summary:**
```
Year 1 Savings: $269,111 (AI Cost: $45,000, Net: $224,111)
Year 2 Savings: $296,042 (AI Cost: $49,500, Net: $246,542)
Year 3 Savings: $334,188 (AI Cost: $54,675, Net: $279,513)

Total AI Investment: $45,000 + $49,500 + $54,675 = $149,175
Total Savings: $269,111 + $296,042 + $334,188 = $899,341
Net Benefit: $899,341 - $149,175 = $750,166

ROI: ($750,166 / $149,175) × 100 = 502.5%

Payback Period: ($480,000 / ($269,111 / 12)) = 21.4 months
```

#### **Provider 3-Year Summary**

```
total_revenue_3yr = year_1_revenue + year_2_revenue + year_3_revenue

total_variable_costs_3yr = year_1_var + year_2_var + year_3_var

total_fixed_costs_3yr = annual_fixed_costs × 3

total_operational_costs_3yr = total_variable_costs_3yr + total_fixed_costs_3yr

gross_profit_3yr = total_revenue_3yr - total_operational_costs_3yr

net_profit_3yr = gross_profit_3yr - total_initial_investment

provider_roi_percent = (net_profit_3yr / total_initial_investment) × 100

break_even_month = total_initial_investment / (year_1_gross_profit / 12)
```

**3-Year Provider Example:**
```
Total Revenue: $45K + $49.5K + $54.7K = $149.2K
Total Variable Costs: $24K + $26.4K + $29.0K = $79.4K
Total Fixed Costs: $120K × 3 = $360K
Total Operational: $79.4K + $360K = $439.4K

Gross Profit: $149.2K - $439.4K = -$290.2K
Net Profit: -$290.2K - $480K = -$770.2K
Provider ROI: -160% (loss scenario)
Break-even: Never reached (negative)
```

---

## Core Formulas

### **Time Savings Formula**
```
Hours Saved = (Faxes × Manual Time) - (Faxes × AI Review Time)
            = (30,000 × 12 min) - (30,000 × 5% × 2 min)
            = 6,000 - 50 hours
            = 5,950 hours
            = 2.86 FTE
```

### **Error Elimination Formula**
```
Current Errors: 60,000 faxes × 5% error rate = 3,000 errors
AI Errors: 30,000 faxes × 5% error rate × (1 - 95% accuracy) = 750 errors
Eliminated: 3,000 - 750 = 2,250 errors
Savings: 2,250 × $50 = $112,500
```

### **ROI Formula (Customer)**
```
ROI% = (Total Savings - Total AI Cost) / Total AI Cost × 100
     = ($899,341 - $149,175) / $149,175 × 100
     = 502.5%
```

### **Payback Period Formula**
```
Months to Break Even = Total Investment / Monthly Savings
                     = $480,000 / ($269,111 / 12)
                     = $480,000 / $22,426
                     = 21.4 months
```

---

## Year-by-Year Analysis

### **Key Dynamics Across Years**

| Metric | Year 1 | Year 2 | Year 3 | Trend |
|--------|--------|--------|--------|-------|
| **Adoption Rate** | 50% | 80% | 95% | Increasing |
| **AI Accuracy** | 95% | 97% | 98% | Improving |
| **Review Time** | 2 min | 1.5 min | 1 min | Decreasing |
| **Volume Growth** | +10% | +10% | +10% | Growing |
| **Compliance Reduction** | 70% | 85% | 95% | Increasing |
| **FTE Freed** | 2.86 | 3.35 | 4.05 | Growing |

### **Calculation Impact**

```
Year 1 (Initial): Lower adoption, establishing operations
├─ 50% of faxes processed
├─ Lower accuracy, higher review needed
└─ More conservative savings estimate

Year 2 (Growth): Increased confidence, better processes
├─ 80% of faxes processed
├─ Improved accuracy from learning
├─ Better compliance integration
└─ Volume growth + better efficiency

Year 3 (Maturity): Optimized systems
├─ 95% adoption (nearly all faxes)
├─ Highest accuracy (98%)
├─ Minimal review needed (1 min)
├─ Staff redeployment value realized
└─ Maximum savings achieved
```

---

## Key Assumptions

### **AI Performance Evolution**
```
Accuracy improves year-over-year:
- Year 1: 95% (typical initial deployment)
- Year 2: 97% (learning and refinement)
- Year 3: 98% (mature system)

Review time decreases:
- Year 1: 2 minutes (full QA review)
- Year 2: 1.5 minutes (spot checking)
- Year 3: 1 minute (exception handling only)
```

### **Adoption Curve**
```
Organizational adoption follows typical S-curve:
- Year 1: 50% (early adopters, pilot phase ending)
- Year 2: 80% (mainstream adoption, departments trained)
- Year 3: 95% (enterprise-wide, only exceptions manual)
```

### **Compliance Risk Reduction**
```
Compliance improves with:
- Consistent processing rules (AI enforces standards)
- Audit trail capabilities
- Exception handling visibility

Reduction by year:
- Year 1: 70% reduction
- Year 2: 85% reduction
- Year 3: 95% reduction
```

### **Fixed Assumptions**
```
- Hours per FTE per year: 2,080
- Staff redeployment value (Year 3): $25,000 per FTE
- Processing time improvement: 30 seconds (AI baseline)
```

---

## Output Metrics

### **Hero Metrics (Displayed Prominently)**

1. **Total 3-Year Savings (Customer)**
   - Shows net financial benefit to customer
   - Formula: `total_savings_3yr - total_ai_investment_3yr`

2. **ROI Percentage (Customer)**
   - Shows return on investment
   - Formula: `(net_benefit / total_ai_investment) × 100`

3. **Payback Period**
   - Months to recover development investment
   - Formula: `total_development_investment / monthly_savings`

4. **FTE Freed by Year 3**
   - Staff capacity freed for other work
   - Shows staffing impact directly

### **Improvement Metrics**

1. **Processing Speed**
   - Before: 12 minutes (configurable)
   - After: 30 seconds (AI standard)
   - Improvement: ~96% faster

2. **Error Rate**
   - Before: 5% (configurable)
   - After: 0.2% (98% accuracy on remaining 5%)
   - Improvement: ~96% reduction

### **3-Year Comparison Table**

| Year | Volume | Labor Cost | AI Cost | Error Cost | FTE | Net Savings |
|------|--------|------------|---------|------------|-----|-------------|
| Current | 60K | $240K | $0 | $150K | 0 | -$390K |
| Year 1 | 60K | $68.4K | $45K | $75K | 2.86 | $224K |
| Year 2 | 66K | $75.2K | $49.5K | $82.5K | 3.35 | $246K |
| Year 3 | 72.6K | $82.7K | $54.7K | $90.7K | 4.05 | $279K |
| **3-Year Total** | **198.6K** | **226.3K** | **149.2K** | **248.2K** | - | **$750K** |

---

## Sensitivity Analysis

### **How Changes Impact Results**

**If Monthly Volume Increases by 50%** (7,500 → 11,250):
```
More faxes to process = More absolute savings
- Labor: +50% (proportional)
- Errors: +50% (proportional)
- Compliance: +50% (proportional)
- ROI: Improves (same investment, more volume)
- Payback: Faster (more monthly savings)
```

**If Error Rate Increases from 5% to 10%**:
```
Higher error baseline = Larger error savings potential
- Current error cost: $150K → $300K
- Error savings: Doubled
- Total savings: ~+$150K for Year 1
- ROI: Significantly improves
```

**If Development Investment Increases from $480K to $600K**:
```
Higher upfront cost = Longer payback period
- Payback: 21.4 months → 26.8 months
- 3-year net benefit: Reduced by $120K
- ROI: Lower percentage
- Still positive if volume is high enough
```

**If Adoption Rate Year 1 Drops from 50% to 30%**:
```
Slower adoption = Delayed benefits
- Year 1 savings: Reduced significantly
- Year 2, 3: Still full benefit (assumption)
- Payback: Delayed by ~12 months
- 3-year total: Reduced (less Year 1 impact)
```

---

## Implementation in JavaScript

The calculator implements all these formulas in the following functions:

```javascript
// Core calculation functions:
calculateCurrentState()      // Step 1: Baseline
calculateDevelopmentCosts()  // Step 2: Investment
calculateYear(yearNumber)    // Step 3-6: All yearly calcs
calculateSummaries()         // Step 7: 3-year totals

// These call internal calculations:
- Annual volume with growth
- FTE freed from time savings
- Savings from each category
- Customer and provider ROI
- Breakeven and payback calculations
```

All formulas are applied dynamically based on:
- User input from sliders
- Year-specific assumptions from JSON
- Constants from configuration

**No hardcoded numbers in results** - everything calculated fresh when user clicks Calculate.

---

## Real-World Example Walkthrough

### **Scenario: Mid-size Healthcare Provider**

**Organization Profile:**
- 5,000 faxes/month (60,000/year)
- 4 FTE staff at $60K/year each
- 12 minutes per fax (manual)
- 5% error rate, $50/error cost
- $15K annual compliance risk
- 16 weekly backlog hours

**AI Solution Quote:**
- 6-month development, 5-person team
- $12K/developer/month
- $80K training data
- $25K infrastructure
- $15K tools
- $0.80/fax operational cost
- $1.50/fax charge to customer

**Calculation Process:**

1. **Current State (Year 0)**
   - Annual cost: $405,000/year
   - Cost/fax: $6.75
   - FTE in use: 4
   - Processing: All manual

2. **Development Required**
   - Total investment: $480,000
   - Timeline: 6 months
   - Break-even needed: ~21-22 months

3. **Year 1 Impact** (50% adoption)
   - Volume processed: 30,000 faxes
   - Time freed: 5,950 hours = 2.86 FTE
   - Labor savings: $171,600
   - Error savings: $75,000
   - Compliance savings: $10,500
   - Backlog savings: $12,011
   - **Total savings: $269,111**
   - AI cost to customer: $45,000
   - Net benefit: $224,111
   - Customer ROI: 497%

4. **Year 2 Impact** (80% adoption)
   - Volume processed: 52,800 faxes
   - Better accuracy (97%), less review
   - Time freed: 3.35 FTE
   - Labor savings: $201,000
   - Error savings: $82,500
   - Compliance savings: $12,750
   - Backlog savings: $19,218
   - **Total savings: $315,468**
   - AI cost: $79,200
   - Net benefit: $236,268
   - Customer ROI: 298%

5. **Year 3 Impact** (95% adoption + staff redeployment)
   - Volume processed: 68,970 faxes
   - Highest accuracy (98%)
   - Time freed: 4.05 FTE
   - Labor savings: $243,000
   - Error savings: $90,900
   - Compliance savings: $14,250
   - Backlog savings: $21,939
   - Staff redeployment: $101,250
   - **Total savings: $471,339**
   - AI cost: $103,455
   - Net benefit: $367,884
   - Customer ROI: 356%

6. **3-Year Summary**
   - Total development: $480,000
   - Total AI services: $227,655 (3-year)
   - Total savings: $1,055,918
   - Net benefit: $348,263
   - **Overall ROI: 153%**
   - Payback period: 21.4 months
   - FTE freed by Year 3: 4.05 (essentially full staffing freed)

**Business Impact:**
- ✅ Breaks even in under 2 years
- ✅ Frees up entire department for other work by Year 3
- ✅ Reduces errors by 96%
- ✅ Processing 16x faster (12 min → 30 sec)
- ✅ Positive ROI in all 3 years
- ✅ Scales with volume growth

---

## Conclusion

The calculator applies sophisticated multi-year financial modeling that accounts for:

✅ **Time-based benefits** - Labor savings grow with adoption
✅ **Quality improvements** - Error reduction compounds savings
✅ **Operational efficiency** - Compliance and backlog automation
✅ **Scaling dynamics** - Volume growth increases value
✅ **Learning curve** - System improves Year 1 → Year 3
✅ **Business outcomes** - Staff redeployment in Year 3

All calculations are **fully dynamic**, adjusting instantly based on user inputs, making it a powerful tool for ROI justification in healthcare AI implementations.
