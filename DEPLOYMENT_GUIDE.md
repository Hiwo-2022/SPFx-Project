# Evangadi Forum - Deployment Guide

## Quick Start Deployment

Follow these steps to deploy the Evangadi Forum to your SharePoint environment.

## Prerequisites Checklist

- [ ] SharePoint Online environment
- [ ] Site Collection Administrator access
- [ ] Node.js >= 22.14.0 installed
- [ ] SPFx development environment configured
- [ ] PnP PowerShell installed (for automated list creation)

## Step-by-Step Deployment

### Step 1: Prepare Your Environment

1. **Clone/Download the Project**

   ```bash
   cd "c:\Users\dilac\OneDrive\Desktop\Evangadi\Sharepoint(SPFx)\Evangadi Forum UI"
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

### Step 2: Create SharePoint Lists

#### Option A: Automated Creation (Recommended)

1. **Install PnP PowerShell** (if not already installed):

   ```powershell
   Install-Module -Name PnP.PowerShell -Scope CurrentUser
   ```

2. **Run the Setup Script**:

   ```powershell
   .\Create-SharePointLists.ps1
   ```

3. **Enter Your Site URL** when prompted:
   ```
   https://yourtenant.sharepoint.com/sites/yoursite
   ```

#### Option B: Manual Creation

**Create Questions List:**

1. Go to Site Contents → New → List
2. Name it "Questions"
3. Add these columns:
   - Title (Text) - Already exists
   - Description (Multiple lines of text - Enhanced rich text)
   - Tags (Choice - Multi-select):
     ```
     JavaScript, TypeScript, React, Angular, Node.js, Python, Java, C#, Database, Cloud, DevOps, SPFx, SharePoint, Azure
     ```
   - Category (Choice):
     ```
     JavaScript, Python, Java, C#, React, Angular, Node.js, Database, Cloud, DevOps, Other
     ```
   - Votes (Number, Default: 0)

**Create Answers List:**

1. Go to Site Contents → New → List
2. Name it "Answers"
3. Add these columns:
   - Title (Text) - Already exists
   - QuestionID (Lookup to Questions list → Title)
   - AnswerText (Multiple lines of text - Enhanced rich text)
   - Votes (Number, Default: 0)

**Create Tags List:**

1. Go to Site Contents → New → List
2. Name it "Tags"
3. Add default tags as list items using Title field

### Step 3: Build the Solution

```bash
# Build for production
npm run build
```

### Step 4: Package the Solution

The solution should be packaged already. If you need to repackage:

```bash
# Navigate to solution folder
cd "c:\Users\dilac\OneDrive\Desktop\Evangadi\Sharepoint(SPFx)\Evangadi Forum UI"

