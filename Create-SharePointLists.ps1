# SharePoint List Creation Script for Evangadi Forum
# Run this script using PnP PowerShell to create required lists

# Prerequisites: Install PnP PowerShell
# Install-Module -Name PnP.PowerShell -Scope CurrentUser

# Connect to your SharePoint site
$SiteUrl = Read-Host "Enter your SharePoint site URL (e.g., https://yourtenant.sharepoint.com/sites/yoursite)"
Connect-PnPOnline -Url $SiteUrl -Interactive

Write-Host "Creating SharePoint Lists for Evangadi Forum..." -ForegroundColor Green

# Create Questions List
Write-Host "`nCreating Questions List..." -ForegroundColor Yellow
$questionsList = New-PnPList -Title "Questions" -Template GenericList -OnQuickLaunch

# Add fields to Questions List
Add-PnPField -List "Questions" -DisplayName "Description" -InternalName "QuestionDescription" -Type Note -AddToDefaultView
Add-PnPField -List "Questions" -DisplayName "Tags" -InternalName "QuestionTags" -Type MultiChoice -Choices @("JavaScript","TypeScript","React","Angular","Node.js","Python","Java","C#","Database","Cloud","DevOps","SPFx","SharePoint","Azure","Git") -AddToDefaultView
Add-PnPField -List "Questions" -DisplayName "Category" -InternalName "QuestionCategory" -Type Choice -Choices @("JavaScript","Python","Java","C#","React","Angular","Node.js","Database","Cloud","DevOps","Other") -AddToDefaultView
Add-PnPField -List "Questions" -DisplayName "Votes" -InternalName "QuestionVotes" -Type Number -AddToDefaultView

Write-Host "Questions List created successfully!" -ForegroundColor Green

# Create Answers List
Write-Host "`nCreating Answers List..." -ForegroundColor Yellow
$answersList = New-PnPList -Title "Answers" -Template GenericList -OnQuickLaunch

# Add fields to Answers List
Add-PnPField -List "Answers" -DisplayName "QuestionID" -InternalName "AnswerQuestionID" -Type Lookup -AddToDefaultView
Set-PnPField -List "Answers" -Identity "AnswerQuestionID" -Values @{LookupList=$questionsList.Id.ToString();LookupField="Title"}
Add-PnPField -List "Answers" -DisplayName "AnswerText" -InternalName "AnswerText" -Type Note -AddToDefaultView
Add-PnPField -List "Answers" -DisplayName "Votes" -InternalName "AnswerVotes" -Type Number -AddToDefaultView

Write-Host "Answers List created successfully!" -ForegroundColor Green

# Create Tags List
Write-Host "`nCreating Tags List..." -ForegroundColor Yellow
$tagsList = New-PnPList -Title "Tags" -Template GenericList -OnQuickLaunch

# Add some default tags
$defaultTags = @("JavaScript", "TypeScript", "React", "Angular", "Vue", "Node.js", "Python", "Java", "C#", "Go", "Rust", "PHP", "Ruby", "SQL", "NoSQL", "MongoDB", "PostgreSQL", "Azure", "AWS", "Cloud", "DevOps", "Docker", "Kubernetes", "Git", "CI/CD", "SPFx", "SharePoint", "Microsoft 365", "REST API", "GraphQL", "HTML", "CSS", "SASS", "Webpack", "Testing")

foreach ($tag in $defaultTags) {
    Add-PnPListItem -List "Tags" -Values @{"Title" = $tag}
}

Write-Host "Tags List created with default tags!" -ForegroundColor Green

# Set list permissions (optional)
Write-Host "`nSetting list permissions..." -ForegroundColor Yellow

# Everyone can read
# Authenticated users can contribute
# Site owners can manage

Write-Host "`nAll lists created successfully!" -ForegroundColor Green
Write-Host "`nCreated Lists:" -ForegroundColor Cyan
Write-Host "  - Questions (with Description, Tags, Category, Votes fields)" -ForegroundColor White
Write-Host "  - Answers (with QuestionID lookup, AnswerText, Votes fields)" -ForegroundColor White
Write-Host "  - Tags (with default tags)" -ForegroundColor White

Write-Host "`nYou can now deploy the SPFx solution!" -ForegroundColor Green

Disconnect-PnPOnline
