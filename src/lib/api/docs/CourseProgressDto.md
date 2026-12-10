
# CourseProgressDto


## Properties

Name | Type
------------ | -------------
`courseId` | string
`completedLessons` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalLessons` | [AdminCountDtoCount](AdminCountDtoCount.md)
`completionPercentage` | [CourseProgressDtoCompletionPercentage](CourseProgressDtoCompletionPercentage.md)
`modules` | [Array&lt;ModuleProgressDto&gt;](ModuleProgressDto.md)

## Example

```typescript
import type { CourseProgressDto } from ''

// TODO: Update the object below with actual values
const example = {
  "courseId": null,
  "completedLessons": null,
  "totalLessons": null,
  "completionPercentage": null,
  "modules": null,
} satisfies CourseProgressDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CourseProgressDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


