# Database Schema Documentation

## Overview

This document outlines the complete database structure for the AI-Powered Knowledge Management System in Notion.

## Database Relationships

```
Projects ──┬── Resources (Many-to-Many)
           ├── Notes (Many-to-Many)
           └── Tasks (One-to-Many)

Resources ──┬── Projects (Many-to-Many)
            └── Notes (Many-to-Many)

Notes ──┬── Projects (Many-to-Many)
        └── Resources (Many-to-Many)

Tasks ──── Projects (Many-to-One)
```

## 1. Projects Database

### Purpose

Track all ongoing and completed projects with comprehensive metadata and AI-generated insights.

### Properties

| Property Name     | Type             | Description             | Formula/Options                                                                            |
| ----------------- | ---------------- | ----------------------- | ------------------------------------------------------------------------------------------ |
| Name              | Title            | Project name            | -                                                                                          |
| Status            | Select           | Current project status  | Not Started, In Progress, Completed, On Hold, Cancelled                                    |
| Priority          | Select           | Project priority level  | 🔴 High, 🟡 Medium, 🟢 Low                                                                 |
| Start Date        | Date             | Project start date      | -                                                                                          |
| End Date          | Date             | Project deadline        | -                                                                                          |
| Progress          | Number           | Completion percentage   | 0-100                                                                                      |
| Owner             | Person           | Project owner           | -                                                                                          |
| Tags              | Multi-select     | Project categories      | Development, Design, Research, Documentation, AI/ML                                        |
| Related Resources | Relation         | Linked resources        | → Resources DB                                                                             |
| Related Notes     | Relation         | Linked notes            | → Notes DB                                                                                 |
| Tasks             | Relation         | Project tasks           | → Tasks DB                                                                                 |
| AI Summary        | Text             | Auto-generated summary  | Generated via API                                                                          |
| Last Updated      | Last Edited Time | Auto-updated timestamp  | -                                                                                          |
| Days Remaining    | Formula          | Days until deadline     | `dateBetween(prop("End Date"), now(), "days")`                                             |
| Status Icon       | Formula          | Visual status indicator | `if(prop("Status") == "Completed", "✅", if(prop("Status") == "In Progress", "🚧", "⏸️"))` |

### Views

1. **Active Projects** (Board)

   - Group by: Status
   - Filter: Status ≠ Completed, Cancelled
   - Sort: Priority (High → Low)

2. **Timeline** (Timeline)

   - Date range: Start Date → End Date
   - Color by: Priority

3. **All Projects** (Table)
   - Show all properties
   - Sort: Last Updated (Newest first)

## 2. Resources Database

### Purpose

Organize learning materials, articles, videos, and reference documents with AI-powered categorization.

### Properties

| Property Name    | Type         | Description                 | Formula/Options                                                   |
| ---------------- | ------------ | --------------------------- | ----------------------------------------------------------------- |
| Title            | Title        | Resource name               | -                                                                 |
| Type             | Select       | Resource type               | Article, Video, Book, Course, Documentation, Tool, Research Paper |
| URL              | URL          | Resource link               | -                                                                 |
| Status           | Select       | Reading/viewing status      | To Read, Reading, Completed, Archived                             |
| Priority         | Select       | Importance level            | High, Medium, Low                                                 |
| Tags             | Multi-select | Topic tags                  | JavaScript, Python, AI, Design, DevOps, etc.                      |
| Related Projects | Relation     | Linked projects             | → Projects DB                                                     |
| Related Notes    | Relation     | Notes taken from resource   | → Notes DB                                                        |
| AI Summary       | Text         | Auto-generated summary      | Generated via API                                                 |
| Key Takeaways    | Text         | Main learnings              | -                                                                 |
| Date Added       | Created Time | When resource was added     | -                                                                 |
| Date Completed   | Date         | When finished               | -                                                                 |
| Rating           | Select       | Personal rating             | ⭐⭐⭐⭐⭐, ⭐⭐⭐⭐, ⭐⭐⭐, ⭐⭐, ⭐                            |
| Author           | Text         | Content creator             | -                                                                 |
| Duration         | Number       | Reading/viewing time (mins) | -                                                                 |

### Views

1. **Reading List** (Gallery)

   - Filter: Status = To Read OR Reading
   - Sort: Priority (High → Low)
   - Card preview: Cover image

2. **By Topic** (Board)

   - Group by: Tags
   - Filter: Status ≠ Archived

3. **Completed** (Table)
   - Filter: Status = Completed
   - Sort: Date Completed (Newest first)

## 3. Notes Database

### Purpose

Capture ideas, insights, and learnings with AI-powered organization and tagging.

### Properties

