# 🏟️ Sports Facility Booking System

A clean, mobile-friendly static website for The XD School's sports facility booking system. This project includes a functional booking form, promotional poster section, social media plan, and pricing strategy.

## 📋 Features

### 🎯 Booking System
- **Facility Selection**: Swimming Pool, Football Fields, Tennis Courts, Volleyball Courts
- **Date Restrictions**: Weekend-only bookings (Saturday/Sunday)
- **Time Slots**: 8:00 AM to 12:00 PM
- **User Inputs**: Name, Email, Phone number
- **Cost Calculation**: Real-time pricing with competitive discounts
- **Form Validation**: Front-end validation for all fields

### 🎨 Promotional Poster
- Social media optimized poster design
- Share buttons for Facebook, WhatsApp, and Instagram
- Responsive design for mobile sharing

### 📱 Social Media Plan
- 3 promotional strategies with sample captions
- Optimal posting schedule recommendations
- Hashtag suggestions for maximum reach

### 💰 Pricing Strategy
- Competitive pricing table
- Financial projections and break-even analysis
- Maintenance cost considerations

## 🛠️ Technical Features

- **Responsive Design**: Mobile-first approach with Flexbox and CSS Grid
- **Modern UI**: Clean, professional design with smooth animations
- **Form Validation**: Real-time validation with visual feedback
- **Cost Calculator**: JavaScript-powered dynamic pricing
- **Date Restrictions**: Weekend-only booking enforcement
- **Social Sharing**: Integrated share buttons for social media

## 📁 Project Structure

```
caseStudy/
├── index.html          # Main HTML file
├── style.css           # Responsive CSS styles
├── script.js           # JavaScript functionality
├── assets/             # Assets folder (empty - poster is built-in)
└── README.md           # Project documentation
```

## 🚀 Deployment

### Option 1: GitHub Pages
1. Create a new GitHub repository
2. Upload all files to the repository
3. Go to Settings > Pages
4. Select source branch (usually `main`)
5. Your site will be available at `https://username.github.io/repository-name`

### Option 2: Netlify
1. Create a Netlify account
2. Drag and drop the project folder to Netlify
3. Your site will be deployed automatically
4. Custom domain can be added in settings

### Option 3: Local Development
1. Clone or download the project
2. Open `index.html` in a web browser
3. For live server: Use VS Code Live Server extension or Python's `http.server`

## 🎨 Customization

### Colors
The color scheme can be modified in `style.css`:
- Primary gradient: `#667eea` to `#764ba2`
- Success color: `#28a745`
- Error color: `#dc3545`

### Pricing
Update facility pricing in `script.js`:
```javascript
const facilityPricing = {
    swimming: { name: 'Swimming Pool x1', price: 80, marketPrice: 100 },
    // ... other facilities
};
```

### Contact Information
Update contact details in `index.html` footer:
```html
<p>&copy; 2024 The XD School Sports Facilities. Contact: helpinghands@thexdschool.com</p>
```

## 📱 Mobile Optimization

The website is fully responsive and optimized for:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktop (1200px+)

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📊 Performance

- Lightweight (under 100KB total)
- Fast loading times
- Optimized images and assets
- Minimal JavaScript footprint

## 🎯 Business Goals

This booking system is designed to help The XD School:
- Generate $1,000/month in facility rentals
- Provide competitive pricing (20-30% discounts)
- Maintain facilities with $100/day maintenance cost
- Reach target audience through social media marketing

## 📞 Contact

For questions or support, contact: **helpinghands@thexdschool.com**

---

**Built with ❤️ for The XD School Sports Facilities** 