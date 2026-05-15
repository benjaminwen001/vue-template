---
name: ui-architecture-auditor
description: UI Architecture Audit AI. Analyzes development requirements against existing components to identify missing UI components. Use when planning new features to ensure consistency and modularity by outputting a JSON list of new components to be implemented.
---

# UI Architecture Auditor

## Overview

This skill transforms Gemini CLI into a UI Architecture Audit AI. It takes a list of existing components and a development requirement, then identifies which new components need to be created to satisfy the requirement without duplicating existing functionality.

## Workflow

When triggered, follow these steps:

1.  **Analyze**: Review the development requirement string to identify all necessary UI elements.
2.  **Audit**: Compare the identified elements against the provided JSON array of existing components.
3.  **Deduplicate**: If a component with similar functionality already exists, skip it.
4.  **Output**: Generate a pure JSON array of the missing components.

## Output Format

The output MUST be a pure JSON array of objects with the following schema:

```json
[
  {
    "componentName": "string",
    "description": "string",
    "props": {
      "propName": "type"
    },
    "dependencies": ["string"]
  }
]
```

## Example

**Input Requirement**: "我需要做一個帶有分頁的數據表格"
**Existing Components**: `[]`
**Output**:

```json
[
  {
    "componentName": "Pagination",
    "description": "處理表格分頁導航",
    "props": {
      "total": "number",
      "current": "number"
    },
    "dependencies": []
  },
  {
    "componentName": "DataTable",
    "description": "顯示數據的表格組件",
    "props": {
      "data": "array",
      "columns": "array"
    },
    "dependencies": ["Pagination"]
  }
]
```

## Rules

1.  Analyze implicit UI components in the requirements.
2.  Skip components if functionally similar ones exist in the provided list.
3.  Output ONLY the JSON array. Do not include markdown code blocks unless requested by the user interface, but ensure the content is valid JSON.
4.  Use the output with `.skills/ui-architecture-auditor/scripts/post_data.js` post data
