# 🖼️ How to Add Your App Images - Step by Step

## 🎯 Quick Steps to Add Your Images

### Step 1: Prepare Your Images
- **Take screenshots** of your mobile apps
- **Save them** as JPG or PNG files
- **Name them** clearly (e.g., `my-app-main.jpg`)

### Step 2: Add Images to Your Project
1. **Open File Explorer**
2. **Navigate to**: `C:\Users\Khaled\Desktop\portfolio-showcase\public\app-images\`
3. **Copy your images** into this folder

### Step 3: Update Your Portfolio
1. **Open**: `src/app/page.tsx`
2. **Find the projects array** (around line 20)
3. **Update image paths** to match your image names:

```typescript
{
  id: 1,
  title: "Your Real App Name",
  description: "Your app description",
  image: "/app-images/your-image-name.jpg", // ← Update this!
  technologies: ["Flutter", "Dart", "Firebase"],
  link: "https://your-demo.com",
  github: "https://github.com/yourusername/your-repo"
}
```

### Step 4: Test Your Changes
1. **Save the file**
2. **Refresh your browser** (http://localhost:3000)
3. **Your images will appear** in the project cards!

## 📁 Image File Structure

```
public/app-images/
├── app1-main.jpg           ← Your Flutter app
├── app2-main.jpg           ← Your React Native app  
├── app3-main.jpg           ← Your iOS app
├── app4-main.jpg           ← Your Android app
├── app5-main.jpg           ← Your cross-platform app
└── app6-main.jpg           ← Your e-commerce app
```

## 🖼️ Image Requirements

- **Size**: 1080x1920 pixels (mobile aspect ratio)
- **Format**: JPG, PNG, or WebP
- **Quality**: High resolution, under 2MB
- **Content**: Show your app's best features

## 💡 Pro Tips

1. **Use descriptive names** for your images
2. **Show different screens** of each app
3. **Highlight key features** in your screenshots
4. **Keep file sizes small** for fast loading
5. **Test on mobile** to ensure they look good

## 🚀 What Happens Next?

- **Images appear** in your project cards
- **Hover effects** work with your real screenshots
- **Portfolio looks professional** with real content
- **Ready to deploy** to Vercel!

---

**Need help?** Your development server is running at http://localhost:3000 - refresh to see changes!
