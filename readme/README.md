# Healthcare AI ROI Calculator

## Overview
A modern, interactive single-page application for calculating return on investment (ROI) for AI-powered fax automation solutions in healthcare environments.

## Features Implemented

### 1. **Global State Management** (`appState`)
- Centralized application state object
- Separated into: `inputs`, `constants`, `assumptions`, `calculated`, and `ui`
- Real-time synchronization with DOM
- Console logging for debugging

### 2. **Calculation Engine**
Comprehensive calculation system following the calc_logic.json specification:

#### Current State Calculation
- Annual fax volume (monthly × 12)
- Annual labor costs
- Annual processing hours
- Annual error costs
- Total current annual costs
- Cost per fax (baseline)

#### Development Investment
- Total development labor costs (team × months × rate)
- Infrastructure costs (training data, servers, tools)
- Total initial investment

#### Year-by-Year Analysis (Years 1, 2, 3)
- Volume growth calculations
- AI adoption rates by year
- FTE freed up calculations
- Labor savings
- Error reduction savings
- Compliance savings
- Backlog hour savings
- Staff redeployment value (Year 3 only)
- Total savings per year
- Customer ROI calculations
- Provider revenue & profit calculations
- Gross margin calculations

#### 3-Year Summaries
- **Customer Summary**
  - Total 3-year AI investment
  - Total 3-year savings
  - Net benefit (3-year)
  - ROI percentage
  - Payback period (months)
  - FTE freed (Year 3)
  - Processing time improvement %
  - Error rate improvement %

- **Provider Summary**
  - Total 3-year revenue
  - Total operational costs
  - Gross profit
  - Net profit (after development)
  - Provider ROI %
  - Break-even period (months)
  - Year 3 gross margin

### 3. **Real-Time Input Handling**
- 18 interactive sliders (9 Customer Information, 9 AI Development)
- Real-time value badge updates
- Slider track fill visualization (gradient percentage)
- Format functions for different data types:
  - `formatCurrency()` - $XX,XXX format
  - `formatPercentage()` - XX% format
  - `formatNumber()` - XX,XXX format
  - `formatDecimal()` - Precise decimal display
  - `formatMonths()` - "X.X months" format
- Live summary card updates:
  - Total Development Investment
  - Time to Market
  - Margin per Fax

### 4. **Collapsible Card System**
- Customer Information card (default: expanded)
- AI Development Details card (default: collapsed)
- Provider Dashboard card (in results, default: collapsed)
- Smooth height transitions (500ms ease-in-out)
- Chevron icon rotation (180°)
- State stored in appState.ui
- Keyboard accessible (role="button", tabindex="0")

### 5. **Calculation Orchestration**
- `performCalculation()` - Main entry point
- Validation of inputs
- Loading state with visual feedback
- Sequential calculation steps
- Error handling with console logging
- Results display triggering

### 6. **Results Display & Animations**

#### Hero Metrics (Customer Dashboard)
- Total 3-Year Savings
- ROI Percentage
- Payback Period
- FTE Freed by Year 3

#### Improvement Metrics
- Processing Speed improvement (with before/after)
- Error Rate reduction (with before/after)
- Animated progress bars (1200ms, 200-300ms delay)

#### 3-Year Comparison Table
- 6 rows: Volume, Labor Cost, AI Cost, Error Cost, FTE Freed, Net Savings
- 5 columns: Current, Year 1, Year 2, Year 3, Total
- Dynamic cell population based on calculations
- Formatted currency and numeric values

#### Animations
- **Count-up Animation**: Numbers animate from 0 to target value
  - Duration: 1000ms
  - Easing: ease-out (cubic)
  - Format applied during animation
  - Smooth 60fps using requestAnimationFrame

- **Progress Bar Animation**: Bars grow from 0% to target width
  - Duration: 1200ms
  - Easing: ease-out
  - Staggered timing (100-300ms delays)

### 7. **Event System**
- Calculate button with loading state
- Back to Inputs button with scroll
- Card toggle handlers
- Keyboard accessibility for sliders (arrow keys)
- Input validation before calculation
- Debounced slider updates

### 8. **Data Flow**

```
User Input (Slider) 
  ↓
[input event listener]
  ↓
updateSlider() → Update badge, fill, state
  ↓
updateAIDevSummary() → Live summary cards
  ↓
updateMarginCalculation() → Margin color-coding
  ↓
[User clicks Calculate]
  ↓
performCalculation()
  ↓
runAllCalculations():
  - calculateCurrentState()
  - calculateDevelopmentCosts()
  - calculateYear(1), calculateYear(2), calculateYear(3)
  - calculateSummaries()
  ↓
updateResultsDisplay()
  ↓
showResultsSection()
  ↓
[Smooth scroll to results]
  ↓
[Animations trigger]
  ↓
[User sees results]
```

## Input Fields (18 Total)

