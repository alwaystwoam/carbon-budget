# Quick Start Guide 🚀

Get your Event Budget Manager running in 2 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including Next.js, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, and Recharts.

## Step 2: Run the Development Server

```bash
npm run dev
```

## Step 3: Open in Browser

Navigate to [http://localhost:3030](http://localhost:3030)

## What You'll See

### First Visit - Onboarding Flow
1. **Welcome Screen**: You'll see a beautiful gradient interface
2. **Budget Total**: See the total event budget displayed prominently at the top
3. **Budget Review**: Swipe through 24 pre-loaded budget categories
4. **Make Choices**: For each item, choose:
   - 🗑️ **Remove** - Don't need this for your event
   - ❓ **Maybe** - Undecided, keep for review
   - ✅ **Keep** - Include in your budget
5. **Real-Time Updates**: Watch the total budget decrease as you remove items
6. **Savings Tracker**: See how much money you're saving with each decision
7. **Progress**: Track your progress through all items
8. **Done!** - Your customized budget is ready

### Main Dashboard
After onboarding, you'll see:

- **Budget Health Card**: Overall status and spending progress
- **4 Metric Cards**: Budget, Actual, Variance, Remaining
- **3 Tabs**:
  - **Overview**: Pie chart + Bar chart visualizations
  - **Budget Items**: Full list with edit capabilities
  - **Analytics**: Detailed spending analysis

## Key Features to Try

### 1. Change Currency
Click the currency dropdown in the header (top right) and select from:
- USD (US Dollar)
- SAR (Saudi Riyal)
- EUR (Euro)
- GBP (British Pound)
- JPY (Japanese Yen)
- CNY (Chinese Yuan)

All amounts automatically convert!

### 2. Edit a Budget Item
1. Go to "Budget Items" tab
2. Click the ✏️ pencil icon on any item
3. Modify any field (amounts, priority, notes)
4. Click "Save"

### 3. Add New Budget Item
1. Click "Add Item" button
2. Fill in the form
3. Click "Add Item"

### 4. View Summary Report
1. Click "View Summary Report" button
2. See a professional breakdown
3. Click "Print / Save as PDF" to export

### 5. Re-customize Budget Items (Go Back to Onboarding)
1. Click the menu icon (⋮) in the header
2. Select "Customize Budget Items"
3. Go through the onboarding flow again
4. Your current selections are shown (highlighted)
5. Update any Keep/Maybe/Remove choices

### 6. Export Your Budget
1. Click the menu icon (⋮) in the header
2. Select "Export Budget"
3. JSON file downloads automatically

## Pre-loaded Example

The app includes a complete example budget:

**Event**: Future of AGI 2026 Conference
- 🏢 Location: Riyadh, Saudi Arabia
- 📅 Dates: January 15-17, 2026
- 👥 Attendance: 4,000 guests
- 💰 Budget: $6.9M - $12.5M USD
- 📊 Categories: 24 items

This gives you a realistic starting point for your own event!

## Tips for Success

1. **Start by customizing the sample**: Use onboarding to remove what you don't need
2. **Update actual costs regularly**: As you spend, update the "Actual" fields
3. **Use priorities**: Mark Essential vs Important vs Optional
4. **Export backups**: Regularly save your budget as JSON
5. **Share with stakeholders**: Use the summary page for presentations

## Need Help?

- **Reset Everything**: Menu (⋮) → Reset to Default
- **Import Backup**: Menu (⋮) → Import Budget → Select JSON file
- **Restart Onboarding**: Clear browser localStorage and refresh

## Development Commands

```bash
npm run dev      # Start development (what you're running now)
npm run build    # Build for production
npm run start    # Run production build
npm run lint     # Check for code issues
```

## What's Next?

1. ✅ Complete the onboarding with your event in mind
2. ✅ Add your actual event details by editing items
3. ✅ Update the event name in the header (edit metadata)
4. ✅ Start tracking actual spending
5. ✅ Share the summary with your team

---

**Enjoy managing your event budget! 🎉**

For detailed documentation, see [README.md](./README.md)

