
# QuizAttemptDto


## Properties

Name | Type
------------ | -------------
`id` | string
`quizId` | string
`studentId` | string
`score` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalQuestions` | [AdminCountDtoCount](AdminCountDtoCount.md)
`percentage` | [AdminCountDtoCount](AdminCountDtoCount.md)
`passed` | boolean
`submittedAt` | Date
`answers` | [Array&lt;QuizAnswerResultDto&gt;](QuizAnswerResultDto.md)

## Example

```typescript
import type { QuizAttemptDto } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "quizId": null,
  "studentId": null,
  "score": null,
  "totalQuestions": null,
  "percentage": null,
  "passed": null,
  "submittedAt": null,
  "answers": null,
} satisfies QuizAttemptDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as QuizAttemptDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


