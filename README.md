# Work-Life Balance Todo List App

A comprehensive todo list application with dual classification system that helps you organize tasks across different time periods and life categories.

## 🌟 Features

### Dual Classification System
- **Time-based Planning**: Yearly, Monthly, Weekly, Daily goals
- **Category-based Organization**: 11 life areas including Learning, Work, Personal, Health, Finance, Relationships, Hobbies, Home, Spiritual, Career, and Other

### Key Features
- 📊 **Dashboard** with comprehensive analytics and progress tracking
- 🎯 **Multi-dimensional filtering** by time and task categories
- 🏷️ **Visual category indicators** with unique colors and icons
- ✅ **Full CRUD operations** for todos
- 💾 **Persistent storage** using localStorage
- 📱 **Responsive design** for all devices
- 🎨 **Modern UI** with Tailwind CSS

### Task Management
- Add, edit, delete, and complete tasks
- Set priority levels (Low, Medium, High)
- Add tags for additional organization
- Set due dates
- Hierarchical task relationships

### Analytics & Insights
- Completion rates by category and time period
- Category balance analysis
- Progress tracking across all dimensions
- Visual progress indicators

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand with localStorage persistence
- **Date Handling**: date-fns
- **Build Tool**: Vite
- **Icons**: Lucide React + Emoji

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Navigation.tsx    # Tab navigation
│   ├── Dashboard.tsx     # Main dashboard
│   ├── TodoList.tsx      # Todo list management
│   └── TodoItem.tsx      # Individual todo item
├── constants/            # Application constants
│   └── categories.ts     # Category configurations
├── stores/              # State management
│   └── todoStore.ts     # Zustand store
├── types/               # TypeScript definitions
│   └── index.ts         # Core interfaces
└── utils/               # Utility functions
    ├── categoryUtils.ts # Category helpers
    └── dateUtils.ts     # Date utilities
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or npm 9+

### Installation

1. Clone the repository:
```bash
git clone https://github.com/eafine/work-life-balance_to-do-list-web-based-app-test-version-.git
cd work-life-balance_to-do-list-web-based-app-test-version-
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 📱 Usage

### Navigation
- **Dashboard**: Overview of all tasks and analytics
- **Yearly**: Long-term goals and yearly planning
- **Monthly**: Monthly objectives and milestones
- **Weekly**: Weekly tasks and action items
- **Daily**: Daily todos and immediate tasks

### Adding Tasks
1. Click the "+ Add Task" button in any time category view
2. Fill in task details:
   - Title (required)
   - Description (optional)
   - Category (select from 11 life areas)
   - Priority (Low, Medium, High)
   - Time category (auto-selected based on current view)
   - Tags (comma-separated)
3. Click "Add Task" to save

### Managing Tasks
- **Complete**: Check the checkbox to mark as complete
- **Edit**: Click the pencil icon to modify task details
- **Delete**: Click the trash icon to remove task
- **Filter**: View tasks by category, completion status, or time period

## 🎯 Categories

The app includes 11 pre-configured categories:

- 📚 **Learning**: Educational goals, courses, reading, skill development
- 💼 **Work**: Career-related tasks, projects, professional development
- 👤 **Personal**: Personal growth, self-improvement, reflection
- 🏃 **Health**: Physical fitness, nutrition, mental wellness
- 💰 **Finance**: Budgeting, savings, investments, financial goals
- ❤️ **Relationships**: Family, friends, social connections, networking
- 🎨 **Hobbies**: Creative pursuits, leisure activities, fun projects
- 🏠 **Home**: Household management, organization, maintenance
- 🧘 **Spiritual**: Mindfulness, purpose, values, spiritual practices
- 📈 **Career**: Long-term career planning, advancement, networking
- 📌 **Other**: Miscellaneous tasks that don't fit other categories

## 🔧 Customization

### Adding New Categories
Edit `src/constants/categories.ts` to add or modify categories:

```typescript
{
  name: 'Your Category',
  color: '#your-color',
  icon: '🎯',
  description: 'Category description',
  defaultGoals: ['Default goal 1', 'Default goal 2']
}
```

### Styling
The app uses Tailwind CSS. Modify `tailwind.config.js` for theme customization.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with React and TypeScript
- Styled with Tailwind CSS
- State management by Zustand
- Icons from Lucide React

---

**Made with ❤️ for better work-life balance**
