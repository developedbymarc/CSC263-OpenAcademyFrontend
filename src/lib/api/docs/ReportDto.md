
# ReportDto


## Properties

Name | Type
------------ | -------------
`id` | [CoursesCourseIdThumbnailPutRequestLength](CoursesCourseIdThumbnailPutRequestLength.md)
`issuerId` | string
`contentType` | string
`contentId` | string
`description` | string
`reason` | number
`createdAt` | Date
`assignedToId` | string
`elevatedToId` | string
`closedAt` | Date
`closedById` | string
`closureReason` | number
`closureNote` | string

## Example

```typescript
import type { ReportDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "issuerId": null,
  "contentType": null,
  "contentId": null,
  "description": null,
  "reason": null,
  "createdAt": null,
  "assignedToId": null,
  "elevatedToId": null,
  "closedAt": null,
  "closedById": null,
  "closureReason": null,
  "closureNote": null,
} satisfies ReportDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ReportDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


