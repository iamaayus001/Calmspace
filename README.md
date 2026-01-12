# CalmSpace

A mental wellness platform providing meditation guidance, sleep resources, mindfulness content, and mental health support services.

🌐 **Live Demo:** [https://velvety-youtiao-665716.netlify.app/](https://velvety-youtiao-665716.netlify.app/)

## Features

- **Meditation Library** - Guided meditation videos categorized by duration (5, 10, 15, 30 minutes)
- **Sleep Resources** - Calming music, bedtime stories, and guided sleep meditations
- **Mental Health Blog** - Educational articles and personal recovery stories
- **Wellness Quiz** - Interactive mental health assessment with personalized recommendations
- **Support Services** - Directory of mental health resources and helplines in Nepal

## Tech Stack

- HTML5, CSS3, JavaScript
- Bootstrap 4.5
- YouTube Data API v3
- Netlify (Deployment)

## Local Development

1. Clone the repository

```bash
git clone <your-repo-url>
cd Calmspace
```

2. Add your YouTube API key in `src/config.js`

```javascript
const CONFIG = {
  YOUTUBE_API_KEY: "your-api-key-here",
};
```

3. Open `index.html` in your browser

## Deployment

The project is configured for Netlify deployment with environment variable support for secure API key management.

## License

MIT
