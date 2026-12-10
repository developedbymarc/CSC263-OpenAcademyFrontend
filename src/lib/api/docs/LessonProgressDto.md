
# LessonProgressDto


## Properties

Name | Type
------------ | -------------
`lessonId` | string
`lessonTitle` | string
`order` | [AdminCountDtoCount](AdminCountDtoCount.md)
`isCompleted` | boolean
`completedAt` | Date

## Example

```typescript
import type { LessonProgressDto } from ''

// TODO: Update the object below with actual values
const example = {
  "lessonId": null,
  "lessonTitle": null,
  "order": null,
  "isCompleted": null,
  "completedAt": null,
} satisfies LessonProgressDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as LessonProgressDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


