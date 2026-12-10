
# CreateQuizRequest


## Properties

Name | Type
------------ | -------------
`title` | string
`description` | string
`passingPercentage` | [AdminCountDtoCount](AdminCountDtoCount.md)
`questions` | [Array&lt;CreateQuizQuestionRequest&gt;](CreateQuizQuestionRequest.md)

## Example

```typescript
import type { CreateQuizRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "title": null,
  "description": null,
  "passingPercentage": null,
  "questions": null,
} satisfies CreateQuizRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateQuizRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


