# Evangadi Forum - Tech Community Q&A Platform

A comprehensive Q&A forum platform built with SharePoint Framework (SPFx) that enables tech communities to ask questions, share knowledge, and collaborate effectively.

## 🎯 Features

### Core Functionality
- **Question Management**: Post, edit, and delete questions with title, description, tags, and categories
- **Answer Management**: Submit, edit, and delete answers to questions
- **Voting System**: Upvote questions and answers to highlight quality content
- **Search & Filtering**: Search by keywords and filter by tags, categories, most recent, or most answered
- **User Integration**: Seamless integration with Microsoft 365 user profiles
- **Admin Panel**: Manage tags, categories, and moderate content

### Components
- **QuestionsList**: Browse and search all questions
- **QuestionDetail**: View question details with all answers
- **AskQuestionForm**: Create new questions with validation
- **AddAnswerForm**: Submit answers to questions
- **AdminPanel**: Administrative interface for content management

## 🏗️ Architecture

### Technology Stack
- **Frontend**: SharePoint Framework (SPFx) with React
- **UI Framework**: Fluent UI (Office UI Fabric)
- **Data Layer**: SharePoint Lists
- **Data Operations**: PnP JS Library
- **Authentication**: Microsoft 365 (Azure AD)
- **Language**: TypeScript

### Data Structure

The solution uses three SharePoint Lists:

#### 1. Questions List
| Column | Type | Description |
|--------|------|-------------|
| Title | Single line of text | Question title |
| Description | Multiple lines of text | Question details |
| Tags | Choice (multi-select) | Relevant tags |
| Category | Choice | Question category |
| Votes | Number | Upvote count |
| Created By | Person | Auto-populated |
| Created | Date | Auto-populated |

#### 2. Answers List
| Column | Type | Description |
|--------|------|-------------|
| QuestionID | Lookup | Link to Questions list |
| AnswerText | Multiple lines of text | Answer content |
| Votes | Number | Upvote count |
| Created By | Person | Auto-populated |
| Created | Date | Auto-populated |

#### 3. Tags List
| Column | Type | Description |
|--------|------|-------------|
| TagName | Single line of text | Tag name |

## 📋 Prerequisites

- Node.js >= 22.14.0 < 23.0.0
- SharePoint Online environment
- Administrator access to SharePoint site
- SPFx development environment setup

## 🚀 Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Create SharePoint Lists

Before deploying, create the following SharePoint Lists on your target site:

#### Questions List
```powershell
# Create Questions list with columns:
- Title (Single line of text) - Default
- Description (Multiple lines of text - Enhanced rich text)
- Tags (Choice - Multi-select) - Add your tags
- Category (Choice) - Add categories: JavaScript, Python, Java, C#, React, Angular, Node.js, Database, Cloud, DevOps, Other
- Votes (Number) - Default: 0
```

#### Answers List
```powershell
# Create Answers list with columns:
- Title (Single line of text) - Default
- QuestionID (Lookup to Questions list)
- AnswerText (Multiple lines of text - Enhanced rich text)
- Votes (Number) - Default: 0
```

#### Tags List
```powershell
# Create Tags list with columns:
- Title (Single line of text) - Use as TagName
```

### 3. Build and Deploy

```bash
# Build for production
npm run build

# Package the solution
gulp bundle --ship
gulp package-solution --ship
```

### 4. Deploy to SharePoint

1. Navigate to your SharePoint App Catalog
2. Upload the `.sppkg` file from `sharepoint/solution/`
3. Check "Make this solution available to all sites"
4. Click "Deploy"

### 5. Add Web Part to Site

1. Navigate to your SharePoint site
2. Edit a page or create a new one
3. Add the "Evangadi Forum" web part
4. Save and publish the page

## 🛠️ Development

### Start Development Server

```bash
npm run start
```

This will:
- Start the local workbench
- Open browser to `https://localhost:4321/temp/workbench.html`
- Enable hot-reload for development

### Build Commands

```bash
# Clean build
npm run clean

# Development build
npm run build

# Production build
npm run build -- --production

# Start dev server
npm run start
```

## 📁 Project Structure

