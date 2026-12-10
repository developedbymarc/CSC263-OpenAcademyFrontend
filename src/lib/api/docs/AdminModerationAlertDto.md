
# AdminModerationAlertDto


## Properties

Name | Type
------------ | -------------
`id` | [CoursesCourseIdThumbnailPutRequestLength](CoursesCourseIdThumbnailPutRequestLength.md)
`reportId` | [CoursesCourseIdThumbnailPutRequestLength](CoursesCourseIdThumbnailPutRequestLength.md)
`contentType` | string
`contentId` | string
`createdAt` | Date
`readAt` | Date

## Example

```typescript
import type { AdminModerationAlertDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "reportId": null,
  "contentType": null,
  "contentId": null,
  "createdAt": null,
  "readAt": null,
} satisfies AdminModerationAlertDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AdminModerationAlertDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


