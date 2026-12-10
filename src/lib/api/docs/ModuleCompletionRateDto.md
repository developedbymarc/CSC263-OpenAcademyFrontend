
# ModuleCompletionRateDto


## Properties

Name | Type
------------ | -------------
`moduleId` | string
`moduleTitle` | string
`completedLessons` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalLessons` | [AdminCountDtoCount](AdminCountDtoCount.md)
`completionPercentage` | [CourseProgressDtoCompletionPercentage](CourseProgressDtoCompletionPercentage.md)

## Example

```typescript
import type { ModuleCompletionRateDto } from ''

// TODO: Update the object below with actual values
const example = {
  "moduleId": null,
  "moduleTitle": null,
  "completedLessons": null,
  "totalLessons": null,
  "completionPercentage": null,
} satisfies ModuleCompletionRateDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ModuleCompletionRateDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


