
# UpdateAdminModuleStatusRequest


## Properties

Name | Type
------------ | -------------
`status` | `'Draft' \| 'Published' \| 'ModerationHold'`
`reason` | string

## Example

```typescript
import type { UpdateAdminModuleStatusRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "status": "Draft",
  "reason": null,
} satisfies UpdateAdminModuleStatusRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateAdminModuleStatusRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


