
# CreateQuizQuestionRequest


## Properties

Name | Type
------------ | -------------
`text` | string
`order` | [AdminCountDtoCount](AdminCountDtoCount.md)
`options` | [Array&lt;CreateQuizOptionRequest&gt;](CreateQuizOptionRequest.md)

## Example

```typescript
import type { CreateQuizQuestionRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "text": null,
  "order": null,
  "options": null,
} satisfies CreateQuizQuestionRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateQuizQuestionRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


