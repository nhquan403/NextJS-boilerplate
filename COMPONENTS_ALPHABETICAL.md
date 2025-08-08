# UI Components - Alphabetical Order

Total Components: 45

## Components List

1.  **Accordion**
2.  **Alert**
3.  **AlertDialog**
4.  **AspectRatio**
5.  **Avatar**
6.  **Badge**
7.  **Breadcrumb**
8.  **Button**
9.  **Calendar**
10. **Card**
11. **Carousel**
12. **Chart**
13. **Checkbox**
14. **Collapsible**
15. **Command**
16. **ContextMenu**
17. **Dialog**
18. **Drawer**
19. **DropdownMenu**
20. **Form**
21. **HoverCard**
22. **Input**
23. **InputOTP**
24. **Label**
25. **Menubar**
26. **NavigationMenu**
27. **Pagination**
28. **Popover**
29. **Progress**
30. **RadioCardGroup**
31. **RadioGroup**
32. **Resizable**
33. **ScrollArea**
34. **Select**
35. **Separator**
36. **Sheet**
37. **Sidebar**
38. **Skeleton**
39. **Slider**
40. **Sonner**
41. **Switch**
42. **Table**
43. **Tabs**
44. **Textarea**
45. **Tooltip**

## Current Order in Storybook

The components in Storybook are currently ordered by creation date, not alphabetically. To fix this, you can:

### Option 1: Update Title Format

Change the title in each `.stories.tsx` file from:

```typescript
title: 'UI/ComponentName';
```

to:

```typescript
title: 'UI/01-ComponentName'; // for alphabetical numbering
```

### Option 2: Use Storybook Configuration

Add to `.storybook/main.ts`:

```javascript
module.exports = {
    stories: [
        // Sort stories alphabetically
        '../src/components/ui/*/*.stories.@(js|jsx|ts|tsx)',
    ],
    // ... other config
};
```

### Option 3: Manual Reordering

Manually reorder the components in the Storybook sidebar by updating the `title` field in each story file.

Generated on: 2024-12-19
