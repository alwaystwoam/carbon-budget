# Event Budget Manager 🎯

A beautiful, modern web application for managing event budgets with real-time tracking, multi-currency support, and intuitive visualizations.

![Event Budget Manager](https://img.shields.io/badge/Built%20with-Next.js%2014-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-38bdf8)

## ✨ Features

- **Interactive Onboarding**: Fun, swipeable card interface to customize your budget on first use
- **Real-time Budget Tracking**: Track estimated vs actual spending with instant calculations
- **Multi-Currency Support**: Support for USD, SAR, EUR, GBP, JPY, and CNY with live conversion
- **Beautiful Visualizations**: Pie charts and bar charts for budget allocation and spending analysis
- **Inline Editing**: Edit any budget item directly from the dashboard
- **Budget Health Indicators**: Visual feedback on budget status and spending progress
- **Shareable Reports**: Print-friendly summary page for stakeholder presentations
- **Local Storage**: All data persists automatically in your browser
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Export/Import**: Save your budget as JSON and import it later

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm installed on your machine

### Installation

1. **Clone or navigate to the project directory**:
```bash
cd /Users/dorianbach/Vibe/carbon-budget
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run the development server**:
```bash
npm run dev
```

4. **Open your browser**:
Navigate to [http://localhost:3030](http://localhost:3030)

That's it! The app comes pre-loaded with a sample budget (Future of AGI 2026 Conference) to help you get started.

## 🎨 Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Charts**: Recharts
- **State Management**: React Hooks + Local Storage

## 📱 Usage Guide

### First Time Setup

1. **Onboarding Flow**: On your first visit, you'll see an interactive onboarding flow
2. **See Total Budget**: Watch the total budget displayed at the top update in real-time
3. **Review Items**: Swipe through each budget category
4. **Make Decisions**: Choose to Keep, Maybe, or Remove each item
5. **Track Savings**: See how much you're saving as you remove items (percentage and amount)
6. **Done**: Your customized budget is ready!

### Main Dashboard

- **Overview Tab**: View pie chart and bar chart visualizations
- **Budget Items Tab**: Edit, add, or remove budget categories
- **Analytics Tab**: Deep dive into spending patterns

### Managing Budget Items

- **Edit**: Click the pencil icon to edit any field
- **Delete**: Click the trash icon to remove an item
- **Add New**: Use the "Add Item" button to create new categories
- **Status**: Mark items as Essential, Important, or Optional

### Currency Conversion

- Use the currency dropdown in the header
- All amounts automatically convert to your selected currency
- Exchange rates are pre-configured and can be customized

### Generating Reports

1. Click "View Summary Report" from the dashboard
2. Review the comprehensive breakdown
3. Click "Print / Save as PDF" to export
4. Use your browser's print dialog to save as PDF

### Export/Import

- **Customize Budget Items**: Click the menu (⋮) → Customize Budget Items → Go through onboarding flow again to update Keep/Maybe/Remove selections
- **Export**: Click the menu (⋮) → Export Budget → Saves as JSON
- **Import**: Click the menu (⋮) → Import Budget → Select your JSON file
- **Reset**: Click the menu (⋮) → Reset to Default → Restores sample budget

## 🏗️ Project Structure

```
carbon-budget/
├── app/
│   ├── page.tsx                 # Main dashboard
│   ├── summary/page.tsx         # Print-friendly summary
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/
│   ├── dashboard/
│   │   ├── BudgetHeader.tsx    # Header with currency selector
│   │   └── BudgetMetrics.tsx   # Key metrics cards
│   ├── budget/
│   │   ├── BudgetItemList.tsx  # Budget items management
│   │   └── AddBudgetItemDialog.tsx
│   ├── charts/
│   │   ├── BudgetPieChart.tsx  # Allocation pie chart
│   │   └── BudgetBarChart.tsx  # Comparison bar chart
│   ├── onboarding/
│   │   └── OnboardingFlow.tsx  # First-time setup
│   └── ui/                      # shadcn components
├── hooks/
│   └── useBudget.ts            # Budget state management
├── lib/
│   ├── calculations.ts         # Budget calculations
│   ├── currency.ts             # Currency utilities
│   └── storage.ts              # LocalStorage helpers
├── types/
│   └── budget.ts               # TypeScript interfaces
├── data/
│   └── sample-budget.ts        # Pre-loaded sample data
└── package.json
```

## 🎯 Sample Budget

The app comes pre-loaded with a real-world example: **Future of AGI 2026 Conference**

- **Event**: 3-day flagship AGI conference
- **Location**: Riyadh, Saudi Arabia (RFECC + KAFD)
- **Attendance**: 4,000 guests
- **Budget**: $6.9M - $12.5M USD
- **Categories**: 24 budget items across all event aspects

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Customization

#### Adding New Currencies

Edit `lib/currency.ts`:
```typescript
export const DEFAULT_EXCHANGE_RATES: ExchangeRates = {
  USD: 1,
  SAR: 0.2666,
  EUR: 1.08,
  // Add your currency here
  CAD: 0.72,
};
```

#### Modifying Sample Data

Edit `data/sample-budget.ts` to change the pre-loaded budget.

#### Styling

- Global styles: `app/globals.css`
- Tailwind config: Built-in with Tailwind CSS 4.0
- Component styles: Inline with Tailwind classes

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy!

### Other Platforms

```bash
npm run build
npm run start
```

Deploy the `.next` folder to your hosting platform.

## 🐛 Troubleshooting

**Issue**: Onboarding shows every time
- **Solution**: Clear browser localStorage and refresh

**Issue**: Charts not displaying
- **Solution**: Ensure browser JavaScript is enabled

**Issue**: Currency conversion incorrect
- **Solution**: Check exchange rates in `lib/currency.ts`

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💡 Tips for Event Planners

1. **Start Early**: Import the sample budget and customize it for your event
2. **Track Regularly**: Update actual costs as you make purchases
3. **Use Priorities**: Mark items as Essential/Important/Optional for decision-making
4. **Export Often**: Save backups of your budget as you make changes
5. **Share Reports**: Use the summary page to share with stakeholders
6. **Multi-Currency**: If dealing with international vendors, use currency conversion

## 🎉 Acknowledgments

Built with love for event planners worldwide. Special thanks to the open-source community for the amazing tools that made this possible.

---

**Ready to manage your event budget like a pro? Get started now!** 🚀