```
Evangadi Forum UI/
├── src/
│   └── webparts/
│       └── evaForum/
│           ├── components/          # React components
│           │   ├── EvaForum.tsx            # Main component
│           │   ├── QuestionsList.tsx       # Questions list view
│           │   ├── QuestionDetail.tsx      # Question detail view
│           │   ├── AskQuestionForm.tsx     # New question form
│           │   ├── AddAnswerForm.tsx       # New answer form
│           │   ├── AdminPanel.tsx          # Admin interface
│           │   ├── EvaForum.module.scss    # Styles
│           │   └── IEvaForumProps.ts       # Props interface
│           ├── models/              # Data models
│           │   ├── IQuestion.ts
│           │   ├── IAnswer.ts
│           │   ├── ITag.ts
│           │   └── index.ts
│           ├── services/            # Service layer
│           │   └── ForumService.ts         # SharePoint data operations
│           ├── EvaForumWebPart.ts          # Web part entry point
│           └── EvaForumWebPart.manifest.json
├── config/                          # Configuration files
├── package.json
└── README.md
```

## 🎨 Customization

### Adding New Categories

1. Open Admin Panel in the web part
2. Navigate to SharePoint Lists
3. Edit the "Category" choice field in Questions list
4. Add new categories as needed
5. Update `AskQuestionForm.tsx` categoryOptions if needed

### Styling

All styles are in `EvaForum.module.scss` using Fluent UI theming:
- Respects SharePoint theme colors
- Dark mode support
- Responsive design

### Extending Functionality

To add new features:
1. Update models in `src/webparts/evaForum/models/`
2. Add service methods in `ForumService.ts`
3. Create or update React components
4. Update routing in main `EvaForum.tsx`

## 🔒 Permissions

### Required Permissions
- **Read**: All users can view questions and answers
- **Create**: Authenticated users can post questions and answers
- **Edit**: Users can edit their own content
- **Delete**: Users can delete their own content
- **Admin**: Site administrators can access admin panel

## 🧪 Testing

### Manual Testing Checklist
- [ ] Create a new question
- [ ] Add answer to a question
- [ ] Upvote question and answer
- [ ] Search for questions
- [ ] Filter by category and tags
- [ ] Edit own question/answer
- [ ] Delete own question/answer
- [ ] Admin: Add/delete tags

## 📊 Performance

- **Page Load**: < 3 seconds
- **Search**: Real-time filtering
- **Scalability**: Supports up to 10,000 questions
- **Caching**: Browser caching for static assets

## 🐛 Troubleshooting

### Common Issues

**Lists not found error:**
- Ensure SharePoint lists are created with exact names: "Questions", "Answers", "Tags"
- Verify list columns match the schema

**Permission errors:**
- Check that users have proper permissions on the lists
- Verify app permissions are granted in SharePoint admin

**Build errors:**
- Run `npm install` to ensure all dependencies are installed
- Clear cache: `npm run clean` then rebuild

**Web part not appearing:**
- Ensure solution is deployed to app catalog
- Check that the web part is installed on the site

## 📝 Best Practices

1. **Question Quality**: Encourage detailed questions with clear titles
2. **Tagging**: Use relevant tags for better discoverability
3. **Moderation**: Regularly review and moderate content
4. **Performance**: Archive old questions periodically
5. **Updates**: Keep SPFx and dependencies up to date

## 🔄 Maintenance

### Regular Tasks
- Monitor list sizes (consider archiving after 10k items)
- Update tags based on community needs
- Review and moderate flagged content
- Update SPFx framework versions
- Backup SharePoint lists regularly

## 📄 License

This project is created for the Evangadi community.

## 🤝 Contributing

For contributions or issues:
1. Document the change or issue
2. Test thoroughly in development environment
3. Follow TypeScript and React best practices
4. Update documentation as needed

## 📞 Support

For questions or support:
- Check troubleshooting section
- Review SharePoint and SPFx documentation
- Contact your SharePoint administrator

## 🎓 Learning Resources

- [SharePoint Framework Overview](https://aka.ms/spfx)
- [PnP JS Documentation](https://pnp.github.io/pnpjs/)
- [Fluent UI Components](https://developer.microsoft.com/en-us/fluentui)
- [Microsoft 365 Developer Community](https://aka.ms/m365pnp)

---

Built with ❤️ using SharePoint Framework
