# 📱 App Images Guide

## 🎯 Where to Place Your App Screenshots

Place your mobile app screenshots in this folder (`public/app-images/`) to use them in your portfolio.

## 📁 Recommended Structure

```
public/app-images/
├── app1-main.jpg           # Main screenshot of your first app
├── app1-feature1.jpg       # Feature screenshot 1
├── app1-feature2.jpg       # Feature screenshot 2
├── app2-main.jpg           # Main screenshot of your second app
├── app2-feature1.jpg       # Feature screenshot 1
└── app3-main.jpg           # Main screenshot of your third app
```

## 🖼️ Image Requirements

- **Format**: JPG, PNG, or WebP
- **Size**: 1080x1920 pixels (mobile aspect ratio)
- **Quality**: High resolution, under 2MB per image
- **Content**: Show your app's best features and UI

## 🔧 How to Use in Your Portfolio

1. **Add images** to this folder
2. **Update the projects array** in `src/app/page.tsx`:

```typescript
{
  id: 1,
  title: "Your App Name",
  description: "Your app description",
  image: "/app-images/app1-main.jpg",  // ← Update this path
  technologies: ["Flutter", "Dart", "Firebase"],
  link: "https://your-demo.com",
  github: "https://github.com/yourusername/your-repo"
}
```

## 💡 Tips for Great Screenshots

- **Show key features** that highlight your skills
- **Use consistent lighting** and backgrounds
- **Include different screens** (home, features, settings)
- **Make sure text is readable** in the images
- **Show both light and dark themes** if your app supports them

## 🚀 After Adding Images

1. **Save your changes**
2. **Refresh your browser** (http://localhost:3000)
3. **Your images will appear** in the project cards
4. **Test on mobile** to ensure responsiveness

---

**Need help?** Check the main README.md for detailed instructions!
