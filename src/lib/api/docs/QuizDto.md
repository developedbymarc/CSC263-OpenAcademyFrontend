
# QuizDto


## Properties

Name | Type
------------ | -------------
`id` | string
`courseId` | string
`moduleId` | string
`title` | string
`description` | string
`passingPercentage` | [AdminCountDtoCount](AdminCountDtoCount.md)
`questions` | [Array&lt;QuizQuestionDto&gt;](QuizQuestionDto.md)

## Example

```typescript
import type { QuizDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "courseId": null,
  "moduleId": null,
  "title": null,
  "description": null,
  "passingPercentage": null,
  "questions": null,
} satisfies QuizDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as QuizDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