# Bundle and package
gulp bundle --ship
gulp package-solution --ship
```

The `.sppkg` file will be created in: `sharepoint/solution/evangadi-forum-ui.sppkg`

### Step 5: Upload to App Catalog

1. **Navigate to App Catalog**:
   - Go to SharePoint Admin Center
   - Click "More features"
   - Under "Apps", click "Open"
   - Click "App Catalog"

2. **Upload Package**:
   - Click "Apps for SharePoint"
   - Click "Upload"
   - Select the `.sppkg` file from `sharepoint/solution/`
   - Check "Make this solution available to all sites in the organization"
   - Click "Deploy"

3. **Trust the App**:
   - If prompted, click "Trust It"

### Step 6: Install on Your Site

1. **Go to Your SharePoint Site**
2. **Site Contents** → **New** → **App**
3. **Find "Evangadi Forum UI"** in the list
4. Click **Add**
5. Wait for installation to complete

### Step 7: Add Web Part to Page

1. **Edit or Create a Page**
2. Click **+** to add a web part
3. Search for **"Evangadi Forum"** or **"EvaForum"**
4. Add it to the page
5. **Publish** the page

## Verification Steps

After deployment, verify:

- [ ] Web part appears on the page
- [ ] No error messages displayed
- [ ] Can click "Ask Question" button
- [ ] Search box is functional
- [ ] Admin panel is accessible
- [ ] Lists are accessible (Questions, Answers, Tags)

## Initial Configuration

### 1. Populate Tags

If you created lists manually:

1. Go to Admin Panel in the web part
2. Add relevant tags for your community
3. Or go directly to Tags list and add items

### 2. Create Sample Content

Create 2-3 sample questions to help users understand the format:

1. Click "Ask Question"
2. Fill in all fields with example data
3. Add an answer to show how it works

### 3. Set Permissions

Configure list permissions if needed:

- **Questions List**: Site Members (Contribute)
- **Answers List**: Site Members (Contribute)
- **Tags List**: Site Owners (Full Control)

## Post-Deployment Configuration

### Web Part Properties

You can configure the web part:

1. Edit the page with the web part
2. Click edit (pencil icon) on the web part
3. Configure description property if needed

### Theme Customization

The web part automatically adapts to your SharePoint theme. To customize:

- Update site theme in SharePoint
- Modify `EvaForum.module.scss` for custom styles

## Troubleshooting

### Issue: "Lists not found"

**Solution:**

- Verify lists are named exactly: "Questions", "Answers", "Tags"
- Check list column names match the code
- Ensure current user has read access to lists

### Issue: "Permission denied"

**Solution:**

- Grant users Contribute permissions on Questions and Answers lists
- Ensure app is trusted in App Catalog

### Issue: Web part doesn't appear

**Solution:**

- Verify app is installed on the site (Site Contents)
- Check if solution is deployed in App Catalog
- Clear browser cache and refresh page

### Issue: Cannot create questions/answers

**Solution:**

- Check SharePoint list permissions
- Verify list columns exist and are correct type
- Check browser console for errors

### Issue: Build errors

**Solution:**

```bash
# Clean and reinstall
npm run clean
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

## Updating the Solution

To update after making changes:

1. **Update version** in `package.json`
2. **Update version** in `config/package-solution.json`
3. **Build and package**:
   ```bash
   npm run build
   gulp bundle --ship
   gulp package-solution --ship
   ```
4. **Upload new `.sppkg`** to App Catalog (will overwrite)
5. **Update app** on sites where it's installed

## Rollback Procedure

If you need to rollback:

1. Go to App Catalog
2. Delete the current solution
3. Upload previous version's `.sppkg`
4. Sites will automatically use the previous version

## Monitoring & Maintenance

### Regular Checks

1. **Monitor List Sizes**:
   - Questions list: Check item count
   - Consider archiving at 10,000 items

2. **Review Performance**:
   - Page load times
   - Search responsiveness

3. **Content Moderation**:
   - Review new questions/answers
   - Manage inappropriate content

4. **Update Tags**:
   - Add new relevant tags
   - Remove unused tags

## Security Best Practices

1. **List Permissions**:
   - Read: Everyone
   - Contribute: Site Members
   - Full Control: Site Owners

2. **App Permissions**:
   - Minimal required permissions
   - Review periodically

3. **Content Review**:
   - Regular moderation
   - User guidelines

## Performance Optimization

1. **Caching**:
   - Browser caching enabled by default
   - Consider SharePoint CDN for images

2. **List Indexing**:
   - Index frequently filtered columns
   - Index Created, Votes columns

3. **Archival Strategy**:
   - Archive questions older than 2 years
   - Maintain under 10,000 items per list

## Support & Resources

- **Documentation**: See SETUP_GUIDE.md
- **SharePoint Admin Center**: Manage apps and sites
- **PnP Community**: https://aka.ms/m365pnp
- **SPFx Documentation**: https://aka.ms/spfx

## Success Criteria

Your deployment is successful when:

- ✅ Web part displays without errors
- ✅ Users can create questions
- ✅ Users can post answers
- ✅ Voting works correctly
- ✅ Search and filtering function
- ✅ Admin panel accessible
- ✅ Lists are properly secured
- ✅ Performance is acceptable

---

**Congratulations!** Your Evangadi Forum is now deployed and ready to use.

For questions or issues, refer to the troubleshooting section or consult your SharePoint administrator.
