
# ModuleProgressDto


## Properties

Name | Type
------------ | -------------
`moduleId` | string
`moduleTitle` | string
`completedLessons` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalLessons` | [AdminCountDtoCount](AdminCountDtoCount.md)
`completionPercentage` | [CourseProgressDtoCompletionPercentage](CourseProgressDtoCompletionPercentage.md)
`lessons` | [Array&lt;LessonProgressDto&gt;](LessonProgressDto.md)

## Example

```typescript
import type { ModuleProgressDto } from ''

// TODO: Update the object below with actual values
const example = {
  "moduleId": null,
  "moduleTitle": null,
  "completedLessons": null,
  "totalLessons": null,
  "completionPercentage": null,
  "lessons": null,
} satisfies ModuleProgressDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ModuleProgressDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


