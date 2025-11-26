# Testing Notes for Local Storage Persistence

## Overview
Phase 3 implementation adds local storage persistence to the To-Don't List application. All items added, toggled, or deleted are automatically saved to `localStorage` and persist across browser sessions.

## Manual Testing Checklist

### 1. Add Items Test
- [ ] Open the application in a browser
- [ ] Add a new to-don't item with title and description
- [ ] Verify the item appears in the list immediately
- [ ] Refresh the page
- [ ] Verify the item is still present after refresh

### 2. Toggle Complete Test
- [ ] Add one or more items to the list
- [ ] Click the checkbox to mark an item as complete
- [ ] Verify the item visual state changes (opacity, strikethrough, green border)
- [ ] Refresh the page
- [ ] Verify the completed state persists after refresh
- [ ] Toggle the item again to mark as incomplete
- [ ] Refresh and verify the incomplete state persists

### 3. Delete Items Test
- [ ] Add multiple items to the list
- [ ] Delete one item using the Delete button
- [ ] Verify the item is removed from the list
- [ ] Refresh the page
- [ ] Verify the deleted item does not reappear

### 4. Multiple Operations Test
- [ ] Add 3-5 items
- [ ] Mark some as complete and leave others incomplete
- [ ] Delete one item
- [ ] Add another item
- [ ] Refresh the page
- [ ] Verify all operations persisted correctly

### 5. Empty State Test
- [ ] Start with an empty list or delete all items
- [ ] Verify the empty state message appears
- [ ] Refresh the page
- [ ] Verify the empty state persists

### 6. Corrupted Data Handling Test
- [ ] Add some items to populate localStorage
- [ ] Open browser DevTools (F12)
- [ ] Go to Application/Storage tab > Local Storage
- [ ] Find the `todo-dont-items` key
- [ ] Edit the value to invalid JSON (e.g., `{invalid json}`)
- [ ] Refresh the page
- [ ] Verify the app loads without errors and shows empty state
- [ ] Check browser console for graceful error warning
- [ ] Verify you can add new items after recovering from corrupted data

### 7. localStorage Unavailable Test
- [ ] Open browser in incognito/private mode
- [ ] Block localStorage access (browser settings or extensions)
- [ ] Verify the app loads without blocking errors
- [ ] Check console for warnings about localStorage access
- [ ] Note: Items won't persist in this scenario, but app should remain functional

### 8. Cross-Tab Sync Test
- [ ] Open the app in two different tabs
- [ ] Add an item in Tab 1
- [ ] Switch to Tab 2 and refresh
- [ ] Verify the new item appears
- [ ] Note: Real-time sync between tabs uses the storage event listener

### 9. Data Validation Test
- [ ] Try to add an item with only whitespace in the title
- [ ] Verify the item is not added
- [ ] Add an item with only a title (no description)
- [ ] Verify it saves and displays correctly
- [ ] Refresh and verify it persists

### 10. Date Formatting Test
- [ ] Add items on different days (or modify createdAt in localStorage)
- [ ] Verify dates display in correct localized format
- [ ] Refresh and verify date formatting is consistent

## Browser Testing

Test the application in multiple browsers to ensure localStorage compatibility:

- [ ] Chrome/Edge (Chromium-based)
- [ ] Firefox
- [ ] Safari (if available)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

## localStorage Key Structure

The application uses the following localStorage key:
- **Key**: `todo-dont-items`
- **Value**: JSON array of ToDoDontItem objects

### Item Structure
```json
{
  "id": "uuid-v4-string",
  "title": "Item title",
  "description": "Optional description",
  "createdAt": "ISO-8601 date string",
  "completed": boolean
}
```

## Known Limitations

1. **localStorage Size**: Browsers typically limit localStorage to 5-10MB. This should be sufficient for thousands of to-don't items.
2. **No Real-time Cross-Tab Sync**: Changes made in one tab require a refresh to appear in other open tabs (storage event is listened to, but doesn't trigger on same-window updates).
3. **Private Browsing**: Some browsers restrict localStorage in private/incognito mode.
4. **No Cloud Sync**: Data is stored locally only; clearing browser data will remove all items.

## Error Handling

The implementation includes comprehensive error handling:

1. **JSON Parse Errors**: If stored data is corrupted, the app falls back to an empty array and logs a warning.
2. **localStorage Unavailable**: If localStorage is not available (e.g., in some private browsing modes), the app continues to function but data won't persist.
3. **Write Errors**: If localStorage quota is exceeded or write fails, a warning is logged and the app continues to function.

## Future Testing Considerations

For production environments, consider adding:
- Unit tests for the `useLocalStorage` hook
- Integration tests for CRUD operations with persistence
- E2E tests using Playwright or Cypress
- Error boundary testing
- Performance testing with large datasets
