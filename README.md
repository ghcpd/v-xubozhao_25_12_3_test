# Million Dollar Connection - Life Coaching Website

A professional React.js website for the Million Dollar Connection Program featuring life coaching courses, purchase functionality, and feedback collection.

## 🌟 Features

### 1. **Home Page**
- Eye-catching hero section with call-to-action buttons
- Feature highlights showcasing program benefits
- Success statistics
- Mobile-responsive design

### 2. **Courses Page**
- Display of all available life coaching courses
- Course cards with:
  - Course image and title
  - Detailed description
  - Duration and level information
  - Price display
  - Learning highlights
  - "Buy Now" button (navigates to course landing page)
  - "Leave Feedback" button (navigates to feedback page)

### 3. **Course Landing Page**
- Detailed course information
- Purchase form with fields for:
  - Full name
  - Email address
  - Phone number
  - Payment method selection
- Course benefits and curriculum details
- 30-day money-back guarantee badge
- Success confirmation after purchase

### 4. **Feedback Page**
- Feedback form for each course with:
  - Name and email fields
  - Star rating system (1-5 stars)
  - Feedback category selection
  - Message text area
  - Character counter
- Success confirmation after submission

### 5. **About Page**
- Company mission and story
- Offerings and values
- Professional layout with engaging content

## 📁 Project Structure

```
million-dollar-connection/
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Navigation bar component
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.js            # Home page
│   │   ├── Home.css
│   │   ├── Courses.js         # Courses listing page
│   │   ├── Courses.css
│   │   ├── CourseLanding.js   # Individual course purchase page
│   │   ├── CourseLanding.css
│   │   ├── Feedback.js        # Feedback form page
│   │   ├── Feedback.css
│   │   ├── About.js           # About page
│   │   └── About.css
│   ├── data/
│   │   └── coursesData.js     # Course data (editable)
│   ├── App.js                 # Main app component with routing
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

---

## 🎨 Customization

### Editing Course Data

To add, remove, or modify courses, edit the file:
```
src/data/coursesData.js
```

Each course object includes:
- `id`: Unique identifier
- `title`: Course name
- `description`: Course description
- `price`: Course price (number)
- `duration`: Course duration (e.g., "8 weeks")
- `level`: Difficulty level (e.g., "Beginner", "Intermediate", "Advanced")
- `image`: Course image URL
- `highlights`: Array of learning outcomes

### Changing Colors and Styling

The main color scheme uses a purple gradient:
- Primary: `#667eea`
- Secondary: `#764ba2`

To change colors, search for these hex codes in the CSS files and replace them with your brand colors.

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🛠️ Technologies Used

- **React.js** - Frontend framework
- **React Router DOM** - Navigation and routing
- **CSS3** - Styling with flexbox and grid
- **Create React App** - Project setup and build tools

## 🌐 Deployment Options

The website can be deployed to:
- **Vercel** - `npm install -g vercel && vercel`
- **Netlify** - Drag and drop the `build` folder
- **GitHub Pages** - Use `gh-pages` package
- **AWS S3** - Upload the `build` folder to an S3 bucket
- **Azure Static Web Apps** - Use Azure CLI or GitHub Actions

## 🔄 Future Enhancements

Consider adding:
1. Backend API for actual payment processing (Stripe, PayPal)
2. User authentication and login system
3. Student dashboard with course progress tracking
4. Video hosting for course content
5. Live chat support
6. Blog section for coaching tips
7. Email integration for confirmations and newsletters
8. Admin panel for managing courses and students
9. Database integration (MongoDB, PostgreSQL, etc.)
10. Reviews and testimonials section

## 📝 Notes

- The purchase and feedback forms currently log to the console. Integrate with a backend API for production use.
- Course images use placeholder URLs. Replace with actual course images.
- Payment processing is simulated. Integrate with Stripe, PayPal, or another payment gateway for real transactions.
- Consider adding form validation libraries like Formik or React Hook Form for enhanced validation.

---

**Built with ❤️ for Million Dollar Connection Program**

© 2025 Million Dollar Connection. All rights reserved.
