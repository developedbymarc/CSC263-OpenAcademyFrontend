
# AdminCourseListItemDto


## Properties

Name | Type
------------ | -------------
`courseId` | string
`title` | string
`status` | number
`instructorId` | string
`instructorName` | string
`instructorEmail` | string
`createdAt` | Date
`updatedAt` | Date
`enrollmentCount` | [AdminCountDtoCount](AdminCountDtoCount.md)
`activeEnrollmentCount` | [AdminCountDtoCount](AdminCountDtoCount.md)
`moduleCount` | [AdminCountDtoCount](AdminCountDtoCount.md)
`lessonCount` | [AdminCountDtoCount](AdminCountDtoCount.md)
`openReportCount` | [AdminCountDtoCount](AdminCountDtoCount.md)

## Example

```typescript
import type { AdminCourseListItemDto } from ''

// TODO: Update the object below with actual values
const example = {
  "courseId": null,
  "title": null,
  "status": null,
  "instructorId": null,
  "instructorName": null,
  "instructorEmail": null,
  "createdAt": null,
  "updatedAt": null,
  "enrollmentCount": null,
  "activeEnrollmentCount": null,
  "moduleCount": null,
  "lessonCount": null,
  "openReportCount": null,
} satisfies AdminCourseListItemDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AdminCourseListItemDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