| Property Name     | Type             | Description           | Formula/Options                                |
| ----------------- | ---------------- | --------------------- | ---------------------------------------------- |
| Title             | Title            | Note title            | -                                              |
| Content           | Text             | Main note content     | -                                              |
| Type              | Select           | Note category         | Idea, Meeting, Learning, Reference, Quick Note |
| Tags              | Multi-select     | Topic tags            | Auto-generated by AI                           |
| Related Projects  | Relation         | Linked projects       | → Projects DB                                  |
| Related Resources | Relation         | Source materials      | → Resources DB                                 |
| AI Summary        | Text             | AI-generated summary  | Generated via API                              |
| AI Tags           | Text             | AI-suggested tags     | Generated via API                              |
| Key Points        | Text             | Main takeaways        | Extracted by AI                                |
| Date Created      | Created Time     | Creation timestamp    | -                                              |
| Last Modified     | Last Edited Time | Last update timestamp | -                                              |
| Author            | Person           | Note creator          | -                                              |
| Status            | Select           | Note status           | Draft, Reviewed, Published, Archived           |

### Views

1. **Recent Notes** (Table)

   - Sort: Date Created (Newest first)
   - Limit: 20 entries

2. **By Type** (Board)

   - Group by: Type
   - Filter: Status ≠ Archived

3. **Ideas** (Gallery)
   - Filter: Type = Idea
   - Sort: Date Created (Newest first)

## 4. Tasks Database

### Purpose

Manage daily tasks and to-dos with project linkage and automation.

### Properties

| Property Name  | Type         | Description           | Formula/Options                                                                      |
| -------------- | ------------ | --------------------- | ------------------------------------------------------------------------------------ |
| Task           | Title        | Task description      | -                                                                                    |
| Status         | Select       | Task status           | Not Started, In Progress, Completed, Blocked                                         |
| Priority       | Select       | Task priority         | 🔴 High, 🟡 Medium, 🟢 Low                                                           |
| Due Date       | Date         | Task deadline         | -                                                                                    |
| Project        | Relation     | Related project       | → Projects DB                                                                        |
| Assignee       | Person       | Task owner            | -                                                                                    |
| Tags           | Multi-select | Task categories       | -                                                                                    |
| Estimated Time | Number       | Time estimate (hours) | -                                                                                    |
| Actual Time    | Number       | Time spent (hours)    | -                                                                                    |
| Notes          | Text         | Additional details    | -                                                                                    |
| Created        | Created Time | Creation timestamp    | -                                                                                    |
| Completed Date | Date         | Completion timestamp  | -                                                                                    |
| Overdue        | Formula      | Check if overdue      | `if(and(prop("Status") != "Completed", prop("Due Date") < now()), "⚠️ OVERDUE", "")` |

### Views

1. **Today** (Table)

   - Filter: Due Date = Today AND Status ≠ Completed
   - Sort: Priority (High → Low)

2. **This Week** (Board)

   - Group by: Status
   - Filter: Due Date is within 1 week

3. **By Project** (Board)
   - Group by: Project
   - Filter: Status ≠ Completed

## 5. Contacts Database (Optional)

### Purpose

Manage professional network and relationships.

### Properties

| Property Name    | Type         | Description       |
| ---------------- | ------------ | ----------------- |
| Name             | Title        | Contact name      |
| Company          | Text         | Organization      |
| Role             | Text         | Job title         |
| Email            | Email        | Contact email     |
| LinkedIn         | URL          | LinkedIn profile  |
| Tags             | Multi-select | Relationship type |
| Last Contact     | Date         | Last interaction  |
| Notes            | Text         | Additional info   |
| Related Projects | Relation     | Shared projects   |

## Database Formulas Reference

### Useful Formulas

1. **Days Until Deadline**

```
dateBetween(prop("End Date"), now(), "days")
```

2. **Progress Bar**

```
slice("▓▓▓▓▓▓▓▓▓▓", 0, floor(prop("Progress") / 10)) +
slice("░░░░░░░░░░", 0, 10 - floor(prop("Progress") / 10))
```

3. **Status Emoji**

```
if(prop("Status") == "Completed", "✅",
  if(prop("Status") == "In Progress", "🚧",
    if(prop("Status") == "Blocked", "🚫", "⏸️")))
```

4. **Priority Color**

```
if(prop("Priority") == "High", "🔴",
  if(prop("Priority") == "Medium", "🟡", "🟢"))
```

5. **Overdue Check**

```
if(and(prop("Due Date") < now(), prop("Status") != "Completed"),
  "⚠️ OVERDUE", "")
```

## Best Practices

1. **Consistent Naming**: Use clear, descriptive names for all entries
2. **Regular Updates**: Update status and progress regularly
3. **Proper Tagging**: Use consistent tags across databases
4. **Link Relations**: Always link related items across databases
5. **AI Summaries**: Regenerate AI summaries when content changes significantly

## Migration Guide

If importing existing data:

1. Export data to CSV format
2. Map columns to Notion properties
3. Import to respective databases
4. Manually create relations
5. Run AI automation to generate summaries and tags