### Customer Information (9 fields)
1. **Monthly Fax Volume** - 100 to 100,000 (default: 5,000)
2. **Annual Growth Rate** - 0% to 50% (default: 10%)
3. **Number of Staff** - 1 to 100 (default: 4)
4. **Annual Salary per Staff** - $25,000 to $150,000 (default: $60,000)
5. **Processing Time per Fax** - 3 to 30 minutes (default: 12)
6. **Error Rate** - 0% to 20% (default: 5%)
7. **Cost per Error** - $20 to $500 (default: $50)
8. **Annual Compliance Risk** - $0 to $100,000 (default: $15,000)
9. **Weekly Backlog Hours** - 0 to 100 hours (default: 16)

### AI Development (9 fields)
1. **Development Timeline** - 3 to 18 months (default: 6)
2. **Team Size** - 2 to 15 people (default: 5)
3. **Monthly Cost per Resource** - $5,000 to $25,000 (default: $12,000)
4. **Training Data Cost** - $20,000 to $500,000 (default: $80,000)
5. **Infrastructure Training Cost** - $10,000 to $200,000 (default: $25,000)
6. **Tools & Licenses Cost** - $5,000 to $100,000 (default: $15,000)
7. **Cost per Fax Operation** - $0.25 to $3.00 (default: $0.80)
8. **Price per Fax (to Customer)** - $0.50 to $5.00 (default: $1.50)
9. **Annual Fixed Costs** - Variable (default: $120,000)

## Assumptions (Dynamic by Year)

| Metric | Year 1 | Year 2 | Year 3 |
|--------|--------|--------|--------|
| Adoption Rate | 50% | 80% | 95% |
| AI Accuracy | 95% | 97% | 98% |
| Human Review Time | 2 min | 1.5 min | 1 min |
| Compliance Reduction | 70% | 85% | 95% |
| Staff Redeployment Value | - | - | $25K/FTE |

## Constants
- Hours per year: 2,080
- Months per year: 12
- AI processing speed: 30 seconds per fax
- Baseline error reduction: 96%
- Time reduction: 75%

## Technology Stack
- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: Tailwind CSS 3+ (CDN)
- **Data**: JSON configuration file (calc_logic.json)
- **Architecture**: Single-page application
- **State Management**: In-memory object (appState)
- **Performance**: RequestAnimationFrame for smooth animations

## Browser Compatibility
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Structure
```
ai-roi/
├── index.html          # Complete application (HTML + CSS + JS)
├── calc_logic.json     # Calculation configuration & assumptions
└── README.md           # This file
```

## Usage

1. Open `index.html` in a web browser
2. Adjust input sliders to match your organization's parameters
3. Live summary cards update in real-time
4. Click "Calculate ROI" button
5. Review detailed results with animations
6. Adjust inputs and "Recalculate" as needed
7. Click "Back to Inputs" to hide results

## Key Features

### Smart Formatting
- Currency with thousand separators
- Percentages with 1 decimal
- Numbers with thousand separators
- Time values (minutes or seconds)

### Accessibility
- ARIA labels and roles
- Keyboard navigation (arrow keys for sliders)
- Focus states on all interactive elements
- Color + text labels (not color-only)
- Semantic HTML structure

### Performance
- No external dependencies (except Tailwind CDN)
- Efficient DOM queries (cached references)
- RequestAnimationFrame for 60fps animations
- Minimal reflows/repaints
- Debounced slider events

### User Experience
- Smooth animations throughout
- Loading states with visual feedback
- Helpful tooltips on inputs
- Responsive design (mobile, tablet, desktop)
- Logical sequential flow
- Clear visual hierarchy

## Calculation Formulas

### Labor Savings
```
faxes_processed = annual_volume × adoption_rate
time_automated = (faxes_processed × processing_time) / 60
human_review = (faxes_processed × (1 - ai_accuracy) × review_time) / 60
time_saved = time_automated - human_review
fte_freed = time_saved / 2080
labor_savings = fte_freed × annual_salary
```

### Error Savings
```
errors_before = annual_volume × (error_rate / 100)
errors_after = errors_before × (1 - ai_accuracy)
errors_eliminated = errors_before - errors_after
error_savings = errors_eliminated × cost_per_error
```

### ROI Calculation
```
total_savings_3yr = year1_savings + year2_savings + year3_savings
total_investment_3yr = dev_costs + (sum of 3-year ai_costs_to_customer)
net_benefit = total_savings_3yr - total_investment_3yr
roi_percent = (net_benefit / total_investment_3yr) × 100
```

## Console Logging
Development mode includes helpful console logs:
- `✓` symbols indicate successful operations
- `❌` symbols indicate errors
- Detailed calculation results
- Input value changes
- Animation triggers
- State updates

## Future Enhancements
- Data persistence (localStorage)
- PDF export functionality
- Email report generation
- Scenario comparison
- Chart visualizations
- API integration
- Multi-language support
- Dark mode

## Support
For issues or questions about the calculator:
1. Check browser console (F12) for error messages
2. Verify calc_logic.json is in same directory
3. Ensure JavaScript is enabled
4. Test with default values first

---

**Version**: 1.0  
**Last Updated**: October 2025  
**Status**: Production Ready (MVP)
