# Dexta Digital Readiness Test

A web-based psychometric assessment tool for evaluating digital marketing readiness across four key mindsets: Learning, Communication, Thinking, and Creative.

## Features

- **20 Question Assessment**: 4 sections with 5 questions each
- **Dynamic Scoring**: Intelligent scoring system (5/3/1 points)
- **Scholarship Calculator**: Automatic tier assignment based on performance
- **Personalized Insights**: Custom recommendations and growth areas
- **Mobile Responsive**: Works seamlessly on all devices
- **EMI Calculator**: Automatic installment plan calculation

## Scholarship Tiers

Based on total score (0-100):

| Tier | Score Range | Scholarship | Amount to Pay |
|------|-------------|-------------|---------------|
| Diamond 💎 | 85-100 | ₹65,000 | ₹3,000 |
| Platinum 🏆 | 70-84 | ₹50,000 | ₹18,000 |
| Gold 🥇 | 55-69 | ₹35,000 | ₹33,000 |
| Silver 🥈 | 40-54 | ₹20,000 | ₹48,000 |
| Bronze 🥉 | 0-39 | ₹10,000 | ₹58,000 |

**Total Course Fee:** ₹68,000

## Getting Started

### Prerequisites

- Node.js 14+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd dexta-test
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:3000`

## Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy the app:
```bash
vercel
```

3. Follow the prompts to complete deployment

### Alternative: Deploy to Netlify

1. Build the app:
```bash
npm run build
```

2. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

3. Deploy:
```bash
netlify deploy
```

## Usage

1. **Take the Test**:
   - Fill in your name and email
   - Answer all 20 questions across 4 sections
   - Click "Submit Test & Get Results"

2. **View Results**:
   - See your scores for each mindset category
   - Review personalized strengths and growth areas
   - Check your scholarship tier and EMI options
   - Download PDF report or reserve your seat

## Project Structure

```
dexta-test/
├── pages/
│   ├── _app.js          # App wrapper
│   ├── index.js         # Test form page
│   └── results.js       # Results page
├── styles/
│   └── globals.css      # Global styles
├── public/              # Static assets
├── package.json         # Dependencies
└── README.md           # This file
```

## Customization

### Modify Scholarship Tiers

Edit the `getScholarshipTier` function in `pages/results.js`:

```javascript
const getScholarshipTier = (totalScore) => {
  if (totalScore >= 85) {
    return {
      name: 'Diamond Tier',
      scholarship: 65000,
      // ... customize values
    }
  }
  // ... add more tiers
}
```

### Update Course Fee

Change the `courseFee` variable in `pages/results.js`:

```javascript
const courseFee = 68000 // Update this value
```

### Modify Questions

Edit the `testData` object in `pages/index.js` to add/modify questions and options.

## Technologies Used

- **Next.js 16** - React framework
- **React 19** - UI library
- **CSS3** - Styling
- **LocalStorage** - Client-side data storage

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Email integration for sending results
- [ ] Backend API for storing test results
- [ ] Admin dashboard for analytics
- [ ] WhatsApp integration for sharing results
- [ ] Multiple language support (Malayalam, Hindi, etc.)
- [ ] Real PDF generation (not just print)
- [ ] Payment gateway integration
- [ ] Calendar integration for parent calls

## License

MIT

## Support

For issues or questions, please contact the development team.

---

**Built with 🧠 for Dexta Digital**
