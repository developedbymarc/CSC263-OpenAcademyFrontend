
# StudentCourseProgressDto


## Properties

Name | Type
------------ | -------------
`studentId` | string
`studentName` | string
`completionPercentage` | [CourseProgressDtoCompletionPercentage](CourseProgressDtoCompletionPercentage.md)
`completedLessons` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalLessons` | [AdminCountDtoCount](AdminCountDtoCount.md)
`modules` | [Array&lt;ModuleCompletionRateDto&gt;](ModuleCompletionRateDto.md)

## Example

```typescript
import type { StudentCourseProgressDto } from ''

// TODO: Update the object below with actual values
const example = {
  "studentId": null,
  "studentName": null,
  "completionPercentage": null,
  "completedLessons": null,
  "totalLessons": null,
  "modules": null,
} satisfies StudentCourseProgressDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as StudentCourseProgressDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


